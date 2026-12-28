// Real Haversine Distance
function calculateHaversineDistance(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = 
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(R * c);
}

// 20 Strategic US States and Capital / Major Hub Cities
// label: [anchor, dx, dy] places the city name box on the board.
const US_CITIES = [
  // West Coast
  { id: 'seattle', name: 'Seattle', state: 'WA', lat: 47.6062, lng: -122.3321, hasAirport: true, label: ['start', 14, 6] },
  { id: 'sanfrancisco', name: 'San Francisco', state: 'CA', lat: 37.7749, lng: -122.4194, hasAirport: true, label: ['start', 14, 14] },
  { id: 'losangeles', name: 'Los Angeles', state: 'CA', lat: 34.0522, lng: -118.2437, hasAirport: true, label: ['middle', -26, 34] },

  // Mountain / Southwest
  { id: 'lasvegas', name: 'Las Vegas', state: 'NV', lat: 36.1699, lng: -115.1398, hasAirport: true, label: ['start', 14, 6] },
  { id: 'phoenix', name: 'Phoenix', state: 'AZ', lat: 33.4484, lng: -112.0740, hasAirport: false, label: ['middle', 0, 34] },
  { id: 'saltlake', name: 'Salt Lake City', state: 'UT', lat: 40.7608, lng: -111.8910, hasAirport: false, label: ['start', 8, -18] },
  { id: 'denver', name: 'Denver', state: 'CO', lat: 39.7392, lng: -104.9903, hasAirport: true, label: ['middle', 0, 30] },

  // Midwest & Plains
  { id: 'minneapolis', name: 'Minneapolis', state: 'MN', lat: 44.9778, lng: -93.2650, hasAirport: true, label: ['middle', 0, -22] },
  { id: 'kansascity', name: 'Kansas City', state: 'MO', lat: 39.0997, lng: -94.5786, hasAirport: false, label: ['start', 14, 20] },
  { id: 'chicago', name: 'Chicago', state: 'IL', lat: 41.8781, lng: -87.6298, hasAirport: true, label: ['end', -14, 22] },
  { id: 'detroit', name: 'Detroit', state: 'MI', lat: 42.3314, lng: -83.0458, hasAirport: false, label: ['middle', 0, 36] },

  // South
  { id: 'dallas', name: 'Dallas', state: 'TX', lat: 32.7767, lng: -96.7970, hasAirport: true, label: ['end', -14, 26] },
  { id: 'houston', name: 'Houston', state: 'TX', lat: 29.7604, lng: -95.3698, hasAirport: true, label: ['end', -15, 4] },
  { id: 'neworleans', name: 'New Orleans', state: 'LA', lat: 29.9511, lng: -90.0715, hasAirport: false, label: ['middle', 0, 40] },
  { id: 'nashville', name: 'Nashville', state: 'TN', lat: 36.1627, lng: -86.7816, hasAirport: false, label: ['end', -15, 6] },
  { id: 'atlanta', name: 'Atlanta', state: 'GA', lat: 33.7490, lng: -84.3880, hasAirport: true, label: ['end', -14, 34] },
  { id: 'miami', name: 'Miami', state: 'FL', lat: 25.7617, lng: -80.1918, hasAirport: true, label: ['start', 16, 6] },

  // East Coast
  { id: 'washington', name: 'Washington D.C.', short: 'Washington', state: 'DC', lat: 38.9072, lng: -77.0369, hasAirport: true, label: ['end', -15, 6] },
  { id: 'newyork', name: 'New York City', short: 'New York', state: 'NY', lat: 40.7128, lng: -74.0060, hasAirport: true, label: ['start', 16, 12] },
  { id: 'boston', name: 'Boston', state: 'MA', lat: 42.3601, lng: -71.0589, hasAirport: false, label: ['end', 0, -28] }
];

// All distinct US states represented in the game
const TOTAL_GAME_STATES = Array.from(new Set(US_CITIES.map(c => c.state)));

// America Transit Routes
// Supports: 'train', 'road', 'flight'
const US_ROUTES = [
  // West Coast Corridor
  { id: 'r_sea_sf', from: 'seattle', to: 'sanfrancisco', cost: 2, modes: ['train', 'road'], offset: 0 },
  { id: 'r_sf_la', from: 'sanfrancisco', to: 'losangeles', cost: 1, modes: ['road', 'train'], offset: 0 },
  { id: 'r_la_lv', from: 'losangeles', to: 'lasvegas', cost: 1, modes: ['road'], offset: 0 },
  { id: 'r_la_phx', from: 'losangeles', to: 'phoenix', cost: 1, modes: ['road', 'train'], offset: 0 },

  // Mountain & Southwest
  { id: 'r_sea_slc', from: 'seattle', to: 'saltlake', cost: 2, modes: ['train'], offset: 0 },
  { id: 'r_sf_slc', from: 'sanfrancisco', to: 'saltlake', cost: 2, modes: ['train', 'road'], offset: 0 },
  { id: 'r_lv_slc', from: 'lasvegas', to: 'saltlake', cost: 1, modes: ['road'], offset: 0 },
  { id: 'r_slc_den', from: 'saltlake', to: 'denver', cost: 2, modes: ['train', 'road'], offset: 0 },
  { id: 'r_phx_den', from: 'phoenix', to: 'denver', cost: 2, modes: ['road'], offset: 0 },
  { id: 'r_phx_dal', from: 'phoenix', to: 'dallas', cost: 3, modes: ['road', 'train'], offset: 0 },

  // Midwest Corridors
  { id: 'r_den_kc', from: 'denver', to: 'kansascity', cost: 2, modes: ['train', 'road'], offset: 0 },
  { id: 'r_den_min', from: 'denver', to: 'minneapolis', cost: 3, modes: ['train'], offset: 0 },
  { id: 'r_min_chi', from: 'minneapolis', to: 'chicago', cost: 2, modes: ['train', 'road'], offset: 0 },
  { id: 'r_kc_chi', from: 'kansascity', to: 'chicago', cost: 2, modes: ['train', 'road'], offset: 0 },
  { id: 'r_kc_dal', from: 'kansascity', to: 'dallas', cost: 2, modes: ['train', 'road'], offset: 0 },
  { id: 'r_chi_det', from: 'chicago', to: 'detroit', cost: 1, modes: ['train', 'road'], offset: 0 },

  // South & Texas
  { id: 'r_dal_hou', from: 'dallas', to: 'houston', cost: 1, modes: ['road', 'train'], offset: 0 },
  { id: 'r_hou_no', from: 'houston', to: 'neworleans', cost: 1, modes: ['road', 'train'], offset: 0 },
  { id: 'r_no_atl', from: 'neworleans', to: 'atlanta', cost: 2, modes: ['road', 'train'], offset: 0 },
  { id: 'r_dal_atl', from: 'dallas', to: 'atlanta', cost: 2, modes: ['train', 'road'], offset: 0 },
  { id: 'r_atl_mia', from: 'atlanta', to: 'miami', cost: 2, modes: ['train', 'road'], offset: 0 },
  { id: 'r_no_mia', from: 'neworleans', to: 'miami', cost: 3, modes: ['road'], offset: 0 },

  // East Coast & Rust Belt
  { id: 'r_det_ny', from: 'detroit', to: 'newyork', cost: 2, modes: ['train', 'road'], offset: 0 },
  { id: 'r_chi_nash', from: 'chicago', to: 'nashville', cost: 2, modes: ['road', 'train'], offset: 0 },
  { id: 'r_nash_atl', from: 'nashville', to: 'atlanta', cost: 1, modes: ['road'], offset: 0 },
  { id: 'r_atl_dc', from: 'atlanta', to: 'washington', cost: 2, modes: ['train', 'road'], offset: 0 },
  { id: 'r_dc_ny', from: 'washington', to: 'newyork', cost: 1, modes: ['train', 'road'], offset: 0 },
  { id: 'r_ny_bos', from: 'newyork', to: 'boston', cost: 1, modes: ['train', 'road'], offset: 0 },

  // Direct Transcontinental Air-Corridors between Major Airport Hubs!
  { id: 'r_air_sea_chi', from: 'seattle', to: 'chicago', cost: 3, modes: ['flight'], offset: 15 },
  { id: 'r_air_la_chi', from: 'losangeles', to: 'chicago', cost: 3, modes: ['flight'], offset: 15 },
  { id: 'r_air_la_ny', from: 'losangeles', to: 'newyork', cost: 4, modes: ['flight'], offset: 25 },
  { id: 'r_air_sf_ny', from: 'sanfrancisco', to: 'newyork', cost: 4, modes: ['flight'], offset: 25 },
  { id: 'r_air_chi_ny', from: 'chicago', to: 'newyork', cost: 2, modes: ['flight'], offset: 15 },
  { id: 'r_air_dal_ny', from: 'dallas', to: 'newyork', cost: 3, modes: ['flight'], offset: 15 },
  { id: 'r_air_atl_mia', from: 'atlanta', to: 'miami', cost: 2, modes: ['flight'], offset: 15 },
  { id: 'r_air_den_atl', from: 'denver', to: 'atlanta', cost: 3, modes: ['flight'], offset: 15 }
];

