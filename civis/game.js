/**
 * Civis: Dawn of Empires — a hex empire-builder (Catan-style economy + Civ VII flavour)
 * Vanilla JS + Canvas 2D + MultiPeerEngine (PeerJS WebRTC)
 * Solo vs AI, or P2P rooms with AI filling empty seats.
 */

// ---------------------------------------------------------------------------
// 1. Constants
// ---------------------------------------------------------------------------
const WIN_VP = 8;
const SQRT3 = Math.sqrt(3);
const RESOURCES = ['grain', 'timber', 'brick', 'ore', 'crystal'];
const RES_META = {
  grain: { icon: '🌾', name: 'Grain' },
  timber: { icon: '🪵', name: 'Timber' },
  brick: { icon: '🧱', name: 'Brick' },
  ore: { icon: '⛏️', name: 'Ore' },
  crystal: { icon: '💎', name: 'Crystal' }
};
const TERRAINS = {
  plains: { name: 'Plains', res: 'grain', light: '#f2cf74', dark: '#9a7222', icon: '🌾' },
  forest: { name: 'Forest', res: 'timber', light: '#3f9c63', dark: '#14532d', icon: '🌲' },
  hills: { name: 'Hills', res: 'brick', light: '#d9794d', dark: '#7c2d12', icon: '🧱' },
  mountains: { name: 'Mountains', res: 'ore', light: '#9aa9bf', dark: '#334155', icon: '⛰️' },
  crystal: { name: 'Mana Fields', res: 'crystal', light: '#a78bfa', dark: '#4c1d95', icon: '💎' },
  desert: { name: 'Wastes', res: null, light: '#b8a17c', dark: '#57534e', icon: '🏜️' }
};
const COSTS = {
  road: { timber: 1, brick: 1 },
  settlement: { grain: 1, timber: 1, brick: 1, ore: 1 },
  city: { grain: 2, ore: 3 },
  wonder: { crystal: 2, ore: 1, grain: 1 }
};
const SEAT_COLORS = [
  { main: '#22d3ee', dark: '#0e7490' },
  { main: '#fbbf24', dark: '#b45309' },
  { main: '#c084fc', dark: '#6d28d9' },
  { main: '#fb7185', dark: '#be123c' }
];
const BOT_NAMES = ['Archon Vex', 'Empress Lyra', 'Sultan Kael'];
const TERRAIN_POOL = [
  'plains', 'plains', 'plains', 'plains',
  'forest', 'forest', 'forest', 'forest',
  'hills', 'hills', 'hills',
  'mountains', 'mountains', 'mountains',
  'crystal', 'crystal', 'crystal',
  'desert', 'desert'
];
const NUMBER_POOL = [2, 3, 3, 4, 4, 5, 5, 6, 6, 8, 8, 9, 9, 10, 10, 11, 11, 12];

// ---------------------------------------------------------------------------
// 2. Globals
// ---------------------------------------------------------------------------
const $ = (id) => document.getElementById(id);
let state = null;
let geom = null;
let myIdx = 0;
let peerEngine = null;
let buildMode = null;
let botTimer = null;
let victoryShown = false;
let lastConfig = { seats: 4, mode: 'solo' };
let hostSeatCount = 4;
let tradeSel = { give: null, get: null };

let canvas, ctx;
let lastMapSig = '';
const T = { baseS: 60, zoom: 1, panX: 0, panY: 0 };
let fitPending = true;
let dirty = true;
let loopRunning = false;

// ---------------------------------------------------------------------------
// 3. Utilities
// ---------------------------------------------------------------------------
function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function totalRes(p) {
  return RESOURCES.reduce((sum, r) => sum + (p.resources[r] || 0), 0);
}

function canAfford(p, cost) {
  return Object.keys(cost).every(r => (p.resources[r] || 0) >= cost[r]);
}

function pay(p, cost) {
  Object.keys(cost).forEach(r => { p.resources[r] -= cost[r]; });
}

function getVP(st, idx) {
  let vp = 0;
  for (const vk in st.buildings) {
    const b = st.buildings[vk];
    if (b.owner === idx) vp += b.type === 'city' ? 2 : 1;
  }
  vp += st.players[idx].wonders || 0;
  if (st.longestHolder === idx) vp += 2;
  return vp;
}

function pushLog(st, msg) {
  st.log.push(msg);
  if (st.log.length > 10) st.log.shift();
}

let toastTimer = null;
function toast(msg) {
  const el = $('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
}

// Tiny WebAudio feedback
let civAudio = null;
function playSfx(kind) {
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    if (!civAudio) civAudio = new AC();
    if (civAudio.state === 'suspended') civAudio.resume();
    const cfg = {
      roll: [[220, 0.06, 0], [330, 0.07, 0.07]],
      build: [[523, 0.07, 0], [784, 0.1, 0.07]],
      win: [[523, 0.12, 0], [659, 0.12, 0.12], [784, 0.2, 0.24]]
    }[kind] || [];
    cfg.forEach(([freq, dur, delay]) => {
      const t0 = civAudio.currentTime + delay;
      const osc = civAudio.createOscillator();
      const g = civAudio.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, t0);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(0.08, t0 + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      osc.connect(g).connect(civAudio.destination);
      osc.start(t0);
      osc.stop(t0 + dur + 0.02);
    });
  } catch (e) { /* audio is optional */ }
}

// ---------------------------------------------------------------------------
// 4. Hex geometry (pointy-top, axial coordinates, hex size = 1 unit)
// ---------------------------------------------------------------------------
function hexCenter(q, r) {
  return { x: SQRT3 * (q + r / 2), y: 1.5 * r };
}

function hexCornerPts(q, r) {
  const c = hexCenter(q, r);
  const pts = [];
  for (let i = 0; i < 6; i++) {
    const a = Math.PI / 180 * (60 * i - 90);
    pts.push({ x: c.x + Math.cos(a), y: c.y + Math.sin(a) });
  }
  return pts;
}

function vkey(p) {
  return Math.round(p.x * 1000) + ',' + Math.round(p.y * 1000);
}

function buildGeometry(hexes) {
  const vertices = {};
  const edges = {};
  const hexCorners = [];
  hexes.forEach((h, hi) => {
    const pts = hexCornerPts(h.q, h.r);
    const keys = pts.map(p => {
      const k = vkey(p);
      if (!vertices[k]) vertices[k] = { key: k, x: p.x, y: p.y, hexes: [], edges: [], neighbors: [] };
      vertices[k].hexes.push(hi);
      return k;
    });
    hexCorners.push(keys);
    for (let i = 0; i < 6; i++) {
      const k1 = keys[i];
      const k2 = keys[(i + 1) % 6];
      const ek = k1 < k2 ? k1 + '|' + k2 : k2 + '|' + k1;
      if (!edges[ek]) {
        edges[ek] = {
          key: ek, a: k1, b: k2,
          x: (vertices[k1].x + vertices[k2].x) / 2,
          y: (vertices[k1].y + vertices[k2].y) / 2
        };
      }
    }
  });
  Object.values(edges).forEach(e => {
    vertices[e.a].edges.push(e.key);
    vertices[e.b].edges.push(e.key);
    if (!vertices[e.a].neighbors.includes(e.b)) vertices[e.a].neighbors.push(e.b);
    if (!vertices[e.b].neighbors.includes(e.a)) vertices[e.b].neighbors.push(e.a);
  });
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  Object.values(vertices).forEach(v => {
    if (v.x < minX) minX = v.x;
    if (v.x > maxX) maxX = v.x;
    if (v.y < minY) minY = v.y;
    if (v.y > maxY) maxY = v.y;
  });
  return { vertices, edges, hexCorners, bounds: { minX, maxX, minY, maxY } };
}

function mapSignature(hexes) {
  return hexes.map(h => `${h.q},${h.r},${h.terrain},${h.num}`).join(';');
}

function rebuildGeometry() {
  geom = state ? buildGeometry(state.hexes) : null;
  lastMapSig = state ? mapSignature(state.hexes) : '';
  // Cached painted layers depend on the hex map: rebuild them lazily.
  terrainLayer = null;
  pieceLayer = null;
  fitPending = true;
}

// Replace the local state with a networked copy, keeping the current map view
// if the hex map did not change.
function setNetworkState(ns) {
  const sig = mapSignature(ns.hexes || []);
  const keepIdx = myIdx;
  state = ns;
  state.mode = 'p2p';
  myIdx = keepIdx;
  if (!geom || sig !== lastMapSig) rebuildGeometry();
}

// ---------------------------------------------------------------------------
// 5. Rules
// ---------------------------------------------------------------------------
function generateHexes() {
  const coords = [];
  for (let q = -2; q <= 2; q++) {
    for (let r = Math.max(-2, -q - 2); r <= Math.min(2, -q + 2); r++) coords.push({ q, r });
  }
  const pool = shuffle(TERRAIN_POOL.slice());
  const nums = shuffle(NUMBER_POOL.slice());
  let ni = 0;
  return coords.map((c, i) => ({
    q: c.q, r: c.r,
    terrain: pool[i],
    num: pool[i] === 'desert' ? 0 : nums[ni++]
  }));
}

function spotScore(vk) {
  let s = 0;
  geom.vertices[vk].hexes.forEach(hi => {
    const h = state.hexes[hi];
    if (h.terrain === 'desert') return;
    s += h.num === 6 || h.num === 8 ? 3 : h.num === 5 || h.num === 9 ? 2 : 1.2;
  });
  return s;
}

function computeLongestRoute(st, idx) {
  let best = 0;
  const edgesOfPlayer = Object.keys(st.roads).filter(k => st.roads[k] === idx);
  if (!edgesOfPlayer.length) return 0;
  const usedEdges = new Set();
  function dfs(vk) {
    if (usedEdges.size > best) best = usedEdges.size;
    for (const ek of geom.vertices[vk].edges) {
      if (st.roads[ek] !== idx || usedEdges.has(ek)) continue;
      usedEdges.add(ek);
      const e = geom.edges[ek];
      dfs(e.a === vk ? e.b : e.a);
      usedEdges.delete(ek);
    }
  }
  const startVertices = new Set();
  edgesOfPlayer.forEach(ek => {
    startVertices.add(geom.edges[ek].a);
    startVertices.add(geom.edges[ek].b);
  });
  for (const vk of startVertices) dfs(vk);
  return best;
}

function updateLongestRoute(st) {
  const lens = st.players.map((_, i) => computeLongestRoute(st, i));
  const max = Math.max(...lens);
  st.longestLen = max;
  if (max < 5) { st.longestHolder = -1; return; }
  if (st.longestHolder >= 0 && lens[st.longestHolder] === max) return;
  const holders = lens.map((l, i) => (l === max ? i : -1)).filter(i => i >= 0);
  if (holders.length === 1) st.longestHolder = holders[0];
}

