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
const LOW_FX = window.matchMedia('(max-width: 700px)').matches ||
  (/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent) && (navigator.hardwareConcurrency || 8) <= 4);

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

function ensureLoop() {
  if (loopRunning) return;
  loopRunning = true;
  const step = () => {
    if (dirty || needsPulse()) {
      dirty = false;
      render();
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
  const dpr = Math.min(window.devicePixelRatio || 1, LOW_FX ? 1.5 : 2);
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

  const S = T.baseS * T.zoom;
  const tx = (wx) => wx * S + T.panX;
  const ty = (wy) => wy * S + T.panY;

  // Subtle sea rings
  ctx.save();
  ctx.strokeStyle = 'rgba(125, 211, 252, 0.05)';
  ctx.lineWidth = 1;
  for (let r = 1; r <= 3; r++) {
    ctx.beginPath();
    ctx.arc(tx(0), ty(0), S * (2.6 + r * 1.1), 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();

  // Hex tiles
  state.hexes.forEach((h, i) => {
    const corners = geom.hexCorners[i].map(k => geom.vertices[k]);
    const c = hexCenter(h.q, h.r);
    const cx = tx(c.x);
    const cy = ty(c.y);
    const t = TERRAINS[h.terrain];

    ctx.beginPath();
    corners.forEach((p, j) => {
      const x = tx(p.x);
      const y = ty(p.y);
      if (j === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.closePath();
    const g = ctx.createLinearGradient(cx, cy - S, cx, cy + S);
    g.addColorStop(0, t.light);
    g.addColorStop(1, t.dark);
    ctx.fillStyle = g;
    ctx.fill();
    ctx.lineWidth = Math.max(1.4, S * 0.045);
    ctx.strokeStyle = 'rgba(4, 10, 18, 0.8)';
    ctx.stroke();

    // Inner bevel highlight
    ctx.save();
    ctx.clip();
    const bevel = ctx.createLinearGradient(cx, cy - S, cx, cy);
    bevel.addColorStop(0, 'rgba(255,255,255,0.22)');
    bevel.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = bevel;
    ctx.fillRect(cx - S * 1.2, cy - S * 1.2, S * 2.4, S * 1.2);
    ctx.restore();

    // Terrain glyph
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `${Math.round(S * 0.4)}px "Segoe UI Emoji", "Apple Color Emoji", sans-serif`;
    ctx.globalAlpha = 0.95;
    ctx.fillText(t.icon, cx, cy - S * 0.3);
    ctx.restore();

    // Number token
    if (h.num) {
      const r = S * 0.29;
      const ny = cy + S * 0.3;
      ctx.beginPath();
      ctx.arc(cx, ny, r, 0, Math.PI * 2);
      ctx.fillStyle = '#f6ecd4';
      ctx.fill();
      ctx.lineWidth = Math.max(1.2, S * 0.03);
      ctx.strokeStyle = 'rgba(60, 32, 8, 0.65)';
      ctx.stroke();
      const hot = h.num === 6 || h.num === 8;
      ctx.fillStyle = hot ? '#b91c1c' : '#3b2410';
      ctx.font = `800 ${Math.round(S * 0.27)}px system-ui, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(String(h.num), cx, ny - S * 0.02);
      // Pips
      const pips = 6 - Math.abs(7 - h.num);
      const pw2 = S * 0.045;
      const gap = pw2 * 2.1;
      const startX = cx - (pips - 1) * gap / 2;
      ctx.fillStyle = hot ? 'rgba(185, 28, 28, 0.75)' : 'rgba(59, 36, 16, 0.6)';
      for (let k = 0; k < pips; k++) {
        ctx.beginPath();
        ctx.arc(startX + k * gap, ny + r * 0.58, Math.max(1, pw2 * 0.85), 0, Math.PI * 2);
        ctx.fill();
      }
    }
  });

  // roads
  Object.keys(state.roads).forEach(ek => {
    const e = geom.edges[ek];
    if (!e) return;
    const col = SEAT_COLORS[state.roads[ek] % SEAT_COLORS.length];
    const ax = tx(geom.vertices[e.a].x);
    const ay = ty(geom.vertices[e.a].y);
    const bx = tx(geom.vertices[e.b].x);
    const by = ty(geom.vertices[e.b].y);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(ax, ay);
    ctx.lineTo(bx, by);
    ctx.strokeStyle = 'rgba(2, 6, 23, 0.85)';
    ctx.lineWidth = S * 0.16 + Math.max(2, S * 0.04);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(ax, ay);
    ctx.lineTo(bx, by);
    ctx.strokeStyle = col.main;
    ctx.lineWidth = S * 0.145;
    ctx.stroke();
  });

  // buildings
  Object.keys(state.buildings).forEach(vk => {
    const b = state.buildings[vk];
    const v = geom.vertices[vk];
    if (!v) return;
    const col = SEAT_COLORS[b.owner % SEAT_COLORS.length];
    const x = tx(v.x);
    const y = ty(v.y);
    if (b.type === 'city') drawCity(x, y, S * 0.3, col);
    else drawHouse(x, y, S * 0.23, col);
  });

  // build highlights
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

function drawHouse(x, y, s, col) {
  ctx.save();
  ctx.translate(x, y);
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(-s * 0.85, s * 0.75);
  ctx.lineTo(-s * 0.85, -s * 0.05);
  ctx.lineTo(0, -s * 0.95);
  ctx.lineTo(s * 0.85, -s * 0.05);
  ctx.lineTo(s * 0.85, s * 0.75);
  ctx.closePath();
  ctx.fillStyle = col.main;
  ctx.fill();
  ctx.lineWidth = Math.max(1.5, s * 0.22);
  ctx.strokeStyle = 'rgba(2, 6, 23, 0.9)';
  ctx.stroke();
  // Roof shine
  ctx.beginPath();
  ctx.moveTo(-s * 0.7, -s * 0.02);
  ctx.lineTo(0, -s * 0.8);
  ctx.lineTo(s * 0.7, -s * 0.02);
  ctx.closePath();
  ctx.fillStyle = 'rgba(255,255,255,0.32)';
  ctx.fill();
  // Door
  ctx.fillStyle = 'rgba(2, 6, 23, 0.55)';
  ctx.fillRect(-s * 0.18, s * 0.2, s * 0.36, s * 0.55);
  ctx.restore();
}

function drawCity(x, y, s, col) {
  ctx.save();
  ctx.translate(x, y);
  ctx.lineJoin = 'round';
  const w = s * 1.15;
  const h = s * 0.85;
  ctx.beginPath();
  ctx.moveTo(-w, h);
  ctx.lineTo(-w, -h * 0.55);
  ctx.lineTo(-w * 0.55, -h * 0.55);
  ctx.lineTo(-w * 0.55, -h);
  ctx.lineTo(-w * 0.1, -h);
  ctx.lineTo(-w * 0.1, -h * 0.55);
  ctx.lineTo(w * 0.1, -h * 0.55);
  ctx.lineTo(w * 0.1, -h * 1.15);
  ctx.lineTo(w * 0.55, -h * 1.15);
  ctx.lineTo(w * 0.55, -h * 0.55);
  ctx.lineTo(w, -h * 0.55);
  ctx.lineTo(w, h);
  ctx.closePath();
  ctx.fillStyle = col.main;
  ctx.fill();
  ctx.lineWidth = Math.max(1.6, s * 0.2);
  ctx.strokeStyle = 'rgba(2, 6, 23, 0.92)';
  ctx.stroke();
  // Central tower window shine
  ctx.fillStyle = 'rgba(253, 230, 138, 0.85)';
  ctx.fillRect(-w * 0.08, -h * 0.45, w * 0.38, h * 0.32);
  // Gate
  ctx.fillStyle = 'rgba(2, 6, 23, 0.6)';
  ctx.beginPath();
  ctx.moveTo(-w * 0.2, h);
  ctx.lineTo(-w * 0.2, h * 0.25);
  ctx.quadraticCurveTo(0, h * 0.02, w * 0.2, h * 0.25);
  ctx.lineTo(w * 0.2, h);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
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