// Coast to Coast US Missions & Regional Expansions (Expanded to 12 Diverse Quests!)
const MISSIONS_POOL = [
  // Mega Coast-to-Coast Transcontinentals (20-25 pts)
  { id: 'm1', name: 'Transcontinental Express', from: 'seattle', to: 'newyork', pts: 24, desc: 'Connect Seattle (WA) to New York (NY)' },
  { id: 'm2', name: 'Historic Route 66', from: 'losangeles', to: 'chicago', pts: 18, desc: 'Connect Los Angeles (CA) to Chicago (IL)' },
  { id: 'm3', name: 'Sunshine Route', from: 'miami', to: 'sanfrancisco', pts: 25, desc: 'Connect Miami (FL) to San Francisco (CA)' },
  { id: 'm4', name: 'Lone Star Capitol Run', from: 'dallas', to: 'washington', pts: 18, desc: 'Connect Dallas (TX) to Washington D.C.' },
  { id: 'm5', name: 'Rocky Mountain Flyway', from: 'denver', to: 'boston', pts: 20, desc: 'Connect Denver (CO) to Boston (MA)' },
  { id: 'm6', name: 'Pacific Cascades & Coast', from: 'seattle', to: 'losangeles', pts: 14, desc: 'Connect Seattle (WA) to Los Angeles (CA)' },

  // New High-Stakes Regional & Diagonal Quests
  { id: 'm7', name: 'Great Lakes to Gulf', from: 'chicago', to: 'neworleans', pts: 16, desc: 'Connect Chicago (IL) to New Orleans (LA)' },
  { id: 'm8', name: 'Atlantic Seaboard Line', from: 'boston', to: 'miami', pts: 20, desc: 'Connect Boston (MA) to Miami (FL)' },
  { id: 'm9', name: 'Northern Border Pioneer', from: 'seattle', to: 'minneapolis', pts: 18, desc: 'Connect Seattle (WA) to Minneapolis (MN)' },
  { id: 'm10', name: 'Southwest Desert Express', from: 'sanfrancisco', to: 'houston', pts: 22, desc: 'Connect San Francisco (CA) to Houston (TX)' },
  { id: 'm11', name: 'Midwest Motor Corridor', from: 'detroit', to: 'dallas', pts: 16, desc: 'Connect Detroit (MI) to Dallas (TX)' },
  { id: 'm12', name: 'Heartland Connection', from: 'minneapolis', to: 'atlanta', pts: 16, desc: 'Connect Minneapolis (MN) to Atlanta (GA)' }
];

// Game State
let state = {
  mode: 'ai',
  isHost: true,
  myNum: 1,
  currentTurn: 1,
  p1Name: 'Player 1',
  p2Name: 'AI Conductor',
  p1Color: '#38bdf8', // Team Blue
  p2Color: '#f43f5e', // Team Red
  p1Score: 0,
  p2Score: 0,
  p1TotalKm: 0,
  p2TotalKm: 0,
  p1StatesCount: 0,
  p2StatesCount: 0,
  p1Routes: [],
  p2Routes: [],
  claimed: {}, // routeId -> { player: 1|2, usedMode: 'train'|'road'|'flight'|'joker' }
  p1Tickets: { train: 3, road: 3, flight: 2, joker: 1 },
  p2Tickets: { train: 3, road: 3, flight: 2, joker: 1 },
  activeMissions: [], // Shared public quest board
  completedLog: [],
  gameOver: false
};

// ---------------------------------------------------------------------------
// Flat board map: a custom SVG of the USA drawn for this game.
// No map tiles, no pan or zoom by accident. The whole board fits the screen.
// ---------------------------------------------------------------------------
const US_MAP = window.US_MAP_DATA || null;
const BOARD_W = US_MAP ? US_MAP.width : 1000;
const BOARD_H = US_MAP ? US_MAP.height : 620;
const SVG_NS = 'http://www.w3.org/2000/svg';

const MODE_INFO = {
  train: { color: '#34d399', icon: '🚂', label: 'Train' },
  road: { color: '#fbbf24', icon: '🚗', label: 'Road' },
  flight: { color: '#c084fc', icon: '✈️', label: 'Flight' }
};

// Board placement per route:
// straight route = [t], flight route = [side, curve, t].
// t is where the mode icon badge sits on the route (0 = start city, 1 = end city).
const ROUTE_LAYOUT = {
  r_sea_sf: [0.50], r_sf_la: [0.58], r_la_lv: [0.50], r_la_phx: [0.62],
  r_sea_slc: [0.52], r_sf_slc: [0.64], r_lv_slc: [0.36], r_slc_den: [0.54],
  r_phx_den: [0.62], r_phx_dal: [0.44], r_den_kc: [0.58], r_den_min: [0.60],
  r_min_chi: [0.46], r_kc_chi: [0.36], r_kc_dal: [0.60], r_chi_det: [0.64],
  r_dal_hou: [0.50], r_hou_no: [0.64], r_no_atl: [0.36], r_dal_atl: [0.36],
  r_atl_mia: [0.54], r_no_mia: [0.54], r_det_ny: [0.58], r_chi_nash: [0.36],
  r_nash_atl: [0.50], r_atl_dc: [0.44], r_dc_ny: [0.50], r_ny_bos: [0.54],
  r_air_sea_chi: [-1, 0.28, 0.43], r_air_la_chi: [1, 0.28, 0.52],
  r_air_la_ny: [1, 0.28, 0.43], r_air_sf_ny: [-1, 0.28, 0.40],
  r_air_chi_ny: [-1, 0.28, 0.52], r_air_dal_ny: [1, 0.16, 0.31],
  r_air_atl_mia: [-1, 0.28, 0.75], r_air_den_atl: [1, 0.22, 0.31]
};

let board = null;
let peerEngine = null;

// Albers equal-area conic projection for the contiguous 48 states.
const _albers = (() => {
  const RAD = Math.PI / 180;
  const P1 = 29.5 * RAD, P2 = 45.5 * RAD, P0 = 37.5 * RAD, L0 = -96 * RAD;
  const N = (Math.sin(P1) + Math.sin(P2)) / 2;
  const C = Math.cos(P1) ** 2 + 2 * N * Math.sin(P1);
  const R0 = Math.sqrt(C - 2 * N * Math.sin(P0)) / N;
  return (lat, lng) => {
    const phi = lat * RAD;
    const rho = Math.sqrt(C - 2 * N * Math.sin(phi)) / N;
    const th = N * (lng * RAD - L0);
    return { x: rho * Math.sin(th), y: R0 - rho * Math.cos(th) };
  };
})();

function projectCity(lat, lng) {
  if (!US_MAP) return [0, 0];
  const p = _albers(lat, lng);
  return [p.x * US_MAP.proj.k + US_MAP.proj.tx, US_MAP.proj.ty - p.y * US_MAP.proj.k];
}

function svgEl(tag, attrs, parent) {
  const el = document.createElementNS(SVG_NS, tag);
  if (attrs) Object.keys(attrs).forEach(k => el.setAttribute(k, attrs[k]));
  if (parent) parent.appendChild(el);
  return el;
}