function validRoadSpots(st, idx) {
  const res = [];
  for (const ek in geom.edges) {
    if (st.roads[ek] !== undefined) continue;
    const e = geom.edges[ek];
    const touchBuilding = [e.a, e.b].some(vk => st.buildings[vk] && st.buildings[vk].owner === idx);
    const touchRoad = geom.vertices[e.a].edges.some(x => st.roads[x] === idx) ||
      geom.vertices[e.b].edges.some(x => st.roads[x] === idx);
    if (touchBuilding || touchRoad) res.push(ek);
  }
  return res;
}

function validSettlementSpots(st, idx) {
  const res = [];
  for (const vk in geom.vertices) {
    if (st.buildings[vk]) continue;
    const v = geom.vertices[vk];
    if (v.neighbors.some(nb => st.buildings[nb])) continue;
    if (v.edges.some(ek => st.roads[ek] === idx)) res.push(vk);
  }
  return res;
}

function validCitySpots(st, idx) {
  return Object.keys(st.buildings).filter(vk => st.buildings[vk].owner === idx && st.buildings[vk].type === 'settlement');
}

function checkVictory(st) {
  if (st.winner >= 0) return;
  for (let i = 0; i < st.players.length; i++) {
    if (getVP(st, i) >= WIN_VP) { st.winner = i; break; }
  }
}

function applyAction(st, actor, action) {
  if (!st || st.winner >= 0) return false;
  if (!action || typeof action.type !== 'string') return false;
  const p = st.players[st.current];
  if (!p || p.index !== actor) return false;

  if (action.type === 'roll') {
    if (st.phase !== 'roll') return false;
    const d1 = 1 + Math.floor(Math.random() * 6);
    const d2 = 1 + Math.floor(Math.random() * 6);
    const sum = d1 + d2;
    st.dice = [d1, d2];
    st.lastSum = sum;
    if (sum === 7) {
      st.players.forEach(pl => {
        const total = totalRes(pl);
        if (total > 7) {
          let lose = Math.floor(total / 2);
          const keys = RESOURCES.filter(r => pl.resources[r] > 0);
          while (lose > 0 && keys.length) {
            const r = keys[Math.floor(Math.random() * keys.length)];
            pl.resources[r]--;
            lose--;
            if (pl.resources[r] <= 0) keys.splice(keys.indexOf(r), 1);
          }
        }
      });
      pushLog(st, `🎲 ${p.name} rolled 7 — Raid! Players over 7 goods lose half.`);
    } else {
      for (const vk in st.buildings) {
        const b = st.buildings[vk];
        const mult = b.type === 'city' ? 2 : 1;
        geom.vertices[vk].hexes.forEach(hi => {
          const h = st.hexes[hi];
          if (h.num === sum && TERRAINS[h.terrain].res) {
            st.players[b.owner].resources[TERRAINS[h.terrain].res] += mult;
          }
        });
      }
      pushLog(st, `🎲 ${p.name} rolled ${sum}.`);
    }
    st.phase = 'action';
    checkVictory(st);
    return true;
  }

  if (st.phase !== 'action') return false;

  if (action.type === 'build') {
    const kind = action.kind;
    const target = action.target;
    if (!COSTS[kind] || !canAfford(p, COSTS[kind])) return false;
    if (kind === 'road') {
      if (!geom.edges[target] || st.roads[target] !== undefined) return false;
      if (!validRoadSpots(st, actor).includes(target)) return false;
      st.roads[target] = actor;
      pay(p, COSTS.road);
      pushLog(st, `🛣️ ${p.name} built a road.`);
      updateLongestRoute(st);
    } else if (kind === 'settlement') {
      if (!geom.vertices[target] || st.buildings[target]) return false;
      if (!validSettlementSpots(st, actor).includes(target)) return false;
      st.buildings[target] = { owner: actor, type: 'settlement' };
      pay(p, COSTS.settlement);
      pushLog(st, `🏠 ${p.name} founded a settlement.`);
    } else if (kind === 'city') {
      const b = st.buildings[target];
      if (!b || b.owner !== actor || b.type !== 'settlement') return false;
      b.type = 'city';
      pay(p, COSTS.city);
      pushLog(st, `🏰 ${p.name} raised a city.`);
    } else if (kind === 'wonder') {
      p.wonders = (p.wonders || 0) + 1;
      pay(p, COSTS.wonder);
      pushLog(st, `🗿 ${p.name} completed a Wonder (${p.wonders}).`);
    } else {
      return false;
    }
    checkVictory(st);
    return true;
  }

  if (action.type === 'trade') {
    const give = action.give;
    const get = action.get;
    if (!RESOURCES.includes(give) || !RESOURCES.includes(get) || give === get) return false;
    if ((p.resources[give] || 0) < 3) return false;
    p.resources[give] -= 3;
    p.resources[get] = (p.resources[get] || 0) + 1;
    pushLog(st, `🔁 ${p.name} traded 3 ${RES_META[give].name} for 1 ${RES_META[get].name}.`);
    return true;
  }

  if (action.type === 'endTurn') {
    st.current = (st.current + 1) % st.players.length;
    st.phase = 'roll';
    st.dice = null;
    st.lastSum = 0;
    if (st.current === 0) st.round++;
    pushLog(st, `➡️ ${st.players[st.current].name}'s turn.`);
    return true;
  }

  return false;
}

// ---------------------------------------------------------------------------
// 6. Game setup
// ---------------------------------------------------------------------------
function setupNewGame(names, bots) {
  const hexes = generateHexes();
  const players = names.map((name, i) => ({
    index: i,
    name,
    isBot: !!bots[i],
    resources: { grain: 2, timber: 2, brick: 1, ore: 1, crystal: 1 },
    wonders: 0
  }));
  state = {
    mode: 'solo',
    phase: 'roll',
    current: 0,
    round: 1,
    dice: null,
    lastSum: 0,
    hexes,
    players,
    roads: {},
    buildings: {},
    longestHolder: -1,
    longestLen: 0,
    winner: -1,
    log: []
  };
  rebuildGeometry();
  placeStartingPieces();
  updateLongestRoute(state);
  pushLog(state, '🏛️ A new age begins!');
  pushLog(state, `➡️ ${state.players[0].name} opens the age.`);
  victoryShown = false;
}

function placeStartingPieces() {
  const n = state.players.length;
  const order = [];
  for (let round = 0; round < 2; round++) {
    const seq = [...Array(n).keys()];
    if (round === 1) seq.reverse();
    order.push(...seq);
  }
  for (const pi of order) {
    const spots = Object.keys(geom.vertices).filter(vk =>
      !state.buildings[vk] && !geom.vertices[vk].neighbors.some(nb => state.buildings[nb])
    );
    if (!spots.length) break;
    spots.sort((a, b) => spotScore(b) - spotScore(a));
    const pick = spots[Math.floor(Math.random() * Math.min(7, spots.length))];
    state.buildings[pick] = { owner: pi, type: 'settlement' };
    const edgeOpts = geom.vertices[pick].edges.filter(ek => state.roads[ek] === undefined);
    if (edgeOpts.length) {
      edgeOpts.sort((a, b) => {
        const score = (ek) => {
          const e = geom.edges[ek];
          const nb = e.a === pick ? e.b : e.a;
          return (state.buildings[nb] || geom.vertices[nb].neighbors.some(x => state.buildings[x])) ? 0 : 1;
        };
        return score(b) - score(a);
      });
      state.roads[edgeOpts[0]] = pi;
    }
  }
}

// ---------------------------------------------------------------------------
// 7. Bot AI (runs on the host / solo machine)
// ---------------------------------------------------------------------------
function botDecide(p) {
  const idx = p.index;

  const cities = validCitySpots(state, idx);
  if (canAfford(p, COSTS.city) && cities.length) {
    cities.sort((a, b) => spotScore(b) - spotScore(a));
    return { type: 'build', kind: 'city', target: cities[0] };
  }
  if (canAfford(p, COSTS.wonder)) return { type: 'build', kind: 'wonder' };

  const spots = validSettlementSpots(state, idx);
  if (canAfford(p, COSTS.settlement) && spots.length) {
    spots.sort((a, b) => (spotScore(b) - spotScore(a)) + (Math.random() - 0.5) * 0.6);
    return { type: 'build', kind: 'settlement', target: spots[0] };
  }

  const roads = validRoadSpots(state, idx);
  if (canAfford(p, COSTS.road) && roads.length) {
    let best = null;
    let bestScore = -Infinity;
    for (const ek of roads) {
      const e = geom.edges[ek];
      let sc = Math.random() * 0.4;
      for (const vk of [e.a, e.b]) {
        if (state.buildings[vk]) continue;
        if (geom.vertices[vk].neighbors.some(nb => state.buildings[nb])) sc -= 0.4;
        else sc += 0.3;
      }
      if (sc > bestScore) { bestScore = sc; best = ek; }
    }
    return { type: 'build', kind: 'road', target: best };
  }

  // Trade surplus toward a goal
  const goals = [COSTS.city, COSTS.settlement, COSTS.wonder];
  for (const cost of goals) {
    const missing = RESOURCES.filter(r => (p.resources[r] || 0) < (cost[r] || 0));
    if (!missing.length) continue;
    for (const give of RESOURCES) {
      const have = p.resources[give] || 0;
      if (have >= 3 && have - 3 >= (cost[give] || 0)) {
        const want = missing.find(m => m !== give);
        if (want) return { type: 'trade', give, get: want };
      }
    }
  }
  return null;
}

function authorityActive() {
  if (!state) return false;
  if (state.mode !== 'p2p') return true;
  return !!(peerEngine && peerEngine.isHost);
}

function scheduleBotTurn() {
  clearTimeout(botTimer);
  botTimer = null;
  if (!state || state.winner >= 0 || !authorityActive()) return;
  const cur = state.players[state.current];
  if (!cur || !cur.isBot) return;
  botTimer = setTimeout(botStep, 780);
}

function botStep() {
  botTimer = null;
  if (!state || state.winner >= 0 || !authorityActive()) return;
  const p = state.players[state.current];
  if (!p || !p.isBot) return;

  if (state.phase === 'roll') {
    if (applyAction(state, p.index, { type: 'roll' })) { hostAfterChange(); return; }
  }
  const action = botDecide(p);
  if (action && applyAction(state, p.index, action)) { hostAfterChange(); return; }
  if (applyAction(state, p.index, { type: 'endTurn' })) hostAfterChange();
}

// ---------------------------------------------------------------------------
// 8. Flow control + P2P
// ---------------------------------------------------------------------------
function getMyName() {
  const raw = ($('playerNameInput') && $('playerNameInput').value || '').trim();
  return (raw || 'Sovereign').slice(0, 18);
}

function isMyTurnNow() {
  return !!state && state.winner < 0 && state.current === myIdx;
}

function sendAction(action) {
  if (!state || state.winner >= 0) return;
  if (state.mode === 'p2p' && !(peerEngine && peerEngine.isHost)) {
    if (peerEngine) peerEngine.send({ type: 'ACTION', action });
    return;
  }
  if (applyAction(state, myIdx, action)) {
    playSfx(action.type === 'roll' ? 'roll' : action.type === 'build' ? 'build' : 'click');
    hostAfterChange();
  }
}