// Build the board once.
function initMap() {
  if (board) return;
  const svg = document.getElementById('usMapSvg');
  if (!svg || !US_MAP) return;

  svg.setAttribute('viewBox', `0 0 ${BOARD_W} ${BOARD_H}`);
  svg.innerHTML = `
    <defs>
      <pattern id="bothPattern" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <rect width="12" height="12" fill="#22406b"></rect>
        <rect width="6" height="12" fill="#6b2340"></rect>
      </pattern>
      <radialGradient id="boardGlow" cx="50%" cy="45%" r="72%">
        <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.10"></stop>
        <stop offset="100%" stop-color="#38bdf8" stop-opacity="0"></stop>
      </radialGradient>
    </defs>
    <rect x="0" y="0" width="${BOARD_W}" height="${BOARD_H}" fill="url(#boardGlow)"></rect>
    <g id="stateLayer"></g>
    <g id="routeLayer"></g>
    <g id="badgeLayer"></g>
    <g id="nodeLayer"></g>
    <g id="labelLayer"></g>
  `;

  board = {
    svg,
    stateLayer: svg.querySelector('#stateLayer'),
    routeLayer: svg.querySelector('#routeLayer'),
    badgeLayer: svg.querySelector('#badgeLayer'),
    nodeLayer: svg.querySelector('#nodeLayer'),
    labelLayer: svg.querySelector('#labelLayer'),
    states: {},
    routes: {},
    labels: [],
    cityRings: {},
    cityMap: {},
    view: { zoom: 1, cx: BOARD_W / 2, cy: BOARD_H / 2 },
    pointers: new Map(),
    drag: null,
    pinch: null,
    panMoved: false
  };

  // 1. State shapes
  Object.keys(US_MAP.states).forEach(abbr => {
    board.states[abbr] = svgEl('path', {
      d: US_MAP.states[abbr],
      class: 'state-shape',
      'data-state': abbr
    }, board.stateLayer);
  });

  // 2. City positions on the board
  US_CITIES.forEach(c => {
    const [x, y] = projectCity(c.lat, c.lng);
    c.x = x;
    c.y = y;
    board.cityMap[c.id] = c;
  });

  // 3. Routes (hit area, dark casing, colored line, second-mode overlay).
  // Flight arcs are drawn first so that at crossings a tap picks the overland route.
  const isAirRoute = r => r.modes.length === 1 && r.modes[0] === 'flight';
  const orderedRoutes = [...US_ROUTES].sort((a, b) => Number(isAirRoute(b)) - Number(isAirRoute(a)));
  orderedRoutes.forEach(route => {
    const from = board.cityMap[route.from];
    const to = board.cityMap[route.to];
    route.km = calculateHaversineDistance(from.lat, from.lng, to.lat, to.lng);
    const geo = routeGeometry(route);
    route._geo = geo;

    const g = svgEl('g', {
      class: isAirRoute(route) ? 'route is-air' : 'route',
      'data-route': route.id
    }, board.routeLayer);

    const title = svgEl('title', {}, g);
    const modeText = route.modes.map(m => MODE_INFO[m].icon + ' ' + MODE_INFO[m].label).join(' OR ');
    title.textContent = `${from.name} (${from.state}) ↔ ${to.name} (${to.state}) • ${route.km.toLocaleString()} km • ${modeText} • costs ${route.cost} ticket${route.cost > 1 ? 's' : ''}`;

    const hit = svgEl('path', { d: geo.d, class: 'route-hit' }, g);
    const casing = svgEl('path', { d: geo.d, class: 'route-casing' }, g);
    const line = svgEl('path', { d: geo.d, class: 'route-line' }, g);
    const overlay = svgEl('path', { d: geo.d, class: 'route-overlay' }, g);

    hit.addEventListener('click', () => {
      if (board && board.panMoved) return;
      handleRouteClick(route.id);
    });

    board.routes[route.id] = { route, g, hit, casing, line, overlay, badge: null };
  });

  // 4. Mode icon badges (placed on the route, clicks go through to the line)
  US_ROUTES.forEach(route => {
    const item = board.routes[route.id];
    const g = svgEl('g', {
      class: 'route-badge',
      transform: `translate(${route._geo.bx.toFixed(1)}, ${route._geo.by.toFixed(1)})`
    }, board.badgeLayer);
    const w = route.modes.length > 1 ? 46 : 28;
    const rect = svgEl('rect', {
      x: (-w / 2).toFixed(1), y: '-13', width: String(w), height: '26', rx: '13',
      fill: 'rgba(6, 13, 28, 0.92)', stroke: '#334155'
    }, g);
    const text = svgEl('text', { x: '0', y: '1' }, g);
    item.badge = { g, rect, text, w };
  });

  // 5. City nodes (airport hubs get a plane) and name labels
  US_CITIES.forEach(city => {
    const nodeG = svgEl('g', {
      class: 'city-node',
      'data-city': city.id,
      transform: `translate(${city.x.toFixed(1)}, ${city.y.toFixed(1)})`
    }, board.nodeLayer);
    const ringsG = svgEl('g', { class: 'city-rings' }, nodeG);
    const r = city.hasAirport ? 14 : 11;
    svgEl('circle', {
      r: String(r),
      fill: '#0b1528',
      stroke: city.hasAirport ? '#f472b6' : '#38bdf8',
      'stroke-width': '3'
    }, nodeG);
    if (city.hasAirport) {
      const glyph = svgEl('text', { x: '0', y: '1', class: 'hub-glyph' }, nodeG);
      glyph.textContent = '✈️';
    } else {
      svgEl('circle', { r: '3.2', fill: '#e0f2fe' }, nodeG);
    }

    const labelG = svgEl('g', { class: 'city-label' }, board.labelLayer);
    const spec = city.label || ['middle', 0, 30];
    const anchor = spec[0] === 'start' ? 'start' : (spec[0] === 'end' ? 'end' : 'middle');
    const text = svgEl('text', { x: '0', y: '0', 'text-anchor': anchor }, labelG);
    const nameSpan = svgEl('tspan', {}, text);
    nameSpan.textContent = city.short || city.name;
    const stateSpan = svgEl('tspan', { class: 'city-state', dx: '5' }, text);
    stateSpan.textContent = city.state;
    const rect = svgEl('rect', { rx: '8', ry: '8' }, labelG);
    labelG.insertBefore(rect, text);
    labelG.setAttribute('transform', `translate(${(city.x + spec[1]).toFixed(1)}, ${(city.y + spec[2]).toFixed(1)})`);
    board.labels.push({ city, g: labelG, rect, text });

    board.cityRings[city.id] = { ringsG, r };
  });

  sizeCityLabels();
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => sizeCityLabels());
  }

  updateBoardView();
  bindBoardControls();
  renderCityPins();
  updateVisuals();
  updateTurnIndicator();
}

// Route curve + badge position on the board.
function routeGeometry(route) {
  const a = board.cityMap[route.from];
  const b = board.cityMap[route.to];
  const layout = ROUTE_LAYOUT[route.id] || [0.5];
  const isAir = route.modes.length === 1 && route.modes[0] === 'flight' && layout.length === 3;

  if (isAir) {
    const side = layout[0], fac = layout[1], t = layout[2];
    const dx = b.x - a.x, dy = b.y - a.y;
    const L = Math.hypot(dx, dy) || 1;
    const nx = -dy / L, ny = dx / L;
    const cx = (a.x + b.x) / 2 + nx * L * fac * side;
    const cy = (a.y + b.y) / 2 + ny * L * fac * side;
    const d = `M${a.x.toFixed(1)},${a.y.toFixed(1)} Q${cx.toFixed(1)},${cy.toFixed(1)} ${b.x.toFixed(1)},${b.y.toFixed(1)}`;
    const u = 1 - t;
    return {
      d,
      bx: u * u * a.x + 2 * u * t * cx + t * t * b.x,
      by: u * u * a.y + 2 * u * t * cy + t * t * b.y
    };
  }

  const t = layout[0];
  return {
    d: `M${a.x.toFixed(1)},${a.y.toFixed(1)} L${b.x.toFixed(1)},${b.y.toFixed(1)}`,
    bx: a.x + (b.x - a.x) * t,
    by: a.y + (b.y - a.y) * t
  };
}

// Size the city name boxes from the real text width.
function sizeCityLabels() {
  if (!board) return;
  board.labels.forEach(({ rect, text, city }) => {
    let len = 0;
    try { len = text.getComputedTextLength(); } catch (e) {}
    if (!len) {
      const shortName = city.short || city.name;
      len = shortName.length * 8.6 + city.state.length * 6.6 + 10;
    }
    const anchor = (city.label && city.label[0]) || 'middle';
    const x = anchor === 'start' ? -8 : (anchor === 'end' ? -len - 8 : -len / 2 - 8);
    rect.setAttribute('x', x.toFixed(1));
    rect.setAttribute('y', '-19');
    rect.setAttribute('width', (len + 16).toFixed(1));
    rect.setAttribute('height', '28');
  });
}

// Kept as a small hook for old call sites: ring colors are set in updateVisuals().
function renderCityPins() {
  if (!board) return;
  sizeCityLabels();
}

// ---- Board view: fit by default, optional zoom and drag ----
function updateBoardView() {
  if (!board) return;
  const svg = board.svg;
  const v = board.view;
  v.zoom = Math.max(1, Math.min(4, v.zoom));
  const vw = BOARD_W / v.zoom;
  const vh = BOARD_H / v.zoom;
  v.cx = Math.min(BOARD_W - vw / 2, Math.max(vw / 2, v.cx));
  v.cy = Math.min(BOARD_H - vh / 2, Math.max(vh / 2, v.cy));
  svg.setAttribute('viewBox', `${(v.cx - vw / 2).toFixed(2)} ${(v.cy - vh / 2).toFixed(2)} ${vw.toFixed(2)} ${vh.toFixed(2)}`);
  svg.classList.toggle('zoomed', v.zoom > 1.02);
}

function clientToBoard(clientX, clientY) {
  try {
    const pt = board.svg.createSVGPoint();
    pt.x = clientX;
    pt.y = clientY;
    const ctm = board.svg.getScreenCTM();
    if (ctm) {
      const p = pt.matrixTransform(ctm.inverse());
      return { x: p.x, y: p.y };
    }
  } catch (e) {}
  return { x: board.view.cx, y: board.view.cy };
}

function zoomBoardBy(factor) {
  if (!board) return;
  board.view.zoom = Math.max(1, Math.min(4, board.view.zoom * factor));
  updateBoardView();
}

function zoomBoardAtPoint(factor, p) {
  const v = board.view;
  const z0 = v.zoom;
  const z1 = Math.max(1, Math.min(4, z0 * factor));
  if (z1 === z0) return;
  const vw0 = BOARD_W / z0, vh0 = BOARD_H / z0;
  const vx0 = v.cx - vw0 / 2, vy0 = v.cy - vh0 / 2;
  const vw1 = BOARD_W / z1, vh1 = BOARD_H / z1;
  const vx1 = p.x - (p.x - vx0) * (z0 / z1);
  const vy1 = p.y - (p.y - vy0) * (z0 / z1);
  v.zoom = z1;
  v.cx = vx1 + vw1 / 2;
  v.cy = vy1 + vh1 / 2;
  updateBoardView();
}

function resetBoardView() {
  if (!board) return;
  board.view.zoom = 1;
  board.view.cx = BOARD_W / 2;
  board.view.cy = BOARD_H / 2;
  updateBoardView();
}

function bindBoardControls() {
  const svg = board.svg;

  const zoomIn = document.getElementById('zoomInBtn');
  const zoomOut = document.getElementById('zoomOutBtn');
  const zoomFit = document.getElementById('zoomFitBtn');
  if (zoomIn) zoomIn.addEventListener('click', () => zoomBoardBy(1.5));
  if (zoomOut) zoomOut.addEventListener('click', () => zoomBoardBy(1 / 1.5));
  if (zoomFit) zoomFit.addEventListener('click', resetBoardView);

  svg.addEventListener('wheel', (e) => {
    e.preventDefault();
    const p = clientToBoard(e.clientX, e.clientY);
    zoomBoardAtPoint(e.deltaY < 0 ? 1.15 : 1 / 1.15, p);
  }, { passive: false });

  const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
  const mid = (a, b) => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });

  svg.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    board.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (board.pointers.size === 1) {
      board.drag = {
        id: e.pointerId,
        startX: e.clientX, startY: e.clientY,
        lastX: e.clientX, lastY: e.clientY,
        moved: false, scrolling: false
      };
      board.pinch = null;
    } else if (board.pointers.size === 2) {
      const pts = [...board.pointers.values()];
      board.pinch = { dLast: dist(pts[0], pts[1]) || 1, mLast: mid(pts[0], pts[1]) };
      board.drag = null;
      board.panMoved = true;
    }
  });

  svg.addEventListener('pointermove', (e) => {
    if (!board.pointers.has(e.pointerId)) return;
    board.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

    // Two fingers: pinch to zoom the board around the finger midpoint.
    if (board.pinch && board.pointers.size >= 2) {
      const pts = [...board.pointers.values()];
      const d = dist(pts[0], pts[1]) || 1;
      const m = mid(pts[0], pts[1]);
      const pinch = board.pinch;
      const pUnder = clientToBoard(pinch.mLast.x, pinch.mLast.y);
      zoomBoardAtPoint(d / pinch.dLast, pUnder);
      const pNow = clientToBoard(m.x, m.y);
      board.view.cx += pUnder.x - pNow.x;
      board.view.cy += pUnder.y - pNow.y;
      updateBoardView();
      pinch.dLast = d;
      pinch.mLast = m;
      board.panMoved = true;
      return;
    }

    const drag = board.drag;
    if (!drag || drag.id !== e.pointerId) return;

    if (board.view.zoom <= 1.02) {
      // Not zoomed: a vertical swipe scrolls the page like normal.
      if (drag.scrolling) {
        window.scrollBy(0, drag.lastY - e.clientY);
        drag.lastY = e.clientY;
        board.panMoved = true;
        return;
      }
      const dx = e.clientX - drag.startX, dy = e.clientY - drag.startY;
      if (Math.abs(dy) > 8 && Math.abs(dy) > Math.abs(dx)) {
        drag.scrolling = true;
        drag.moved = true;
        board.panMoved = true;
        drag.lastY = e.clientY;
      }
      return;
    }

    // Zoomed: one finger or mouse drag moves the board.
    if (!drag.moved && Math.hypot(e.clientX - drag.startX, e.clientY - drag.startY) > 5) {
      drag.moved = true;
      board.panMoved = true;
      svg.classList.add('dragging');
      try { svg.setPointerCapture(e.pointerId); } catch (err) {}
    }
    if (drag.moved) {
      const pA = clientToBoard(drag.lastX, drag.lastY);
      const pB = clientToBoard(e.clientX, e.clientY);
      board.view.cx += pA.x - pB.x;
      board.view.cy += pA.y - pB.y;
      updateBoardView();
      drag.lastX = e.clientX;
      drag.lastY = e.clientY;
    }
  });

  const endPointer = (e) => {
    board.pointers.delete(e.pointerId);
    if (board.pinch) {
      if (board.pointers.size < 2) board.pinch = null;
      if (board.pointers.size === 1) {
        const entry = [...board.pointers.entries()][0];
        board.drag = { id: entry[0], startX: entry[1].x, startY: entry[1].y, lastX: entry[1].x, lastY: entry[1].y, moved: true, scrolling: false };
      }
    }
    if (board.drag && board.drag.id === e.pointerId) board.drag = null;
    svg.classList.remove('dragging');
    if (board.pointers.size === 0) {
      // Let a normal tap click run, then clear the drag flag.
      setTimeout(() => { if (board) board.panMoved = false; }, 90);
    }
  };
  svg.addEventListener('pointerup', endPointer);
  svg.addEventListener('pointercancel', endPointer);
}

// Check player ticket affordability
function getAffordableMode(playerNum, route) {
  const tickets = playerNum === 1 ? state.p1Tickets : state.p2Tickets;

  for (const mode of route.modes) {
    const regular = tickets[mode] || 0;
    const jokers = tickets.joker || 0;
    if (regular + jokers >= route.cost) {
      return { mode, useJokers: Math.max(0, route.cost - regular) };
    }
  }

  return null;
}

// Smooth In-Game Toast (replaces intrusive browser alert dialogs)
function showToast(title, desc, icon = 'ℹ️') {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast-box';
  toast.innerHTML = `
    <div class="toast-icon">${icon}</div>
    <div style="flex:1;">
      <div class="toast-title">${title}</div>
      <div class="toast-desc">${desc}</div>
    </div>
  `;

  container.appendChild(toast);
  requestAnimationFrame(() => {
    toast.classList.add('toast-show');
  });

  setTimeout(() => {
    toast.classList.remove('toast-show');
    setTimeout(() => toast.remove(), 350);
  }, 3200);
}

// Open Route Placement Modal
let pendingRouteId = null;