function hostAfterChange() {
  if (state.mode === 'p2p' && peerEngine && peerEngine.isHost) {
    peerEngine.send({ type: 'STATE_SYNC', state });
  }
  onStateSynced();
}

function onStateSynced() {
  if (!state) return;
  // Roads and buildings changed: refresh the cached pieces layer.
  pieceLayer = null;
  if (state.winner >= 0 && !victoryShown) showVictory();
  if (state.winner >= 0) buildMode = null;
  renderAll();
  requestRender();
  scheduleBotTurn();
}

function ensurePeer(maxPlayers) {
  if (peerEngine) peerEngine.destroy();
  peerEngine = new MultiPeerEngine({
    gamePrefix: 'civis',
    maxPlayers,
    onStatus: (status) => {
      setStatusLine(peerEngine && peerEngine.isHost ? 'hostStatusText' : 'joinStatusText', status);
    },
    onPlayerJoined: () => updateWaitingCount(),
    onPlayerLeft: (client) => {
      updateWaitingCount();
      if (state && state.winner < 0 && client && state.players[client.playerIndex] && !state.players[client.playerIndex].isBot) {
        const p = state.players[client.playerIndex];
        p.isBot = true;
        p.name = p.name + ' (AI)';
        pushLog(state, `📡 ${p.name} now governs after a disconnect.`);
        hostAfterChange();
      }
    },
    onData: (data, client) => handlePeerData(data, client)
  });
}

function handlePeerData(data, client) {
  if (!data || !data.type) return;

  if (data.type === '_SYS_ASSIGN_SLOT') {
    if (!peerEngine.isHost) myIdx = data.playerIndex;
    return;
  }
  if (data.type === 'MATCH_STARTED') {
    myIdx = peerEngine ? peerEngine.myPlayerIndex : 0;
    setNetworkState(data.state);
    victoryShown = false;
    buildMode = null;
    closeLobby();
    renderAll();
    requestRender();
    playSfx('win');
    toast('The host opened the age!');
    return;
  }
  if (data.type === 'STATE_SYNC') {
    setNetworkState(data.state);
    onStateSynced();
    return;
  }
  if (data.type === 'ACTION') {
    if (state && client && applyAction(state, client.playerIndex, data.action)) {
      hostAfterChange();
    }
  }
}

function updateWaitingCount() {
  if (!peerEngine) return;
  const count = peerEngine.clientConns.length + 1;
  const el = $('waitingCountText');
  if (el) el.textContent = `Connected: ${count} / ${hostSeatCount}`;
}

function setStatusLine(id, text) {
  const el = $(id);
  if (el) el.textContent = text || '';
}

function closeLobby() {
  const modal = $('lobbyModal');
  if (modal) modal.style.display = 'none';
}

function startSolo(seats) {
  const name = getMyName();
  const names = [name];
  const bots = [false];
  for (let i = 1; i < seats; i++) {
    names.push(BOT_NAMES[(i - 1) % BOT_NAMES.length]);
    bots.push(true);
  }
  closeLobby();
  setupNewGame(names, bots);
  myIdx = 0;
  buildMode = null;
  lastConfig = { seats, mode: 'solo' };
  renderAll();
  requestRender();
  scheduleBotTurn();
  toast(`Welcome, ${name}!`);
}

function hostStartMatch() {
  const seats = hostSeatCount;
  const name = getMyName();
  const names = new Array(seats).fill(null);
  const bots = new Array(seats).fill(true);
  names[0] = name;
  bots[0] = false;
  if (peerEngine) {
    peerEngine.clientConns.forEach(c => {
      const seat = c.playerIndex;
      if (seat > 0 && seat < seats) {
        names[seat] = (c.name && c.name.trim()) || `Ruler ${seat + 1}`;
        bots[seat] = false;
      }
    });
  }
  let botIdx = 0;
  for (let i = 0; i < seats; i++) {
    if (!names[i]) names[i] = BOT_NAMES[botIdx++ % BOT_NAMES.length];
  }
  closeLobby();
  setupNewGame(names, bots);
  state.mode = 'p2p';
  myIdx = 0;
  buildMode = null;
  lastConfig = { seats, mode: 'p2p' };
  if (peerEngine) peerEngine.send({ type: 'MATCH_STARTED', state });
  renderAll();
  requestRender();
  hostAfterChange();
  toast('The age begins!');
}

// ---------------------------------------------------------------------------
// 9. Canvas rendering
// ---------------------------------------------------------------------------
function requestRender() {
  dirty = true;
  ensureLoop();
}

function needsPulse() {
  return !!(buildMode && state && state.winner < 0 && isMyTurnNow() && state.phase === 'action');
}

// ---- Auto quality system ------------------------------------------------
const QUALITY_LEVELS = {
  high: { dprCap: 2, ss: 2, detail: true },
  medium: { dprCap: 1.5, ss: 1.5, detail: true },
  low: { dprCap: 1, ss: 1, detail: false }
};
let QUALITY = Object.assign({ level: 'high' }, QUALITY_LEVELS.high);
let terrainLayer = null;
let pieceLayer = null;
let perfLast = 0;
let perfAcc = 0;
let perfFrames = 0;
let perfLocked = false;

function detectInitialQuality() {
  let level = 'high';
  const mem = navigator.deviceMemory || 8;
  const cores = navigator.hardwareConcurrency || 8;
  const coarse = window.matchMedia('(pointer: coarse)').matches;
  const small = Math.min(window.innerWidth, window.innerHeight) < 700;
  if (mem <= 2 || cores <= 2) level = 'low';
  else if ((coarse && small) || mem <= 4 || cores <= 4) level = 'medium';
  setQuality(level, true);
}

function setQuality(level, silent) {
  if (!QUALITY_LEVELS[level]) return;
  QUALITY = Object.assign({ level }, QUALITY_LEVELS[level]);
  terrainLayer = null;
  pieceLayer = null;
  if (!silent) requestRender();
}

// ---- Cached painted board layers ---------------------------------------
const TAU2 = Math.PI * 2;
const TERRAIN_STYLE = {
  plains: { top: '#dbe67e', mid: '#9cc253', bot: '#628f36', edge: '#33511f' },
  forest: { top: '#4f8f4c', mid: '#2a6835', bot: '#184222', edge: '#0e2a15' },
  hills: { top: '#dba966', mid: '#b07a3e', bot: '#7a4e23', edge: '#4a2d12' },
  mountains: { top: '#b3b8a4', mid: '#7c846f', bot: '#4a5345', edge: '#2c332a' },
  crystal: { top: '#a193ea', mid: '#5e4ab5', bot: '#34276f', edge: '#1f1749' },
  desert: { top: '#f2dc9f', mid: '#d9b46d', bot: '#a47c44', edge: '#77572b' }
};

function civHash(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}