function handleRouteClick(routeId) {
  if (state.gameOver) return;

  if (state.mode === 'p2p' && state.currentTurn !== state.myNum) {
    showToast("Wait Your Turn", "It is currently your opponent's turn to play.", "⏳");
    return;
  }
  if (state.mode === 'ai' && state.currentTurn === 2) return;

  if (state.claimed[routeId]) {
    showToast("Route Taken", "This transit corridor is already claimed by an explorer.", "🚫");
    return;
  }

  const route = US_ROUTES.find(r => r.id === routeId);
  const cityMap = {};
  US_CITIES.forEach(c => cityMap[c.id] = c);
  const from = cityMap[route.from];
  const to = cityMap[route.to];

  pendingRouteId = routeId;
  const player = state.currentTurn;
  const tickets = player === 1 ? state.p1Tickets : state.p2Tickets;

  // Open modal
  const claimModal = document.getElementById('claimModal');
  const title = document.getElementById('claimRouteTitle');
  const sub = document.getElementById('claimRouteSub');
  const options = document.getElementById('claimOptionsContainer');
  const notice = document.getElementById('claimNotice');

  title.textContent = `${from.name} (${from.state}) ↔ ${to.name} (${to.state})`;
  sub.textContent = `Distance: ${route.km.toLocaleString()} km • Required Tickets: ${route.cost}x`;
  options.innerHTML = '';
  notice.textContent = '';

  route.modes.forEach(mode => {
    const regular = tickets[mode] || 0;
    const jokers = tickets.joker || 0;
    const canPay = (regular + jokers) >= route.cost;
    const jokersNeeded = Math.max(0, route.cost - regular);

    let modeIcon = '🚂 Train';
    if (mode === 'road') modeIcon = '🚗 Road';
    if (mode === 'flight') modeIcon = '✈️ Flight';

    const btn = document.createElement('button');
    btn.className = 'mode-select-btn';
    btn.disabled = !canPay;
    btn.style.opacity = !canPay ? '0.45' : '1';

    let costDesc = `${route.cost}x ${mode}`;
    if (jokersNeeded > 0) {
      costDesc += ` (${regular}x ${mode} + ${jokersNeeded}x 🃏)`;
    }

    btn.innerHTML = `
      <span>${modeIcon}</span>
      <span style="font-size:0.8rem; font-weight:600; color:${canPay ? '#34d399' : '#ef4444'};">${costDesc}</span>
    `;

    btn.addEventListener('click', () => {
      confirmClaimRoute(routeId, mode, jokersNeeded);
      claimModal.style.display = 'none';
    });

    options.appendChild(btn);
  });

  claimModal.style.display = 'flex';
}

function confirmClaimRoute(routeId, chosenMode, useJokers) {
  const route = US_ROUTES.find(r => r.id === routeId);
  const player = state.currentTurn;
  const tickets = player === 1 ? state.p1Tickets : state.p2Tickets;
  const cityMap = {};
  US_CITIES.forEach(c => cityMap[c.id] = c);

  // Deduct
  const regularSpent = route.cost - useJokers;
  tickets[chosenMode] -= regularSpent;
  if (useJokers > 0) {
    tickets.joker -= useJokers;
  }

  // Claim
  state.claimed[routeId] = { player, mode: chosenMode };
  const ptsEarned = Math.round(route.km / 80);
  if (player === 1) {
    state.p1Routes.push(routeId);
    state.p1Score += ptsEarned;
  } else {
    state.p2Routes.push(routeId);
    state.p2Score += ptsEarned;
  }

  showToast("Route Established!", `${cityMap[route.from].name} to ${cityMap[route.to].name} claimed (+${ptsEarned} pts)!`, "🚂");

  updateStateCounts();
  checkMissions();
  renderCityPins();
  updateVisuals();

  // Check Game End: concludes when less than or equal to 2 unclaimed paths remain on the board (<= 2)
  const totalClaimedCount = Object.keys(state.claimed).length;
  const remainingRoutes = US_ROUTES.length - totalClaimedCount;
  if (remainingRoutes <= 2) {
    const endReason = `reached network capacity (only ${remainingRoutes} path${remainingRoutes === 1 ? '' : 's'} remaining)`;
    endGame(state.p1Score >= state.p2Score ? 1 : 2, endReason);
    return;
  }

  // Next Turn
  state.currentTurn = state.currentTurn === 1 ? 2 : 1;
  updateUI();

  if (state.mode === 'p2p' && peerEngine) {
    peerEngine.send({ type: 'SYNC_STATE', state });
  }

  if (state.mode === 'ai' && state.currentTurn === 2 && !state.gameOver) {
    setTimeout(playAITurn, 850);
  }
}

// Close claim modal button
document.getElementById('closeClaimModalBtn').addEventListener('click', () => {
  document.getElementById('claimModal').style.display = 'none';
});

// Calculate unique states connected by player
function updateStateCounts() {
  const cityMap = {};
  US_CITIES.forEach(c => cityMap[c.id] = c);

  function getStates(routeIds) {
    const set = new Set();
    routeIds.forEach(id => {
      const r = US_ROUTES.find(x => x.id === id);
      if (r) {
        set.add(cityMap[r.from].state);
        set.add(cityMap[r.to].state);
      }
    });
    return set.size;
  }

  function getKm(routeIds) {
    let sum = 0;
    routeIds.forEach(id => {
      const r = US_ROUTES.find(x => x.id === id);
      if (r) sum += r.km;
    });
    return sum;
  }

  state.p1StatesCount = getStates(state.p1Routes);
  state.p2StatesCount = getStates(state.p2Routes);
  state.p1TotalKm = getKm(state.p1Routes);
  state.p2TotalKm = getKm(state.p2Routes);
}

// Check Secret Missions completion using BFS
function checkMissions() {
  const checkConnected = (fromId, toId, playerRoutes) => {
    const adj = {};
    playerRoutes.forEach(rid => {
      const r = US_ROUTES.find(x => x.id === rid);
      if (!adj[r.from]) adj[r.from] = [];
      if (!adj[r.to]) adj[r.to] = [];
      adj[r.from].push(r.to);
      adj[r.to].push(r.from);
    });

    const queue = [fromId];
    const visited = new Set();
    while (queue.length > 0) {
      const curr = queue.shift();
      if (curr === toId) return true;
      visited.add(curr);
      (adj[curr] || []).forEach(next => {
        if (!visited.has(next)) {
          visited.add(next);
          queue.push(next);
        }
      });
    }
    return false;
  };

  // Shared pool elimination: when a mission is achieved by either player, award points and vanish from deck!
  const completedMissions = [];

  state.activeMissions.forEach(m => {
    if (checkConnected(m.from, m.to, state.p1Routes)) {
      state.p1Score += m.pts;
      completedMissions.push({ mission: m, winner: state.p1Name });
    } else if (checkConnected(m.from, m.to, state.p2Routes)) {
      state.p2Score += m.pts;
      completedMissions.push({ mission: m, winner: state.p2Name });
    }
  });

  if (completedMissions.length > 0) {
    completedMissions.forEach(c => {
      // Announce with smooth in-game toast (no annoying browser alert modal)
      showToast("🎯 QUEST COMPLETED!", `${c.winner} completed: "${c.mission.name}" (+${c.mission.pts} pts)! Vanished from board!`, "🏆");
      state.activeMissions = state.activeMissions.filter(m => m.id !== c.mission.id);
      state.completedLog.push(c);
    });
  }
}

function setBadgeWidth(item, w) {
  if (item.badge.w === w) return;
  item.badge.w = w;
  item.badge.rect.setAttribute('x', (-w / 2).toFixed(1));
  item.badge.rect.setAttribute('width', String(w));
}