function civRng(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function roundRectP(c, x, y, w, h, r) {
  c.beginPath();
  c.moveTo(x + r, y);
  c.lineTo(x + w - r, y);
  c.quadraticCurveTo(x + w, y, x + w, y + r);
  c.lineTo(x + w, y + h - r);
  c.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  c.lineTo(x + r, y + h);
  c.quadraticCurveTo(x, y + h, x, y + h - r);
  c.lineTo(x, y + r);
  c.quadraticCurveTo(x, y, x + r, y);
  c.closePath();
}

function hexPathPx(c, cx, cy, R) {
  c.beginPath();
  for (let i = 0; i < 6; i++) {
    const a = Math.PI / 180 * (60 * i - 90);
    const x = cx + R * Math.cos(a);
    const y = cy + R * Math.sin(a);
    if (i === 0) c.moveTo(x, y); else c.lineTo(x, y);
  }
  c.closePath();
}

function buildTerrainLayer() {
  if (!state || !geom) return;
  const U = 84 * QUALITY.ss; // pixels per world unit (hex radius) inside the cache
  const pad = 3;
  const b = geom.bounds;
  const originX = b.minX - pad;
  const originY = b.minY - pad;
  const worldW = (b.maxX - b.minX) + pad * 2;
  const worldH = (b.maxY - b.minY) + pad * 2;
  const cvs = document.createElement('canvas');
  cvs.width = Math.ceil(worldW * U);
  cvs.height = Math.ceil(worldH * U);
  const c = cvs.getContext('2d');
  const tx = (wx) => (wx - originX) * U;
  const ty = (wy) => (wy - originY) * U;

  // ---- Ocean ----
  const og = c.createLinearGradient(0, 0, cvs.width, cvs.height);
  og.addColorStop(0, '#1d7f9f');
  og.addColorStop(0.5, '#0f5a7a');
  og.addColorStop(1, '#083a55');
  c.fillStyle = og;
  c.fillRect(0, 0, cvs.width, cvs.height);

  const deep = c.createRadialGradient(cvs.width * 0.5, cvs.height * 0.45, cvs.height * 0.1, cvs.width * 0.5, cvs.height * 0.5, cvs.height * 0.78);
  deep.addColorStop(0, 'rgba(96, 214, 232, 0.16)');
  deep.addColorStop(1, 'rgba(0, 18, 36, 0.4)');
  c.fillStyle = deep;
  c.fillRect(0, 0, cvs.width, cvs.height);

  // Wave crests across the sea
  const wRnd = civRng(4242);
  c.strokeStyle = 'rgba(255, 255, 255, 0.15)';
  c.lineWidth = Math.max(1, U * 0.022);
  c.lineCap = 'round';
  const waveCount = QUALITY.detail ? 220 : 110;
  for (let i = 0; i < waveCount; i++) {
    const x = wRnd() * cvs.width;
    const y = wRnd() * cvs.height;
    const w = U * (0.1 + wRnd() * 0.24);
    c.beginPath();
    c.ellipse(x, y, w, w * 0.34, 0, Math.PI * 1.06, Math.PI * 2.08);
    c.stroke();
  }

  const hexPts = state.hexes.map(h => {
    const p = hexCenter(h.q, h.r);
    return { h, x: tx(p.x), y: ty(p.y) };
  });

  // ---- Island drop shadow, foam and sand rim ----
  c.save();
  hexPts.forEach(p => {
    hexPathPx(c, p.x + U * 0.05, p.y + U * 0.2, U * 1.22);
    c.fillStyle = 'rgba(2, 18, 30, 0.32)';
    c.fill();
  });
  hexPts.forEach(p => {
    hexPathPx(c, p.x, p.y, U * 1.15);
    c.fillStyle = 'rgba(255, 255, 255, 0.34)';
    c.fill();
  });
  hexPts.forEach(p => {
    hexPathPx(c, p.x, p.y, U * 1.07);
    c.fillStyle = '#e7d29c';
    c.fill();
  });
  c.restore();

  // ---- Land tiles ----
  hexPts.forEach(p => {
    drawTerrainTile(c, p.x, p.y, U * 0.99, p.h.terrain, civRng(civHash(`${p.h.q},${p.h.r},${p.h.terrain}`)));
  });

  // ---- Resource badges (icon above each number token) ----
  hexPts.forEach(p => {
    const t = TERRAINS[p.h.terrain];
    if (t && t.res) drawResourceBadgePx(c, p.x, p.y, U * 0.99, t.res);
  });

  // ---- Number tokens on top ----
  hexPts.forEach(p => {
    if (p.h.num) drawTokenPx(c, p.x, p.y, U, p.h.num);
  });

  terrainLayer = { canvas: cvs, originX, originY, worldW, worldH, unit: U };
}

function drawTerrainTile(c, cx, cy, R, terrain, rnd) {
  const st = TERRAIN_STYLE[terrain] || TERRAIN_STYLE.plains;

  hexPathPx(c, cx, cy, R);
  const g = c.createLinearGradient(0, cy - R, 0, cy + R);
  g.addColorStop(0, st.top);
  g.addColorStop(0.55, st.mid);
  g.addColorStop(1, st.bot);
  c.fillStyle = g;
  c.fill();

  c.save();
  hexPathPx(c, cx, cy, R);
  c.clip();

  if (terrain === 'plains') drawPlainsPx(c, cx, cy, R, rnd);
  else if (terrain === 'forest') drawForestPx(c, cx, cy, R, rnd);
  else if (terrain === 'hills') drawHillsPx(c, cx, cy, R, rnd);
  else if (terrain === 'mountains') drawMountainsPx(c, cx, cy, R, rnd);
  else if (terrain === 'crystal') drawCrystalPx(c, cx, cy, R, rnd);
  else if (terrain === 'desert') drawDesertPx(c, cx, cy, R, rnd);

  // Soft inner edge shade so each tile reads as a raised land piece
  const edgeShade = c.createRadialGradient(cx, cy, R * 0.55, cx, cy, R * 1.02);
  edgeShade.addColorStop(0, 'rgba(0,0,0,0)');
  edgeShade.addColorStop(1, 'rgba(10, 20, 8, 0.34)');
  c.fillStyle = edgeShade;
  c.fillRect(cx - R, cy - R, R * 2, R * 2);
  c.restore();

  // Border line
  hexPathPx(c, cx, cy, R);
  c.strokeStyle = 'rgba(28, 30, 14, 0.52)';
  c.lineWidth = Math.max(1.2, R * 0.032);
  c.stroke();
}

function drawPlainsPx(c, cx, cy, R, rnd) {
  for (let i = 0; i < 5; i++) {
    const a = rnd() * TAU2, rr = Math.sqrt(rnd()) * R * 0.72;
    const x = cx + Math.cos(a) * rr, y = cy + Math.sin(a) * rr, br = R * (0.18 + rnd() * 0.22);
    const rg = c.createRadialGradient(x, y, 0, x, y, br);
    rg.addColorStop(0, rnd() < 0.5 ? 'rgba(236, 248, 168, 0.34)' : 'rgba(60, 112, 40, 0.24)');
    rg.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = rg;
    c.beginPath(); c.arc(x, y, br, 0, TAU2); c.fill();
  }
  // Golden wheat field on EVERY plains tile (clear grain landmark)
  const fx = cx + (rnd() - 0.5) * R * 0.14;
  const fy = cy - R * 0.34;
  const fw = R * 0.58, fh = R * 0.3, rot = (rnd() - 0.5) * 0.28;
  c.save();
  c.translate(fx, fy);
  c.rotate(rot);
  // soft shadow under field
  roundRectP(c, -fw + R * 0.03, -fh + R * 0.05, fw * 2, fh * 2, fh * 0.4);
  c.fillStyle = 'rgba(46, 62, 20, 0.35)';
  c.fill();
  // field base
  roundRectP(c, -fw, -fh, fw * 2, fh * 2, fh * 0.4);
  const fg = c.createLinearGradient(0, -fh, 0, fh);
  fg.addColorStop(0, '#f3d268');
  fg.addColorStop(1, '#c89733');
  c.fillStyle = fg;
  c.fill();
  c.strokeStyle = 'rgba(104, 66, 20, 0.65)';
  c.lineWidth = Math.max(1, R * 0.022);
  c.stroke();
  // crop rows + wheat ears
  c.save();
  roundRectP(c, -fw, -fh, fw * 2, fh * 2, fh * 0.4);
  c.clip();
  const rows = 4;
  for (let row = 0; row < rows; row++) {
    const ry = -fh + (row + 0.5) * (fh * 2 / rows);
    c.fillStyle = row % 2 ? 'rgba(150, 108, 34, 0.38)' : 'rgba(255, 240, 174, 0.4)';
    c.fillRect(-fw, ry - fh * 0.13, fw * 2, fh * 0.26);
    c.strokeStyle = 'rgba(122, 83, 24, 0.85)';
    c.lineWidth = Math.max(1, R * 0.016);
    for (let x = -fw + R * 0.07; x < fw; x += R * 0.115) {
      const ox = row % 2 ? R * 0.05 : 0;
      c.beginPath();
      c.moveTo(x + ox, ry + fh * 0.12);
      c.lineTo(x + ox, ry - fh * 0.06);
      c.stroke();
      c.fillStyle = '#ffe99c';
      c.beginPath();
      c.ellipse(x + ox, ry - fh * 0.1, R * 0.02, R * 0.045, 0, 0, TAU2);
      c.fill();
    }
  }
  c.restore();
  c.restore();
  // Grass tufts
  c.strokeStyle = 'rgba(44, 88, 28, 0.55)';
  c.lineWidth = Math.max(1, R * 0.02);
  c.lineCap = 'round';
  for (let i = 0; i < 12; i++) {
    const a = rnd() * TAU2, rr = Math.sqrt(rnd()) * R * 0.72;
    const x = cx + Math.cos(a) * rr, y = cy + Math.sin(a) * rr;
    const hgt = R * (0.05 + rnd() * 0.04);
    for (let k = -1; k <= 1; k++) {
      c.beginPath();
      c.moveTo(x, y);
      c.lineTo(x + k * R * 0.035, y - hgt);
      c.stroke();
    }
  }
  // Flowers
  for (let i = 0; i < 5; i++) {
    const a = rnd() * TAU2, rr = Math.sqrt(rnd()) * R * 0.68;
    c.fillStyle = rnd() < 0.5 ? 'rgba(255, 248, 220, 0.85)' : 'rgba(253, 224, 71, 0.85)';
    c.beginPath();
    c.arc(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr, Math.max(1, R * 0.022), 0, TAU2);
    c.fill();
  }
}

function drawTreePx(c, x, y, s) {
  // Shadow
  c.fillStyle = 'rgba(10, 30, 12, 0.36)';
  c.beginPath();
  c.ellipse(x + s * 0.2, y + s * 0.52, s * 0.78, s * 0.3, 0, 0, TAU2);
  c.fill();
  // Trunk
  c.fillStyle = '#6b4726';
  c.fillRect(x - s * 0.11, y + s * 0.18, s * 0.22, s * 0.44);
  c.fillStyle = 'rgba(232, 190, 130, 0.35)';
  c.fillRect(x - s * 0.11, y + s * 0.18, s * 0.08, s * 0.44);
  // Pine tiers (dark -> light, top to bottom highlight)
  const tiers = [
    { w: 0.8, yb: 0.4, h: 0.66, col: '#1b4f25' },
    { w: 0.62, yb: 0.02, h: 0.6, col: '#2a7335' },
    { w: 0.44, yb: -0.32, h: 0.54, col: '#3f9445' }
  ];
  tiers.forEach((t, i) => {
    const by = y + s * t.yb;
    c.beginPath();
    c.moveTo(x, by - s * t.h);
    c.lineTo(x + s * t.w, by);
    c.lineTo(x - s * t.w, by);
    c.closePath();
    c.fillStyle = t.col;
    c.fill();
    c.strokeStyle = 'rgba(8, 30, 12, 0.5)';
    c.lineWidth = Math.max(1, s * 0.055);
    c.lineJoin = 'round';
    c.stroke();
    // Lit left side
    c.beginPath();
    c.moveTo(x, by - s * t.h);
    c.lineTo(x - s * t.w, by);
    c.lineTo(x - s * t.w * 0.18, by);
    c.closePath();
    c.fillStyle = 'rgba(160, 226, 138, ' + (0.24 + i * 0.07) + ')';
    c.fill();
  });
}

function drawForestPx(c, cx, cy, R, rnd) {
  // Deep undergrowth so forest is clearly darker than plains
  for (let i = 0; i < 6; i++) {
    const a = rnd() * TAU2, rr = Math.sqrt(rnd()) * R * 0.6;
    const x = cx + Math.cos(a) * rr, y = cy + Math.sin(a) * rr;
    const rg = c.createRadialGradient(x, y, 0, x, y, R * 0.42);
    rg.addColorStop(0, 'rgba(14, 48, 20, 0.48)');
    rg.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = rg;
    c.beginPath(); c.arc(x, y, R * 0.42, 0, TAU2); c.fill();
  }
  // Bigger, denser trees
  const trees = [];
  for (let i = 0; i < 8; i++) {
    const a = rnd() * TAU2, rr = Math.sqrt(rnd()) * R * 0.54;
    trees.push({ x: cx + Math.cos(a) * rr, y: cy + Math.sin(a) * rr * 0.94, s: R * (0.26 + rnd() * 0.12) });
  }
  trees.sort((a, b) => a.y - b.y);
  trees.forEach(t => drawTreePx(c, t.x, t.y, t.s));
}

function drawResourceBadgePx(c, cx, cy, R, res) {
  const meta = RES_META[res];
  if (!meta) return;
  const bx = cx, by = cy - R * 0.46, br = R * 0.2;
  c.save();
  c.fillStyle = 'rgba(0, 0, 0, 0.3)';
  c.beginPath();
  c.ellipse(bx, by + br * 0.22, br * 1.04, br * 0.94, 0, 0, TAU2);
  c.fill();
  const bg = c.createRadialGradient(bx - br * 0.3, by - br * 0.35, br * 0.1, bx, by, br * 1.05);
  bg.addColorStop(0, '#fff8e6');
  bg.addColorStop(0.7, '#ecd9ae');
  bg.addColorStop(1, '#c9a86a');
  c.beginPath();
  c.arc(bx, by, br, 0, TAU2);
  c.fillStyle = bg;
  c.fill();
  c.strokeStyle = 'rgba(60, 36, 12, 0.78)';
  c.lineWidth = Math.max(1.2, R * 0.03);
  c.stroke();
  c.font = `${Math.round(br * 1.35)}px "Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif`;
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  c.fillText(meta.icon, bx, by + br * 0.08);
  c.restore();
}

function drawHillPx(c, x, y, w, h) {
  c.beginPath();
  c.moveTo(x - w, y);
  c.quadraticCurveTo(x - w * 0.55, y - h * 1.35, x, y - h * 1.08);
  c.quadraticCurveTo(x + w * 0.6, y - h * 1.35, x + w, y);
  c.closePath();
  const g = c.createLinearGradient(0, y - h * 1.2, 0, y);
  g.addColorStop(0, '#e6b471');
  g.addColorStop(0.5, '#b97c42');
  g.addColorStop(1, '#794a22');
  c.fillStyle = g;
  c.fill();
  c.strokeStyle = 'rgba(66, 38, 14, 0.6)';
  c.lineWidth = Math.max(1, w * 0.05);
  c.stroke();
  // Highlight crest
  c.strokeStyle = 'rgba(255, 224, 170, 0.55)';
  c.lineWidth = Math.max(1, w * 0.045);
  c.beginPath();
  c.moveTo(x - w * 0.62, y - h * 0.42);
  c.quadraticCurveTo(x - w * 0.34, y - h * 0.98, x - w * 0.04, y - h * 0.94);
  c.stroke();
  // Clay strata lines
  c.strokeStyle = 'rgba(90, 52, 20, 0.3)';
  c.lineWidth = Math.max(1, w * 0.035);
  c.beginPath();
  c.moveTo(x - w * 0.45, y - h * 0.12);
  c.quadraticCurveTo(x, y - h * 0.52, x + w * 0.5, y - h * 0.14);
  c.stroke();
}

function drawHillsPx(c, cx, cy, R, rnd) {
  drawHillPx(c, cx + R * 0.34, cy - R * 0.02, R * 0.46, R * 0.34);
  drawHillPx(c, cx - R * 0.2, cy + R * 0.16, R * 0.64, R * 0.46);
  // Small clay mounds
  c.fillStyle = '#a8683a';
  for (let i = 0; i < 3; i++) {
    const a = rnd() * TAU2, rr = Math.sqrt(rnd()) * R * 0.6;
    const x = cx + Math.cos(a) * rr, y = cy + Math.sin(a) * rr;
    c.beginPath();
    c.ellipse(x, y, R * 0.09, R * 0.055, 0, Math.PI, 0);
    c.fill();
  }
}

function drawPeakPx(c, x, y, w, h) {
  // Shadow at base
  c.fillStyle = 'rgba(20, 30, 18, 0.28)';
  c.beginPath();
  c.ellipse(x + w * 0.15, y + h * 0.02, w * 1.05, h * 0.16, 0, 0, TAU2);
  c.fill();
  // Right (shadowed) face
  c.beginPath();
  c.moveTo(x, y - h);
  c.lineTo(x + w, y);
  c.lineTo(x + w * 0.12, y);
  c.closePath();
  c.fillStyle = '#5d6658';
  c.fill();
  // Left (lit) face
  c.beginPath();
  c.moveTo(x, y - h);
  c.lineTo(x - w, y);
  c.lineTo(x + w * 0.12, y);
  c.closePath();
  const lg = c.createLinearGradient(x - w, y - h, x + w * 0.12, y);
  lg.addColorStop(0, '#e6e8dc');
  lg.addColorStop(0.55, '#b9BFae');
  lg.addColorStop(1, '#7f8877');
  c.fillStyle = lg;
  c.fill();
  // Outline
  c.strokeStyle = 'rgba(36, 42, 32, 0.65)';
  c.lineWidth = Math.max(1, w * 0.05);
  c.lineJoin = 'round';
  c.beginPath();
  c.moveTo(x - w, y);
  c.lineTo(x, y - h);
  c.lineTo(x + w, y);
  c.stroke();
  // Ridge line
  c.strokeStyle = 'rgba(40, 46, 36, 0.5)';
  c.lineWidth = Math.max(1, w * 0.035);
  c.beginPath();
  c.moveTo(x, y - h);
  c.lineTo(x + w * 0.12, y);
  c.stroke();
  // Snow cap with jagged lower edge
  const sn = 0.42;
  c.beginPath();
  c.moveTo(x, y - h);
  c.lineTo(x + w * sn, y - h * (1 - sn));
  c.lineTo(x + w * sn * 0.5, y - h * (1 - sn) + h * 0.07);
  c.lineTo(x + w * sn * 0.16, y - h * (1 - sn) - h * 0.02);
  c.lineTo(x - w * sn * 0.1, y - h * (1 - sn) + h * 0.08);
  c.lineTo(x - w * sn * 0.55, y - h * (1 - sn) - h * 0.02);
  c.lineTo(x - w * sn, y - h * (1 - sn) - h * 0.02);
  c.closePath();
  c.fillStyle = 'rgba(255, 255, 255, 0.94)';
  c.fill();
  c.strokeStyle = 'rgba(120, 130, 140, 0.4)';
  c.lineWidth = Math.max(1, w * 0.025);
  c.stroke();
}

function drawMountainsPx(c, cx, cy, R, rnd) {
  // Distant smaller peak
  drawPeakPx(c, cx + R * 0.44, cy + R * 0.2, R * 0.38, R * 0.56);
  // Main peak
  drawPeakPx(c, cx - R * 0.08, cy + R * 0.32, R * 0.6, R * 0.95);
  // Pine at the foot
  drawTreePx(c, cx + R * 0.58, cy + R * 0.42, R * 0.13);
  drawTreePx(c, cx - R * 0.58, cy + R * 0.4, R * 0.11);
}

function drawCrystalPx(c, cx, cy, R, rnd) {
  // Ground glow
  for (let i = 0; i < 3; i++) {
    const a = rnd() * TAU2, rr = Math.sqrt(rnd()) * R * 0.5;
    const x = cx + Math.cos(a) * rr, y = cy + Math.sin(a) * rr;
    const rg = c.createRadialGradient(x, y, 0, x, y, R * 0.5);
    rg.addColorStop(0, i === 0 ? 'rgba(103, 232, 249, 0.32)' : 'rgba(217, 70, 239, 0.26)');
    rg.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = rg;
    c.beginPath(); c.arc(x, y, R * 0.5, 0, TAU2); c.fill();
  }
  // Shards
  const shards = [
    { dx: -R * 0.26, h: R * 0.52, w: R * 0.16, tilt: -0.2 },
    { dx: R * 0.06, h: R * 0.76, w: R * 0.2, tilt: 0.06 },
    { dx: R * 0.38, h: R * 0.46, w: R * 0.13, tilt: 0.26 }
  ];
  shards.forEach(sh => {
    const bx = cx + sh.dx, by = cy + R * 0.36;
    c.save();
    c.translate(bx, by);
    c.rotate(sh.tilt);
    c.beginPath();
    c.moveTo(0, -sh.h);
    c.lineTo(sh.w, -sh.h * 0.42);
    c.lineTo(sh.w * 0.82, 0);
    c.lineTo(-sh.w * 0.82, 0);
    c.lineTo(-sh.w, -sh.h * 0.42);
    c.closePath();
    const sg = c.createLinearGradient(-sh.w, -sh.h, sh.w, 0);
    sg.addColorStop(0, '#f0f9ff');
    sg.addColorStop(0.35, '#7dd3fc');
    sg.addColorStop(0.75, '#818cf8');
    sg.addColorStop(1, '#4338ca');
    c.fillStyle = sg;
    c.fill();
    c.strokeStyle = 'rgba(224, 231, 255, 0.85)';
    c.lineWidth = Math.max(1, R * 0.022);
    c.stroke();
    // Facet highlight
    c.strokeStyle = 'rgba(255, 255, 255, 0.75)';
    c.lineWidth = Math.max(1, R * 0.018);
    c.beginPath();
    c.moveTo(-sh.w * 0.25, -sh.h * 0.9);
    c.lineTo(-sh.w * 0.25, -sh.h * 0.12);
    c.stroke();
    c.restore();
  });
  // Sparkles
  for (let i = 0; i < 6; i++) {
    const a = rnd() * TAU2, rr = Math.sqrt(rnd()) * R * 0.6;
    c.fillStyle = 'rgba(255, 255, 255, 0.85)';
    c.beginPath();
    c.arc(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr, Math.max(1, R * 0.02), 0, TAU2);
    c.fill();
  }
}

function dunePx(c, x, y, w, h, lightFill, darkFill) {
  c.beginPath();
  c.moveTo(x - w, y);
  c.quadraticCurveTo(x - w * 0.2, y - h * 1.5, x + w * 0.25, y - h * 1.15);
  c.quadraticCurveTo(x + w * 0.7, y - h * 0.85, x + w, y);
  c.closePath();
  c.fillStyle = darkFill;
  c.fill();
  // Lit crest
  c.beginPath();
  c.moveTo(x - w, y);
  c.quadraticCurveTo(x - w * 0.2, y - h * 1.5, x + w * 0.25, y - h * 1.15);
  c.quadraticCurveTo(x - w * 0.15, y - h * 0.72, x - w, y);
  c.closePath();
  c.fillStyle = lightFill;
  c.fill();
  c.strokeStyle = 'rgba(140, 104, 52, 0.45)';
  c.lineWidth = Math.max(1, w * 0.03);
  c.beginPath();
  c.moveTo(x - w, y);
  c.quadraticCurveTo(x - w * 0.2, y - h * 1.5, x + w * 0.25, y - h * 1.15);
  c.stroke();
}

function drawDesertPx(c, cx, cy, R, rnd) {
  dunePx(c, cx + R * 0.22, cy + R * 0.46, R * 0.74, R * 0.42, '#fbecc0', '#b8873f');
  dunePx(c, cx - R * 0.3, cy + R * 0.28, R * 0.66, R * 0.36, '#f7e5b0', '#ad7c38');
  // Ripple lines
  c.strokeStyle = 'rgba(150, 112, 58, 0.32)';
  c.lineWidth = Math.max(1, R * 0.02);
  for (let i = 0; i < 4; i++) {
    const x = cx + (rnd() - 0.5) * R * 0.9, y = cy + R * (0.1 + rnd() * 0.42);
    const w = R * (0.1 + rnd() * 0.12);
    c.beginPath();
    c.moveTo(x - w, y);
    c.quadraticCurveTo(x, y - w * 0.35, x + w, y);
    c.stroke();
  }
  // Rocks
  [[-R * 0.42, -R * 0.18, R * 0.14], [R * 0.36, -R * 0.3, R * 0.1]].forEach(([dx, dy, rr]) => {
    c.fillStyle = '#b3a48c';
    c.beginPath();
    c.moveTo(cx + dx - rr, cy + dy + rr * 0.7);
    c.lineTo(cx + dx - rr * 0.4, cy + dy - rr * 0.7);
    c.lineTo(cx + dx + rr * 0.5, cy + dy - rr * 0.5);
    c.lineTo(cx + dx + rr, cy + dy + rr * 0.7);
    c.closePath();
    c.fill();
    c.strokeStyle = 'rgba(80, 68, 48, 0.5)';
    c.lineWidth = Math.max(1, R * 0.018);
    c.stroke();
  });
  // Dry shrub
  c.strokeStyle = '#7a6a3a';
  c.lineWidth = Math.max(1, R * 0.022);
  c.lineCap = 'round';
  const sx = cx - R * 0.1, sy = cy - R * 0.28;
  for (let k = -2; k <= 2; k++) {
    c.beginPath();
    c.moveTo(sx, sy);
    c.lineTo(sx + k * R * 0.05, sy - R * 0.12);
    c.stroke();
  }
}

function drawTokenPx(c, cx, cy, R, num) {
  const ty = cy + R * 0.34;
  const tr = R * 0.3;
  c.save();
  // Drop shadow
  c.fillStyle = 'rgba(0, 0, 0, 0.26)';
  c.beginPath();
  c.ellipse(cx + tr * 0.08, ty + tr * 0.16, tr * 1.04, tr * 1.04, 0, 0, TAU2);
  c.fill();
  // Bronze ring
  const ring = c.createLinearGradient(cx - tr, ty - tr, cx + tr, ty + tr);
  ring.addColorStop(0, '#fbe7b0');
  ring.addColorStop(0.45, '#c68f45');
  ring.addColorStop(1, '#7a5222');
  c.beginPath();
  c.arc(cx, ty, tr, 0, TAU2);
  c.fillStyle = ring;
  c.fill();
  c.strokeStyle = 'rgba(50, 28, 8, 0.65)';
  c.lineWidth = Math.max(1, R * 0.018);
  c.stroke();
  // Parchment inner disc
  const inner = c.createRadialGradient(cx - tr * 0.3, ty - tr * 0.35, tr * 0.1, cx, ty, tr * 0.86);
  inner.addColorStop(0, '#fffaf0');
  inner.addColorStop(0.7, '#f1dfb8');
  inner.addColorStop(1, '#d8bd8a');
  c.beginPath();
  c.arc(cx, ty, tr * 0.8, 0, TAU2);
  c.fillStyle = inner;
  c.fill();
  c.strokeStyle = 'rgba(90, 55, 20, 0.35)';
  c.lineWidth = Math.max(1, R * 0.012);
  c.stroke();
  // Number
  const hot = num === 6 || num === 8;
  c.fillStyle = hot ? '#b91c1c' : '#3b2410';
  c.font = `900 ${Math.round(tr * 0.98)}px Georgia, 'Times New Roman', serif`;
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  c.fillText(String(num), cx, ty - tr * 0.1);
  // Probability pips
  const pips = 6 - Math.abs(7 - num);
  const pr = Math.max(1.4, tr * 0.075);
  const gap = pr * 2.15;
  const startX = cx - (pips - 1) * gap / 2;
  c.fillStyle = hot ? 'rgba(185, 28, 28, 0.85)' : 'rgba(59, 36, 16, 0.65)';
  for (let k = 0; k < pips; k++) {
    c.beginPath();
    c.arc(startX + k * gap, ty + tr * 0.56, pr, 0, TAU2);
    c.fill();
  }
  c.restore();
}

function buildPieceLayer() {
  if (!terrainLayer) buildTerrainLayer();
  if (!terrainLayer) return;
  const U = terrainLayer.unit;
  const cvs = document.createElement('canvas');
  cvs.width = terrainLayer.canvas.width;
  cvs.height = terrainLayer.canvas.height;
  const c = cvs.getContext('2d');
  const tx = (wx) => (wx - terrainLayer.originX) * U;
  const ty = (wy) => (wy - terrainLayer.originY) * U;

  // ---- Roads ----
  Object.keys(state.roads).forEach(ek => {
    const e = geom.edges[ek];
    if (!e) return;
    const col = SEAT_COLORS[state.roads[ek] % SEAT_COLORS.length];
    const ax = tx(geom.vertices[e.a].x), ay = ty(geom.vertices[e.a].y);
    const bx = tx(geom.vertices[e.b].x), by = ty(geom.vertices[e.b].y);
    c.lineCap = 'round';
    // Ground shadow
    c.strokeStyle = 'rgba(20, 26, 10, 0.28)';
    c.lineWidth = U * 0.15;
    c.beginPath();
    c.moveTo(ax, ay + U * 0.04);
    c.lineTo(bx, by + U * 0.04);
    c.stroke();
    // Dark outline
    c.strokeStyle = 'rgba(62, 42, 18, 0.9)';
    c.lineWidth = U * 0.15;
    c.beginPath();
    c.moveTo(ax, ay);
    c.lineTo(bx, by);
    c.stroke();
    // Dirt road
    c.strokeStyle = '#c9a56b';
    c.lineWidth = U * 0.115;
    c.beginPath();
    c.moveTo(ax, ay);
    c.lineTo(bx, by);
    c.stroke();
    // Light centre dashes
    c.strokeStyle = 'rgba(255, 240, 200, 0.55)';
    c.lineWidth = U * 0.032;
    c.setLineDash([U * 0.06, U * 0.075]);
    c.beginPath();
    c.moveTo(ax, ay);
    c.lineTo(bx, by);
    c.stroke();
    c.setLineDash([]);
    // Coloured waystone dots at each end
    c.fillStyle = col.main;
    [[ax, ay], [bx, by]].forEach(([px, py]) => {
      c.beginPath();
      c.arc(px, py, U * 0.05, 0, TAU2);
      c.fill();
      c.strokeStyle = 'rgba(30, 22, 10, 0.65)';
      c.lineWidth = Math.max(1, U * 0.018);
      c.stroke();
    });
  });

  // ---- Settlements and cities ----
  Object.keys(state.buildings).forEach(vk => {
    const b = state.buildings[vk];
    const v = geom.vertices[vk];
    if (!v) return;
    const col = SEAT_COLORS[b.owner % SEAT_COLORS.length];
    const x = tx(v.x), y = ty(v.y);
    if (b.type === 'city') drawCityL(c, x, y, U * 0.312, col);
    else drawSettlementL(c, x, y, U * 0.25, col);
  });

  pieceLayer = {
    canvas: cvs,
    originX: terrainLayer.originX,
    originY: terrainLayer.originY,
    worldW: terrainLayer.worldW,
    worldH: terrainLayer.worldH
  };
}

function drawSettlementL(c, x, y, s, col) {
  c.save();
  c.lineJoin = 'round';
  // Ground shadow + dirt base
  c.fillStyle = 'rgba(20, 26, 10, 0.3)';
  c.beginPath();
  c.ellipse(x + s * 0.16, y + s * 0.72, s * 1.6, s * 0.55, 0, 0, TAU2);
  c.fill();
  c.fillStyle = '#b8945c';
  c.beginPath();
  c.ellipse(x, y + s * 0.62, s * 1.35, s * 0.46, 0, 0, TAU2);
  c.fill();
  c.strokeStyle = 'rgba(70, 48, 20, 0.55)';
  c.lineWidth = Math.max(1, s * 0.07);
  c.stroke();

  // Three little houses
  const houses = [
    { dx: -s * 0.74, dy: s * 0.24, w: s * 0.72 },
    { dx: s * 0.3, dy: s * 0.36, w: s * 0.78 },
    { dx: -s * 0.04, dy: -s * 0.26, w: s * 0.86 }
  ];
  houses.forEach(h => {
    const hw = h.w, hh = hw * 0.72;
    const hx = x + h.dx, hy = y + h.dy;
    // Wall
    c.fillStyle = '#f4e9d2';
    c.strokeStyle = 'rgba(66, 42, 18, 0.9)';
    c.lineWidth = Math.max(1, s * 0.075);
    c.beginPath();
    c.rect(hx - hw / 2, hy - hh * 0.92, hw, hh);
    c.fill();
    c.stroke();
    // Door
    c.fillStyle = 'rgba(96, 60, 28, 0.9)';
    c.fillRect(hx - hw * 0.12, hy - hh * 0.44, hw * 0.24, hh * 0.44);
    // Roof
    c.fillStyle = col.main;
    c.strokeStyle = 'rgba(40, 26, 12, 0.85)';
    c.lineWidth = Math.max(1, s * 0.075);
    c.beginPath();
    c.moveTo(hx - hw * 0.64, hy - hh * 0.86);
    c.lineTo(hx, hy - hh * 1.62);
    c.lineTo(hx + hw * 0.64, hy - hh * 0.86);
    c.closePath();
    c.fill();
    c.stroke();
    // Roof shade
    c.fillStyle = 'rgba(0, 0, 0, 0.2)';
    c.beginPath();
    c.moveTo(hx, hy - hh * 1.62);
    c.lineTo(hx + hw * 0.64, hy - hh * 0.86);
    c.lineTo(hx + hw * 0.18, hy - hh * 0.86);
    c.closePath();
    c.fill();
  });
  c.restore();
}

function drawCityL(c, x, y, s, col) {
  c.save();
  c.lineJoin = 'round';
  c.strokeStyle = 'rgba(60, 40, 18, 0.92)';
  const lw = Math.max(1.2, s * 0.085);

  // Ground shadow + dirt base
  c.fillStyle = 'rgba(20, 26, 10, 0.34)';
  c.beginPath();
  c.ellipse(x + s * 0.2, y + s * 1.0, s * 2.15, s * 0.7, 0, 0, TAU2);
  c.fill();
  c.fillStyle = '#ad8a52';
  c.beginPath();
  c.ellipse(x, y + s * 0.82, s * 1.85, s * 0.58, 0, 0, TAU2);
  c.fill();

  // Stone curtain wall
  c.fillStyle = '#d9cbb0';
  c.lineWidth = lw;
  c.beginPath();
  c.rect(x - s * 1.72, y - s * 0.08, s * 3.44, s * 0.92);
  c.fill();
  c.stroke();
  // Battlements
  for (let i = 0; i < 6; i++) {
    const bx = x - s * 1.72 + i * s * 0.585;
    c.fillStyle = '#e3d6bc';
    c.fillRect(bx, y - s * 0.32, s * 0.36, s * 0.26);
    c.strokeRect(bx, y - s * 0.32, s * 0.36, s * 0.26);
  }
  // Gate
  c.fillStyle = 'rgba(74, 48, 22, 0.96)';
  c.beginPath();
  c.moveTo(x - s * 0.32, y + s * 0.84);
  c.lineTo(x - s * 0.32, y + s * 0.3);
  c.quadraticCurveTo(x, y + s * 0.02, x + s * 0.32, y + s * 0.3);
  c.lineTo(x + s * 0.32, y + s * 0.84);
  c.closePath();
  c.fill();

  // Towers
  const towers = [
    { dx: -s * 1.22, h: s * 1.5, w: s * 0.62 },
    { dx: s * 0.72, h: s * 1.72, w: s * 0.7 }
  ];
  towers.forEach(t => {
    const tw = t.w, th = t.h;
    const tx0 = x + t.dx + tw / 2;
    const tyBot = y + s * 0.84;
    // Tower body
    c.fillStyle = '#efe3ca';
    c.lineWidth = lw;
    c.beginPath();
    c.rect(tx0 - tw / 2, tyBot - th, tw, th);
    c.fill();
    c.stroke();
    // Shaded side
    c.fillStyle = 'rgba(80, 60, 30, 0.2)';
    c.fillRect(tx0 + tw * 0.1, tyBot - th, tw * 0.4, th);
    // Conical roof
    c.fillStyle = col.main;
    c.beginPath();
    c.moveTo(tx0 - tw * 0.66, tyBot - th);
    c.lineTo(tx0, tyBot - th - tw * 0.98);
    c.lineTo(tx0 + tw * 0.66, tyBot - th);
    c.closePath();
    c.fill();
    c.stroke();
    c.fillStyle = 'rgba(255, 255, 255, 0.22)';
    c.beginPath();
    c.moveTo(tx0, tyBot - th - tw * 0.98);
    c.lineTo(tx0 - tw * 0.66, tyBot - th);
    c.lineTo(tx0 - tw * 0.2, tyBot - th);
    c.closePath();
    c.fill();
    // Flag
    c.strokeStyle = 'rgba(40, 30, 18, 0.9)';
    c.lineWidth = Math.max(1, s * 0.06);
    c.beginPath();
    c.moveTo(tx0, tyBot - th - tw * 0.98);
    c.lineTo(tx0, tyBot - th - tw * 1.55);
    c.stroke();
    c.fillStyle = col.main;
    c.beginPath();
    c.moveTo(tx0, tyBot - th - tw * 1.55);
    c.lineTo(tx0 + tw * 0.62, tyBot - th - tw * 1.34);
    c.lineTo(tx0, tyBot - th - tw * 1.14);
    c.closePath();
    c.fill();
    // Lit windows
    c.fillStyle = 'rgba(255, 214, 120, 0.92)';
    c.fillRect(tx0 - tw * 0.13, tyBot - th * 0.66, tw * 0.26, th * 0.14);
    c.fillRect(tx0 - tw * 0.13, tyBot - th * 0.36, tw * 0.26, th * 0.14);
  });
  c.restore();
}

function ensureLoop() {
  if (loopRunning) return;
  loopRunning = true;
  perfLast = 0;
  const step = (ts) => {
    if (dirty || needsPulse()) {
      dirty = false;
      render();
      if (typeof ts === 'number') {
        if (perfLast) {
          perfAcc += Math.min(0.2, (ts - perfLast) / 1000);
          perfFrames++;
          if (perfAcc > 1.6) {
            const fps = perfFrames / perfAcc;
            perfAcc = 0;
            perfFrames = 0;
            if (!perfLocked && fps < 34 && QUALITY.level !== 'low') {
              setQuality(QUALITY.level === 'high' ? 'medium' : 'low');
              perfLast = 0;
            } else if (fps >= 34) {
              perfLocked = true;
            }
          }
        }
        perfLast = ts;
      }
    }
    if (dirty || needsPulse()) requestAnimationFrame(step);
    else loopRunning = false;
  };
  requestAnimationFrame(step);
}

function fitMap(cw, ch) {
  if (!geom) return;
  const b = geom.bounds;
  const pad = 20;
  const w = Math.max(0.001, b.maxX - b.minX);
  const h = Math.max(0.001, b.maxY - b.minY);
  T.baseS = Math.min((cw - pad * 2) / w, (ch - pad * 2) / h);
  T.zoom = 1;
  T.panX = cw / 2 - ((b.minX + b.maxX) / 2) * T.baseS;
  T.panY = ch / 2 - ((b.minY + b.maxY) / 2) * T.baseS;
}

function render() {
  if (!canvas || !ctx) return;
  const dpr = Math.min(window.devicePixelRatio || 1, QUALITY.dprCap);
  const cw = canvas.clientWidth;
  const ch = canvas.clientHeight;
  if (!cw || !ch) return;
  const pw = Math.round(cw * dpr);
  const ph = Math.round(ch * dpr);
  if (canvas.width !== pw || canvas.height !== ph) {
    canvas.width = pw;
    canvas.height = ph;
    fitPending = true;
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, cw, ch);
  if (!state || !geom) return;
  if (fitPending) { fitMap(cw, ch); fitPending = false; }

  // Cached painted layers
  if (!terrainLayer) buildTerrainLayer();
  if (!pieceLayer) buildPieceLayer();

  const S = T.baseS * T.zoom;
  if (terrainLayer) {
    ctx.save();
    ctx.translate(T.panX, T.panY);
    ctx.scale(S, S);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = QUALITY.detail ? 'high' : 'low';
    ctx.drawImage(terrainLayer.canvas, terrainLayer.originX, terrainLayer.originY, terrainLayer.worldW, terrainLayer.worldH);
    if (pieceLayer) {
      ctx.drawImage(pieceLayer.canvas, pieceLayer.originX, pieceLayer.originY, pieceLayer.worldW, pieceLayer.worldH);
    }
    ctx.restore();
  }

  const tx = (wx) => wx * S + T.panX;
  const ty = (wy) => wy * S + T.panY;

  // Pulsing spots for the active build mode
  if (needsPulse()) {
    const t = performance.now();
    const pulse = 0.55 + 0.35 * Math.sin(t / 240);
    let spots = [];
    if (buildMode === 'road') spots = validRoadSpots(state, myIdx).map(ek => {
      const e = geom.edges[ek];
      return { x: tx(e.x), y: ty(e.y) };
    });
    else if (buildMode === 'settlement') spots = validSettlementSpots(state, myIdx).map(vk => {
      const v = geom.vertices[vk];
      return { x: tx(v.x), y: ty(v.y) };
    });
    else if (buildMode === 'city') spots = validCitySpots(state, myIdx).map(vk => {
      const v = geom.vertices[vk];
      return { x: tx(v.x), y: ty(v.y) };
    });
    spots.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, Math.max(7, S * 0.2), 0, Math.PI * 2);
      ctx.fillStyle = `rgba(253, 230, 138, ${0.28 * pulse})`;
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = `rgba(253, 230, 138, ${0.5 + 0.45 * pulse})`;
      ctx.stroke();
    });
  }
}