function updateVisuals() {
  if (!board) return;

  // City owners: which player has a claimed route that touches the city.
  const cityOwners = {};
  const addOwner = (cityId, player) => {
    if (!cityOwners[cityId]) cityOwners[cityId] = new Set();
    cityOwners[cityId].add(player);
  };
  const markRoutes = (routeIds, player) => (routeIds || []).forEach(rid => {
    const r = US_ROUTES.find(x => x.id === rid);
    if (!r) return;
    addOwner(r.from, player);
    addOwner(r.to, player);
  });
  markRoutes(state.p1Routes, 1);
  markRoutes(state.p2Routes, 2);

  // State fills: blue key, red key, or both.
  Object.keys(board.states).forEach(abbr => {
    let owner = 0;
    US_CITIES.forEach(c => {
      if (c.state !== abbr) return;
      const set = cityOwners[c.id];
      if (set) {
        if (set.has(1)) owner |= 1;
        if (set.has(2)) owner |= 2;
      }
    });
    const el = board.states[abbr];
    el.classList.toggle('state-p1', owner === 1);
    el.classList.toggle('state-p2', owner === 2);
    el.classList.toggle('state-both', owner === 3);
  });

  // City hub rings in the team color.
  US_CITIES.forEach(city => {
    const info = board.cityRings[city.id];
    if (!info) return;
    const set = cityOwners[city.id];
    const players = set ? [...set].sort() : [];
    while (info.ringsG.firstChild) info.ringsG.removeChild(info.ringsG.firstChild);
    players.forEach((player, i) => {
      csvgElRing(info, player, i);
    });
  });

  // Routes + mode badges.
  Object.keys(board.routes).forEach(rid => {
    const item = board.routes[rid];
    const route = item.route;
    const claim = state.claimed[rid];
    const isFlightOnly = route.modes.length === 1 && route.modes[0] === 'flight';
    const baseColor = isFlightOnly
      ? MODE_INFO.flight.color
      : (route.modes.includes('train') ? MODE_INFO.train.color : MODE_INFO.road.color);

    if (claim) {
      const teamColor = claim.player === 1 ? state.p1Color : state.p2Color;
      const dash = claim.mode === 'road' ? '13 7' : (claim.mode === 'flight' ? '3 11' : null);
      item.line.setAttribute('stroke', teamColor);
      item.line.setAttribute('stroke-width', '8.5');
      if (dash) item.line.setAttribute('stroke-dasharray', dash);
      else item.line.removeAttribute('stroke-dasharray');
      item.overlay.setAttribute('display', 'none');
      item.g.classList.add('is-claimed');

      // Badge shows the mode used to claim, in the team color.
      item.badge.rect.setAttribute('fill', teamColor);
      item.badge.rect.setAttribute('stroke', 'rgba(255,255,255,0.85)');
      item.badge.text.textContent = (MODE_INFO[claim.mode] || MODE_INFO.train).icon;
      setBadgeWidth(item, 28);
    } else {
      item.line.setAttribute('stroke', baseColor);
      item.line.setAttribute('stroke-width', '7');
      if (isFlightOnly) item.line.setAttribute('stroke-dasharray', '16 11');
      else item.line.removeAttribute('stroke-dasharray');

      // Train + Road route shows a green line with yellow stripes.
      if (route.modes.includes('train') && route.modes.includes('road')) {
        item.overlay.setAttribute('display', '');
        item.overlay.setAttribute('stroke', MODE_INFO.road.color);
        item.overlay.setAttribute('stroke-dasharray', '7 7');
      } else {
        item.overlay.setAttribute('display', 'none');
      }
      item.g.classList.remove('is-claimed');

      item.badge.rect.setAttribute('fill', 'rgba(6, 13, 28, 0.92)');
      item.badge.rect.setAttribute('stroke', baseColor);
      item.badge.text.textContent = route.modes.map(m => MODE_INFO[m].icon).join('');
      setBadgeWidth(item, route.modes.length > 1 ? 46 : 28);
    }
  });
}

function csvgElRing(info, player, index) {
  const color = player === 1 ? state.p1Color : state.p2Color;
  svgEl('circle', {
    r: String(info.r + 5 + index * 5),
    fill: 'none',
    stroke: color,
    'stroke-width': '3',
    opacity: '0.95'
  }, info.ringsG);
}

function updateUI() {
  document.getElementById('scoreP1').textContent = `${state.p1Score} pts`;
  document.getElementById('scoreP2').textContent = `${state.p2Score} pts`;
  document.getElementById('labelP1').textContent = `${state.p1Name} (${state.p1Color === '#38bdf8' ? 'Blue' : 'Red'})`;
  document.getElementById('labelP2').textContent = `${state.p2Name} (${state.p2Color === '#38bdf8' ? 'Blue' : 'Red'})`;
  document.getElementById('labelP1').style.color = state.p1Color;
  document.getElementById('labelP2').style.color = state.p2Color;

  document.getElementById('circP1Bar').style.background = state.p1Color;
  document.getElementById('circP2Bar').style.background = state.p2Color;

  const totalRoutesCount = US_ROUTES.length;
  const claimedCount = Object.keys(state.claimed).length;
  const remainingRoutes = Math.max(0, totalRoutesCount - claimedCount);

  document.getElementById('subP1').textContent = `States: ${state.p1StatesCount}/17 • ${state.p1TotalKm.toLocaleString()} km`;
  document.getElementById('subP2').textContent = `States: ${state.p2StatesCount}/17 • ${state.p2TotalKm.toLocaleString()} km`;

  // HUD Progress: tracks remaining unclaimed routes towards the < 2 end condition
  const routesProgressPct = Math.min(100, Math.round((claimedCount / (totalRoutesCount - 1)) * 100));
  document.getElementById('hudP1Name').textContent = `${state.p1Name}: ${state.p1Score} pts (${state.p1StatesCount} states)`;
  document.getElementById('hudP2Name').textContent = `${state.p2Name}: ${state.p2Score} pts (${state.p2StatesCount} states) • ${remainingRoutes} paths left`;

  const p1Share = (state.p1Score + state.p2Score) > 0 
    ? Math.round((state.p1Score / (state.p1Score + state.p2Score)) * 100) 
    : 50;
  document.getElementById('circP1Bar').style.width = `${p1Share}%`;
  document.getElementById('circP2Bar').style.width = `${100 - p1Share}%`;

  // Turn pill
  const turnPill = document.getElementById('turnPill');
  const p1Box = document.getElementById('scoreP1Box');
  const p2Box = document.getElementById('scoreP2Box');

  if (state.currentTurn === 1) {
    turnPill.textContent = state.mode === 'p2p' && state.myNum === 2 ? `${state.p1Name}'s Turn` : "Your Turn";
    turnPill.style.color = '#38bdf8';
    p1Box.classList.add('active-p1');
    p2Box.classList.remove('active-p2');
  } else {
    turnPill.textContent = state.mode === 'ai' ? "AI Thinking..." : `${state.p2Name}'s Turn`;
    turnPill.style.color = '#f43f5e';
    p2Box.classList.add('active-p2');
    p1Box.classList.remove('active-p1');
  }

  // Turn indicator update
  updateTurnIndicator();

  // Display tickets in hand
  const currentTickets = (state.mode === 'p2p' && state.myNum === 2) ? state.p2Tickets : state.p1Tickets;
  document.getElementById('cntTrain').textContent = currentTickets.train;
  document.getElementById('cntRoad').textContent = currentTickets.road;
  document.getElementById('cntFlight').textContent = currentTickets.flight;
  document.getElementById('cntJoker').textContent = currentTickets.joker;

  // Display Shared Active Quests / Missions
  const missionsList = document.getElementById('missionsList');
  missionsList.innerHTML = '';
  state.activeMissions.forEach(m => {
    const div = document.createElement('div');
    div.className = 'mission-item';
    div.innerHTML = `
      <div style="display:flex; justify-content:space-between; font-weight:700;">
        <span>🎯 ${m.name}</span>
        <span style="color:#f59e0b;">+${m.pts} pts</span>
      </div>
      <div style="font-size:0.75rem; color:var(--text-muted); margin-top:2px;">${m.desc} (First to connect claims & eliminates!)</div>
    `;
    missionsList.appendChild(div);
  });
}

function updateTurnIndicator() {
  const isMyTurn = (state.mode === 'ai' && state.currentTurn === 1) || (state.mode === 'p2p' && state.currentTurn === state.myNum);
  const turnPill = document.getElementById('turnPill');
  if (turnPill) {
    if (isMyTurn && !state.gameOver) {
      turnPill.style.boxShadow = '0 0 12px rgba(34, 197, 94, 0.6)';
    } else {
      turnPill.style.boxShadow = 'none';
    }
  }
}

// Master Strategic AI Conductor (BFS Pathfinding, Quest Hunting, & Long-Chain Optimization)
function playAITurn() {
  if (state.gameOver || state.currentTurn !== 2) return;

  const available = US_ROUTES.filter(r => !state.claimed[r.id]);
  const affordable = [];

  available.forEach(route => {
    const match = getAffordableMode(2, route);
    if (match) {
      affordable.push({ route, match });
    }
  });

  const cityMap = {};
  US_CITIES.forEach(c => cityMap[c.id] = c);

  // Helper BFS: find shortest remaining hops for a player between two cities
  function getShortestPathHops(fromId, toId, myClaimedRoutes) {
    const myRoutesSet = new Set(myClaimedRoutes);
    const queue = [{ city: fromId, hops: 0 }];
    const visited = new Set([fromId]);

    while (queue.length > 0) {
      const curr = queue.shift();
      if (curr.city === toId) return curr.hops;

      // Find all connected edges via unclaimed or own routes
      US_ROUTES.forEach(r => {
        let neighbor = null;
        if (r.from === curr.city) neighbor = r.to;
        else if (r.to === curr.city) neighbor = r.from;

        if (neighbor && !visited.has(neighbor)) {
          // If already claimed by opponent, path is blocked!
          const claim = state.claimed[r.id];
          if (!claim || claim.player === 2) {
            visited.add(neighbor);
            const additionalHop = (claim && claim.player === 2) ? 0 : 1;
            queue.push({ city: neighbor, hops: curr.hops + additionalHop });
          }
        }
      });
    }
    return 999; // Unreachable
  }

  // Strategic AI Decision: Should the AI claim a route or draw tickets?
  // If the AI has an affordable route that connects a mission or yields high points, take it.
  // If affordable routes are low value or will burn too many jokers, draw more tickets to build a stronger hand.
  if (affordable.length > 0) {
    let best = null;
    let highestScore = -Infinity;

    affordable.forEach(({ route, match }) => {
      // Base score from distance
      let weight = route.km * 2;

      // Check if claiming this route directly finishes an active mission
      const testRoutes = [...state.p2Routes, route.id];
      state.activeMissions.forEach(m => {
        // BFS check
        const hopsBefore = getShortestPathHops(m.from, m.to, state.p2Routes);
        const hopsAfter = getShortestPathHops(m.from, m.to, testRoutes);

        if (hopsAfter === 0) {
          // DIRECT COMPLETION OF QUEST!
          weight += 50000 + (m.pts * 1000);
        } else if (hopsAfter < hopsBefore && hopsAfter <= 2) {
          // High-priority step advancing closer to quest completion
          weight += 18000 + (m.pts * 300);
        } else if (hopsAfter < hopsBefore) {
          weight += 8000;
        }

        // Tactical Block: check if HUMAN is 1 hop away from claiming this mission!
        const humanHops = getShortestPathHops(m.from, m.to, state.p1Routes);
        if (humanHops === 1 && (route.from === m.from || route.to === m.to || route.from === m.to || route.to === m.from)) {
          weight += 25000; // Counter-claim to deny huge quest bounty!
        }
      });

      // Chain continuity: bonus if route links to existing AI network
      const connectsToMyNetwork = state.p2Routes.some(id => {
        const r = US_ROUTES.find(x => x.id === id);
        return r && (r.from === route.from || r.to === route.to || r.from === route.to || r.to === route.from);
      });
      if (connectsToMyNetwork) {
        weight += 6000;
      }

      // Expansion bonus for new states
      const claimedStates = new Set();
      state.p2Routes.forEach(id => {
        const r = US_ROUTES.find(x => x.id === id);
        if (r) {
          claimedStates.add(cityMap[r.from].state);
          claimedStates.add(cityMap[r.to].state);
        }
      });
      if (!claimedStates.has(cityMap[route.from].state) || !claimedStates.has(cityMap[route.to].state)) {
        weight += 4500;
      }

      // Air corridor bonus: flights give enormous instant points
      if (match.mode === 'flight') {
        weight += 4000;
      }

      // Joker conservation penalty on small low-importance routes
      if (match.useJokers > 0) {
        if (route.km < 1200) {
          weight -= 3000 * match.useJokers;
        }
      }

      if (weight > highestScore) {
        highestScore = weight;
        best = { route, match };
      }
    });

    // If best option is too weak and AI has fewer than 6 tickets, draw instead to prepare for big moves
    const totalAITickets = state.p2Tickets.train + state.p2Tickets.road + state.p2Tickets.flight + state.p2Tickets.joker;
    if (highestScore < 8000 && totalAITickets < 6) {
      drawRandomTickets(2);
      showToast("AI Tactical Draw", "AI Conductor drew 2 transit tickets to prepare a strategic expansion.", "🤖");
      state.currentTurn = 1;
      updateUI();
      return;
    }

    const { route, match } = best || affordable[0];
    const tickets = state.p2Tickets;

    // Deduct
    const regularSpent = route.cost - match.useJokers;
    tickets[match.mode] -= regularSpent;
    if (match.useJokers > 0) tickets.joker -= match.useJokers;

    state.claimed[route.id] = { player: 2, mode: match.mode };
    state.p2Routes.push(route.id);
    state.p2Score += Math.round(route.km / 80);

    updateStateCounts();
    checkMissions();
    renderCityPins();
    updateVisuals();

    const totalClaimedCount = Object.keys(state.claimed).length;
    const remainingRoutes = US_ROUTES.length - totalClaimedCount;
    if (remainingRoutes <= 2) {
      endGame(state.p1Score >= state.p2Score ? 1 : 2, `reached network capacity (only ${remainingRoutes} path${remainingRoutes === 1 ? '' : 's'} remaining)`);
      return;
    }

    showToast("AI Move", `AI Conductor claimed route from ${cityMap[route.from].name} to ${cityMap[route.to].name}!`, "🤖");
    state.currentTurn = 1;
    updateUI();
  } else {
    // Cannot afford any route: draw tickets
    drawRandomTickets(2);
    showToast("AI Move", "AI Conductor drew 2 transit tickets.", "🤖");
    state.currentTurn = 1;
    updateUI();
  }
}

// Draw Tickets (Ratio Flight:Road:Train:Joker = 3:5:4:1, Total = 13 units)
function drawRandomTickets(playerNum) {
  const rollTicket = () => {
    // Total weight = 3 (flight) + 5 (road) + 4 (train) + 1 (joker) = 13
    const rand = Math.floor(Math.random() * 13);
    if (rand < 3) return 'flight';         // 3/13 (~23.1%)
    if (rand < 8) return 'road';           // 5/13 (~38.5%)
    if (rand < 12) return 'train';         // 4/13 (~30.8%)
    return 'joker';                        // 1/13 (~7.7%)
  };

  const t1 = rollTicket();
  const t2 = rollTicket();
  const t = playerNum === 1 ? state.p1Tickets : state.p2Tickets;
  t[t1]++;
  t[t2]++;
}

document.getElementById('drawTicketsBtn').addEventListener('click', () => {
  if (state.gameOver) return;
  if (state.mode === 'p2p' && state.currentTurn !== state.myNum) {
    showToast("Wait Your Turn", "It is your opponent's turn to play.", "⏳");
    return;
  }
  if (state.mode === 'ai' && state.currentTurn === 2) return;

  drawRandomTickets(state.currentTurn);
  showToast("Tickets Drawn!", "Added 2 transit tickets to your hand.", "🎫");

  state.currentTurn = state.currentTurn === 1 ? 2 : 1;
  updateUI();

  if (state.mode === 'p2p' && peerEngine) {
    peerEngine.send({ type: 'SYNC_STATE', state });
  }

  if (state.mode === 'ai' && state.currentTurn === 2 && !state.gameOver) {
    setTimeout(playAITurn, 850);
  }
});

// Confetti VFX Engine for Victory Screen
let victoryParticles = [];
let confettiAnimId = null;

function spawnVictoryConfetti() {
  const canvas = document.getElementById('victoryConfettiCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const colors = ['#f59e0b', '#38bdf8', '#a855f7', '#ef4444', '#10b981', '#ec4899', '#facc15'];
  victoryParticles = [];

  for (let i = 0; i < 150; i++) {
    victoryParticles.push({
      x: canvas.width / 2 + (Math.random() - 0.5) * 200,
      y: canvas.height * 0.45,
      vx: (Math.random() - 0.5) * 16,
      vy: Math.random() * -14 - 4,
      size: 5 + Math.random() * 6,
      color: colors[Math.floor(Math.random() * colors.length)],
      rotation: Math.random() * 360,
      vRot: (Math.random() - 0.5) * 10,
      gravity: 0.35 + Math.random() * 0.2,
      opacity: 1
    });
  }

  if (confettiAnimId) cancelAnimationFrame(confettiAnimId);

  function renderConfetti() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = victoryParticles.length - 1; i >= 0; i--) {
      const p = victoryParticles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.gravity;
      p.rotation += p.vRot;
      p.vx *= 0.99;

      if (p.y > canvas.height + 20) {
        victoryParticles.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rotation * Math.PI) / 180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 1.5);
      ctx.restore();
    }

    if (victoryParticles.length > 0) {
      confettiAnimId = requestAnimationFrame(renderConfetti);
    }
  }

  confettiAnimId = requestAnimationFrame(renderConfetti);
}