// ---------------------------------------------------------------------------
// 10. Map interaction (tap, drag pan, pinch / wheel zoom)
// ---------------------------------------------------------------------------
const pointers = new Map();
let dragMoved = false;
let lastPX = 0;
let lastPY = 0;
let pinchDist = 0;
let pinchZoomStart = 1;

function zoomAt(factor, cx, cy) {
  const newZoom = Math.min(2.6, Math.max(0.55, T.zoom * factor));
  const k = newZoom / T.zoom;
  T.panX = cx - (cx - T.panX) * k;
  T.panY = cy - (cy - T.panY) * k;
  T.zoom = newZoom;
  requestRender();
}

function pointerDist() {
  const arr = [...pointers.values()];
  return Math.hypot(arr[0].x - arr[1].x, arr[0].y - arr[1].y);
}

function pointerMid() {
  const arr = [...pointers.values()];
  const rect = canvas.getBoundingClientRect();
  return {
    x: (arr[0].x + arr[1].x) / 2 - rect.left,
    y: (arr[0].y + arr[1].y) / 2 - rect.top
  };
}

function setupCanvasInput() {
  canvas.addEventListener('pointerdown', (e) => {
    try { canvas.setPointerCapture(e.pointerId); } catch (err) {}
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.size === 1) {
      dragMoved = false;
      lastPX = e.clientX;
      lastPY = e.clientY;
    } else if (pointers.size === 2) {
      pinchDist = pointerDist();
      pinchZoomStart = T.zoom;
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
        const target = Math.min(2.6, Math.max(0.55, pinchZoomStart * (d / pinchDist)));
        zoomAt(target / T.zoom, mid.x, mid.y);
      }
      return;
    }
    if (pointers.size === 1) {
      const dx = e.clientX - lastPX;
      const dy = e.clientY - lastPY;
      if (!dragMoved && Math.hypot(e.clientX - lastPX, e.clientY - lastPY) > 6) dragMoved = true;
      if (dragMoved) {
        T.panX += e.clientX - lastPX;
        T.panY += e.clientY - lastPY;
        requestRender();
      }
      lastPX = e.clientX;
      lastPY = e.clientY;
    }
  });

  const endPointer = (e) => {
    const wasSingle = pointers.size === 1;
    pointers.delete(e.pointerId);
    if (pointers.size === 0 && !dragMoved && wasSingle && e.type === 'pointerup') {
      const rect = canvas.getBoundingClientRect();
      handleTap(e.clientX - rect.left, e.clientY - rect.top);
    }
    if (pointers.size === 0) dragMoved = false;
  };
  canvas.addEventListener('pointerup', endPointer);
  canvas.addEventListener('pointercancel', endPointer);

  canvas.addEventListener('wheel', (e) => {
    e.preventDefault();
    const rect = canvas.getBoundingClientRect();
    zoomAt(e.deltaY < 0 ? 1.12 : 1 / 1.12, e.clientX - rect.left, e.clientY - rect.top);
  }, { passive: false });
}