function endGame(winnerNum, reason) {
  state.gameOver = true;
  const winnerName = winnerNum === 1 ? state.p1Name : state.p2Name;
  const p1Final = state.p1Score;
  const p2Final = state.p2Score;

  let grandWinner = winnerName;
  let isTie = false;
  if (p1Final > p2Final) {
    grandWinner = state.p1Name;
  } else if (p2Final > p1Final) {
    grandWinner = state.p2Name;
  } else {
    isTie = true;
  }

  const modal = document.getElementById('victoryModal');
  const icon = document.getElementById('victoryIcon');
  const title = document.getElementById('victoryWinnerTitle');
  const sub = document.getElementById('victoryWinnerSubtitle');

  if (isTie) {
    icon.textContent = "🤝";
    title.textContent = "HONORABLE DRAW!";
    sub.textContent = `Both conductors engineered networks of equal mastery (${p1Final} pts each) before paths ran out!`;
  } else {
    icon.textContent = grandWinner === state.p1Name ? "🏆" : "🤖";
    title.textContent = `${grandWinner.toUpperCase()} VICTORIOUS!`;
    sub.textContent = `${grandWinner} completed the expedition with superior strategic route planning! (${reason})`;
  }

  // Populate scoreboard
  document.getElementById('vicP1Name').textContent = state.p1Name;
  document.getElementById('vicP1Score').textContent = `${p1Final} pts`;
  document.getElementById('vicP1Stats').textContent = `${state.p1StatesCount}/17 states • ${state.p1TotalKm.toLocaleString()} km`;

  document.getElementById('vicP2Name').textContent = state.p2Name;
  document.getElementById('vicP2Score').textContent = `${p2Final} pts`;
  document.getElementById('vicP2Stats').textContent = `${state.p2StatesCount}/17 states • ${state.p2TotalKm.toLocaleString()} km`;

  modal.style.display = 'flex';
  spawnVictoryConfetti();

}

// Play Again button inside victory modal
document.getElementById('vicPlayAgainBtn').addEventListener('click', () => {
  document.getElementById('victoryModal').style.display = 'none';
  if (confettiAnimId) cancelAnimationFrame(confettiAnimId);
  resetGameSession();
});

// Reset Board View
document.getElementById('centerMapBtn').addEventListener('click', () => {
  resetBoardView();
});

// Forfeit
document.getElementById('forfeitBtn').addEventListener('click', () => {
  if (confirm("Are you sure you want to resign the expedition?")) {
    endGame(state.myNum === 1 ? 2 : 1, "won by opponent resignation");
  }
});

// Modal and Tabs
const lobbyModal = document.getElementById('lobbyModal');
const tabAI = document.getElementById('tabAI');
const tabCreate = document.getElementById('tabCreate');
const tabJoin = document.getElementById('tabJoin');
const viewAI = document.getElementById('viewAI');
const viewCreate = document.getElementById('viewCreate');
const viewJoin = document.getElementById('viewJoin');

tabAI.addEventListener('click', () => switchTab('ai'));
tabCreate.addEventListener('click', () => switchTab('create'));
tabJoin.addEventListener('click', () => switchTab('join'));

function switchTab(tab) {
  [tabAI, tabCreate, tabJoin].forEach(b => b.classList.remove('active'));
  viewAI.style.display = 'none';
  viewCreate.style.display = 'none';
  viewJoin.style.display = 'none';

  if (tab === 'ai') {
    tabAI.classList.add('active');
    viewAI.style.display = 'block';
  } else if (tab === 'create') {
    tabCreate.classList.add('active');
    viewCreate.style.display = 'block';
  } else {
    tabJoin.classList.add('active');
    viewJoin.style.display = 'block';
  }
}

document.getElementById('openLobbyBtn').addEventListener('click', () => {
  lobbyModal.style.display = 'flex';
});

const closeLobbyBtn = document.getElementById('closeLobbyBtn');
if (closeLobbyBtn) {
  closeLobbyBtn.addEventListener('click', () => {
    lobbyModal.style.display = 'none';
  });
}

// Start AI Match
document.getElementById('startAIBtn').addEventListener('click', () => {
  const nick = document.getElementById('nicknameInput').value.trim() || 'Conductor-1';
  state.mode = 'ai';
  state.p1Name = nick;
  state.p2Name = 'AI Conductor';
  state.myNum = 1;
  resetGameSession();
  lobbyModal.style.display = 'none';
});

// Host P2P Room
document.getElementById('hostRoomBtn').addEventListener('click', () => {
  const nick = document.getElementById('nicknameInput').value.trim() || 'Conductor-1';
  const customRoom = document.getElementById('roomNameInput').value.trim();
  state.mode = 'p2p';
  state.isHost = true;
  state.myNum = 1;
  state.p1Name = nick;

  initP2P();
  const roomCode = peerEngine.initHost(customRoom);
  
  const waitingArea = document.getElementById('hostWaitingArea');
  const shareLinkInput = document.getElementById('shareLinkInput');
  waitingArea.style.display = 'block';

  const url = `${window.location.origin}${window.location.pathname}?room=${roomCode}`;
  shareLinkInput.value = url;
});

// Join P2P Room
document.getElementById('connectRoomBtn').addEventListener('click', () => {
  const nick = document.getElementById('nicknameInput').value.trim() || 'Conductor-2';
  const code = document.getElementById('joinRoomCodeInput').value.trim();
  if (!code) {
    alert("Please enter a room code!");
    return;
  }
  state.mode = 'p2p';
  state.isHost = false;
  state.myNum = 2;
  state.p2Name = nick;

  initP2P();
  peerEngine.initJoin(code);
});

function initP2P() {
  if (peerEngine) peerEngine.destroy();

  peerEngine = new PeerEngine({
    gamePrefix: 'c4a',
    onStatus: (msg) => {
      const statusEl = document.getElementById('joinStatusText');
      if (statusEl) statusEl.textContent = msg;
    },
    onConnected: ({ isHost }) => {
      lobbyModal.style.display = 'none';
      if (isHost) {
        peerEngine.send({
          type: 'HELLO_HOST',
          p1Name: state.p1Name,
          state: state
        });
      } else {
        peerEngine.send({
          type: 'HELLO_CLIENT',
          p2Name: state.p2Name
        });
      }
      updateUI();
    },
    onData: (data) => {
      if (data.type === 'HELLO_HOST') {
        state = data.state;
        state.p1Name = data.p1Name;
        state.myNum = 2;
        updateVisuals();
        updateUI();
      } else if (data.type === 'HELLO_CLIENT') {
        state.p2Name = data.p2Name;
        peerEngine.send({ type: 'SYNC_STATE', state });
        updateUI();
      } else if (data.type === 'SYNC_STATE') {
        state = data.state;
        updateVisuals();
        updateUI();
      }
    },
    onDisconnected: () => {
      alert("Opponent has disconnected from the US transit match!");
    }
  });
}

function resetGameSession() {
  state.claimed = {};
  state.p1Routes = [];
  state.p2Routes = [];
  state.p1Score = 0;
  state.p2Score = 0;
  state.p1TotalKm = 0;
  state.p2TotalKm = 0;
  state.p1StatesCount = 0;
  state.p2StatesCount = 0;
  // Randomize first player to start (1 or 2)
  state.currentTurn = Math.random() < 0.5 ? 1 : 2;
  state.gameOver = false;
  state.p1Tickets = { train: 3, road: 3, flight: 2, joker: 1 };
  state.p2Tickets = { train: 3, road: 3, flight: 2, joker: 1 };
  state.completedLog = [];

  // Randomize Team Colors (Blue vs Red)
  const isP1Blue = Math.random() < 0.5;
  state.p1Color = isP1Blue ? '#38bdf8' : '#f43f5e';
  state.p2Color = isP1Blue ? '#f43f5e' : '#38bdf8';
  const myTeamName = (state.myNum === 1 ? state.p1Color : state.p2Color) === '#38bdf8' ? 'TEAM BLUE 🔵' : 'TEAM RED 🔴';

  // Deal 4 shared high-stakes quests on the board
  const shuffled = [...MISSIONS_POOL].sort(() => 0.5 - Math.random());
  state.activeMissions = [shuffled[0], shuffled[1], shuffled[2], shuffled[3]];

  renderCityPins();
  updateVisuals();
  updateUI();

  // If AI starts first, trigger AI move
  if (state.mode === 'ai' && state.currentTurn === 2) {
    setTimeout(aiTurn, 1000);
  }

  // Prompt player what team color they are playing
  setTimeout(() => {
    const starterName = state.currentTurn === state.myNum ? "You start first!" : `${state.mode === 'ai' ? 'AI' : 'Opponent'} starts first!`;
    showToast("Match Started!", `You are ${myTeamName}. ${starterName}`, "🎲");
  }, 400);
}

window.addEventListener('DOMContentLoaded', () => {
  initMap();
  resetGameSession();

  const params = new URLSearchParams(window.location.search);
  const room = params.get('room');
  if (room) {
    lobbyModal.style.display = 'flex';
    switchTab('join');
    document.getElementById('joinRoomCodeInput').value = room;
  }
});