function handleTap(sx, sy) {
  if (!state || !geom) return;
  if (!(buildMode && isMyTurnNow() && state.phase === 'action')) return;
  const S = T.baseS * T.zoom;
  const tx = (wx) => wx * S + T.panX;
  const ty = (wy) => wy * S + T.panY;
  const threshold = Math.max(26, S * 0.42);
  let best = null;
  let bestD = Infinity;

  if (buildMode === 'road') {
    validRoadSpots(state, myIdx).forEach(ek => {
      const e = geom.edges[ek];
      const d = Math.hypot(tx(e.x) - sx, ty(e.y) - sy);
      if (d < bestD) { bestD = d; best = ek; }
    });
  } else if (buildMode === 'settlement' || buildMode === 'city') {
    const spots = buildMode === 'settlement' ? validSettlementSpots(state, myIdx) : validCitySpots(state, myIdx);
    spots.forEach(vk => {
      const v = geom.vertices[vk];
      const d = Math.hypot(tx(v.x) - sx, ty(v.y) - sy);
      if (d < bestD) { bestD = d; best = vk; }
    });
  }
  if (best && bestD <= threshold) {
    const kind = buildMode;
    buildMode = null;
    sendAction({ type: 'build', kind, target: best });
    updateControls();
    requestRender();
  }
}

// ---------------------------------------------------------------------------
// 11. UI rendering
// ---------------------------------------------------------------------------
function renderAll() {
  renderPlayers();
  renderResources();
  renderLog();
  updateControls();
  renderDice();
}

function renderPlayers() {
  const panel = $('playersPanel');
  if (!panel || !state) return;
  panel.innerHTML = '';
  state.players.forEach((p, i) => {
    const col = SEAT_COLORS[i % SEAT_COLORS.length];
    const vp = getVP(state, i);
    let houses = 0, cities = 0, roads = 0;
    for (const vk in state.buildings) {
      if (state.buildings[vk].owner === i) {
        if (state.buildings[vk].type === 'city') cities++; else houses++;
      }
    }
    for (const ek in state.roads) if (state.roads[ek] === i) roads++;
    const row = document.createElement('div');
    row.className = 'civ-player-row' + (state.current === i && state.winner < 0 ? ' active' : '') + (i === myIdx ? ' me' : '');
    row.innerHTML = `
      <span class="civ-player-dot" style="background:${col.main};color:${col.main};"></span>
      <span class="civ-player-name">${escapeHtml(p.name)}${p.isBot ? ' 🤖' : ''}${state.longestHolder === i ? ' 🛣️' : ''}</span>
      <span class="civ-player-icon">🏠${houses} 🏰${cities} 🗿${p.wonders || 0}</span>
      <span class="civ-player-vp">${vp}/${WIN_VP}</span>
    `;
    panel.appendChild(row);
  });
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function renderResources() {
  const bar = $('resBar');
  if (!bar || !state) return;
  const me = state.players[myIdx];
  bar.innerHTML = '';
  RESOURCES.forEach(r => {
    const chip = document.createElement('div');
    chip.className = 'civ-res-chip';
    chip.innerHTML = `<span>${RES_META[r].icon}</span>${me ? (me.resources[r] || 0) : 0}<small>${RES_META[r].name}</small>`;
    bar.appendChild(chip);
  });
}

function renderLog() {
  const list = $('logList');
  if (!list || !state) return;
  const entries = state.log.slice(-7).reverse();
  list.innerHTML = entries.map(e => `<div>${escapeHtml(e)}</div>`).join('');
}

function renderDice() {
  const box = $('diceBox');
  if (!box) return;
  if (!state || !state.dice) { box.innerHTML = ''; return; }
  box.innerHTML = state.dice.map(n => `<div class="civ-die">${n}</div>`).join('');
}

function updateControls() {
  if (!state) return;
  const me = state.players[myIdx];
  const myTurn = isMyTurnNow();
  const canAct = myTurn && state.phase === 'action';
  const isRoll = myTurn && state.phase === 'roll';

  $('rollBtn').disabled = !isRoll;
  $('endTurnBtn').disabled = !canAct;
  $('tradeBtn').disabled = !canAct || !me || !RESOURCES.some(r => (me.resources[r] || 0) >= 3);

  const bindBuild = (id, kind) => {
    const btn = $(id);
    const affordable = canAct && me && canAfford(me, COSTS[kind]);
    btn.disabled = !affordable;
    btn.classList.toggle('active', buildMode === kind && affordable);
  };
  bindBuild('buildRoadBtn', 'road');
  bindBuild('buildSettlementBtn', 'settlement');
  bindBuild('buildCityBtn', 'city');
  bindBuild('buildWonderBtn', 'wonder');

  if (buildMode && !(canAct && me && canAfford(me, COSTS[buildMode]))) buildMode = null;

  const hint = $('buildHint');
  if (hint) {
    if (buildMode && canAct) {
      const label = { road: 'a road on a glowing edge', settlement: 'a settlement on a glowing spot', city: 'a city on one of your settlements' }[buildMode];
      hint.textContent = `Tap ${label}`;
      hint.style.display = 'block';
    } else {
      hint.style.display = 'none';
    }
  }

  const pill = $('turnPill');
  if (pill) {
    const cur = state.players[state.current];
    if (state.winner >= 0) {
      pill.textContent = `👑 ${state.players[state.winner].name} won`;
      pill.classList.remove('wait');
    } else if (myTurn) {
      pill.textContent = state.phase === 'roll' ? 'Your turn — roll the dice' : 'Your turn — govern your empire';
      pill.classList.remove('wait');
    } else {
      pill.textContent = `${cur.name}${cur.isBot ? ' (AI)' : ''} is thinking…`;
      pill.classList.add('wait');
    }
  }
}

function showVictory() {
  victoryShown = true;
  if (state && state.winner >= 0 && state.winner === myIdx) playSfx('win');
  const winner = state.players[state.winner];
  $('victoryTitle').textContent = `👑 ${winner.name} Rules the Age!`;
  $('victorySubtitle').textContent = state.winner === myIdx
    ? `You reached ${WIN_VP} Victory Points. Glory to your empire!`
    : `${winner.name} reached ${WIN_VP} Victory Points first.`;
  const rows = $('victoryRows');
  rows.innerHTML = '';
  const sorted = state.players.slice().sort((a, b) => getVP(state, b.index) - getVP(state, a.index));
  sorted.forEach((p, rank) => {
    const col = SEAT_COLORS[p.index % SEAT_COLORS.length];
    const row = document.createElement('div');
    row.className = 'civ-victory-row' + (p.index === state.winner ? ' win' : '');
    row.innerHTML = `
      <span style="width:12px;height:12px;border-radius:50%;background:${col.main};display:inline-block;"></span>
      <span style="flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${rank === 0 ? '👑' : '#' + (rank + 1)} ${escapeHtml(p.name)}</span>
      <span style="color:#fde68a;">${getVP(state, p.index)} VP</span>
    `;
    rows.appendChild(row);
  });
  $('victoryModal').style.display = 'flex';
}

// ---------------------------------------------------------------------------
// 12. Modals + lobby wiring
// ---------------------------------------------------------------------------
function switchLobbyTab(tab) {
  const map = { solo: ['viewSolo', 'tabSolo'], host: ['viewHost', 'tabHost'], join: ['viewJoin', 'tabJoin'] };
  Object.keys(map).forEach(k => {
    $(map[k][0]).style.display = k === tab ? 'block' : 'none';
    $(map[k][1]).classList.toggle('active', k === tab);
  });
}

function openTradeModal() {
  if (!state || !isMyTurnNow() || state.phase !== 'action') return;
  tradeSel = { give: null, get: null };
  renderTradePickers();
  $('tradeModal').style.display = 'flex';
}

function renderTradePickers() {
  const me = state.players[myIdx];
  const giveGrid = $('tradeGiveGrid');
  const getGrid = $('tradeGetGrid');
  const build = (grid, key, available) => {
    grid.innerHTML = '';
    RESOURCES.forEach(r => {
      const btn = document.createElement('button');
      btn.className = 'civ-trade-pick' + (tradeSel[key] === r ? ' sel' : '');
      btn.innerHTML = `<span>${RES_META[r].icon}</span>${key === 'give' ? (me.resources[r] || 0) : escapeHtml(RES_META[r].name)}`;
      btn.disabled = !available(r);
      btn.style.opacity = btn.disabled ? '0.4' : '1';
      btn.onclick = () => {
        if (btn.disabled) return;
        tradeSel[key] = r;
        if (key === 'give' && tradeSel.get === r) tradeSel.get = null;
        renderTradePickers();
      };
      grid.appendChild(btn);
    });
  };
  build(giveGrid, 'give', (r) => (me.resources[r] || 0) >= 3);
  build(getGrid, 'get', (r) => r !== tradeSel.give);
}

function wireUI() {
  $('tabSolo').onclick = () => switchLobbyTab('solo');
  $('tabHost').onclick = () => switchLobbyTab('host');
  $('tabJoin').onclick = () => switchLobbyTab('join');

  $('startSoloBtn').onclick = () => startSolo(parseInt($('soloSeats').value, 10));

  $('hostRoomBtn').onclick = () => {
    hostSeatCount = parseInt($('hostSeats').value, 10);
    const name = getMyName();
    const code = $('hostRoomCode').value.trim();
    ensurePeer(hostSeatCount);
    peerEngine.myName = name;
    const generated = peerEngine.initHost(code);
    $('hostWaitingArea').style.display = 'block';
    $('shareLinkInput').value = `${window.location.origin}${window.location.pathname}?room=${generated}`;
    $('hostStatusText').textContent = `Room code: ${String(generated).toUpperCase()}`;
    updateWaitingCount();
  };

  $('startMatchBtn').onclick = hostStartMatch;

  $('joinRoomBtn').onclick = () => {
    const code = $('joinRoomCode').value.trim();
    const name = getMyName();
    if (!code) { setStatusLine('joinStatusText', 'Enter a room code first.'); return; }
    ensurePeer(4);
    peerEngine.initJoin(code, name);
    setStatusLine('joinStatusText', `Joining ${code.toUpperCase()}…`);
  };

  $('hostSeats').onchange = () => {
    hostSeatCount = parseInt($('hostSeats').value, 10);
    updateWaitingCount();
  };

  // Trade
  $('tradeBtn').onclick = openTradeModal;
  $('closeTradeBtn').onclick = () => { $('tradeModal').style.display = 'none'; };
  $('confirmTradeBtn').onclick = () => {
    if (!tradeSel.give || !tradeSel.get) { toast('Pick a good to give and one to receive.'); return; }
    sendAction({ type: 'trade', give: tradeSel.give, get: tradeSel.get });
    $('tradeModal').style.display = 'none';
  };

  // Actions
  $('rollBtn').onclick = () => { buildMode = null; sendAction({ type: 'roll' }); };
  $('endTurnBtn').onclick = () => { buildMode = null; sendAction({ type: 'endTurn' }); };
  $('buildRoadBtn').onclick = () => toggleBuildMode('road');
  $('buildSettlementBtn').onclick = () => toggleBuildMode('settlement');
  $('buildCityBtn').onclick = () => toggleBuildMode('city');
  $('buildWonderBtn').onclick = () => {
    if (!state || !isMyTurnNow() || state.phase !== 'action') return;
    const me = state.players[myIdx];
    if (!canAfford(me, COSTS.wonder)) return;
    buildMode = null;
    sendAction({ type: 'build', kind: 'wonder' });
  };

  // Map tools
  $('zoomInBtn').onclick = () => zoomAt(1.2, canvas.clientWidth / 2, canvas.clientHeight / 2);
  $('zoomOutBtn').onclick = () => zoomAt(1 / 1.2, canvas.clientWidth / 2, canvas.clientHeight / 2);
  $('fitBtn').onclick = () => { fitPending = true; requestRender(); };

  // Victory
  $('playAgainBtn').onclick = () => {
    $('victoryModal').style.display = 'none';
    if (state && state.mode === 'solo') startSolo(lastConfig.seats);
    else window.location.reload();
  };

  // Resize
  window.addEventListener('resize', () => { fitPending = true; requestRender(); });
}

function toggleBuildMode(kind) {
  if (!state || !isMyTurnNow() || state.phase !== 'action') return;
  const me = state.players[myIdx];
  if (!canAfford(me, COSTS[kind])) return;
  if (buildMode === kind) {
    buildMode = null;
  } else {
    if (kind === 'settlement' && !validSettlementSpots(state, myIdx).length) { toast('No open spot next to your roads.'); return; }
    if (kind === 'city' && !validCitySpots(state, myIdx).length) { toast('You have no settlement to upgrade.'); return; }
    if (kind === 'road' && !validRoadSpots(state, myIdx).length) { toast('No open road edge near your empire.'); return; }
    buildMode = kind;
  }
  updateControls();
  requestRender();
}

// ---------------------------------------------------------------------------
// 13. Init
// ---------------------------------------------------------------------------
function init() {
  canvas = $('mapCanvas');
  ctx = canvas.getContext('2d');
  detectInitialQuality();
  setupCanvasInput();
  wireUI();

  // Auto-fill room code from ?room= link
  const params = new URLSearchParams(window.location.search);
  const roomCode = params.get('room');
  if (roomCode) {
    switchLobbyTab('join');
    $('joinRoomCode').value = roomCode.slice(0, 12);
  }

  updateControls();
  requestRender();
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();
