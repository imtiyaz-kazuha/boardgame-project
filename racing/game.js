/* =========================================================================
 * IMTI CORSA GT v7.2 — ASSETTO CORSA & iRACING LEVEL TELEMETRY & GT3 SIM
 * ========================================================================= */

// --- 1. CIRCUITS DATABASE WITH 3D ELEVATIONS & DISTINCT ATMOSPHERES ---
const CIRCUITS = {
  solaris: {
    name: "Solaris GP",
    sub: "14 Turns • 2 DRS Zones • Modern Cityscape",
    theme: "solaris",
    drsZones: [
      { detect: 0.90, start: 0.94, end: 0.14 },
      { detect: 0.64, start: 0.68, end: 0.78 }
    ],
    // Variable track width: wide straights for overtaking, narrow corners/esses (half width in metres)
    widthProfile: [
      { t: 0.00, half: 13.5 },
      { t: 0.13, half: 13.5 },
      { t: 0.19, half: 7.6 },
      { t: 0.23, half: 6.8 },
      { t: 0.27, half: 6.4 },
      { t: 0.34, half: 6.4 },
      { t: 0.42, half: 7.0 },
      { t: 0.50, half: 6.6 },
      { t: 0.58, half: 6.0 },
      { t: 0.64, half: 5.6 },
      { t: 0.70, half: 5.6 },
      { t: 0.75, half: 6.0 },
      { t: 0.80, half: 7.4 },
      { t: 0.88, half: 12.0 },
      { t: 0.93, half: 13.5 },
      { t: 0.97, half: 12.8 }
    ],
    points: [
      new THREE.Vector3(0, 0, -320), new THREE.Vector3(0, 2, 260),
      new THREE.Vector3(95, 6, 340), new THREE.Vector3(185, 4, 225),
      new THREE.Vector3(270, 7, 290), new THREE.Vector3(370, 9, 210),
      new THREE.Vector3(470, 12, 275), new THREE.Vector3(560, 8, 120),
      new THREE.Vector3(440, 5, -30), new THREE.Vector3(260, 2, -10),
      new THREE.Vector3(220, 4, -140), new THREE.Vector3(430, 8, -240),
      new THREE.Vector3(380, 5, -390), new THREE.Vector3(200, 2, -430),
      new THREE.Vector3(55, 0, -440)
    ]
  },
  monza: {
    name: "Monza Speed",
    sub: "11 Turns • 2 DRS Zones • Autumn Parkland",
    theme: "monza",
    drsZones: [{ start: 0.92, end: 0.17 }, { start: 0.52, end: 0.66 }],
    points: [
      new THREE.Vector3(0, 0, -420), new THREE.Vector3(0, 1, 380),
      new THREE.Vector3(48, 3, 445), new THREE.Vector3(105, 4, 415),
      new THREE.Vector3(280, 8, 490), new THREE.Vector3(425, 6, 345),
      new THREE.Vector3(465, 4, 270), new THREE.Vector3(540, 3, 180),
      new THREE.Vector3(460, 1, -160), new THREE.Vector3(390, 3, -250),
      new THREE.Vector3(330, 5, -320), new THREE.Vector3(190, 2, -520),
      new THREE.Vector3(45, 0, -540)
    ]
  },
  spa: {
    name: "Spa-Francorchamps",
    sub: "19 Turns • Eau Rouge Hillclimb & Blanchimont",
    theme: "spa",
    drsZones: [{ start: 0.94, end: 0.12 }, { start: 0.20, end: 0.36 }],
    points: [
      new THREE.Vector3(-125, 2, -420), new THREE.Vector3(-140, 0, -180),
      new THREE.Vector3(-140, 4, 80),   new THREE.Vector3(-110, 19, 200),
      new THREE.Vector3(-30, 30, 240),  new THREE.Vector3(50, 35, 200),
      new THREE.Vector3(140, 32, 110),  new THREE.Vector3(240, 25, -10),
      new THREE.Vector3(350, 19, -160), new THREE.Vector3(455, 10, -315),
      new THREE.Vector3(535, 8, -285),  new THREE.Vector3(495, 6, -155),
      new THREE.Vector3(390, 4, -70),   new THREE.Vector3(310, 5, 0),
      new THREE.Vector3(360, 11, 130),  new THREE.Vector3(410, 17, 260),
      new THREE.Vector3(360, 19, 380),  new THREE.Vector3(250, 21, 460),
      new THREE.Vector3(130, 16, 480),  new THREE.Vector3(10, 12, 430),
      new THREE.Vector3(-110, 7, 350),  new THREE.Vector3(-230, 4, 240),
      new THREE.Vector3(-270, 2, 70),   new THREE.Vector3(-260, 1, -120),
      new THREE.Vector3(-235, 1, -280), new THREE.Vector3(-185, 1, -395)
    ]
  },
  silverstone: {
    name: "Silverstone GP",
    sub: "18 Turns • Maggotts, Becketts & Stowe",
    theme: "silverstone",
    drsZones: [{ start: 0.94, end: 0.12 }, { start: 0.44, end: 0.58 }],
    points: [
      new THREE.Vector3(-140, 0, -320), new THREE.Vector3(-140, 2, 120),
      new THREE.Vector3(-70, 4, 230),   new THREE.Vector3(50, 6, 270),
      new THREE.Vector3(140, 8, 180),   new THREE.Vector3(200, 5, 90),
      new THREE.Vector3(160, 3, -10),   new THREE.Vector3(240, 4, -140),
      new THREE.Vector3(360, 7, -120),  new THREE.Vector3(450, 5, 0),
      new THREE.Vector3(430, 3, 190),   new THREE.Vector3(340, 5, 330),
      new THREE.Vector3(240, 7, 410),   new THREE.Vector3(130, 4, 480),
      new THREE.Vector3(-30, 2, 490),   new THREE.Vector3(-160, 1, 380),
      new THREE.Vector3(-250, 2, 210),  new THREE.Vector3(-260, 0, 10),
      new THREE.Vector3(-245, 0, -210), new THREE.Vector3(-205, 0, -325)
    ]
  },
  suzuka: {
    name: "Suzuka Circuit",
    sub: "16 Turns • High-Speed Esses & 130R",
    theme: "suzuka",
    drsZones: [{ start: 0.93, end: 0.13 }, { start: 0.78, end: 0.88 }],
    points: [
      new THREE.Vector3(0, 0, -260), new THREE.Vector3(0, 3, 210),
      new THREE.Vector3(95, 7, 285), new THREE.Vector3(175, 12, 180),
      new THREE.Vector3(255, 14, 240), new THREE.Vector3(345, 11, 145),
      new THREE.Vector3(450, 8, 235), new THREE.Vector3(580, 5, 150),
      new THREE.Vector3(620, 3, 10), new THREE.Vector3(455, 6, -95),
      new THREE.Vector3(355, 9, -20), new THREE.Vector3(390, 11, -240),
      new THREE.Vector3(260, 7, -390), new THREE.Vector3(105, 3, -320),
      new THREE.Vector3(35, 1, -385)
    ]
  },
  nurburgring: {
    name: "Nürburgring GP",
    sub: "15 Turns • Dunlop Hairpin & Eifel Hills",
    theme: "nurburgring",
    drsZones: [{ start: 0.94, end: 0.15 }, { start: 0.58, end: 0.72 }],
    points: [
      new THREE.Vector3(-60, 14, -300), new THREE.Vector3(-60, 10, 160),
      new THREE.Vector3(-10, 2, 250),   new THREE.Vector3(70, 0, 270),
      new THREE.Vector3(120, 6, 190),   new THREE.Vector3(70, 14, 100),
      new THREE.Vector3(140, 20, 40),   new THREE.Vector3(240, 26, -10),
      new THREE.Vector3(330, 30, -90),  new THREE.Vector3(370, 24, -210),
      new THREE.Vector3(290, 19, -300), new THREE.Vector3(180, 16, -240),
      new THREE.Vector3(95, 14, -335),  new THREE.Vector3(185, 17, -435),
      new THREE.Vector3(90, 15, -490),  new THREE.Vector3(-10, 14, -445)
    ]
  },
  interlagos: {
    name: "Interlagos",
    sub: "Lakeside Loop • Brazilian Parkland Sunset",
    theme: "interlagos",
    drsZones: [{ start: 0.99, end: 0.17 }, { start: 0.50, end: 0.62 }],
    points: [
      new THREE.Vector3(0, 0, -420),     new THREE.Vector3(0, 2, 120),
      new THREE.Vector3(15, 4, 340),     new THREE.Vector3(95, 8, 430),
      new THREE.Vector3(185, 11, 395),   new THREE.Vector3(225, 13, 300),
      new THREE.Vector3(305, 11, 265),   new THREE.Vector3(395, 8, 315),
      new THREE.Vector3(505, 6, 255),    new THREE.Vector3(560, 7, 135),
      new THREE.Vector3(545, 9, -10),    new THREE.Vector3(470, 10, -75),
      new THREE.Vector3(430, 11, -175),  new THREE.Vector3(495, 9, -285),
      new THREE.Vector3(440, 7, -400),   new THREE.Vector3(320, 4, -475),
      new THREE.Vector3(190, 2, -455),   new THREE.Vector3(75, 0, -470)
    ]
  }
};

const TRACK_HALF_WIDTH = 9.0;
const KERB_WIDTH = 1.75;
const KERB_HEIGHT = 0.145;
const WALL_OFFSET = 14.5;
const RUNOFF_WIDTH = WALL_OFFSET - TRACK_HALF_WIDTH;
const TRACK_SAMPLES = 1000;

// Interpolated half-width at track position t (0..1). Circuits without a profile keep the base width.
function circuitHalfWidthAt(spec, t) {
  const prof = spec && spec.widthProfile;
  if (!prof || prof.length === 0) return TRACK_HALF_WIDTH;
  for (let k = 0; k < prof.length; k++) {
    const a = prof[k];
    const b = prof[(k + 1) % prof.length];
    const t0 = a.t;
    const t1 = (k + 1 === prof.length) ? b.t + 1 : b.t;
    let tt = t;
    if (tt < t0) tt += 1;
    if (tt >= t0 && tt <= t1) {
      const u = (tt - t0) / Math.max(1e-6, t1 - t0);
      const su = u * u * (3 - 2 * u);
      return a.half + (b.half - a.half) * su;
    }
  }
  return prof[0].half;
}

let currentCircuitKey = 'solaris';
let trackCurve = null;
let trackSamples = [];
let totalTrackLength = 1;
let minX = 0, maxX = 1, minZ = 0, maxZ = 1;
let isMenuOpen = true;
let startGantryLights = [];

// Championship Race Mode State
let targetRaceLaps = 3;
let isRaceFinished = false;
let raceStartTime = performance.now();

// Graphics Profile & Adaptive Performance Engine
let currentGraphicsTier = 'auto'; // 'auto', 'ultra', 'medium', 'low'
let activeEffectiveTier = 'medium';
let isWeakDevice = false;

function detectHardwareProfile() {
  const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
  let gpuString = 'Generic GPU';
  if (gl) {
    const debugInfo = gl.getExtension('WEBGL_debug_renderer_info');
    if (debugInfo) {
      gpuString = gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL) || 'Unknown GPU';
    }
  }

  const isMobileOrTablet = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini|Tablet/i.test(navigator.userAgent) || (navigator.maxTouchPoints && navigator.maxTouchPoints > 1);
  const memoryGB = navigator.deviceMemory || 4;
  const cpuCores = navigator.hardwareConcurrency || 4;

  const lowEndGpuPatterns = /Mali-4|Mali-T|Adreno 3|Adreno 505|Adreno 506|Intel HD Graphics|PowerVR/i;
  const isWeakGPU = lowEndGpuPatterns.test(gpuString);

  if (isWeakGPU || memoryGB < 3 || cpuCores <= 2 || (isMobileOrTablet && memoryGB <= 4)) {
    isWeakDevice = true;
    activeEffectiveTier = 'low';
  } else if (!isMobileOrTablet && memoryGB >= 8 && cpuCores >= 6) {
    activeEffectiveTier = 'ultra';
  } else {
    activeEffectiveTier = 'medium';
  }

  const badge = document.getElementById('detectedGpuBadge');
  if (badge) {
    badge.textContent = isWeakDevice ? 'Weak mobile detected' : 'Stable hardware';
    badge.className = 'badge-status ' + (isWeakDevice ? 'warn' : 'ok');
  }
}

function applyGraphicsTier(tier) {
  currentGraphicsTier = tier;
  const effective = (tier === 'auto') ? activeEffectiveTier : tier;

  if (effective === 'low') {
    renderer.setPixelRatio(0.75); // Lower pixel fill rate for weak phones
    configureShadowQuality(false);
    currentFogMultiplier = 0.6;
    if (environmentPropsGroup) environmentPropsGroup.visible = false; // Hide scenery to preserve 60FPS on weak phones
    setAtmosphereBudgets(0, 0);
  } else if (effective === 'medium') {
    renderer.setPixelRatio(1.0);
    configureShadowQuality(true, 1024, 64);
    currentFogMultiplier = 0.9;
    if (environmentPropsGroup) environmentPropsGroup.visible = true;
    setAtmosphereBudgets(0, 6);
  } else if (effective === 'ultra') {
    const dpr = Math.min(window.devicePixelRatio || 1.0, 1.35);
    renderer.setPixelRatio(dpr);
    configureShadowQuality(true, 2048, 88);
    currentFogMultiplier = 1.0;
    if (environmentPropsGroup) environmentPropsGroup.visible = true;
    setAtmosphereBudgets(0, 16);
  }

  if (scene.fog) scene.fog.density = themeFogDensity * currentFogMultiplier;

  // Cinematic post FX, volumetric clouds, god rays and wet puddle reflections run on medium and ultra only.
  postFX.enabled = effective !== 'low';
  postFX.godRaysEnabled = effective !== 'low';
  postFX.godStrength = effective === 'ultra' ? 0.46 : 0.34;
  postFX.ssaoStrength = effective === 'ultra' ? 0.78 : (effective === 'medium' ? 0.58 : 0);
  if (postFX.material) resizePostFX();
  if (puddleReflector) puddleReflector.visible = effective !== 'low';
  if (sunShaftGroup) sunShaftGroup.visible = false;
  setVolumetricCloudQuality(effective);

  const quickBtn = document.getElementById('graphicsQuickBtn');
  if (quickBtn) quickBtn.textContent = `GFX · ${effective.toUpperCase()}`;

  const valQuick = document.getElementById('valGfxQuick');
  if (valQuick) valQuick.textContent = `${tier.toUpperCase()} (${effective.toUpperCase()})`;

  const menuTierSelect = document.getElementById('menuGraphicsTier');
  if (menuTierSelect && menuTierSelect.value !== tier) menuTierSelect.value = tier;

  // GLTF trees use fewer trees on lower tiers, so rebuild them when the tier changes.
  if (treeModelAssets.loaded && lastTreeTheme && trackSamples && trackSamples.length && lastTreeTier !== effective) {
    buildTrackTrees(lastTreeTheme);
  }
}

// Adaptive Runtime Frame-Time Auto-Scaling
let frameCounter = 0;
let frameTimeAccum = 0;

function evaluateAdaptivePerformance(dt) {
  if (currentGraphicsTier !== 'auto') return;
  frameCounter++;
  frameTimeAccum += dt;

  // Check every 90 frames (~1.5 seconds)
  if (frameCounter >= 90) {
    const avgFps = frameCounter / frameTimeAccum;
    if (avgFps < 31 && activeEffectiveTier !== 'low') {
      // Step down one tier at a time so one slow patch does not remove all effects at once.
      activeEffectiveTier = activeEffectiveTier === 'ultra' ? 'medium' : 'low';
      applyGraphicsTier('auto');
    } else if (avgFps > 57 && isWeakDevice === false && activeEffectiveTier === 'medium') {
      // Very smooth performance -> elevate to ultra
      activeEffectiveTier = 'ultra';
      applyGraphicsTier('auto');
    }
    frameCounter = 0;
    frameTimeAccum = 0;
  }
}

// --- 2. THREE.JS SCENE, SKY DOME, SUN HALO & SCENERY ---
const canvas = document.getElementById('gameCanvas');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(1.0);
renderer.shadowMap.enabled = false;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.shadowMap.autoUpdate = false;
renderer.shadowMap.needsUpdate = true;
if (THREE.ACESFilmicToneMapping !== undefined) {
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.10;
}
// Use linear output so authored hex colors and textures display as intended (sRGB output made the scene washed out/white).
if (THREE.LinearEncoding !== undefined) {
  renderer.outputEncoding = THREE.LinearEncoding;
}

const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x131e33, 0.0005);
const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 3400);

// --- CINEMATIC POST FX: speed motion blur, film grade, vignette and grain ---
const POST_VERTEX_SHADER = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;
const POST_FRAGMENT_SHADER = `
  uniform sampler2D tDiffuse;
  uniform sampler2D tDepth;
  uniform vec2 uResolution;
  uniform float uTime;
  uniform float uBlur;
  uniform vec2 uSunUV;
  uniform float uSunVisibility;
  uniform float uGodStrength;
  uniform vec3 uSunTint;
  uniform float uCameraNear;
  uniform float uCameraFar;
  uniform float uGodDepthEnabled;
  uniform float uSSAOStrength;
  uniform mat4 uInvProjection;
  uniform mat4 uProjectionMatrix;
  varying vec2 vUv;

  vec3 sceneAt(vec2 uv) {
    return texture2D(tDiffuse, clamp(uv, vec2(0.001), vec2(0.999))).rgb;
  }

  float linearPostDepth(float d) {
    float z = d * 2.0 - 1.0;
    return (2.0 * uCameraNear * uCameraFar) / (uCameraFar + uCameraNear - z * (uCameraFar - uCameraNear));
  }

  float godHash(vec2 p) {
    return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
  }

  // How much sunlight can pass through this sample toward the sun.
  // Depth keeps the rays behind buildings, trees and the car for real silhouettes.
  float godMask(vec2 p) {
    vec2 inb = step(vec2(0.0), p) * step(p, vec2(1.0));
    if (inb.x * inb.y < 0.5) return 0.0;
    vec2 pc = clamp(p, vec2(0.001), vec2(0.999));
    float luma = dot(sceneAt(pc), vec3(0.2126, 0.7152, 0.0722));
    if (uGodDepthEnabled > 0.5) {
      float sky = smoothstep(1300.0, 1900.0, linearPostDepth(texture2D(tDepth, pc).x));
      return sky * smoothstep(0.05, 0.38, luma);
    }
    return smoothstep(0.16, 0.62, luma);
  }

  vec3 viewPosFromDepth(vec2 uv, float rawDepth) {
    vec4 clip = vec4(uv * 2.0 - 1.0, rawDepth * 2.0 - 1.0, 1.0);
    vec4 v = uInvProjection * clip;
    return v.xyz / max(v.w, 0.00001);
  }

  // Depth-only SSAO: sample a hemisphere around a normal rebuilt from neighbouring depths.
  // This darkens tight gaps around the car, kerbs, walls and tree bases.
  float computeSSAO(vec2 uv) {
    if (uGodDepthEnabled < 0.5) return 1.0;
    vec2 cuv = clamp(uv, vec2(0.001), vec2(0.999));
    float rawD = texture2D(tDepth, cuv).x;
    if (rawD >= 0.9998) return 1.0;
    vec3 p = viewPosFromDepth(cuv, rawD);
    float viewDist = -p.z;
    if (viewDist < 1.0 || viewDist > 78.0) return 1.0;
    vec2 tx = 1.2 / uResolution;
    vec2 lo = vec2(0.001), hi = vec2(0.999);
    vec2 uvR = clamp(cuv + vec2(tx.x, 0.0), lo, hi);
    vec2 uvL = clamp(cuv - vec2(tx.x, 0.0), lo, hi);
    vec2 uvU = clamp(cuv + vec2(0.0, tx.y), lo, hi);
    vec2 uvD = clamp(cuv - vec2(0.0, tx.y), lo, hi);
    float dR = texture2D(tDepth, uvR).x;
    float dL = texture2D(tDepth, uvL).x;
    float dU = texture2D(tDepth, uvU).x;
    float dD = texture2D(tDepth, uvD).x;
    if (dR >= 0.9998 || dL >= 0.9998 || dU >= 0.9998 || dD >= 0.9998) return 1.0;
    vec3 pR = viewPosFromDepth(uvR, dR);
    vec3 pL = viewPosFromDepth(uvL, dL);
    vec3 pU = viewPosFromDepth(uvU, dU);
    vec3 pD = viewPosFromDepth(uvD, dD);
    // Skip silhouettes where the neighbours jump to another object.
    if (abs(pR.z - pL.z) > 2.0 || abs(pU.z - pD.z) > 2.0) return 1.0;
    // Symmetric differences keep the rebuilt normal smooth on flat and curved surfaces.
    vec3 normal = normalize(cross(pU - pD, pR - pL));
    if (dot(normal, -p) < 0.0) normal = -normal;
    vec3 upAxis = abs(normal.y) < 0.9 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
    vec3 tangent = normalize(cross(upAxis, normal));
    vec3 bitangent = cross(normal, tangent);
    float radius = 0.8;
    float distFade = 1.0 - smoothstep(30.0, 72.0, viewDist);
    // Distance-scaled bias stops flat asphalt and walls from shading themselves.
    float bias = 0.020 + viewDist * 0.0016;
    float occ = 0.0;
    // Fixed golden-angle spiral. No per-pixel random rotation, so the result has no speckle.
    for (int i = 0; i < 8; i++) {
      float fi = float(i);
      float ang = fi * 2.3999632 + 0.35;
      float rad = sqrt((fi + 0.5) / 8.0) * radius;
      vec3 offset = (tangent * cos(ang) + bitangent * sin(ang)) * rad + normal * (0.12 + 0.36 * rad);
      vec4 clip = uProjectionMatrix * vec4(p + offset, 1.0);
      vec2 suv = clip.xy / max(clip.w, 0.00001) * 0.5 + 0.5;
      if (suv.x < 0.002 || suv.x > 0.998 || suv.y < 0.002 || suv.y > 0.998) continue;
      float sd = texture2D(tDepth, suv).x;
      if (sd >= 0.9998) continue;
      vec3 sv = viewPosFromDepth(suv, sd);
      float deltaZ = sv.z - (p.z + offset.z);
      float distToSample = abs(p.z - sv.z);
      float range = 1.0 - smoothstep(radius * 0.9, radius * 2.4, distToSample);
      occ += range * smoothstep(bias, bias + 0.10, deltaZ);
    }
    float ao = 1.0 - (occ / 8.0) * 1.20 * distFade;
    return clamp(ao, 0.45, 1.0);
  }

  // Soft radial scattering march from each pixel toward the sun.
  vec3 volumetricGodRays(vec2 uv) {
    vec2 sun = uSunUV;
    vec2 delta = (sun - uv) / 10.0;
    float jitter = godHash(gl_FragCoord.xy + fract(uTime) * 43.0);
    vec2 p = uv + delta * jitter;
    vec3 acc = vec3(0.0);
    float decay = 1.0;
    float weights = 0.0;
    for (int i = 0; i < 10; i++) {
      float mask = godMask(p);
      float radial = exp(-length(p - sun) * 1.25);
      acc += vec3(mask * radial * decay);
      weights += decay;
      decay *= 0.925;
      p += delta;
    }
    acc /= max(weights, 0.001);
    float sunDist = length(uv - sun);
    float halo = exp(-sunDist * 1.8) * 0.28 + exp(-sunDist * 0.5) * 0.12;
    float ang = atan(uv.y - sun.y, uv.x - sun.x);
    float shaft = 0.88 + 0.12 * (0.65 * sin(ang * 7.0 + sin(ang * 2.3) * 1.4 + uTime * 0.04) + 0.35 * sin(ang * 13.0 - 0.8));
    return acc * halo * shaft * uSunTint;
  }

  void main() {
    vec2 uv = vUv;
    float speed = clamp(uBlur, 0.0, 1.0);
    vec2 center = vec2(0.5, 0.54);
    vec2 dir = uv - center;
    vec3 col = vec3(0.0);
    float total = 0.0;
    // Radial zoom blur grows with speed. Six taps keep the streak smooth at a much lower fill cost.
    for (int i = 0; i < 6; i++) {
      float f = float(i) / 5.0;
      float scale = 1.0 - f * speed * 0.034 * (0.35 + dot(dir, dir) * 2.4);
      vec2 suv = center + dir * scale + vec2(-f * speed * 0.007, 0.0);
      float w = 1.0 - f * 0.55;
      col += sceneAt(suv) * w;
      total += w;
    }
    col /= total;

    // Ambient occlusion darkens tight contact areas before the film grade.
    if (uSSAOStrength > 0.001) {
      float ao = computeSSAO(uv);
      col *= mix(1.0, ao, clamp(uSSAOStrength, 0.0, 1.0));
    }

    // Filmic golden-hour grade: gentle contrast, warm highlights, cool shadows.
    float luma = dot(col, vec3(0.2126, 0.7152, 0.0722));
    col = (col - 0.5) * 1.07 + 0.5;
    col = mix(vec3(luma), col, 1.12);
    col += vec3(0.010, 0.017, 0.032) * (1.0 - clamp(luma, 0.0, 1.0));
    col *= mix(vec3(1.0), vec3(1.055, 1.012, 0.948), smoothstep(0.25, 0.95, luma));
    col = col / (1.0 + max(col - 0.85, 0.0) * 0.35);

    // Soft volumetric god rays scatter warm light from the sun through depth-tested silhouettes.
    if (uGodStrength > 0.0001 && uSunVisibility > 0.0001) {
      vec3 rays = volumetricGodRays(uv) * (uGodStrength * uSunVisibility);
      col += rays;
    }

    // Soft film vignette and fine grain.
    vec2 vuv = uv - 0.5;
    vuv.x *= uResolution.x / max(1.0, uResolution.y);
    float vig = smoothstep(0.95, 0.28, length(vuv) * 1.15);
    col *= mix(vec3(0.74, 0.76, 0.84), vec3(1.0), vig);
    float grain = fract(sin(dot(uv * uResolution + uTime * 37.0, vec2(12.9898, 78.233))) * 43758.5453) - 0.5;
    col += grain * 0.008;
    gl_FragColor = vec4(max(col, 0.0), 1.0);
  }
`;
const postFX = {
  enabled: false,
  blur: 0,
  godRaysEnabled: false,
  godStrength: 0.5,
  ssaoStrength: 0,
  depthEnabled: false,
  depthFallback: null,
  target: null,
  material: null,
  quadScene: new THREE.Scene(),
  quadCamera: new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1)
};
(function initPostFX() {
  const rt = new THREE.WebGLRenderTarget(1, 1, {
    minFilter: THREE.LinearFilter,
    magFilter: THREE.LinearFilter,
    format: THREE.RGBAFormat,
    stencilBuffer: false
  });
  rt.texture.generateMipmaps = false;
  let depthSupported = false;
  try {
    depthSupported = !!(renderer.capabilities.isWebGL2 || (renderer.extensions && renderer.extensions.get('WEBGL_depth_texture')));
    if (depthSupported) {
      const depthTex = new THREE.DepthTexture(1, 1);
      depthTex.type = renderer.capabilities.isWebGL2 ? THREE.UnsignedIntType : THREE.UnsignedShortType;
      depthTex.format = THREE.DepthFormat;
      rt.depthTexture = depthTex;
    }
  } catch (e) {
    depthSupported = false;
    rt.depthTexture = null;
  }
  postFX.depthEnabled = depthSupported;
  postFX.target = rt;
  postFX.depthFallback = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1, THREE.RGBAFormat);
  postFX.depthFallback.needsUpdate = true;
  postFX.material = new THREE.ShaderMaterial({
    uniforms: {
      tDiffuse: { value: rt.texture },
      tDepth: { value: rt.depthTexture || postFX.depthFallback },
      uResolution: { value: new THREE.Vector2(1, 1) },
      uTime: { value: 0 },
      uBlur: { value: 0 },
      uSunUV: { value: new THREE.Vector2(0.5, 0.5) },
      uSunVisibility: { value: 0 },
      uGodStrength: { value: 0 },
      uSunTint: { value: new THREE.Color(0xffdcae) },
      uCameraNear: { value: camera.near },
      uCameraFar: { value: camera.far },
      uGodDepthEnabled: { value: depthSupported ? 1 : 0 },
      uSSAOStrength: { value: 0 },
      uInvProjection: { value: new THREE.Matrix4() },
      uProjectionMatrix: { value: new THREE.Matrix4() }
    },
    vertexShader: POST_VERTEX_SHADER,
    fragmentShader: POST_FRAGMENT_SHADER,
    depthTest: false,
    depthWrite: false
  });
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), postFX.material);
  quad.frustumCulled = false;
  postFX.quadScene.add(quad);
  resizePostFX();
})();
function resizePostFX() {
  if (!postFX.target || !postFX.material) return;
  const size = renderer.getDrawingBufferSize(new THREE.Vector2());
  const w = Math.max(1, Math.floor(size.x));
  const h = Math.max(1, Math.floor(size.y));
  postFX.target.setSize(w, h);
  if (postFX.target.depthTexture) {
    postFX.target.depthTexture.image.width = w;
    postFX.target.depthTexture.image.height = h;
  }
  postFX.material.uniforms.uResolution.value.set(w, h);
}
const _sunProjectVec = new THREE.Vector3();
const _camForwardVec = new THREE.Vector3();
function updateGodRaySunUniforms() {
  if (!postFX.material) return;
  const u = postFX.material.uniforms;
  camera.updateMatrixWorld();
  camera.getWorldDirection(_camForwardVec);
  const facing = _camForwardVec.dot(SUN_OFFSET);
  _sunProjectVec.copy(camera.position).addScaledVector(SUN_OFFSET, 2000);
  _sunProjectVec.project(camera);
  u.uSunUV.value.set(_sunProjectVec.x * 0.5 + 0.5, _sunProjectVec.y * 0.5 + 0.5);
  const edge = Math.max(Math.abs(_sunProjectVec.x), Math.abs(_sunProjectVec.y));
  u.uSunVisibility.value = facing > 0.05 ? 1.0 - Math.max(0, Math.min(1, (edge - 0.82) / 0.55)) : 0.0;
  u.uCameraNear.value = camera.near;
  u.uCameraFar.value = camera.far;
  u.uProjectionMatrix.value.copy(camera.projectionMatrix);
  u.uInvProjection.value.copy(camera.projectionMatrix).invert();
}
function renderFrame() {
  const u = postFX.material.uniforms;
  u.uTime.value = performance.now() * 0.001;
  u.uBlur.value = postFX.blur;
  u.uGodStrength.value = postFX.godRaysEnabled ? postFX.godStrength : 0;
  u.uSSAOStrength.value = postFX.depthEnabled ? postFX.ssaoStrength : 0;
  updateGodRaySunUniforms();
  updateTreeChunkVisibility();
  if (cloudLayer.mesh) cloudLayer.mesh.position.copy(camera.position);
  // One shadow-map update per frame. Puddle reflections reuse it instead of rendering it again.
  if (renderer.shadowMap.enabled) renderer.shadowMap.needsUpdate = true;
  if (!postFX.enabled) {
    renderer.setRenderTarget(null);
    renderer.render(scene, camera);
    return;
  }
  // Scene goes to an off-screen target, then the grade, blur and god-ray pass goes to the canvas.
  renderer.setRenderTarget(postFX.target);
  renderer.render(scene, camera);
  renderer.setRenderTarget(null);
  renderer.render(postFX.quadScene, postFX.quadCamera);
}

const hemiLight = new THREE.HemisphereLight(0xffedd5, 0x1e293b, 1.15);
scene.add(hemiLight);

// Direction toward the sun. The shadow map follows the player car with a tight frustum.
const SUN_OFFSET = new THREE.Vector3(-450, 320, 600).normalize();
const SUN_DISTANCE = 420;
const sunLight = new THREE.DirectionalLight(0xfffaed, 1.55);
sunLight.position.copy(SUN_OFFSET).multiplyScalar(SUN_DISTANCE);
sunLight.castShadow = false;
if (sunLight.shadow && sunLight.shadow.mapSize) {
  sunLight.shadow.mapSize.width = 1024;
  sunLight.shadow.mapSize.height = 1024;
  sunLight.shadow.bias = -0.0008;
  sunLight.shadow.normalBias = 0.08;
  sunLight.shadow.camera.near = 20;
  sunLight.shadow.camera.far = SUN_DISTANCE * 2.4;
  const d = 72;
  sunLight.shadow.camera.left = -d;
  sunLight.shadow.camera.right = d;
  sunLight.shadow.camera.top = d;
  sunLight.shadow.camera.bottom = -d;
  sunLight.shadow.camera.updateProjectionMatrix();
}
scene.add(sunLight);
scene.add(sunLight.target);

// Procedural Sky/Horizon CubeTexture for Glossy Metallic Car Clearcoat Reflections
let proceduralEnvMap = null;
function getProceduralEnvMap() {
  if (hdriEnvMap) return hdriEnvMap;
  if (proceduralEnvMap) return proceduralEnvMap;
  const makeFace = (topC, botC, horizonBand) => {
    const c = document.createElement('canvas');
    c.width = 128; c.height = 128;
    const ctx = c.getContext('2d');
    const g = ctx.createLinearGradient(0, 0, 0, 128);
    g.addColorStop(0, topC);
    if (horizonBand) g.addColorStop(0.52, horizonBand);
    g.addColorStop(1, botC);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
    return c;
  };
  const sideFace = makeFace('#0f1f3d', '#1e293b', '#f59e0b');
  const topFace = makeFace('#091124', '#16264c', null);
  const botFace = makeFace('#111827', '#090d16', null);
  proceduralEnvMap = new THREE.CubeTexture([sideFace, sideFace, topFace, botFace, sideFace, sideFace]);
  proceduralEnvMap.needsUpdate = true;
  return proceduralEnvMap;
}

let skyDomeMesh = null;
let sunDiscMesh = null;
let sunHaloMesh = null;
let environmentPropsGroup = new THREE.Group();
scene.add(environmentPropsGroup);

let proceduralGrassTexture = null;
let proceduralGrassNormalTexture = null;
function generateProceduralGrassNormalTexture() {
  if (proceduralGrassNormalTexture) return proceduralGrassNormalTexture;
  const S = 256;
  const height = new Float32Array(S * S);
  for (let y = 0; y < S; y++) {
    for (let x = 0; x < S; x++) {
      const u = x / S, v = y / S;
      height[y * S + x] = 0.5 + (fbmTile(u, v, 6, 4, 131) - 0.5) * 0.85 + (Math.random() - 0.5) * 0.12;
    }
  }
  const tex = buildNormalTextureFromHeight(height, S, S, 2.2);
  tex.repeat.set(190, 190);
  if (renderer && renderer.capabilities && typeof renderer.capabilities.getMaxAnisotropy === 'function') {
    tex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  }
  proceduralGrassNormalTexture = tex;
  return tex;
}
function generateProceduralGrassTexture() {
  if (proceduralGrassTexture) return proceduralGrassTexture;
  const c = document.createElement('canvas');
  c.width = 256; c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#d6e0d0';
  ctx.fillRect(0, 0, 256, 256);
  // Soft light and dark turf patches, drawn with wrap-around so the tile repeats cleanly
  for (let i = 0; i < 70; i++) {
    const x = Math.random() * 256, y = Math.random() * 256, r = 14 + Math.random() * 44;
    const dark = Math.random() > 0.5;
    for (let ox = -1; ox <= 1; ox++) {
      for (let oy = -1; oy <= 1; oy++) {
        const px = x + ox * 256, py = y + oy * 256;
        if (px + r < 0 || px - r > 256 || py + r < 0 || py - r > 256) continue;
        const g = ctx.createRadialGradient(px, py, 0, px, py, r);
        g.addColorStop(0, dark ? 'rgba(110,132,104,0.30)' : 'rgba(240,246,232,0.24)');
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g;
        ctx.fillRect(px - r, py - r, r * 2, r * 2);
      }
    }
  }
  // Fine blade noise
  const img = ctx.getImageData(0, 0, 256, 256);
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    const n = (Math.random() - 0.5) * 30;
    d[i] += n; d[i + 1] += n; d[i + 2] += n;
  }
  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(190, 190);
  if (renderer && renderer.capabilities && typeof renderer.capabilities.getMaxAnisotropy === 'function') {
    tex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  }
  proceduralGrassTexture = tex;
  return tex;
}

let groundMesh = new THREE.Mesh(
  new THREE.PlaneGeometry(5400, 5400),
  new THREE.MeshStandardMaterial({
    map: generateProceduralGrassTexture(),
    normalMap: generateProceduralGrassNormalTexture(),
    normalScale: new THREE.Vector2(0.9, 0.9),
    color: 0x1b3324,
    roughness: 0.96,
    metalness: 0.0
  })
);
groundMesh.rotation.x = -Math.PI / 2;
groundMesh.position.y = -0.25;
groundMesh.receiveShadow = true;
scene.add(groundMesh);

function updateCircuitAtmosphere(theme) {
  clearEnvironmentGroup();

  let topSky = '#070b19', midSky = '#16264c', lowSky = '#3b426f', horizSky = '#f59e0b';
  let fogColor = 0x131e33, fogDensity = 0.00055;
  let groundColor = 0x244f2e;
  let hemiSky = 0xffedd5, hemiGround = 0x1e293b;
  let sunColor = 0xfffaed, sunIntensity = 1.25;

  if (theme === 'spa') {
    topSky = '#0b1622'; midSky = '#1e2e3d'; lowSky = '#334856'; horizSky = '#64748b';
    fogColor = 0x1e2e3d; fogDensity = 0.00085;
    groundColor = 0x1d4529;
    hemiSky = 0xdbeafe; hemiGround = 0x0f172a;
    sunColor = 0xfef08a; sunIntensity = 1.05;
  } else if (theme === 'monza') {
    topSky = '#0f172a'; midSky = '#1e3a5f'; lowSky = '#7c2d12'; horizSky = '#ea580c';
    fogColor = 0x2a1b18; fogDensity = 0.00045;
    groundColor = 0x53521f;
    hemiSky = 0xfef3c7; hemiGround = 0x451a03;
    sunColor = 0xffedd5; sunIntensity = 1.35;
  } else if (theme === 'nurburgring') {
    topSky = '#0d131f'; midSky = '#192636'; lowSky = '#2e3d48'; horizSky = '#475569';
    fogColor = 0x1e293b; fogDensity = 0.00095;
    groundColor = 0x22452a;
    hemiSky = 0xe2e8f0; hemiGround = 0x1e293b;
    sunColor = 0xf8fafc; sunIntensity = 1.0;
  } else if (theme === 'silverstone') {
    topSky = '#0a1931'; midSky = '#183863'; lowSky = '#42688f'; horizSky = '#93c5fd';
    fogColor = 0x1e2e42; fogDensity = 0.0005;
    groundColor = 0x2a5c34;
    hemiSky = 0xe0f2fe; hemiGround = 0x1e293b;
    sunColor = 0xffffff; sunIntensity = 1.3;
  } else if (theme === 'interlagos') {
    topSky = '#101b33'; midSky = '#2b3f66'; lowSky = '#7a4a33'; horizSky = '#f97316';
    fogColor = 0x33201c; fogDensity = 0.0006;
    groundColor = 0x3f5a22;
    hemiSky = 0xfde68a; hemiGround = 0x3b1d0a;
    sunColor = 0xffd9a0; sunIntensity = 1.2;
  }

  scene.fog.color.setHex(fogColor);
  themeFogDensity = fogDensity;
  scene.fog.density = fogDensity * currentFogMultiplier;
  hemiLight.color.setHex(hemiSky);
  hemiLight.groundColor.setHex(hemiGround);
  sunLight.color.setHex(sunColor);
  sunLight.intensity = sunIntensity;
  groundMesh.material.color.setHex(groundColor);

  // Per-circuit tint for the HDRI sky, clouds and mist
  const look = THEME_LOOK[theme] || THEME_LOOK.solaris;
  hdriSkyTint = look.skyTint;
  if (hdriSkyMesh) hdriSkyMesh.material.color.setHex(hdriSkyTint);
  for (let ci = 0; ci < cloudSprites.length; ci++) cloudSprites[ci].material.color.setHex(look.cloudTint);
  for (let mi = 0; mi < mistSprites.length; mi++) mistSprites[mi].material.color.setHex(fogColor);
  layoutMistBanks();
  if (cloudLayer.material) {
    cloudLayer.material.uniforms.uCloudLit.value.setHex(look.cloudTint).multiplyScalar(1.35);
    cloudLayer.material.uniforms.uCloudShade.value.setHex(fogColor).lerp(new THREE.Color(0x7b8fab), 0.82).multiplyScalar(0.68);
    cloudLayer.material.uniforms.uHazeColor.value.setHex(fogColor).lerp(new THREE.Color(0xd9a37a), 0.35);
    cloudLayer.material.uniforms.uOpacity.value = theme === 'spa' || theme === 'nurburgring' ? 1.05 : 0.92;
  }
  if (postFX.material) {
    postFX.material.uniforms.uSunTint.value.setHex(sunColor).lerp(new THREE.Color(0xffc98f), 0.35);
  }

  const skyCanvas = document.createElement('canvas');
  skyCanvas.width = 1024; skyCanvas.height = 512;
  const sCtx = skyCanvas.getContext('2d');
  const grad = sCtx.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0.0, topSky);
  grad.addColorStop(0.32, midSky);
  grad.addColorStop(0.56, lowSky);
  grad.addColorStop(0.74, horizSky);
  grad.addColorStop(1.0, '#0b101d');
  sCtx.fillStyle = grad;
  sCtx.fillRect(0, 0, 1024, 512);

  // Atmospheric Sun Corona Scattering Glow on Horizon
  const corona = sCtx.createRadialGradient(260, 320, 10, 260, 320, 340);
  corona.addColorStop(0.0, 'rgba(254, 240, 138, 0.55)');
  corona.addColorStop(0.35, 'rgba(249, 115, 22, 0.25)');
  corona.addColorStop(1.0, 'rgba(249, 115, 22, 0.0)');
  sCtx.fillStyle = corona;
  sCtx.fillRect(0, 0, 1024, 512);

  // Subtle Upper-Zenith Stars for Dusk/Twilight Circuits
  if (theme === 'solaris' || theme === 'monza') {
    for (let st = 0; st < 160; st++) {
      const sx = Math.random() * 1024;
      const sy = Math.random() * 190;
      const sr = 0.5 + Math.random() * 1.1;
      sCtx.fillStyle = `rgba(255, 255, 255, ${0.25 + Math.random() * 0.55})`;
      sCtx.beginPath();
      sCtx.arc(sx, sy, sr, 0, Math.PI * 2);
      sCtx.fill();
    }
  }

  // Layered Volumetric Procedural Clouds (Cirrus + Sunlit Cumulus Bands)
  for (let cl = 0; cl < 42; cl++) {
    const cx = Math.random() * 1024;
    const cy = 155 + Math.random() * 165;
    const cw = 90 + Math.random() * 210;
    const ch = 12 + Math.random() * 26;
    const cg = sCtx.createRadialGradient(cx, cy, ch * 0.1, cx, cy, cw * 0.6);
    const isWarm = cy > 250;
    cg.addColorStop(0.0, isWarm ? 'rgba(253, 224, 171, 0.24)' : 'rgba(226, 232, 240, 0.16)');
    cg.addColorStop(0.5, isWarm ? 'rgba(251, 146, 60, 0.10)' : 'rgba(148, 163, 184, 0.07)');
    cg.addColorStop(1.0, 'rgba(0, 0, 0, 0.0)');
    sCtx.fillStyle = cg;
    sCtx.fillRect(cx - cw, cy - ch * 2, cw * 2, ch * 4);
  }

  const skyTex = new THREE.CanvasTexture(skyCanvas);
  if (THREE.sRGBEncoding !== undefined) skyTex.encoding = THREE.sRGBEncoding;
  if (skyDomeMesh) scene.remove(skyDomeMesh);
  skyDomeMesh = new THREE.Mesh(
    new THREE.SphereGeometry(2200, 48, 32),
    new THREE.MeshBasicMaterial({ map: skyTex, side: THREE.BackSide, fog: false, depthWrite: false })
  );
  skyDomeMesh.renderOrder = -2;
  scene.add(skyDomeMesh);
  skyDomeMesh.visible = !hdriSkyTexture; // HDRI sky replaces the painted dome once it loads
  if (hdriSkyTexture) applyHDRIEnvironment();

  if (!sunDiscMesh) {
    sunDiscMesh = new THREE.Mesh(new THREE.CircleGeometry(95, 32), new THREE.MeshBasicMaterial({ color: 0xfef08a, fog: false }));
    sunDiscMesh.position.set(-850, 320, 1150);
    sunDiscMesh.lookAt(0, 0, 0);
    scene.add(sunDiscMesh);

    sunHaloMesh = new THREE.Mesh(new THREE.CircleGeometry(210, 32), new THREE.MeshBasicMaterial({ color: 0xf97316, transparent: true, opacity: 0.28, fog: false }));
    sunHaloMesh.position.set(-845, 320, 1145);
    sunHaloMesh.lookAt(0, 0, 0);
    scene.add(sunHaloMesh);
  }
  sunDiscMesh.visible = !hdriSkyTexture;
  if (sunHaloMesh) sunHaloMesh.visible = !hdriSkyTexture;

  if (theme === 'solaris' || theme === 'suzuka') {
    const bldgCanvas = document.createElement('canvas');
    bldgCanvas.width = 128; bldgCanvas.height = 256;
    const bCtx = bldgCanvas.getContext('2d');
    bCtx.fillStyle = '#0f172a';
    bCtx.fillRect(0, 0, 128, 256);
    for (let y = 8; y < 248; y += 10) {
      for (let x = 8; x < 120; x += 14) {
        if (Math.random() > 0.38) {
          bCtx.fillStyle = Math.random() > 0.2 ? '#fde68a' : '#38bdf8';
          bCtx.fillRect(x, y, 8, 5);
        }
      }
    }
    const bldgTex = new THREE.CanvasTexture(bldgCanvas);
    const bldgMat = new THREE.MeshLambertMaterial({ map: bldgTex });
    const darkTowerMat = new THREE.MeshLambertMaterial({ color: 0x1e293b });

    for (let i = 0; i < 90; i++) {
      const angle = (i / 90) * Math.PI * 2;
      const radius = 700 + Math.random() * 550;
      const cx = 250 + Math.cos(angle) * radius;
      const cz = -40 + Math.sin(angle) * radius;

      if (trackSamples && trackSamples.length > 0) {
        let tooClose = false;
        for (let s = 0; s < trackSamples.length; s += 8) {
          const p = trackSamples[s].pt;
          if ((cx - p.x)**2 + (cz - p.z)**2 < 45 * 45) {
            tooClose = true;
            break;
          }
        }
        if (tooClose) continue;
      }

      const w = 32 + Math.random() * 45;
      const d = 32 + Math.random() * 45;
      const h = 65 + Math.random() * 220;
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), Math.random() > 0.25 ? bldgMat : darkTowerMat);
      mesh.position.set(cx, h / 2 - 2, cz);
      environmentPropsGroup.add(mesh);
    }
  }
  // Trees are added after the circuit mesh is built (see buildTrackTrees in loadCircuit).
}

// --- HDRI SKY, IMAGE REFLECTIONS, VOLUMETRIC CLOUDS, MIST & INSTANCED TREES ---
// Sky: Poly Haven "Qwantani Sunset (Pure Sky)" (CC0), resized to a 2K JPG in assets/.
const HDRI_SKY_URL = 'assets/sky_qwantani_sunset_2k.jpg';
const HDRI_SKY_ROTATION_Y = -2.96; // Turn the HDRI sun to the same side as the directional light
let hdriSkyTexture = null;
let hdriEnvMap = null;
let hdriSkyMesh = null;
let hdriSkyTint = 0xffffff;
let themeFogDensity = 0.00055;
let currentFogMultiplier = 1.0;

const THEME_LOOK = {
  solaris:     { skyTint: 0xfff0dc, cloudTint: 0xffe4c8 },
  monza:       { skyTint: 0xffdcb4, cloudTint: 0xffd2a4 },
  spa:         { skyTint: 0xd4e0ee, cloudTint: 0xdde7f2 },
  silverstone: { skyTint: 0xf1f7ff, cloudTint: 0xffffff },
  suzuka:      { skyTint: 0xfff1e0, cloudTint: 0xffedd8 },
  nurburgring: { skyTint: 0xd6dee8, cloudTint: 0xe0e7ee },
  interlagos:  { skyTint: 0xffd7b0, cloudTint: 0xffcfa0 }
};

// Shadow map: enabled on medium and ultra, with a small frustum that follows the car.
function configureShadowQuality(enabled, mapSize = 1024, halfExtent = 72) {
  const toggled = renderer.shadowMap.enabled !== enabled;
  renderer.shadowMap.enabled = enabled;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.shadowMap.autoUpdate = false;
  sunLight.castShadow = enabled;
  if (sunLight.shadow) sunLight.shadow.radius = enabled ? 2.5 : 1;
  if (toggled) {
    // Shaders must recompile so they pick up (or drop) the shadow map path
    scene.traverse((obj) => {
      if (!obj.material) return;
      const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
      mats.forEach((m) => { if (m) m.needsUpdate = true; });
    });
    renderer.shadowMap.needsUpdate = true;
  }
  if (!enabled) return;
  const shadow = sunLight.shadow;
  const size = mapSize || 1024;
  if (shadow.mapSize.width !== size || shadow.mapSize.height !== size) {
    shadow.mapSize.set(size, size);
    if (shadow.map) {
      shadow.map.dispose();
      shadow.map = null;
    }
  }
  const cam = shadow.camera;
  cam.left = -halfExtent;
  cam.right = halfExtent;
  cam.top = halfExtent;
  cam.bottom = -halfExtent;
  cam.near = 20;
  cam.far = SUN_DISTANCE * 2.4;
  cam.updateProjectionMatrix();
  renderer.shadowMap.needsUpdate = true;
}

function updateSunShadowFollow() {
  if (!sunLight.castShadow) return;
  const tx = Math.round(car.x), ty = Math.round(car.y || 0), tz = Math.round(car.z);
  sunLight.target.position.set(tx, ty, tz);
  sunLight.target.updateMatrixWorld();
  sunLight.position.copy(sunLight.target.position).addScaledVector(SUN_OFFSET, SUN_DISTANCE);
}

function applyHDRIEnvironment() {
  if (!hdriSkyTexture) return;
  if (!hdriSkyMesh) {
    hdriSkyMesh = new THREE.Mesh(
      new THREE.SphereGeometry(2300, 48, 32),
      new THREE.MeshBasicMaterial({ map: hdriSkyTexture, side: THREE.BackSide, fog: false, depthWrite: false, toneMapped: false })
    );
    hdriSkyMesh.rotation.y = HDRI_SKY_ROTATION_Y;
    hdriSkyMesh.renderOrder = -1;
    scene.add(hdriSkyMesh);
  }
  hdriSkyMesh.material.color.setHex(hdriSkyTint);
  hdriSkyMesh.visible = true;
  if (skyDomeMesh) skyDomeMesh.visible = false;
  if (sunDiscMesh) sunDiscMesh.visible = false;
  if (sunHaloMesh) sunHaloMesh.visible = false;

  // Swap car paint and glass reflections from the procedural cube to the HDRI
  if (hdriEnvMap) {
    scene.traverse((obj) => {
      if (!obj.material) return;
      const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
      mats.forEach((m) => {
        if (m && m.envMap === proceduralEnvMap) {
          m.envMap = hdriEnvMap;
          // Car paint and glass carry their target HDRI strength. Other materials use the softer default.
          const targetIntensity = (m.userData && typeof m.userData.hdriEnvIntensity === 'number')
            ? m.userData.hdriEnvIntensity
            : (m.envMapIntensity || 1) * 0.42;
          m.envMapIntensity = targetIntensity;
          m.needsUpdate = true;
        }
      });
    });
  }
}

function initHDRIEnvironment() {
  const loader = new THREE.TextureLoader();
  loader.load(HDRI_SKY_URL, (tex) => {
    tex.encoding = THREE.LinearEncoding; // Tonemapped JPG is already display-referred
    tex.mapping = THREE.EquirectangularReflectionMapping;
    hdriSkyTexture = tex;
    try {
      const pmrem = new THREE.PMREMGenerator(renderer);
      pmrem.compileEquirectangularShader();
      const rt = pmrem.fromEquirectangular(tex);
      hdriEnvMap = rt.texture;
      pmrem.dispose();
    } catch (e) {
      console.warn('HDRI reflections unavailable, using procedural env map', e);
    }
    applyHDRIEnvironment();
  }, undefined, (err) => {
    console.warn('HDRI sky failed to load, keeping procedural sky', err);
  });
}

// --- Volumetric ray-marched cloud layer and drifting low mist ---
const cloudsGroup = new THREE.Group();
const mistGroup = new THREE.Group();
scene.add(cloudsGroup);
scene.add(mistGroup);
const cloudSprites = [];
const mistSprites = [];
const CLOUD_MAX = 36;
const MIST_MAX = 16;

// Each sky pixel marches a ray through a cloud slab and samples 3D noise for density.
// Two extra density samples toward the sun give self-shadowed, silver-edged clouds.
const CLOUD_FRAGMENT_SHADER = `
  uniform float uTime;
  uniform float uSteps;
  uniform float uCoverage;
  uniform float uOpacity;
  uniform vec3 uSunDir;
  uniform vec3 uCloudLit;
  uniform vec3 uCloudShade;
  uniform vec3 uHazeColor;
  varying vec3 vWorldPos;

  float cloudHash(vec3 p) {
    p = fract(p * 0.1031);
    p += dot(p, p.yzx + 33.33);
    return fract((p.x + p.y) * p.z);
  }

  float cloudNoise(vec3 p) {
    vec3 i = floor(p);
    vec3 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float n000 = cloudHash(i);
    float n100 = cloudHash(i + vec3(1.0, 0.0, 0.0));
    float n010 = cloudHash(i + vec3(0.0, 1.0, 0.0));
    float n110 = cloudHash(i + vec3(1.0, 1.0, 0.0));
    float n001 = cloudHash(i + vec3(0.0, 0.0, 1.0));
    float n101 = cloudHash(i + vec3(1.0, 0.0, 1.0));
    float n011 = cloudHash(i + vec3(0.0, 1.0, 1.0));
    float n111 = cloudHash(i + vec3(1.0, 1.0, 1.0));
    return mix(mix(mix(n000, n100, f.x), mix(n010, n110, f.x), f.y), mix(mix(n001, n101, f.x), mix(n011, n111, f.x), f.y), f.z);
  }

  float cloudFbm(vec3 p) {
    float f = cloudNoise(p) * 0.56;
    p = p * 2.07 + vec3(17.1, 3.7, 9.2);
    f += cloudNoise(p) * 0.28;
    p = p * 2.11 + vec3(5.3, 13.4, 2.8);
    f += cloudNoise(p) * 0.16;
    return f;
  }

  float cloudDensityAt(vec3 p, float h) {
    if (h <= 0.0 || h >= 1.0) return 0.0;
    float profile = smoothstep(0.0, 0.16, h) * smoothstep(1.0, 0.5, h);
    vec3 q = p * 0.00165;
    q.xz += vec2(uTime * 0.0035, uTime * 0.0014);
    float f = cloudFbm(q + vec3(0.37, 0.0, 0.11));
    float detail = cloudNoise(q * 4.7 + vec3(uTime * 0.011, 0.0, 0.0));
    f = (f + (detail - 0.5) * 0.2 - 0.5) * 1.75 + 0.5;
    float thresh = 0.60 - uCoverage * 0.28;
    float base = smoothstep(thresh, thresh + 0.17, f);
    if (base <= 0.001) return 0.0;
    return clamp(base * (0.58 + 0.42 * detail) * profile, 0.0, 1.0);
  }

  void main() {
    vec3 ro = cameraPosition;
    vec3 rd = normalize(vWorldPos - ro);
    if (rd.y < 0.012) discard;
    const float BASE_Y = 420.0;
    const float TOP_Y = 1080.0;
    float t0 = (BASE_Y - ro.y) / rd.y;
    float t1 = (TOP_Y - ro.y) / rd.y;
    t0 = max(t0, 0.0);
    t1 = min(t1, 2700.0);
    if (t0 >= t1) discard;
    float steps = max(uSteps, 1.0);
    float seg = (t1 - t0) / steps;
    float jitter = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453 + uTime * 0.37);
    float transmittance = 1.0;
    vec3 scattered = vec3(0.0);
    for (int i = 0; i < 18; i++) {
      if (float(i) >= steps) break;
      float t = t0 + (float(i) + jitter) * seg;
      vec3 p = ro + rd * t;
      float h = clamp((p.y - BASE_Y) / (TOP_Y - BASE_Y), 0.0, 1.0);
      float d = cloudDensityAt(p, h);
      if (d > 0.004) {
        float lightH1 = clamp((p.y + uSunDir.y * 95.0 - BASE_Y) / (TOP_Y - BASE_Y), 0.0, 1.0);
        float lightH2 = clamp((p.y + uSunDir.y * 210.0 - BASE_Y) / (TOP_Y - BASE_Y), 0.0, 1.0);
        float ld = cloudDensityAt(p + uSunDir * 95.0, lightH1) * 0.9 + cloudDensityAt(p + uSunDir * 210.0, lightH2) * 0.75;
        float sunT = exp(-ld * 1.35);
        float powder = 1.0 - 0.45 * exp(-d * 3.0);
        float forward = pow(max(dot(rd, uSunDir), 0.0), 5.0);
        vec3 lightCol = mix(uCloudShade, uCloudLit, 0.25 + 0.75 * sunT);
        lightCol += uCloudLit * forward * sunT * 0.6;
        lightCol *= 0.68 + 0.38 * smoothstep(0.0, 0.7, h);
        lightCol *= powder;
        float alpha = 1.0 - exp(-d * seg * 0.0034 * uOpacity);
        scattered += transmittance * alpha * lightCol;
        transmittance *= 1.0 - alpha;
        if (transmittance < 0.035) break;
      }
    }
    float alpha = 1.0 - transmittance;
    if (alpha < 0.004) discard;
    vec3 col = scattered / max(alpha, 0.001);
    float distFade = exp(-max(t0, 0.0) * 0.00024);
    float haze = 1.0 - distFade;
    col = mix(col, uHazeColor, haze * 0.45);
    alpha *= smoothstep(0.012, 0.13, rd.y) * mix(1.0, 0.78, haze);
    gl_FragColor = vec4(col, clamp(alpha, 0.0, 1.0));
  }
`;
const cloudLayer = {
  mesh: null,
  material: null,
  time: 0
};

function initVolumetricClouds() {
  if (cloudLayer.mesh) return;
  const geo = new THREE.SphereGeometry(2800, 32, 20);
  const mat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uSteps: { value: 16 },
      uCoverage: { value: 0.30 },
      uOpacity: { value: 1.0 },
      uSunDir: { value: SUN_OFFSET.clone() },
      uCloudLit: { value: new THREE.Color(0xffe4c8).multiplyScalar(1.18) },
      uCloudShade: { value: new THREE.Color(0x52698f).multiplyScalar(0.5) },
      uHazeColor: { value: new THREE.Color(0x8a6a5a) }
    },
    vertexShader: `
      varying vec3 vWorldPos;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: CLOUD_FRAGMENT_SHADER,
    side: THREE.BackSide,
    transparent: true,
    depthWrite: false,
    depthTest: true,
    fog: false
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.frustumCulled = false;
  mesh.renderOrder = -5;
  mesh.visible = false;
  scene.add(mesh);
  cloudLayer.mesh = mesh;
  cloudLayer.material = mat;
}

function setVolumetricCloudQuality(effective) {
  if (!cloudLayer.mesh) return;
  const steps = effective === 'ultra' ? 16 : (effective === 'medium' ? 10 : 0);
  cloudLayer.mesh.visible = steps > 0;
  cloudLayer.material.uniforms.uSteps.value = Math.max(1, steps);
}

function makeCloudTexture(seed) {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 128;
  const ctx = c.getContext('2d');
  let s = seed * 9301 + 49297;
  const rnd = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  const puffs = 30 + Math.floor(rnd() * 10);
  for (let i = 0; i < puffs; i++) {
    const px = 26 + rnd() * 204;
    const edge = Math.abs(px - 128) / 128;
    const maxH = 46 * (1 - edge * edge);
    const py = 86 - rnd() * maxH;
    const r = 16 + rnd() * 30 * (1 - edge * 0.6);
    const g = ctx.createRadialGradient(px, py, r * 0.1, px, py, r);
    const top = py < 58;
    const lr = top ? 255 : 214;
    const lg = top ? 255 : 220;
    const lb = top ? 255 : 232;
    g.addColorStop(0, `rgba(${lr},${lg},${lb},0.62)`);
    g.addColorStop(0.55, `rgba(${lr - 18},${lg - 14},${lb - 10},0.30)`);
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(px, py, r, 0, Math.PI * 2);
    ctx.fill();
  }
  // Soften the flat cloud base into the sky
  ctx.globalCompositeOperation = 'destination-out';
  const fade = ctx.createLinearGradient(0, 74, 0, 128);
  fade.addColorStop(0, 'rgba(0,0,0,0)');
  fade.addColorStop(1, 'rgba(0,0,0,1)');
  ctx.fillStyle = fade;
  ctx.fillRect(0, 74, 256, 54);
  ctx.globalCompositeOperation = 'source-over';
  return new THREE.CanvasTexture(c);
}

function makeCloudTexture(seed) {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 128;
  const ctx = c.getContext('2d');
  let s = seed * 9301 + 49297;
  const rnd = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  const puffs = 30 + Math.floor(rnd() * 10);
  for (let i = 0; i < puffs; i++) {
    const px = 26 + rnd() * 204;
    const edge = Math.abs(px - 128) / 128;
    const maxH = 46 * (1 - edge * edge);
    const py = 86 - rnd() * maxH;
    const r = 16 + rnd() * 30 * (1 - edge * 0.6);
    const g = ctx.createRadialGradient(px, py, r * 0.1, px, py, r);
    const top = py < 58;
    const lr = top ? 255 : 214;
    const lg = top ? 255 : 220;
    const lb = top ? 255 : 232;
    g.addColorStop(0, `rgba(${lr},${lg},${lb},0.62)`);
    g.addColorStop(0.55, `rgba(${lr - 18},${lg - 14},${lb - 10},0.30)`);
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(px, py, r, 0, Math.PI * 2);
    ctx.fill();
  }
  // Soften the flat cloud base into the sky
  ctx.globalCompositeOperation = 'destination-out';
  const fade = ctx.createLinearGradient(0, 74, 0, 128);
  fade.addColorStop(0, 'rgba(0,0,0,0)');
  fade.addColorStop(1, 'rgba(0,0,0,1)');
  ctx.fillStyle = fade;
  ctx.fillRect(0, 74, 256, 54);
  ctx.globalCompositeOperation = 'source-over';
  return new THREE.CanvasTexture(c);
}

function makeMistTexture() {
  const c = document.createElement('canvas');
  c.width = 128; c.height = 128;
  const ctx = c.getContext('2d');
  for (let i = 0; i < 16; i++) {
    const px = 24 + Math.random() * 80, py = 40 + Math.random() * 48;
    const r = 20 + Math.random() * 28;
    const g = ctx.createRadialGradient(px, py, 0, px, py, r);
    g.addColorStop(0, 'rgba(255,255,255,0.22)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
  }
  return new THREE.CanvasTexture(c);
}

function initCloudsAndFog() {
  initVolumetricClouds();
  const mistTex = makeMistTexture();
  for (let i = 0; i < MIST_MAX; i++) {
    const mat = new THREE.SpriteMaterial({ map: mistTex, transparent: true, opacity: 0.1, depthWrite: false, fog: true, color: 0x8fa3b8 });
    const sp = new THREE.Sprite(mat);
    sp.visible = false;
    mistSprites.push(sp);
    mistGroup.add(sp);
  }
}

function setAtmosphereBudgets(cloudBudget, mistBudget) {
  for (let i = 0; i < cloudSprites.length; i++) cloudSprites[i].visible = i < cloudBudget;
  for (let i = 0; i < mistSprites.length; i++) mistSprites[i].visible = i < mistBudget;
}

function layoutMistBanks() {
  if (!trackSamples || trackSamples.length === 0) return;
  for (let i = 0; i < mistSprites.length; i++) {
    const s = trackSamples[60 + Math.floor(Math.random() * (TRACK_SAMPLES - 120))];
    const side = Math.random() < 0.5 ? -1 : 1;
    const off = (s.wallOff || WALL_OFFSET) + 12 + Math.random() * 110;
    const sp = mistSprites[i];
    sp.position.set(s.pt.x + s.right.x * side * off, s.pt.y + 6 + Math.random() * 22, s.pt.z + s.right.z * side * off);
    const w = 180 + Math.random() * 190;
    sp.scale.set(w, w * (0.28 + Math.random() * 0.12), 1);
    sp.userData.baseX = sp.position.x;
    sp.userData.phase = Math.random() * Math.PI * 2;
    sp.userData.speed = 0.05 + Math.random() * 0.08;
    sp.userData.baseOpacity = 0.1 + Math.random() * 0.1;
    sp.material.opacity = sp.userData.baseOpacity;
  }
}

function updateAtmosphereMotion(dt) {
  if (puddleReflector && puddleReflector.material && puddleReflector.material.uniforms.uTime) {
    puddleReflector.material.uniforms.uTime.value += dt;
  }
  cloudLayer.time += dt;
  if (cloudLayer.material) cloudLayer.material.uniforms.uTime.value = cloudLayer.time;
  for (let i = 0; i < cloudSprites.length; i++) {
    const sp = cloudSprites[i];
    if (!sp.visible) continue;
    sp.position.x += sp.userData.wind * dt;
    if (sp.position.x > 2100) sp.position.x -= 4200;
  }
  for (let i = 0; i < mistSprites.length; i++) {
    const sp = mistSprites[i];
    if (!sp.visible) continue;
    sp.userData.phase += dt * sp.userData.speed;
    sp.position.x = sp.userData.baseX + Math.sin(sp.userData.phase) * 14;
  }
}

// --- Instanced trees: one detailed tree geometry, reused many times ---
const treeGeometryCache = {};

function clearEnvironmentGroup() {
  while (environmentPropsGroup.children.length > 0) {
    const child = environmentPropsGroup.children[0];
    environmentPropsGroup.remove(child);
    child.traverse((o) => {
      if (o.geometry && !(o.geometry.userData && o.geometry.userData.keepGeometry) && Object.values(treeGeometryCache).indexOf(o.geometry) === -1) o.geometry.dispose();
      if (o.material) {
        const mats = Array.isArray(o.material) ? o.material : [o.material];
        mats.forEach((m) => {
          if (m.userData && m.userData.keepMaterial) return;
          if (m.map && !(m.userData && m.userData.keepMap)) m.map.dispose();
          m.dispose();
        });
      }
    });
  }
}

function mergePartGeometries(parts) {
  const positions = [], normals = [], uvs = [];
  parts.forEach((part) => {
    const g = part.geo.index ? part.geo.toNonIndexed() : part.geo.clone();
    const m = new THREE.Matrix4().compose(
      new THREE.Vector3(part.x || 0, part.y || 0, part.z || 0),
      new THREE.Quaternion().setFromEuler(new THREE.Euler(part.rx || 0, part.ry || 0, part.rz || 0)),
      new THREE.Vector3(part.sx || 1, part.sy || 1, part.sz || 1)
    );
    g.applyMatrix4(m);
    const p = g.attributes.position.array;
    const n = g.attributes.normal.array;
    const u = g.attributes.uv ? g.attributes.uv.array : null;
    for (let i = 0; i < p.length; i++) positions.push(p[i]);
    for (let i = 0; i < n.length; i++) normals.push(n[i]);
    if (u) for (let i = 0; i < u.length; i++) uvs.push(u[i]);
    g.dispose();
  });
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  out.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  if (uvs.length) out.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  return out;
}

function getTreeGeometries() {
  if (treeGeometryCache.built) return treeGeometryCache;
  treeGeometryCache.coniferTrunk = mergePartGeometries([
    { geo: new THREE.CylinderGeometry(0.26, 0.66, 5.6, 7), y: 2.8 }
  ]);
  treeGeometryCache.coniferFoliage = mergePartGeometries([
    { geo: new THREE.ConeGeometry(3.1, 5.4, 10), y: 5.6 },
    { geo: new THREE.ConeGeometry(2.55, 5.1, 10), y: 8.6 },
    { geo: new THREE.ConeGeometry(1.95, 4.6, 9), y: 11.4 },
    { geo: new THREE.ConeGeometry(1.25, 4.0, 8), y: 14.0 }
  ]);
  treeGeometryCache.broadleafTrunk = mergePartGeometries([
    { geo: new THREE.CylinderGeometry(0.30, 0.62, 5.6, 8), y: 2.8 },
    { geo: new THREE.CylinderGeometry(0.14, 0.26, 3.4, 6), x: 0.95, y: 6.0, rz: -0.62 },
    { geo: new THREE.CylinderGeometry(0.13, 0.24, 3.0, 6), x: -0.9, y: 5.6, rz: 0.68 },
    { geo: new THREE.CylinderGeometry(0.11, 0.2, 2.6, 6), z: 0.85, y: 6.3, rx: 0.6 }
  ]);
  const blob = (r) => new THREE.IcosahedronGeometry(r, 1);
  treeGeometryCache.broadleafFoliage = mergePartGeometries([
    { geo: blob(2.9), y: 8.4 },
    { geo: blob(2.3), x: 2.1, y: 7.4, z: 0.5 },
    { geo: blob(2.2), x: -2.2, y: 7.2, z: -0.4 },
    { geo: blob(2.1), x: 0.3, y: 7.3, z: 2.0 },
    { geo: blob(2.0), x: -0.4, y: 7.6, z: -2.0 },
    { geo: blob(1.9), x: 0.2, y: 10.4, z: 0.1 },
    { geo: blob(1.6), x: 1.5, y: 9.6, z: -1.2 },
    { geo: blob(1.5), x: -1.4, y: 9.7, z: 1.2 }
  ]);
  treeGeometryCache.built = true;
  return treeGeometryCache;
}

// --- Shared contact AO decals and translucent foliage shading ---
let aoDiscTexture = null;
function getContactShadowTexture() {
  if (aoDiscTexture) return aoDiscTexture;
  const c = document.createElement('canvas');
  c.width = 128; c.height = 128;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(64, 64, 4, 64, 64, 62);
  g.addColorStop(0.0, 'rgba(0,0,0,0.92)');
  g.addColorStop(0.40, 'rgba(0,0,0,0.62)');
  g.addColorStop(0.78, 'rgba(0,0,0,0.18)');
  g.addColorStop(1.0, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  aoDiscTexture = new THREE.CanvasTexture(c);
  return aoDiscTexture;
}
function createCarContactShadow() {
  const mat = new THREE.MeshBasicMaterial({
    map: getContactShadowTexture(),
    transparent: true,
    opacity: 0.78,
    depthWrite: false,
    color: 0x000000,
    polygonOffset: true,
    polygonOffsetFactor: -4,
    polygonOffsetUnits: -4
  });
  mat.userData.keepMap = true;
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), mat);
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.y = 0.035;
  mesh.scale.set(3.7, 1, 6.2);
  mesh.renderOrder = 2;
  mesh.userData.fxDecal = true;
  return mesh;
}
function applyFoliageSubsurface(mat, glowHex, strength) {
  const glow = new THREE.Color(glowHex);
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uSSSColor = { value: glow };
    shader.uniforms.uSSSStrength = { value: strength };
    shader.vertexShader = 'varying vec3 vSSSN;\nvarying vec3 vSSSV;\n' + shader.vertexShader.replace(
      '#include <project_vertex>',
      '#include <project_vertex>\n  vSSSN = normalize(normalMatrix * objectNormal);\n  vSSSV = -mvPosition.xyz;'
    );
    shader.fragmentShader = 'uniform vec3 uSSSColor;\nuniform float uSSSStrength;\nvarying vec3 vSSSN;\nvarying vec3 vSSSV;\n' + shader.fragmentShader.replace(
      'gl_FragColor = vec4( outgoingLight, diffuseColor.a );',
      'float sssFacing = abs(dot(normalize(vSSSV), normalize(vSSSN)));\n  float sssRim = pow(1.0 - sssFacing, 2.2);\n  outgoingLight += uSSSColor * uSSSStrength * (0.35 + 0.65 * sssRim);\n  gl_FragColor = vec4( outgoingLight, diffuseColor.a );'
    );
  };
  mat.customProgramCacheKey = () => 'sss-' + glowHex + '-' + strength;
}

// --- High-detail GLTF trees (CC0, Poly Haven): Jacaranda broadleaf and Fir conifer ---
const TREE_MODEL_FILES = { broadleaf: 'assets/trees/broadleaf.glb', conifer: 'assets/trees/conifer.glb' };
const TREE_MODEL_HEIGHT = { broadleaf: 12.5, conifer: 13.5 };
const treeModelAssets = { loaded: false, species: {} };
let treeModelLoadPromise = null;
let lastTreeTheme = null;
let lastTreeTier = null;
// Tree instances are split into grid chunks so off-screen groups are skipped.
const TREE_CHUNK_SIZE = 200;
const TREE_VIEW_DISTANCE = 1500;
let treeChunks = [];
const _treeFrustum = new THREE.Frustum();
const _treeProjScreen = new THREE.Matrix4();

function loadTreeModelAssets() {
  if (treeModelLoadPromise) return treeModelLoadPromise;
  treeModelLoadPromise = new Promise((resolve) => {
    if (typeof THREE === 'undefined' || typeof THREE.GLTFLoader === 'undefined') { resolve(false); return; }
    const loader = new THREE.GLTFLoader();
    const keys = Object.keys(TREE_MODEL_FILES);
    const done = {};
    const finish = () => {
      treeModelAssets.loaded = Object.keys(treeModelAssets.species).length > 0;
      resolve(treeModelAssets.loaded);
      // Rebuild the current circuit with the real models as soon as they arrive.
      if (treeModelAssets.loaded && lastTreeTheme && trackSamples && trackSamples.length) buildTrackTrees(lastTreeTheme);
    };
    keys.forEach((species) => {
      loader.load(TREE_MODEL_FILES[species], (gltf) => {
        const parts = [];
        gltf.scene.updateMatrixWorld(true);
        gltf.scene.traverse((o) => {
          if (!o.isMesh || !o.geometry) return;
          const geo = o.geometry.clone();
          geo.applyMatrix4(o.matrixWorld);
          const mats = Array.isArray(o.material) ? o.material : [o.material];
          mats.forEach((m) => {
            if (!m) return;
            // Real leaf and twig geometry with opaque textures: avoid alpha-blend sorting cost.
            m.transparent = false;
            m.alphaTest = 0;
            m.depthWrite = true;
            m.side = THREE.DoubleSide;
            if (m.map) {
              m.map.encoding = THREE.LinearEncoding; // Same display-referred path as the game sky and paint.
              m.map.anisotropy = 4;
              m.map.needsUpdate = true;
            }
            if (m.normalMap) m.normalMap.encoding = THREE.LinearEncoding;
            m.userData.keepMaterial = true;
            m.userData.keepMap = true;
            m.needsUpdate = true;
          });
          geo.userData.keepGeometry = true;
          parts.push({ geo, mat: o.material });
        });
        if (parts.length) {
          // Normalise every tree to a 1-unit height with its trunk base at y = 0.
          const box = new THREE.Box3();
          parts.forEach((part) => { part.geo.computeBoundingBox(); box.union(part.geo.boundingBox); });
          const center = box.getCenter(new THREE.Vector3());
          const size = box.getSize(new THREE.Vector3());
          const norm = 1 / Math.max(size.y, 0.001);
          parts.forEach((part) => {
            part.geo.translate(-center.x, -box.min.y, -center.z);
            part.geo.scale(norm, norm, norm);
            part.geo.computeBoundingBox();
            part.geo.computeBoundingSphere();
          });
          treeModelAssets.species[species] = { parts };
        }
        done[species] = true;
        if (Object.keys(done).length === keys.length) finish();
      }, undefined, (err) => {
        console.warn('Tree model load failed', species, err);
        done[species] = true;
        if (Object.keys(done).length === keys.length) finish();
      });
    });
  });
  return treeModelLoadPromise;
}

// Remove only the tree meshes so tier changes and model swaps do not stack forests.
function clearTreeMeshes() {
  treeChunks = [];
  for (let i = environmentPropsGroup.children.length - 1; i >= 0; i--) {
    const child = environmentPropsGroup.children[i];
    if (!child.userData || !child.userData.isTree) continue;
    environmentPropsGroup.remove(child);
    if (child.geometry && !(child.geometry.userData && child.geometry.userData.keepGeometry) && Object.values(treeGeometryCache).indexOf(child.geometry) === -1) child.geometry.dispose();
    if (child.material) {
      const mats = Array.isArray(child.material) ? child.material : [child.material];
      mats.forEach((m) => {
        if (m.userData && m.userData.keepMaterial) return;
        m.dispose();
      });
    }
  }
}

function addInstancedTrees(placements, leafColor) {
  if (!placements.length) return;
  clearTreeMeshes();
  const useModels = treeModelAssets.loaded;
  const geos = useModels ? null : getTreeGeometries();
  const dummy = new THREE.Object3D();
  const tintColor = new THREE.Color();

  // Contact AO discs under every tree trunk.
  const aoMat = new THREE.MeshBasicMaterial({
    map: getContactShadowTexture(), transparent: true, opacity: 0.58, depthWrite: false,
    color: 0x000000, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3
  });
  aoMat.userData.keepMap = true;
  const aoGeo = new THREE.PlaneGeometry(1, 1);
  aoGeo.rotateX(-Math.PI / 2);
  const addAoDiscs = (list, chunk) => {
    const aoMesh = new THREE.InstancedMesh(aoGeo, aoMat, list.length);
    for (let i = 0; i < list.length; i++) {
      const p = list[i];
      dummy.position.set(p.x, p.y + 0.06, p.z);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(p.scale * 6.8, 1, p.scale * 6.8);
      dummy.updateMatrix();
      aoMesh.setMatrixAt(i, dummy.matrix);
    }
    aoMesh.instanceMatrix.needsUpdate = true;
    aoMesh.frustumCulled = false;
    aoMesh.castShadow = false;
    aoMesh.renderOrder = 2;
    aoMesh.userData.isTree = true;
    aoMesh.userData.isTreeAo = true;
    environmentPropsGroup.add(aoMesh);
    if (chunk) chunk.meshes.push(aoMesh);
  };

  if (useModels && (treeModelAssets.species.broadleaf || treeModelAssets.species.conifer)) {
    // Group trees into grid cells. Each cell gets its own instanced meshes so the
    // renderer can skip whole cells that are outside the camera view or far away.
    const cells = new Map();
    for (let i = 0; i < placements.length; i++) {
      const p = placements[i];
      const cx = Math.floor(p.x / TREE_CHUNK_SIZE);
      const cz = Math.floor(p.z / TREE_CHUNK_SIZE);
      const key = cx + '_' + cz;
      let cell = cells.get(key);
      if (!cell) { cell = { cx, cz, list: [] }; cells.set(key, cell); }
      cell.list.push(p);
    }
    const chunkRadius = TREE_CHUNK_SIZE * 0.55 + 42;
    cells.forEach((cell) => {
      const chunk = {
        cx: cell.cx, cz: cell.cz,
        centerY: 12,
        sphere: new THREE.Sphere(new THREE.Vector3((cell.cx + 0.5) * TREE_CHUNK_SIZE, 12, (cell.cz + 0.5) * TREE_CHUNK_SIZE), chunkRadius),
        meshes: [],
        nearShadow: true
      };
      ['conifer', 'broadleaf'].forEach((species) => {
        const list = cell.list.filter((p) => p.species === species);
        if (!list.length || !treeModelAssets.species[species]) return;
        // Instance each model part (trunk, branches, leaves) for this cell.
        const baseH = TREE_MODEL_HEIGHT[species] || 12;
        treeModelAssets.species[species].parts.forEach((part) => {
          const mesh = new THREE.InstancedMesh(part.geo, part.mat, list.length);
          const leafPart = /leaf|leaves|twig|needle/i.test((part.mat && part.mat.name) || '');
          for (let i = 0; i < list.length; i++) {
            const p = list[i];
            dummy.position.set(p.x, p.y, p.z);
            dummy.rotation.set(0, p.rotY, 0);
            const s = p.scale * baseH;
            dummy.scale.set(s, s * p.stretch, s);
            dummy.updateMatrix();
            mesh.setMatrixAt(i, dummy.matrix);
            const f = 0.82 + p.tint * 0.18;
            // Foliage gets a slight green boost so the trees read as healthy parkland green.
            if (leafPart) tintColor.setRGB(f * 0.95, Math.min(1.12, f * 1.12), f * 0.86);
            else tintColor.setRGB(f, f * (0.97 + p.tint * 0.05), f);
            mesh.setColorAt(i, tintColor);
          }
          mesh.instanceMatrix.needsUpdate = true;
          if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
          mesh.frustumCulled = false;
          mesh.castShadow = true;
          mesh.receiveShadow = true;
          mesh.userData.isTree = true;
          environmentPropsGroup.add(mesh);
          chunk.meshes.push(mesh);
        });
      });
      if (chunk.meshes.length) {
        addAoDiscs(cell.list, chunk);
        treeChunks.push(chunk);
      }
    });
    return;
  }

  if (!geos) return;
  const trunkMat = new THREE.MeshLambertMaterial({ color: 0x5b4130 });
  const coniferMat = new THREE.MeshLambertMaterial({ color: 0x245430 });
  const broadleafMat = new THREE.MeshLambertMaterial({ color: leafColor });
  applyFoliageSubsurface(coniferMat, 0xffc36b, 0.34);
  applyFoliageSubsurface(broadleafMat, 0xffc97a, 0.42);
  ['conifer', 'broadleaf'].forEach((species) => {
    const list = placements.filter((p) => p.species === species);
    if (!list.length) return;
    const trunkMesh = new THREE.InstancedMesh(geos[species + 'Trunk'], trunkMat, list.length);
    const leafMesh = new THREE.InstancedMesh(geos[species + 'Foliage'], species === 'conifer' ? coniferMat : broadleafMat, list.length);
    for (let i = 0; i < list.length; i++) {
      const p = list[i];
      dummy.position.set(p.x, p.y, p.z);
      dummy.rotation.set(0, p.rotY, 0);
      dummy.scale.set(p.scale, p.scale * p.stretch, p.scale);
      dummy.updateMatrix();
      trunkMesh.setMatrixAt(i, dummy.matrix);
      leafMesh.setMatrixAt(i, dummy.matrix);
      const f = 0.8 + p.tint * 0.36;
      tintColor.setRGB(f, f, f);
      leafMesh.setColorAt(i, tintColor);
    }
    trunkMesh.instanceMatrix.needsUpdate = true;
    leafMesh.instanceMatrix.needsUpdate = true;
    if (leafMesh.instanceColor) leafMesh.instanceColor.needsUpdate = true;
    trunkMesh.frustumCulled = false;
    leafMesh.frustumCulled = false;
    trunkMesh.castShadow = true;
    leafMesh.castShadow = true;
    trunkMesh.receiveShadow = true;
    leafMesh.receiveShadow = true;
    trunkMesh.userData.isTree = true;
    leafMesh.userData.isTree = true;
    environmentPropsGroup.add(trunkMesh, leafMesh);
  });
  addAoDiscs(placements, null);
}

// Hide tree cells outside the view and let only cells around the car cast shadows.
function updateTreeChunkVisibility() {
  if (!treeChunks.length) return;
  camera.updateMatrixWorld();
  _treeProjScreen.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
  _treeFrustum.setFromProjectionMatrix(_treeProjScreen);
  const cp = camera.position;
  const carCX = Math.floor(car.x / TREE_CHUNK_SIZE);
  const carCZ = Math.floor(car.z / TREE_CHUNK_SIZE);
  const maxDist = TREE_VIEW_DISTANCE;
  for (let i = 0; i < treeChunks.length; i++) {
    const ch = treeChunks[i];
    const s = ch.sphere;
    const nearShadow = Math.abs(ch.cx - carCX) <= 1 && Math.abs(ch.cz - carCZ) <= 1;
    if (ch.nearShadow !== nearShadow) {
      ch.nearShadow = nearShadow;
      for (let j = 0; j < ch.meshes.length; j++) {
        if (!ch.meshes[j].userData.isTreeAo) ch.meshes[j].castShadow = nearShadow;
      }
    }
    const dx = s.center.x - cp.x, dy = s.center.y - cp.y, dz = s.center.z - cp.z;
    const visible = (dx * dx + dy * dy + dz * dz) <= (maxDist + s.radius) * (maxDist + s.radius) && _treeFrustum.intersectsSphere(s);
    for (let j = 0; j < ch.meshes.length; j++) ch.meshes[j].visible = visible;
  }
}

function isClearOfTrack(px, pz, margin) {
  for (let j = 0; j < TRACK_SAMPLES; j += 4) {
    const o = trackSamples[j];
    const dx = px - o.pt.x, dz = pz - o.pt.z;
    const min = (o.wallOff || WALL_OFFSET) + margin;
    if (dx * dx + dz * dz < min * min) return false;
  }
  return true;
}

function buildTrackTrees(themeKey) {
  if (!trackSamples || trackSamples.length === 0) return;
  lastTreeTheme = themeKey;
  const tier = currentGraphicsTier === 'auto' ? activeEffectiveTier : currentGraphicsTier;
  lastTreeTier = tier;
  const useModels = treeModelAssets.loaded;
  const placements = [];
  const isCity = themeKey === 'solaris' || themeKey === 'suzuka';
  const coniferChance = themeKey === 'monza' ? 0.12 : (themeKey === 'spa' || themeKey === 'nurburgring' || themeKey === 'silverstone') ? 0.68 : 0.3;
  const leafColor = themeKey === 'monza' ? 0xb85a1e : themeKey === 'suzuka' ? 0x34763f : themeKey === 'spa' ? 0x27542f : themeKey === 'nurburgring' ? 0x244d2e : themeKey === 'silverstone' ? 0x326c36 : themeKey === 'interlagos' ? 0x3d7a34 : 0x2f6e3c;

  // Stable pseudo-random stream so circuit reloads and tier changes keep the same forest.
  let seed = 2166136261;
  for (let i = 0; i < themeKey.length; i++) seed = Math.imul(seed ^ themeKey.charCodeAt(i), 16777619);
  seed = seed >>> 0;
  const rng = () => {
    seed = (seed + 0x6D2B79F5) >>> 0;
    let t = seed;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };

  const pushTree = (px, pz, scaleMin, scaleSpan) => {
    placements.push({
      species: rng() < coniferChance ? 'conifer' : 'broadleaf',
      x: px, y: -0.2, z: pz,
      scale: scaleMin + rng() * scaleSpan,
      stretch: 0.92 + rng() * 0.22,
      rotY: rng() * Math.PI * 2,
      tint: rng()
    });
  };

  // Tree line along both sides of the circuit. The lighter tree models allow dense rows.
  const step = useModels ? (tier === 'ultra' ? 5 : tier === 'medium' ? 7 : 12) : (isCity ? 6 : 4);
  for (let i = 0; i < TRACK_SAMPLES; i += step) {
    const s = trackSamples[i];
    for (let side = -1; side <= 1; side += 2) {
      if (rng() < 0.08) continue;
      const off = (s.wallOff || WALL_OFFSET) + 5.5 + Math.pow(rng(), 1.6) * 32;
      const px = s.pt.x + s.right.x * side * off;
      const pz = s.pt.z + s.right.z * side * off;
      if (!isClearOfTrack(px, pz, 5)) continue;
      pushTree(px, pz, isCity ? 0.75 : 0.85, isCity ? 0.65 : 0.85);
    }
  }

  // Parkland groves behind the tree line for the non-city circuits.
  if (useModels && !isCity) {
    const groveTries = tier === 'ultra' ? 200 : tier === 'medium' ? 110 : 40;
    for (let i = 0; i < groveTries; i++) {
      const s = trackSamples[Math.floor(rng() * TRACK_SAMPLES)];
      if (!s) continue;
      const side = rng() < 0.5 ? -1 : 1;
      const off = (s.wallOff || WALL_OFFSET) + 26 + Math.pow(rng(), 1.4) * 110;
      const px = s.pt.x + s.right.x * side * off;
      const pz = s.pt.z + s.right.z * side * off;
      if (!isClearOfTrack(px, pz, 8)) continue;
      pushTree(px, pz, 0.85, 0.7);
    }
  }

  // Distant woodland for the parkland circuits
  if (!isCity) {
    const distantTries = useModels ? (tier === 'ultra' ? 240 : tier === 'medium' ? 140 : 50) : 240;
    for (let i = 0; i < distantTries; i++) {
      const ang = rng() * Math.PI * 2;
      const rad = 240 + Math.pow(rng(), 0.75) * 850;
      const px = 180 + Math.cos(ang) * rad;
      const pz = -60 + Math.sin(ang) * rad;
      if (!isClearOfTrack(px, pz, 10)) continue;
      pushTree(px, pz, 0.9, 1.0);
    }
  }

  addInstancedTrees(placements, leafColor);
}

// --- PROCEDURAL ZERO-BANDWIDTH TEXTURE & SHADER GENERATORS ---
let proceduralAsphaltTexture = null;
let proceduralAsphaltNormal = null;
let proceduralAsphaltRoughness = null;
let proceduralAsphaltBump = null; // legacy height handle, kept for compatibility
let proceduralDirtTexture = null;
let proceduralDirtNormal = null;
let proceduralWallTexture = null;
let proceduralWallNormal = null;
let proceduralCarbonTexture = null;
let proceduralTireTexture = null;
// (proceduralGrassTexture is declared above groundMesh)

// --- Tiling procedural noise tools (used by tarmac, dirt, grass and walls) ---
function hash2D(ix, iy, seed) {
  let h = Math.imul(ix, 374761393) + Math.imul(iy, 668265263) + Math.imul(seed, 1442695041);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
}
function valueNoiseTile(x, y, period, seed) {
  const xi = Math.floor(x), yi = Math.floor(y);
  const tx = x - xi, ty = y - yi;
  const u = tx * tx * (3 - 2 * tx), v = ty * ty * (3 - 2 * ty);
  const p = Math.max(1, Math.round(period));
  const x0 = ((xi % p) + p) % p, y0 = ((yi % p) + p) % p;
  const x1 = (x0 + 1) % p, y1 = (y0 + 1) % p;
  const a = hash2D(x0, y0, seed), b = hash2D(x1, y0, seed);
  const c = hash2D(x0, y1, seed), d = hash2D(x1, y1, seed);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
function fbmTile(u, v, baseFreq, octaves, seed) {
  let freq = baseFreq, amp = 0.5, sum = 0, norm = 0;
  for (let o = 0; o < octaves; o++) {
    sum += amp * valueNoiseTile(u * freq, v * freq, freq, seed + o * 97);
    norm += amp; freq *= 2; amp *= 0.5;
  }
  return sum / norm;
}
function buildNormalTextureFromHeight(height, w, h, strength) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const ctx = c.getContext('2d');
  const img = ctx.createImageData(w, h);
  const d = img.data;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const hl = height[y * w + ((x - 1 + w) % w)];
      const hr = height[y * w + ((x + 1) % w)];
      const hu = height[((y - 1 + h) % h) * w + x];
      const hd = height[((y + 1) % h) * w + x];
      let nx = (hl - hr) * strength;
      let ny = (hd - hu) * strength;
      let nz = 1.0;
      const len = Math.sqrt(nx * nx + ny * ny + nz * nz) || 1;
      nx /= len; ny /= len; nz /= len;
      const i = (y * w + x) * 4;
      d[i] = (nx * 0.5 + 0.5) * 255;
      d[i + 1] = (ny * 0.5 + 0.5) * 255;
      d[i + 2] = (nz * 0.5 + 0.5) * 255;
      d[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

function generateProceduralAsphaltTexture() {
  if (proceduralAsphaltTexture) return proceduralAsphaltTexture;
  const S = 512;
  const c = document.createElement('canvas');
  c.width = S; c.height = S;
  const ctx = c.getContext('2d');
  const img = ctx.createImageData(S, S);
  const data = img.data;
  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = S; roughCanvas.height = S;
  const rCtx = roughCanvas.getContext('2d');
  const rImg = rCtx.createImageData(S, S);
  const rdata = rImg.data;
  const height = new Float32Array(S * S);

  // fBM patches + aggregate grain create the colour, height and wetness at once.
  for (let y = 0; y < S; y++) {
    const v = y / S;
    for (let x = 0; x < S; x++) {
      const u = x / S;
      const broad = fbmTile(u, v, 3, 4, 11);
      const mid = fbmTile(u, v, 14, 3, 37);
      const patch = fbmTile(u, v, 4, 3, 71);
      const grain = Math.random();
      const hVal = 0.5 + (broad - 0.5) * 0.34 + (mid - 0.5) * 0.26 + (grain - 0.5) * 0.22;
      const idx = y * S + x;
      height[idx] = hVal;
      const wet = Math.max(0, Math.min(1, (patch + (broad - 0.5) * 0.24 - 0.52) / 0.16));
      const shade = 0.72 + hVal * 0.58;
      const wetDark = 1.0 - wet * 0.24;
      const i = idx * 4;
      data[i] = Math.max(0, Math.min(255, (30 + broad * 12 - 6) * shade * wetDark));
      data[i + 1] = Math.max(0, Math.min(255, (34 + mid * 8 - 4) * shade * wetDark));
      data[i + 2] = Math.max(0, Math.min(255, (43 + broad * 14 - 6 + (grain - 0.5) * 8) * shade * wetDark));
      data[i + 3] = 255;
      // Wet patches are slick (dark roughness), dry tarmac is matte.
      const rough = Math.max(16, Math.min(235, (0.80 - wet * 0.70 + (grain - 0.5) * 0.08) * 255));
      rdata[i] = rough; rdata[i + 1] = rough; rdata[i + 2] = rough; rdata[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  rCtx.putImageData(rImg, 0, 0);

  // Racing line rubbering-in tire streaks down center
  const rubberGrad = ctx.createLinearGradient(0, 0, S, 0);
  rubberGrad.addColorStop(0.0, 'rgba(10, 12, 16, 0.0)');
  rubberGrad.addColorStop(0.28, 'rgba(12, 14, 18, 0.42)');
  rubberGrad.addColorStop(0.5, 'rgba(8, 10, 14, 0.68)');
  rubberGrad.addColorStop(0.72, 'rgba(12, 14, 18, 0.42)');
  rubberGrad.addColorStop(1.0, 'rgba(10, 12, 16, 0.0)');
  ctx.fillStyle = rubberGrad;
  ctx.fillRect(0, 0, S, S);

  // Crisp FIA track edge white lines
  ctx.fillStyle = 'rgba(241, 245, 249, 0.88)';
  ctx.fillRect(8, 0, 8, S);
  ctx.fillRect(S - 16, 0, 8, S);

  proceduralAsphaltTexture = new THREE.CanvasTexture(c);
  proceduralAsphaltTexture.wrapS = THREE.RepeatWrapping;
  proceduralAsphaltTexture.wrapT = THREE.RepeatWrapping;
  // Track UVs already repeat every 12 samples, so one texture repeat per tile.
  proceduralAsphaltTexture.repeat.set(1, 1);

  proceduralAsphaltNormal = buildNormalTextureFromHeight(height, S, S, 2.6);
  proceduralAsphaltNormal.repeat.set(1, 1);

  proceduralAsphaltRoughness = new THREE.CanvasTexture(roughCanvas);
  proceduralAsphaltRoughness.wrapS = THREE.RepeatWrapping;
  proceduralAsphaltRoughness.wrapT = THREE.RepeatWrapping;
  proceduralAsphaltRoughness.repeat.set(1, 1);

  if (renderer && renderer.capabilities && typeof renderer.capabilities.getMaxAnisotropy === 'function') {
    const aniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    proceduralAsphaltTexture.anisotropy = aniso;
    proceduralAsphaltNormal.anisotropy = aniso;
    proceduralAsphaltRoughness.anisotropy = aniso;
  }
  return proceduralAsphaltTexture;
}

// Dirt and gravel shoulder texture: colour, height and normal from layered noise.
function generateProceduralDirtTexture() {
  if (proceduralDirtTexture) return proceduralDirtTexture;
  const S = 256;
  const c = document.createElement('canvas');
  c.width = S; c.height = S;
  const ctx = c.getContext('2d');
  const img = ctx.createImageData(S, S);
  const data = img.data;
  const height = new Float32Array(S * S);
  for (let y = 0; y < S; y++) {
    const v = y / S;
    for (let x = 0; x < S; x++) {
      const u = x / S;
      const broad = fbmTile(u, v, 4, 4, 203);
      const grit = fbmTile(u, v, 26, 2, 227);
      const pebble = Math.random();
      const hVal = 0.5 + (broad - 0.5) * 0.5 + (grit - 0.5) * 0.35 + (pebble - 0.5) * 0.2;
      const idx = y * S + x;
      height[idx] = hVal;
      const shade = 0.74 + hVal * 0.48;
      const warm = (broad - 0.5) * 22;
      const i = idx * 4;
      data[i] = Math.max(0, Math.min(255, (198 + warm) * shade));
      data[i + 1] = Math.max(0, Math.min(255, (184 + warm * 0.7) * shade));
      data[i + 2] = Math.max(0, Math.min(255, (160 + warm * 0.4) * shade));
      data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  proceduralDirtTexture = new THREE.CanvasTexture(c);
  proceduralDirtTexture.wrapS = THREE.RepeatWrapping;
  proceduralDirtTexture.wrapT = THREE.RepeatWrapping;
  proceduralDirtNormal = buildNormalTextureFromHeight(height, S, S, 2.1);
  proceduralDirtNormal.repeat.set(1, 1);
  if (renderer && renderer.capabilities && typeof renderer.capabilities.getMaxAnisotropy === 'function') {
    const aniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    proceduralDirtTexture.anisotropy = aniso;
    proceduralDirtNormal.anisotropy = aniso;
  }
  return proceduralDirtTexture;
}

function generateProceduralWallTexture() {
  if (proceduralWallTexture) return proceduralWallTexture;
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 128;
  const ctx = c.getContext('2d');

  // Concrete / SAFER barrier base
  ctx.fillStyle = '#a6aebb';
  ctx.fillRect(0, 0, 512, 128);

  // Upper dark steel guardrail coping + corrugated ribs
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(0, 0, 512, 18);
  ctx.fillStyle = '#334155';
  ctx.fillRect(0, 18, 512, 6);

  // FIA Red/White/Blue Tecpro sponsor accent stripe
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, 32, 512, 34);
  ctx.fillStyle = '#f59e0b';
  ctx.fillRect(0, 30, 512, 4);
  ctx.fillStyle = '#e11d48';
  ctx.fillRect(20, 38, 120, 22);
  ctx.fillStyle = '#38bdf8';
  ctx.fillRect(276, 38, 120, 22);

  // Vertical concrete panel seams + lower hazard stripe
  ctx.fillStyle = '#64748b';
  for (let x = 0; x < 512; x += 64) {
    ctx.fillRect(x, 24, 3, 104);
  }
  ctx.fillStyle = '#475569';
  ctx.fillRect(0, 112, 512, 16);

  proceduralWallTexture = new THREE.CanvasTexture(c);
  proceduralWallTexture.wrapS = THREE.RepeatWrapping;
  proceduralWallTexture.wrapT = THREE.ClampToEdgeWrapping || THREE.RepeatWrapping;
  return proceduralWallTexture;
}

function generateProceduralWallNormal() {
  if (proceduralWallNormal) return proceduralWallNormal;
  const W = 256, H = 128;
  const height = new Float32Array(W * H);
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const u = x / W, v = y / H;
      const panelSeam = Math.abs((u * 4) % 1 - 0.5) < 0.035 ? -0.22 : 0;
      const coping = y < 9 ? 0.30 : 0;
      height[y * W + x] = 0.5 + (fbmTile(u, v, 8, 3, 311) - 0.5) * 0.55 + panelSeam + coping;
    }
  }
  proceduralWallNormal = buildNormalTextureFromHeight(height, W, H, 1.8);
  return proceduralWallNormal;
}

function generateProceduralCarbonTexture() {
  if (proceduralCarbonTexture) return proceduralCarbonTexture;
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext('2d');

  ctx.fillStyle = '#111317';
  ctx.fillRect(0, 0, 64, 64);

  // 2x2 Twill Carbon Weave Pattern
  ctx.fillStyle = '#22262e';
  for (let y = 0; y < 64; y += 8) {
    for (let x = 0; x < 64; x += 8) {
      if ((x + y) % 16 === 0) {
        ctx.fillRect(x, y, 7, 7);
      }
    }
  }

  proceduralCarbonTexture = new THREE.CanvasTexture(c);
  proceduralCarbonTexture.wrapS = THREE.RepeatWrapping;
  proceduralCarbonTexture.wrapT = THREE.RepeatWrapping;
  proceduralCarbonTexture.repeat.set(8, 8);
  return proceduralCarbonTexture;
}

// --- 3. PROCEDURAL BRAKING BOARDS & DRS SIGNS ---
const signTextures = {};
function getSignMaterial(label, bgHex) {
  const key = `${label}_${bgHex}`;
  if (signTextures[key]) return signTextures[key];
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 128;
  const ctx2 = c.getContext('2d');
  ctx2.fillStyle = bgHex;
  ctx2.fillRect(0, 0, 256, 128);
  ctx2.lineWidth = 8;
  ctx2.strokeStyle = '#ffffff';
  ctx2.strokeRect(4, 4, 248, 120);
  ctx2.fillStyle = '#ffffff';
  ctx2.font = '900 66px monospace';
  ctx2.textAlign = 'center';
  ctx2.textBaseline = 'middle';
  ctx2.fillText(label, 128, 66);
  signTextures[key] = new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), side: THREE.DoubleSide });
  return signTextures[key];
}

let circuitGroup = new THREE.Group();
scene.add(circuitGroup);
let racingLineMesh = null;
let showRacingLine = false;

// Speed profile for one AI driver: the racing-line corner limit scaled to the driver's
// pace, then a backward pass that adds the full-braking distance of every corner.
// The result is the highest speed the car may carry at each sample and still make the
// next corner, so the car brakes as late as its grip allows and never on a flat-out part.
// Full-brake deceleration of an AI car (soft tyres, wing 8) at speed v, in m/s^2.
// It includes downforce-boosted brake force, aero drag and rolling resistance.
function aiBrakeDecel(v) {
  // The AI plans with a small braking margin so it can finish braking before turn-in.
  return carBrakeDecel(v) * 0.98;
}

function buildAiSpeedProfile(trackSamples, metersPerSample, speedScale) {
  const n = trackSamples.length;
  const prof = new Float32Array(n);
  const brakeDecel = aiBrakeDecel;
  for (let i = 0; i < n; i++) {
    const s = trackSamples[i];
    let v = s.lineVRef * speedScale;
    // Ease off at sausage kerbs so the car tracks the line and never touches them.
    if (s.hasSausageL || s.hasSausageR) v *= 0.80;
    prof[i] = Math.max(5, Math.min(150, v));
  }
  for (let pass = 0; pass < 3; pass++) {
    for (let i = n - 1; i >= 0; i--) {
      const dsi = trackSamples[i].lineSpacing || metersPerSample;
      const vNext = prof[(i + 1) % n];
      let v0 = Math.sqrt(vNext * vNext + 2 * brakeDecel(vNext) * dsi);
      for (let it = 0; it < 2; it++) {
        v0 = Math.sqrt(vNext * vNext + 2 * brakeDecel(0.5 * (v0 + vNext)) * dsi);
      }
      if (v0 < prof[i]) prof[i] = Math.min(150, v0);
    }
  }
  return prof;
}

// Steady-state inverse of the car model: steering angle that holds curvature kappa at speed v.
// Front and rear lateral forces needed for the turn are known from the yaw and lateral balance,
// then inverted through the tyre model (same grip limits as stepCarDynamics).
function steerForCurvature(kappa, speedMs, gripMult, wingLevel, ax) {
  const v = Math.max(6, speedMs);
  const m = 1250, cgF = 1.34, cgR = 1.41, wb = 2.75;
  const r = kappa * v;
  // Load transfer from braking or throttle changes the grip balance, so the inverse
  // needs the current longitudinal accel to give the right steering angle.
  const caps = carGripLimits(v, ax || 0, v * r, gripMult, wingLevel, false);
  const fMaxF = caps.capF, fMaxR = caps.capR;
  const fF = (m * v * r * cgR + r * 3200) / wb;
  const fR = (m * v * r * cgF - r * 3200) / wb;
  const slipOf = (f, fMax, k) => {
    const u = Math.min(0.985, Math.abs(f) / Math.max(1, fMax));
    return -Math.sign(f) * Math.tan(Math.asin(u) / 1.3) / k;
  };
  const sF = slipOf(fF, fMaxF, 9.5);
  const sR = slipOf(fR, fMaxR, 9.8);
  const vLat = v * Math.tan(sR) + cgR * r;
  return Math.atan((vLat + cgF * r) / v) - sF;
}

// --- Precomputed minimum-curvature racing line inside the track corridor ---
// A projected conjugate-gradient search minimises the bending energy of the line
// (sum of squared heading changes). The line enters every corner from the outside
// edge and clips the inside edge at the apex, using the full width of the track.
function computeRacingLine(trackSamples, ds) {
  const n = trackSamples.length;
  const px = new Float64Array(n), pz = new Float64Array(n);
  const rx = new Float64Array(n), rz = new Float64Array(n);
  const limP = new Float64Array(n), limN = new Float64Array(n);
  const halfW = new Float64Array(n);
  for (let i = 0; i < n; i++) {
    const s = trackSamples[i];
    px[i] = s.pt.x; pz[i] = s.pt.z;
    rx[i] = s.right.x; rz[i] = s.right.z;
    halfW[i] = s.halfW || 10.4;
    const base = Math.max(1.5, halfW[i] - 1.15); // keep the car body on the asphalt
    limP[i] = base; limN[i] = base;
  }
  const wrap = (k) => { k = k % n; return k < 0 ? k + n : k; };
  // Leave room for sausage kerbs on the inside of tight corners: keep the line about 1.8 m
  // farther from that edge, with a short smooth ramp on both sides of the kerb.
  for (let i = 0; i < n; i++) {
    const s = trackSamples[i];
    if (!s.hasSausageL && !s.hasSausageR) continue;
    for (let k = -9; k <= 9; k++) {
      const j = wrap(i + k);
      const extra = 2.0 * (1 - Math.abs(k) / 10);
      const limit = Math.max(1.5, halfW[j] - 1.15 - extra);
      if (s.hasSausageR) limP[j] = Math.min(limP[j], limit);
      if (s.hasSausageL) limN[j] = Math.min(limN[j], limit);
    }
  }
  const X = new Float64Array(n), Z = new Float64Array(n);
  const TH = new Float64Array(n), GR = new Float64Array(n);
  const setLine = (off) => {
    for (let i = 0; i < n; i++) { X[i] = px[i] + rx[i] * off[i]; Z[i] = pz[i] + rz[i] * off[i]; }
  };
  const energy = (off) => {
    setLine(off);
    let F = 0;
    for (let j = 0; j < n; j++) {
      const a = wrap(j - 3), b = j, c = wrap(j + 3);
      const ax = X[b] - X[a], az = Z[b] - Z[a], bx = X[c] - X[b], bz = Z[c] - Z[b];
      const th = Math.atan2(ax * bz - az * bx, ax * bx + az * bz);
      TH[j] = th;
      F += th * th;
    }
    return F;
  };
  const gradient = (off) => {
    energy(off);
    GR.fill(0);
    for (let j = 0; j < n; j++) {
      const a = wrap(j - 3), b = j, c = wrap(j + 3);
      const ax = X[b] - X[a], az = Z[b] - Z[a], bx = X[c] - X[b], bz = Z[c] - Z[b];
      const cr = ax * bz - az * bx, dt = ax * bx + az * bz;
      const den = dt * dt + cr * cr;
      if (den < 1e-12) continue;
      const dax = (dt * bz - cr * bx) / den, daz = -(dt * bx + cr * bz) / den;
      const dbx = -(dt * az + cr * ax) / den, dbz = (dt * ax - cr * az) / den;
      const w = 2 * TH[j];
      GR[a] += w * (-(dax * rx[a] + daz * rz[a]));
      GR[b] += w * ((dax - dbx) * rx[b] + (daz - dbz) * rz[b]);
      GR[c] += w * (dbx * rx[c] + dbz * rz[c]);
    }
    return GR;
  };

  const off = new Float64Array(n), d = new Float64Array(n), gPrev = new Float64Array(n);
  const cand = new Float64Array(n), best = new Float64Array(n);
  let F = energy(off);
  let g = Float64Array.from(gradient(off));
  let gg = 0;
  for (let i = 0; i < n; i++) { gg += g[i] * g[i]; d[i] = -g[i]; }
  let step = 0.25, isSteepest = true;
  const tryStep = (sv) => {
    for (let i = 0; i < n; i++) {
      let v = off[i] + sv * d[i];
      if (v > limP[i]) v = limP[i]; else if (v < -limN[i]) v = -limN[i];
      cand[i] = v;
    }
    return energy(cand);
  };
  const CG_ITERS = 700;
  for (let it = 0; it < CG_ITERS; it++) {
    let ok = false, Fn = F, sv = step * 2.0;
    for (let ls = 0; ls < 16; ls++) {
      const Fc = tryStep(sv);
      if (Fc < F - 1e-16) {
        Fn = Fc; best.set(cand); ok = true;
        let s2 = sv * 2.0;
        for (let ex = 0; ex < 3; ex++) {
          const F2 = tryStep(s2);
          if (F2 < Fn) { Fn = F2; best.set(cand); sv = s2; s2 *= 2.0; } else break;
        }
        break;
      }
      sv *= 0.35;
    }
    if (!ok) {
      if (!isSteepest) {
        for (let i = 0; i < n; i++) d[i] = -g[i];
        isSteepest = true; step = Math.max(1e-5, step * 0.05);
        continue;
      }
      break;
    }
    off.set(best); F = Fn; step = sv;
    gPrev.set(g);
    g = Float64Array.from(gradient(off));
    let ggNew = 0, gdot = 0;
    for (let i = 0; i < n; i++) { ggNew += g[i] * g[i]; gdot += g[i] * gPrev[i]; }
    if (ggNew < 1e-24) break;
    const beta = Math.max(0, (ggNew - gdot) / gg);
    let gd = 0;
    for (let i = 0; i < n; i++) { d[i] = -g[i] + beta * d[i]; gd += g[i] * d[i]; }
    if (gd >= 0 || beta === 0) { for (let i = 0; i < n; i++) d[i] = -g[i]; isSteepest = true; }
    else isSteepest = false;
    gg = ggNew;
  }
  // Light smoothing removes sample-level jitter from the optimised line
  for (let pass = 0; pass < 2; pass++) {
    const cp = Float64Array.from(off);
    for (let i = 0; i < n; i++) {
      const v = (cp[wrap(i - 1)] + 2 * cp[i] + cp[wrap(i + 1)]) / 4;
      off[i] = Math.min(limP[i], Math.max(-limN[i], v));
    }
  }
  setLine(off);

  // Line curvature (signed, same sign convention as trackSamples[].curvature:
  // positive = corner turns toward -right) and reference corner speed
  const AI_REF_COMPOUND = 1.10;
  const AI_V_CAP = 150;
  const K3 = new Float64Array(n), K1 = new Float64Array(n);
  for (let j = 0; j < n; j++) {
    const a = wrap(j - 3), b = j, c = wrap(j + 3);
    let ax = X[b] - X[a], az = Z[b] - Z[a], bx = X[c] - X[b], bz = Z[c] - Z[b];
    // Use the true length of the racing-line chords: where the line cuts inside, the
    // line points are closer together than the track samples and a fixed ds would
    // overstate the curvature (and create phantom slow spots).
    let chord = 0.5 * (Math.hypot(ax, az) + Math.hypot(bx, bz));
    K3[j] = -Math.atan2(ax * bz - az * bx, ax * bx + az * bz) / Math.max(0.1, chord);
    const a1 = wrap(j - 1), c1 = wrap(j + 1);
    ax = X[b] - X[a1]; az = Z[b] - Z[a1]; bx = X[c1] - X[b]; bz = Z[c1] - Z[b];
    chord = 0.5 * (Math.hypot(ax, az) + Math.hypot(bx, bz));
    K1[j] = -Math.atan2(ax * bz - az * bx, ax * bx + az * bz) / Math.max(0.1, chord);
  }
  for (let i = 0; i < n; i++) {
    const s = trackSamples[i];
    const a1 = wrap(i - 1), c1 = wrap(i + 1);
    s.raceOffset = off[i];
    s.lineYaw = Math.atan2(X[c1] - X[a1], Z[c1] - Z[a1]);
    const kSigned = K3[i];
    const kLine = Math.max(Math.abs(K3[i]), Math.abs(K1[i]) * 0.9);
    s.lineKappa = kLine;
    s.lineKappaSigned = kSigned;
    if (kLine > 1e-5) {
      s.lineVRef = Math.min(carCornerSpeedLimit(kLine, AI_REF_COMPOUND, 8), AI_V_CAP);
    } else {
      s.lineVRef = AI_V_CAP;
    }
  }
  // Spacing of the racing-line points: the line is shorter than the centre line through a
  // corner, so the AI speed profile must use the distance the car really travels on the line.
  for (let i = 0; i < n; i++) {
    const j = wrap(i + 1);
    trackSamples[i].lineSpacing = Math.hypot(X[j] - X[i], Z[j] - Z[i]);
  }
}

// The track samples start at the beginning of the main straight (sample 0). Find the end of
// that straight and put the start/finish line there, so the grid can sit on the straight
// behind the line. Returns the sample index of the line (0 = keep the old line).
function findStartLineIndex(samples) {
  let bestStart = 0, bestLen = 0, runStart = -1;
  const limit = Math.min(samples.length, 400);
  for (let i = 0; i < limit; i++) {
    if (Math.abs(samples[i].curvature) < 0.10) {
      if (runStart < 0) runStart = i;
      if (i - runStart + 1 > bestLen) { bestLen = i - runStart + 1; bestStart = runStart; }
    } else {
      runStart = -1;
    }
  }
  if (bestLen < 40) return 0;
  // Leave a small run to the first corner and room behind the line for the grid.
  return Math.max(0, bestStart + bestLen - 1 - 12);
}

// Mark kerbs, sand and sausage kerbs on the sample ring. Call this after the start-line
// rotation so every flag matches its final sample index.
// Sides: L = negative lateral offset, R = positive lateral offset (right of travel).
// The inside of a corner is -sign(curvature). Sand sits on the inside of sharp corners. A
// sausage kerb sits on the inside apex, on the back of the flat kerb, in front of the sand.
function markKerbsAndSausages(samples) {
  const N = samples.length;
  const kerbActiveL = new Uint8Array(N);
  const kerbActiveR = new Uint8Array(N);

  for (let i = 0; i < N; i++) {
    const c = samples[i].curvature;
    if (Math.abs(c) > 0.16) {
      if (c > 0) {
        for (let w = -14; w <= 16; w++) kerbActiveR[(i + w + N) % N] = 1;
        for (let w = -28; w <= 36; w++) kerbActiveL[(i + w + N) % N] = 1;
      } else {
        for (let w = -14; w <= 16; w++) kerbActiveL[(i + w + N) % N] = 1;
        for (let w = -28; w <= 36; w++) kerbActiveR[(i + w + N) % N] = 1;
      }
    }
  }

  for (let i = 0; i < N; i++) {
    const s = samples[i];
    s.hasKerbL = kerbActiveL[i] === 1;
    s.hasKerbR = kerbActiveR[i] === 1;
    const sharp = Math.abs(s.curvature) > 0.22;
    s.hasSandL = sharp && s.curvature > 0;
    s.hasSandR = sharp && s.curvature < 0;
    s.hasSausageL = false;
    s.hasSausageR = false;
  }

  // Sausage kerbs: one on the inside apex of each tight corner (|curvature| > 0.30).
  // Each sausage is 3 samples long (about 7 to 11 m) and sits on the back of the flat kerb.
  const SAUSAGE_CURV = 0.30;
  const PEAK_WINDOW = 8;
  for (let i = 0; i < N; i++) {
    const c = Math.abs(samples[i].curvature);
    if (c < SAUSAGE_CURV) continue;
    let isPeak = true;
    for (let w = -PEAK_WINDOW; w <= PEAK_WINDOW && isPeak; w++) {
      if (w === 0) continue;
      const o = Math.abs(samples[(i + w + N) % N].curvature);
      if (o > c || (o === c && w < 0)) isPeak = false;
    }
    if (!isPeak) continue;
    const sideRight = samples[i].curvature < 0; // inside is -sign(curvature)
    for (let k = -1; k <= 1; k++) {
      const s = samples[(i + k + N) % N];
      if (sideRight) s.hasSausageR = true; else s.hasSausageL = true;
    }
  }
}

// --- Wet puddle planar reflections, guardrail contact AO and sun shafts ---
let puddleReflector = null;
let puddleReflectFrame = 0;
let sunShaftGroup = new THREE.Group();
scene.add(sunShaftGroup);
let wallAOTexture = null;
let sunShaftTexture = null;

const WET_PUDDLE_SHADER = {
  uniforms: {
    color: { value: null },
    tDiffuse: { value: null },
    textureMatrix: { value: null },
    uOpacity: { value: 0.56 },
    uTime: { value: 0 }
  },
  vertexShader: `
    uniform mat4 textureMatrix;
    varying vec4 vUv;
    varying vec2 vLocalUv;
    void main() {
      vLocalUv = uv;
      vUv = textureMatrix * vec4(position, 1.0);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    uniform vec3 color;
    uniform sampler2D tDiffuse;
    uniform float uOpacity;
    uniform float uTime;
    varying vec4 vUv;
    varying vec2 vLocalUv;
    void main() {
      float r = length(vLocalUv * 2.0 - 1.0);
      float edge = 1.0 - smoothstep(0.70, 1.0, r);
      vec4 proj = vUv;
      proj.xy += vec2(sin(vLocalUv.y * 17.0 + uTime * 1.7), cos(vLocalUv.x * 15.0 + uTime * 1.3)) * 0.011 * proj.w;
      vec3 reflected = texture2DProj(tDiffuse, proj).rgb;
      vec3 col = mix(reflected, color, 0.14);
      gl_FragColor = vec4(col, uOpacity * edge);
    }
  `
};

function getWallAOTexture() {
  if (wallAOTexture) return wallAOTexture;
  const c = document.createElement('canvas');
  c.width = 64; c.height = 8;
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 64, 0);
  g.addColorStop(0.0, 'rgba(0,0,0,0.92)');
  g.addColorStop(0.45, 'rgba(0,0,0,0.42)');
  g.addColorStop(1.0, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 8);
  wallAOTexture = new THREE.CanvasTexture(c);
  wallAOTexture.wrapS = THREE.ClampToEdgeWrapping;
  wallAOTexture.wrapT = THREE.RepeatWrapping;
  return wallAOTexture;
}

// Soft dark strip along the foot of both guardrails.
function buildWallContactAO() {
  if (!trackSamples.length) return;
  const pos = [], uv = [], idx = [];
  const N = TRACK_SAMPLES;
  for (let i = 0; i <= N; i++) {
    const s = trackSamples[i % N];
    for (let side = -1; side <= 1; side += 2) {
      const near = s.pt.clone().addScaledVector(s.right, side * (s.wallOff - 0.06));
      const far = s.pt.clone().addScaledVector(s.right, side * (s.wallOff - 0.95));
      pos.push(near.x, near.y + 0.030, near.z, far.x, far.y + 0.030, far.z);
      const v = i / 8;
      uv.push(0, v, 1, v);
    }
  }
  for (let i = 0; i < N; i++) {
    for (let sideIdx = 0; sideIdx < 2; sideIdx++) {
      const a = (i * 2 + sideIdx) * 2;
      const b = (((i + 1) % N) * 2 + sideIdx) * 2;
      idx.push(a, a + 1, b, a + 1, b + 1, b);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx);
  const mat = new THREE.MeshBasicMaterial({
    map: getWallAOTexture(), transparent: true, opacity: 0.62, depthWrite: false,
    color: 0x000000, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3
  });
  mat.userData.keepMap = true;
  const mesh = new THREE.Mesh(geo, mat);
  mesh.renderOrder = 2;
  circuitGroup.add(mesh);
}

// Puddles share one planar reflection pass (Reflector renders the mirrored scene to a texture).
function buildWetPuddles() {
  if (typeof THREE.Reflector === 'undefined' || !trackSamples.length) return;
  let base = null, bestScore = Infinity;
  for (let i = 0; i < TRACK_SAMPLES; i += 2) {
    const s = trackSamples[i];
    if (Math.abs(s.curvature) > 0.06) continue;
    const score = Math.abs(s.pt.y) * 4 + Math.abs(s.curvature) * 20;
    if (score < bestScore) { bestScore = score; base = s; }
  }
  if (!base) return;
  const planeY = base.pt.y + 0.05;
  const centers = [];
  let lastIdx = -999;
  for (let step = 0; step < TRACK_SAMPLES && centers.length < 9; step += 3) {
    const idx = (base.i + step) % TRACK_SAMPLES;
    if (idx - lastIdx < 32) continue;
    const s = trackSamples[idx];
    if (Math.abs(s.pt.y - base.pt.y) > 0.09 || Math.abs(s.curvature) > 0.07) continue;
    const lat = (centers.length % 2 === 0 ? -1 : 1) * (0.12 + Math.random() * 0.34) * (s.halfW || 10);
    centers.push({
      x: s.pt.x + s.right.x * lat,
      z: s.pt.z + s.right.z * lat,
      rx: 1.3 + Math.random() * 1.7,
      rz: 4.0 + Math.random() * 5.5
    });
    lastIdx = idx;
  }
  if (!centers.length) return;

  const pos = [], uv = [], idx = [];
  const SEG = 18;
  centers.forEach((c) => {
    const baseV = pos.length / 3;
    for (let k = 0; k <= SEG; k++) {
      const a = (k / SEG) * Math.PI * 2;
      for (let r = 0; r <= 1; r++) {
        const dx = Math.cos(a) * c.rx * r;
        const dz = Math.sin(a) * c.rz * r;
        // Local plane XY: rotation X = -90 deg maps local +Y to world -Z.
        pos.push(c.x + dx, -(c.z + dz), 0);
        uv.push(0.5 + Math.cos(a) * r * 0.5, 0.5 + Math.sin(a) * r * 0.5);
      }
    }
    for (let k = 0; k < SEG; k++) {
      const a = baseV + k * 2;
      const b = a + 2;
      idx.push(a, a + 1, b, a + 1, b + 1, b);
    }
  });
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx);

  const eff = currentGraphicsTier === 'auto' ? activeEffectiveTier : currentGraphicsTier;
  const texSize = eff === 'ultra' ? 256 : 192;
  const mesh = new THREE.Reflector(geo, {
    clipBias: 0.003,
    textureWidth: texSize,
    textureHeight: texSize,
    color: 0x7f93a6,
    shader: WET_PUDDLE_SHADER
  });
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.y = planeY;
  mesh.renderOrder = 2;
  mesh.material.transparent = true;
  mesh.material.depthWrite = false;
  mesh.material.uniforms.uOpacity.value = 0.56;
  mesh.visible = eff !== 'low';
  // Render the mirrored scene every second frame on Ultra and every third frame on Medium.
  // Skipped frames reuse the last reflection texture, so the puddle never blinks out.
  const renderReflection = mesh.onBeforeRender;
  mesh.onBeforeRender = function (renderer, sceneRef, camRef) {
    const effNow = currentGraphicsTier === 'auto' ? activeEffectiveTier : currentGraphicsTier;
    const stride = effNow === 'ultra' ? 2 : 3;
    if (puddleReflectFrame % stride !== 0) return;
    renderReflection.call(this, renderer, sceneRef, camRef);
  };
  circuitGroup.add(mesh);
  puddleReflector = mesh;
}

function getSunShaftTexture() {
  if (sunShaftTexture) return sunShaftTexture;
  const W = 96, H = 384;
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  const ctx = c.getContext('2d');
  const img = ctx.createImageData(W, H);
  const d = img.data;
  for (let y = 0; y < H; y++) {
    const t = y / H;
    const fade = Math.min(1, t / 0.12) * (1.0 - Math.min(1, Math.max(0, (t - 0.45) / 0.55)));
    for (let x = 0; x < W; x++) {
      const u = x / (W - 1) - 0.5;
      const band = Math.exp(-(u * u) / 0.045) * (0.75 + 0.25 * Math.cos(u * 22.0));
      const i = (y * W + x) * 4;
      d[i] = 255; d[i + 1] = 246; d[i + 2] = 230;
      d[i + 3] = Math.max(0, Math.min(255, band * fade * 235));
    }
  }
  ctx.putImageData(img, 0, 0);
  sunShaftTexture = new THREE.CanvasTexture(c);
  return sunShaftTexture;
}

function disposeSunShafts() {
  while (sunShaftGroup.children.length > 0) sunShaftGroup.remove(sunShaftGroup.children[0]);
}

// Old flat additive shafts are replaced by the depth-aware volumetric god-ray pass in post FX.
function buildSunShafts() {
  disposeSunShafts();
  if (sunShaftGroup) sunShaftGroup.visible = false;
}

function loadCircuit(circuitKey) {
  currentCircuitKey = circuitKey;
  const spec = CIRCUITS[circuitKey];
  document.getElementById('minimapTitle').textContent = spec.name;
  updateTrackRecordNote(circuitKey);

  if (puddleReflector) {
    const oldTarget = puddleReflector.getRenderTarget && puddleReflector.getRenderTarget();
    if (oldTarget && oldTarget.dispose) oldTarget.dispose();
    puddleReflector = null;
  }
  disposeSunShafts();
  while (circuitGroup.children.length > 0) {
    circuitGroup.remove(circuitGroup.children[0]);
  }

  trackCurve = new THREE.CatmullRomCurve3(spec.points, true, 'centripetal', 0.35);
  trackSamples = [];
  minX = Infinity; maxX = -Infinity; minZ = Infinity; maxZ = -Infinity;

  for (let i = 0; i < TRACK_SAMPLES; i++) {
    const t = i / TRACK_SAMPLES;
    const pt = trackCurve.getPointAt(t);
    const tan = trackCurve.getTangentAt(t).normalize();
    const right = new THREE.Vector3(-tan.z, 0, tan.x).normalize();
    trackSamples.push({ i, t, pt, tan, right, curvature: 0 });
    if (pt.x < minX) minX = pt.x;
    if (pt.x > maxX) maxX = pt.x;
    if (pt.z < minZ) minZ = pt.z;
    if (pt.z > maxZ) maxZ = pt.z;
  }

  updateCircuitAtmosphere(spec.theme || currentCircuitKey);

  for (let i = 0; i < TRACK_SAMPLES; i++) {
    const prev = trackSamples[(i - 6 + TRACK_SAMPLES) % TRACK_SAMPLES].tan;
    const next = trackSamples[(i + 6) % TRACK_SAMPLES].tan;
    trackSamples[i].curvature = prev.z * next.x - prev.x * next.z;

    // Compute vertical compression (positive when track dips and rises -> suspension bottoms out)
    const yPrev = trackSamples[(i - 4 + TRACK_SAMPLES) % TRACK_SAMPLES].pt.y;
    const yCurr = trackSamples[i].pt.y;
    const yNext = trackSamples[(i + 4) % TRACK_SAMPLES].pt.y;
    trackSamples[i].yCompression = (yPrev + yNext) * 0.5 - yCurr;
  }

  totalTrackLength = trackCurve.getLength();
  spec._lengthM = totalTrackLength;
  updateTrackRecordNote(circuitKey);
  const metersPerSample = totalTrackLength / TRACK_SAMPLES;

  // Per-sample track width (variable on circuits with a width profile) and wall offset
  for (let i = 0; i < TRACK_SAMPLES; i++) {
    const s = trackSamples[i];
    if (spec.widthProfile && spec.widthProfile.length) {
      s.halfW = circuitHalfWidthAt(spec, s.t);
    } else {
      // Other circuits: narrow in corners, wide on straights (like Solaris).
      const c = Math.abs(s.curvature);
      s.halfW = c > 0.22 ? 6.0 : (c > 0.10 ? 8.0 : 13.0);
    }
    const runoff = Math.abs(s.curvature) > 0.22 ? 2.8 : 9.0;
    s.wallOff = s.halfW + runoff;
    s.kappa = Math.abs(s.curvature) / (12 * metersPerSample);
  }

  // Kerbs and sausage kerbs first: the racing line needs these flags to stay away from
  // the sausage kerbs on the inside of tight corners.
  markKerbsAndSausages(trackSamples);
  computeRacingLine(trackSamples, metersPerSample);

  // Move the start/finish line to the end of the main straight and rotate the sample ring
  // so that the line is sample 0. Everything after this point (track meshes, gantry, grid,
  // lap counting, race position) uses the new line.
  const lineShift = findStartLineIndex(trackSamples);
  if (lineShift > 0) {
    const rotated = trackSamples.slice(lineShift).concat(trackSamples.slice(0, lineShift));
    for (let i = 0; i < TRACK_SAMPLES; i++) {
      rotated[i].i = i;
      rotated[i].t = i / TRACK_SAMPLES;
      trackSamples[i] = rotated[i];
    }
    // DRS zones are track fractions from the old sample 0: shift them with the line.
    if (!spec._drsZonesBase) spec._drsZonesBase = spec.drsZones;
    const shift = lineShift / TRACK_SAMPLES;
    const wrapT = (v) => ((v - shift) % 1 + 1) % 1;
    spec.drsZones = spec._drsZonesBase.map(z => {
      const out = Object.assign({}, z, { start: wrapT(z.start), end: wrapT(z.end) });
      if (typeof z.detect === 'number') out.detect = wrapT(z.detect);
      return out;
    });
  }

  // Kerbs, sand and sausage kerbs follow the rotated sample ring.
  markKerbsAndSausages(trackSamples);

  const asphaltPos = [], asphaltIdx = [];
  const kerbPos = [], kerbCol = [], kerbIdx = [];
  const sausagePos = [], sausageCol = [], sausageIdx = [];
  const SAUSAGE_H = 0.20;
  // Build one strip of sausage kerb between two samples. Ramp ends are red and lower.
  const pushSausageStrip = (a, b, side) => {
    const base = sausagePos.length / 3;
    const has = (idx) => side > 0 ? trackSamples[(idx + TRACK_SAMPLES) % TRACK_SAMPLES].hasSausageR
                                  : trackSamples[(idx + TRACK_SAMPLES) % TRACK_SAMPLES].hasSausageL;
    const aEnd = !has(a.i - 1);
    const bEnd = !has(b.i + 1);
    const lat = [-0.20, 0.08, 0.62, 0.90];
    const put = (s, end) => {
      const edge = (s.halfW || TRACK_HALF_WIDTH) + KERB_WIDTH;
      const k = end ? 0.8 : 1;
      for (let j = 0; j < 4; j++) {
        const d = (edge + lat[j]) * side;
        const y = s.pt.y + 0.015 + ((j === 0 || j === 3) ? 0 : SAUSAGE_H * k);
        sausagePos.push(s.pt.x + s.right.x * d, y, s.pt.z + s.right.z * d);
      }
    };
    put(a, aEnd);
    put(b, bEnd);
    const col = (aEnd || bEnd) ? [0.86, 0.12, 0.16] : [0.97, 0.74, 0.05];
    for (let k = 0; k < 8; k++) sausageCol.push(col[0], col[1], col[2]);
    for (let j = 0; j < 3; j++) {
      sausageIdx.push(base + j, base + j + 1, base + 4 + j, base + j + 1, base + 5 + j, base + 4 + j);
    }
  };
  const runoffPos = [], runoffCol = [], runoffIdx = [], runoffUv = [];
  const wallPos = [], wallCol = [], wallIdx = [], wallUvs = [];
  const linePos = [], lineCol = [], lineIdx = [];
  const wallH = 1.35;

  for (let i = 0; i <= TRACK_SAMPLES; i++) {
    const idx = i % TRACK_SAMPLES;
    const s = trackSamples[idx];
    const pL = s.pt.clone().addScaledVector(s.right, -s.halfW);
    const pR = s.pt.clone().addScaledVector(s.right,  s.halfW);

    asphaltPos.push(pL.x, pL.y + 0.015, pL.z, pR.x, pR.y + 0.015, pR.z);

    const roL = s.pt.clone().addScaledVector(s.right, -(s.wallOff - 0.2));
    const roR = s.pt.clone().addScaledVector(s.right,  (s.wallOff - 0.2));
    runoffPos.push(
      roL.x, roL.y + 0.008, roL.z,
      pL.x,  pL.y  + 0.012, pL.z,
      pR.x,  pR.y  + 0.012, pR.z,
      roR.x, roR.y + 0.008, roR.z
    );

    const roColorL = s.hasSandL ? [0.76, 0.64, 0.45] : [0.20, 0.22, 0.26];
    const roColorR = s.hasSandR ? [0.76, 0.64, 0.45] : [0.20, 0.22, 0.26];
    runoffCol.push(roColorL[0], roColorL[1], roColorL[2], roColorL[0], roColorL[1], roColorL[2]);
    runoffCol.push(roColorR[0], roColorR[1], roColorR[2], roColorR[0], roColorR[1], roColorR[2]);
    const roV = i / 6;
    runoffUv.push(0, roV, 0.34, roV, 0.66, roV, 1, roV);

    const wL = s.pt.clone().addScaledVector(s.right, -s.wallOff);
    const wR = s.pt.clone().addScaledVector(s.right,  s.wallOff);
    wallPos.push(
      wL.x, wL.y,         wL.z,
      wL.x, wL.y + wallH, wL.z,
      wR.x, wR.y,         wR.z,
      wR.x, wR.y + wallH, wR.z
    );

    const wu = i / 6;
    wallUvs.push(wu, 0, wu, 1, wu, 0, wu, 1);

    const isBlue = Math.floor(i / 4) % 2 === 0;
    const wc = isBlue ? [0.82, 0.85, 0.90] : [0.15, 0.38, 0.68];
    for (let k = 0; k < 4; k++) wallCol.push(wc[0], wc[1], wc[2]);

    const lineCenter = s.pt.clone().addScaledVector(s.right, s.raceOffset);
    const lL = lineCenter.clone().addScaledVector(s.right, -0.48);
    const lR = lineCenter.clone().addScaledVector(s.right,  0.48);
    linePos.push(lL.x, lL.y + 0.038, lL.z, lR.x, lR.y + 0.038, lR.z);
    const aheadCurve = Math.abs(trackSamples[(idx + 22) % TRACK_SAMPLES].curvature);
    const rc = (aheadCurve > 0.28) ? [0.95, 0.18, 0.28] : [0.06, 0.72, 0.50];
    lineCol.push(rc[0], rc[1], rc[2], rc[0], rc[1], rc[2]);

    if (i < TRACK_SAMPLES) {
      const bA = i * 2;
      asphaltIdx.push(bA, bA + 1, bA + 2, bA + 1, bA + 3, bA + 2);
      lineIdx.push(bA, bA + 1, bA + 2, bA + 1, bA + 3, bA + 2);

      const bRO = i * 4;
      runoffIdx.push(bRO, bRO + 1, bRO + 4, bRO + 1, bRO + 5, bRO + 4);
      runoffIdx.push(bRO + 2, bRO + 3, bRO + 6, bRO + 3, bRO + 7, bRO + 6);

      const bW = i * 4;
      wallIdx.push(bW, bW + 1, bW + 4, bW + 1, bW + 5, bW + 4);
      wallIdx.push(bW + 2, bW + 6, bW + 3, bW + 3, bW + 6, bW + 7);

      const nextIdx = (i + 1) % TRACK_SAMPLES;
      const nextS = trackSamples[nextIdx];
      const npL = nextS.pt.clone().addScaledVector(nextS.right, -nextS.halfW);
      const npR = nextS.pt.clone().addScaledVector(nextS.right,  nextS.halfW);

      if (s.hasKerbL && nextS.hasKerbL) {
        const baseK = kerbPos.length / 3;
        const saw0 = (i % 2 === 0) ? KERB_HEIGHT : KERB_HEIGHT * 0.35;
        const saw1 = ((i + 1) % 2 === 0) ? KERB_HEIGHT : KERB_HEIGHT * 0.35;

        const kL0_in  = pL.clone();
        const kL0_mid = s.pt.clone().addScaledVector(s.right, -(s.halfW + 0.35));
        const kL0_out = s.pt.clone().addScaledVector(s.right, -(s.halfW + KERB_WIDTH));

        const kL1_in  = npL.clone();
        const kL1_mid = nextS.pt.clone().addScaledVector(nextS.right, -(nextS.halfW + 0.35));
        const kL1_out = nextS.pt.clone().addScaledVector(nextS.right, -(nextS.halfW + KERB_WIDTH));

        kerbPos.push(
          kL0_out.x, kL0_out.y + saw0 * 0.85, kL0_out.z,
          kL0_mid.x, kL0_mid.y + saw0,        kL0_mid.z,
          kL0_in.x,  kL0_in.y  + 0.02,        kL0_in.z,
          kL1_out.x, kL1_out.y + saw1 * 0.85, kL1_out.z,
          kL1_mid.x, kL1_mid.y + saw1,        kL1_mid.z,
          kL1_in.x,  kL1_in.y  + 0.02,        kL1_in.z
        );

        const isRed0 = i % 2 === 0;
        const kc0 = isRed0 ? [0.88, 0.14, 0.20] : [0.96, 0.97, 0.99];
        const isRed1 = (i + 1) % 2 === 0;
        const kc1 = isRed1 ? [0.88, 0.14, 0.20] : [0.96, 0.97, 0.99];

        for (let k = 0; k < 3; k++) kerbCol.push(kc0[0], kc0[1], kc0[2]);
        for (let k = 0; k < 3; k++) kerbCol.push(kc1[0], kc1[1], kc1[2]);

        kerbIdx.push(baseK, baseK + 1, baseK + 3, baseK + 1, baseK + 4, baseK + 3);
        kerbIdx.push(baseK + 1, baseK + 2, baseK + 4, baseK + 2, baseK + 5, baseK + 4);
      }

      if (s.hasKerbR && nextS.hasKerbR) {
        const baseK = kerbPos.length / 3;
        const saw0 = (i % 2 === 0) ? KERB_HEIGHT : KERB_HEIGHT * 0.35;
        const saw1 = ((i + 1) % 2 === 0) ? KERB_HEIGHT : KERB_HEIGHT * 0.35;

        const kR0_in  = pR.clone();
        const kR0_mid = s.pt.clone().addScaledVector(s.right, (s.halfW + 0.35));
        const kR0_out = s.pt.clone().addScaledVector(s.right, (s.halfW + KERB_WIDTH));

        const kR1_in  = npR.clone();
        const kR1_mid = nextS.pt.clone().addScaledVector(nextS.right, (nextS.halfW + 0.35));
        const kR1_out = nextS.pt.clone().addScaledVector(nextS.right, (nextS.halfW + KERB_WIDTH));

        kerbPos.push(
          kR0_in.x,  kR0_in.y  + 0.02,        kR0_in.z,
          kR0_mid.x, kR0_mid.y + saw0,        kR0_mid.z,
          kR0_out.x, kR0_out.y + saw0 * 0.85, kR0_out.z,
          kR1_in.x,  kR1_in.y  + 0.02,        kR1_in.z,
          kR1_mid.x, kR1_mid.y + saw1,        kR1_mid.z,
          kR1_out.x, kR1_out.y + saw1 * 0.85, kR1_out.z
        );

        const isRed0 = i % 2 === 0;
        const kc0 = isRed0 ? [0.88, 0.14, 0.20] : [0.96, 0.97, 0.99];
        const isRed1 = (i + 1) % 2 === 0;
        const kc1 = isRed1 ? [0.88, 0.14, 0.20] : [0.96, 0.97, 0.99];

        for (let k = 0; k < 3; k++) kerbCol.push(kc0[0], kc0[1], kc0[2]);
        for (let k = 0; k < 3; k++) kerbCol.push(kc1[0], kc1[1], kc1[2]);

        kerbIdx.push(baseK, baseK + 1, baseK + 3, baseK + 1, baseK + 4, baseK + 3);
        kerbIdx.push(baseK + 1, baseK + 2, baseK + 4, baseK + 2, baseK + 5, baseK + 4);
      }

      if (s.hasSausageL && nextS.hasSausageL) pushSausageStrip(s, nextS, -1);
      if (s.hasSausageR && nextS.hasSausageR) pushSausageStrip(s, nextS, 1);
    }
  }

  const aspGeo = new THREE.BufferGeometry();
  aspGeo.setAttribute('position', new THREE.Float32BufferAttribute(asphaltPos, 3));
  aspGeo.setIndex(asphaltIdx);
  aspGeo.computeVertexNormals();

  // UV Generation along track spline for seamless realistic asphalt texturing
  const uvs = [];
  for (let i = 0; i <= TRACK_SAMPLES; i++) {
    const v = i / 12; // repeated texture frequency
    uvs.push(0, v, 1, v);
  }
  aspGeo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));

  const asphaltTex = generateProceduralAsphaltTexture();
  const wetEnvMap = hdriEnvMap || proceduralEnvMap;
  const aspMesh = new THREE.Mesh(
    aspGeo,
    new THREE.MeshStandardMaterial({
      map: asphaltTex,
      normalMap: proceduralAsphaltNormal,
      normalScale: new THREE.Vector2(0.85, 0.85),
      roughnessMap: proceduralAsphaltRoughness,
      color: 0xc2c8d2,
      roughness: 1.0,
      metalness: 0.16,
      envMap: wetEnvMap,
      envMapIntensity: hdriEnvMap ? 0.42 : 0.95
    })
  );
  aspMesh.receiveShadow = true;
  circuitGroup.add(aspMesh);

  const roGeo = new THREE.BufferGeometry();
  roGeo.setAttribute('position', new THREE.Float32BufferAttribute(runoffPos, 3));
  roGeo.setAttribute('color', new THREE.Float32BufferAttribute(runoffCol, 3));
  roGeo.setAttribute('uv', new THREE.Float32BufferAttribute(runoffUv, 2));
  roGeo.setIndex(runoffIdx);
  roGeo.computeVertexNormals();
  const dirtTex = generateProceduralDirtTexture();
  const roMesh = new THREE.Mesh(roGeo, new THREE.MeshStandardMaterial({
    map: dirtTex,
    normalMap: proceduralDirtNormal,
    normalScale: new THREE.Vector2(0.9, 0.9),
    vertexColors: true,
    roughness: 0.95,
    metalness: 0.02,
    side: THREE.DoubleSide
  }));
  roMesh.receiveShadow = true;
  circuitGroup.add(roMesh);

  const kGeo = new THREE.BufferGeometry();
  kGeo.setAttribute('position', new THREE.Float32BufferAttribute(kerbPos, 3));
  kGeo.setAttribute('color', new THREE.Float32BufferAttribute(kerbCol, 3));
  kGeo.setIndex(kerbIdx);
  kGeo.computeVertexNormals();
  const kMesh = new THREE.Mesh(kGeo, new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.42,
    normalMap: proceduralAsphaltNormal,
    normalScale: new THREE.Vector2(0.55, 0.55),
    envMap: wetEnvMap,
    envMapIntensity: hdriEnvMap ? 0.30 : 0.65
  }));
  kMesh.castShadow = true;
  kMesh.receiveShadow = true;
  circuitGroup.add(kMesh);

  const sGeo = new THREE.BufferGeometry();
  sGeo.setAttribute('position', new THREE.Float32BufferAttribute(sausagePos, 3));
  sGeo.setAttribute('color', new THREE.Float32BufferAttribute(sausageCol, 3));
  sGeo.setIndex(sausageIdx);
  sGeo.computeVertexNormals();
  const sMesh = new THREE.Mesh(sGeo, new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.5,
    side: THREE.DoubleSide
  }));
  sMesh.castShadow = true;
  sMesh.receiveShadow = true;
  circuitGroup.add(sMesh);

  const wGeo = new THREE.BufferGeometry();
  wGeo.setAttribute('position', new THREE.Float32BufferAttribute(wallPos, 3));
  wGeo.setAttribute('uv', new THREE.Float32BufferAttribute(wallUvs, 2));
  wGeo.setIndex(wallIdx);
  wGeo.computeVertexNormals();
  const wallTex = generateProceduralWallTexture();
  const wallNormal = generateProceduralWallNormal();
  const wMesh = new THREE.Mesh(wGeo, new THREE.MeshStandardMaterial({
    map: wallTex,
    normalMap: wallNormal,
    normalScale: new THREE.Vector2(0.9, 0.9),
    roughness: 0.48,
    metalness: 0.18,
    side: THREE.DoubleSide
  }));
  wMesh.castShadow = true;
  wMesh.receiveShadow = true;
  circuitGroup.add(wMesh);

  const lGeo = new THREE.BufferGeometry();
  lGeo.setAttribute('position', new THREE.Float32BufferAttribute(linePos, 3));
  lGeo.setAttribute('color', new THREE.Float32BufferAttribute(lineCol, 3));
  lGeo.setIndex(lineIdx);
  racingLineMesh = new THREE.Mesh(lGeo, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide }));
  racingLineMesh.visible = showRacingLine;
  circuitGroup.add(racingLineMesh);

  const sf = trackSamples[0];
  const gantry = new THREE.Group();
  const postMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b });
  const sfHalfW = sf.halfW || TRACK_HALF_WIDTH;
  const pL = new THREE.Mesh(new THREE.BoxGeometry(0.9, 7.5, 0.9), postMat);
  pL.position.set(-sfHalfW - 2, 3.75, 0);
  pL.castShadow = true; pL.receiveShadow = true;
  const pR = pL.clone();
  pR.position.x = sfHalfW + 2;
  const topBar = new THREE.Mesh(
    new THREE.BoxGeometry((sfHalfW + 2.5) * 2, 1.5, 1.2),
    new THREE.MeshStandardMaterial({ color: 0x0f172a })
  );
  topBar.position.set(0, 7.2, 0);
  topBar.castShadow = true; topBar.receiveShadow = true;

  // Start lights: a black housing with five red lamps that face the grid.
  const lightHousing = new THREE.Mesh(
    new THREE.BoxGeometry(6.6, 1.15, 0.55),
    new THREE.MeshStandardMaterial({ color: 0x05070c, roughness: 0.6 })
  );
  lightHousing.position.set(0, 7.2, -0.85);
  lightHousing.castShadow = true; lightHousing.receiveShadow = true;
  gantry.add(lightHousing);
  startGantryLights = [];
  for (let li = 0; li < 5; li++) {
    const lamp = new THREE.Mesh(
      new THREE.CircleGeometry(0.36, 20),
      new THREE.MeshBasicMaterial({ color: 0x2a0507 })
    );
    lamp.position.set((li - 2) * 1.2, 7.2, -1.14);
    lamp.rotation.y = Math.PI;
    gantry.add(lamp);
    startGantryLights.push(lamp);
  }

  const startLine = new THREE.Mesh(
    new THREE.PlaneGeometry(sfHalfW * 2, 2.2),
    new THREE.MeshBasicMaterial({ color: 0xffffff })
  );
  startLine.rotation.x = -Math.PI / 2;
  startLine.position.y = 0.03;
  gantry.add(pL, pR, topBar, startLine);
  gantry.position.copy(sf.pt);
  gantry.rotation.y = Math.atan2(sf.tan.x, sf.tan.z);
  circuitGroup.add(gantry);

  const apexIndices = [];
  let lastApex = -85;
  for (let i = 30; i < TRACK_SAMPLES - 20; i++) {
    if (Math.abs(trackSamples[i].curvature) > 0.32 && i - lastApex > 60) {
      apexIndices.push({ index: i, sign: Math.sign(trackSamples[i].curvature) });
      lastApex = i;
    }
  }
  const boardGeo = new THREE.PlaneGeometry(2.4, 1.2);
  const poleGeo = new THREE.CylinderGeometry(0.08, 0.08, 1.3, 8);
  const poleMat = new THREE.MeshLambertMaterial({ color: 0x94a3b8 });

  apexIndices.forEach((apex) => {
    const outsideSide = apex.sign >= 0 ? -1 : 1;
    [200, 100, 50].forEach((distMeters) => {
      const offsetSamples = Math.round((distMeters * 0.6) / metersPerSample);
      const idx = (apex.index - offsetSamples + TRACK_SAMPLES) % TRACK_SAMPLES;
      const s = trackSamples[idx];
      const bgHex = distMeters === 50 ? '#e11d48' : distMeters === 100 ? '#f59e0b' : '#0f172a';
      const boardGroup = new THREE.Group();
      const signMesh = new THREE.Mesh(boardGeo, getSignMaterial(`${distMeters}m`, bgHex));
      signMesh.position.y = 1.3;
      signMesh.rotation.y = Math.PI;
      signMesh.castShadow = true; signMesh.receiveShadow = true;
      const poleMesh = new THREE.Mesh(poleGeo, poleMat);
      poleMesh.position.y = 0.65;
      poleMesh.castShadow = true; poleMesh.receiveShadow = true;
      boardGroup.add(signMesh, poleMesh);
      boardGroup.position.copy(s.pt.clone().addScaledVector(s.right, outsideSide * (s.halfW + 2.4)));
      boardGroup.rotation.y = Math.atan2(s.tan.x, s.tan.z);
      circuitGroup.add(boardGroup);
    });
  });

  spec.drsZones.forEach((zone) => {
    const idx = Math.floor(zone.start * TRACK_SAMPLES) % TRACK_SAMPLES;
    const s = trackSamples[idx];
    const drsSign = new THREE.Group();
    const signMesh = new THREE.Mesh(boardGeo, getSignMaterial('DRS', '#059669'));
    signMesh.position.y = 1.5;
    signMesh.rotation.y = Math.PI;
    signMesh.castShadow = true; signMesh.receiveShadow = true;
    const poleMesh = new THREE.Mesh(poleGeo, poleMat);
    poleMesh.position.y = 0.75;
    poleMesh.castShadow = true; poleMesh.receiveShadow = true;
    drsSign.add(signMesh, poleMesh);
    drsSign.position.copy(s.pt.clone().addScaledVector(s.right, -(s.halfW + 2.5)));
    drsSign.rotation.y = Math.atan2(s.tan.x, s.tan.z);
    circuitGroup.add(drsSign);
  });

  buildTrackTrees(spec.theme || circuitKey);
  buildWallContactAO();
  buildWetPuddles();
  buildSunShafts();
}

// --- CAR PAINT DEPTH, REFLECTIONS AND LIGHT HELPERS ---
// Give car materials a fixed reflection strength that is the same with the cube fallback and the HDRI sky.
function configureCarReflection(mat, envMap, hdriIntensity) {
  mat.envMap = envMap;
  mat.userData.hdriEnvIntensity = hdriIntensity;
  mat.envMapIntensity = hdriEnvMap ? hdriIntensity : hdriIntensity * 0.65;
  return mat;
}

// Dark tinted glass with strong sky reflections. No transmission pass, so it is cheaper and still glossy.
function createCarGlassMaterial(envMap) {
  return configureCarReflection(new THREE.MeshPhysicalMaterial({
    color: 0x081422,
    metalness: 0.18,
    roughness: 0.05,
    clearcoat: 0.85,
    clearcoatRoughness: 0.03,
    reflectivity: 0.85,
    transparent: true,
    opacity: 0.90,
    depthWrite: true
  }), envMap, 1.05);
}

// Object-space paint depth: soft lower-body shading, cloudy metallic variation, flake grain and sparse clearcoat glints.
// The model has no UV sets, so the detail is generated from local position in the shader.
function applyCarPaintDepth(mat, gradMin, gradMax) {
  mat.userData.carPaintDepth = true;
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uPaintGradMin = { value: gradMin };
    shader.uniforms.uPaintGradMax = { value: gradMax };
    shader.vertexShader = 'varying vec3 vCarPos;\n' + shader.vertexShader.replace(
      '#include <begin_vertex>',
      '#include <begin_vertex>\n  vCarPos = position;'
    );
    shader.fragmentShader = `
      uniform float uPaintGradMin;
      uniform float uPaintGradMax;
      varying vec3 vCarPos;
      float carPaintHash(vec3 p) {
        p = fract(p * 0.3183099 + 0.1);
        p *= 17.0;
        return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
      }
      float carPaintNoise(vec3 p) {
        vec3 i = floor(p);
        vec3 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        float n000 = carPaintHash(i);
        float n100 = carPaintHash(i + vec3(1.0, 0.0, 0.0));
        float n010 = carPaintHash(i + vec3(0.0, 1.0, 0.0));
        float n110 = carPaintHash(i + vec3(1.0, 1.0, 0.0));
        float n001 = carPaintHash(i + vec3(0.0, 0.0, 1.0));
        float n101 = carPaintHash(i + vec3(1.0, 0.0, 1.0));
        float n011 = carPaintHash(i + vec3(0.0, 1.0, 1.0));
        float n111 = carPaintHash(i + vec3(1.0, 1.0, 1.0));
        return mix(mix(mix(n000, n100, f.x), mix(n010, n110, f.x), f.y), mix(mix(n001, n101, f.x), mix(n011, n111, f.x), f.y), f.z);
      }
    ` + shader.fragmentShader;
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <roughnessmap_fragment>',
      `#include <roughnessmap_fragment>
      roughnessFactor *= mix(0.86, 1.06, carPaintNoise(vCarPos * 2.4));`
    ).replace(
      '#include <color_fragment>',
      `#include <color_fragment>
      float carBroad = carPaintNoise(vCarPos * 2.4);
      float carGradT = clamp((vCarPos.y - uPaintGradMin) / max(0.0001, uPaintGradMax - uPaintGradMin), 0.0, 1.0);
      float carGrad = smoothstep(0.0, 1.0, carGradT);
      diffuseColor.rgb *= mix(0.72, 1.0, mix(1.0, carGrad, step(0.0001, uPaintGradMax - uPaintGradMin)));
      diffuseColor.rgb *= 0.86 + 0.16 * carBroad;`
    ).replace(
      '#include <normal_fragment_maps>',
      `#include <normal_fragment_maps>
      vec3 carGrain = vec3(carPaintHash(floor(vCarPos * 120.0)) - 0.5, carPaintHash(floor(vCarPos * 131.0) + 7.0) - 0.5, 0.0);
      normal = normalize(normal + carGrain * 0.035);`
    ).replace(
      'gl_FragColor = vec4( outgoingLight, diffuseColor.a );',
      `float carFlake = smoothstep(0.78, 1.0, carPaintHash(floor(vCarPos * 170.0)));
      float carFresnel = pow(1.0 - clamp(abs(dot(normalize(vViewPosition), normal)), 0.0, 1.0), 2.0);
      outgoingLight += vec3(1.0, 0.86, 0.72) * carFlake * (0.10 + 0.90 * carFresnel) * 0.14;
      gl_FragColor = vec4( outgoingLight, diffuseColor.a );`
    );
  };
  mat.customProgramCacheKey = () => 'car-paint-depth';
  return mat;
}

// Make the GLTF tail-light bar taller and thicker. Geometry is shared by every car, so this runs once.
function upgradeGltfCarTemplate(root) {
  const tail = root && root.getObjectByName ? root.getObjectByName('Hypercar_TailLight') : null;
  if (!tail || !tail.geometry || !tail.geometry.attributes.position) return;
  const geo = tail.geometry;
  geo.computeBoundingBox();
  const center = new THREE.Vector3();
  geo.boundingBox.getCenter(center);
  const arr = geo.attributes.position.array;
  for (let i = 0; i < arr.length; i += 3) {
    arr[i] = center.x + (arr[i] - center.x) * 1.04;
    arr[i + 1] = center.y + (arr[i + 1] - center.y) * 4.5;
    arr[i + 2] = center.z + (arr[i + 2] - center.z) * 2.0;
  }
  geo.attributes.position.needsUpdate = true;
  geo.computeBoundingBox();
  geo.computeBoundingSphere();
}

// --- 4. 3D HIGH-FIDELITY SCULPTED GT3 CAR FACTORY ---
function createProceduralGT3CarModel(hexColor) {
  const root = new THREE.Group();
  const bodyPivot = new THREE.Group();
  root.add(bodyPivot);
  root.add(createCarContactShadow());

  const carbonTex = generateProceduralCarbonTexture();
  const envMap = getProceduralEnvMap();

  const paintMat = applyCarPaintDepth(configureCarReflection(new THREE.MeshPhysicalMaterial({
    color: hexColor,
    metalness: 0.60,
    roughness: 0.24,
    clearcoat: 0.9,
    clearcoatRoughness: 0.06,
    reflectivity: 0.88
  }), envMap, 0.95), 0.0, 0.0);
  const glassMat = createCarGlassMaterial(envMap);
  const carbonMat = configureCarReflection(new THREE.MeshStandardMaterial({
    map: carbonTex,
    color: 0x22262e,
    metalness: 0.45,
    roughness: 0.32
  }), envMap, 0.35);
  const grillMat = new THREE.MeshStandardMaterial({ color: 0x09090b, roughness: 0.9 });
  const headLightMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const drlMat = new THREE.MeshBasicMaterial({ color: 0xfef08a });
  const brakeLightMat = new THREE.MeshBasicMaterial({ color: 0x550000 });
  const exhaustMat = configureCarReflection(new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.9, roughness: 0.2 }), envMap, 0.8);

  // Carbon flat floor & side skirts
  const underbody = new THREE.Mesh(new THREE.BoxGeometry(1.98, 0.08, 4.46), carbonMat);
  underbody.position.set(0, 0.16, 0.0);
  underbody.castShadow = true;
  bodyPivot.add(underbody);

  const mainHull = new THREE.Group();
  bodyPivot.add(mainHull);

  // Sculpted aerodynamic GT3 body side profile (ExtrudeGeometry)
  const hullShape = new THREE.Shape();
  hullShape.moveTo(-2.18, 0.20);   // Rear lower bumper
  hullShape.lineTo(-2.22, 0.68);   // Rear tail edge
  hullShape.lineTo(-1.35, 0.74);   // Rear deck
  hullShape.lineTo(-0.55, 0.70);   // Beltline
  hullShape.lineTo(0.85, 0.64);    // Hood base
  hullShape.lineTo(1.85, 0.46);    // Sloped nose
  hullShape.lineTo(2.22, 0.24);    // Front nose tip
  hullShape.lineTo(2.18, 0.18);    // Front lower lip
  hullShape.closePath();

  const hullGeo = new THREE.ExtrudeGeometry(hullShape, {
    depth: 1.72,
    bevelEnabled: true,
    bevelSegments: 2,
    steps: 1,
    bevelSize: 0.06,
    bevelThickness: 0.08
  });
  hullGeo.center();
  // Rotate so X-profile becomes Z-forward (length along Z, width along X)
  hullGeo.rotateY(Math.PI / 2);

  const sculptedBody = new THREE.Mesh(hullGeo, paintMat);
  sculptedBody.position.set(0, 0.44, 0.0);
  sculptedBody.castShadow = true;
  sculptedBody.receiveShadow = true;
  mainHull.add(sculptedBody);

  // Widebody Front & Rear Wheel Arch Fenders (muscular GT3 stance)
  const fenderGeo = new THREE.BoxGeometry(0.24, 0.34, 1.05);
  [
    { x: -0.94, z: 1.38 }, { x: 0.94, z: 1.38 },
    { x: -0.96, z: -1.36 }, { x: 0.96, z: -1.36 }
  ].forEach(f => {
    const fender = new THREE.Mesh(fenderGeo, paintMat);
    fender.position.set(f.x, 0.44, f.z);
    fender.castShadow = true;
    mainHull.add(fender);
  });

  // Side Intake Vents & Carbon Side Skirts
  const skirtGeo = new THREE.BoxGeometry(0.14, 0.06, 2.05);
  [-1.01, 1.01].forEach(sx => {
    const skirt = new THREE.Mesh(skirtGeo, carbonMat);
    skirt.position.set(sx, 0.18, 0.0);
    mainHull.add(skirt);

    const vent = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.22, 0.72), grillMat);
    vent.position.set(sx * 0.91, 0.44, -0.45);
    mainHull.add(vent);
  });

  // Front Grille Intake & Hood Aero Louver
  const frontGrille = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.18, 0.10), grillMat);
  frontGrille.position.set(0, 0.26, 2.22);
  mainHull.add(frontGrille);

  const hoodVent = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.04, 0.48), grillMat);
  hoodVent.position.set(0, 0.56, 1.32);
  hoodVent.rotation.x = 0.14;
  mainHull.add(hoodVent);

  // Aerodynamic Greenhouse Cockpit
  const cockpit = new THREE.Group();
  cockpit.position.set(0, 0.68, -0.15);
  bodyPivot.add(cockpit);

  const cabinShape = new THREE.Shape();
  cabinShape.moveTo(-1.12, 0.0);
  cabinShape.lineTo(-0.48, 0.46);
  cabinShape.lineTo(0.32, 0.46);
  cabinShape.lineTo(0.98, 0.0);
  cabinShape.closePath();

  const cabinGeo = new THREE.ExtrudeGeometry(cabinShape, {
    depth: 1.24,
    bevelEnabled: true,
    bevelSegments: 2,
    steps: 1,
    bevelSize: 0.03,
    bevelThickness: 0.05
  });
  cabinGeo.center();
  cabinGeo.rotateY(Math.PI / 2);

  const cabinGlass = new THREE.Mesh(cabinGeo, glassMat);
  cabinGlass.position.set(0, 0.22, -0.05);
  cabinGlass.castShadow = true;
  cockpit.add(cabinGlass);

  // Painted Roof Panel & Roof Air Scoop
  const roof = new THREE.Mesh(new THREE.BoxGeometry(1.16, 0.05, 0.92), paintMat);
  roof.position.set(0, 0.46, -0.10);
  cockpit.add(roof);

  const roofScoop = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.10, 0.54), carbonMat);
  roofScoop.position.set(0, 0.51, -0.25);
  cockpit.add(roofScoop);

  // GT3 Headlights + Sharp LED DRL Blades
  const headL = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.09, 0.24), headLightMat);
  headL.position.set(-0.68, 0.43, 2.08);
  headL.rotation.y = 0.26;
  headL.rotation.x = 0.15;
  const headR = headL.clone();
  headR.position.x = 0.68;
  headR.rotation.y = -0.26;

  const drlL = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.03, 0.26), drlMat);
  drlL.position.set(-0.68, 0.39, 2.11);
  drlL.rotation.y = 0.26;
  const drlR = drlL.clone();
  drlR.position.x = 0.68;
  drlR.rotation.y = -0.26;
  mainHull.add(headL, headR, drlL, drlR);

  // Front Carbon Splitter + Dive Canards
  const splitter = new THREE.Mesh(new THREE.BoxGeometry(2.12, 0.055, 0.65), carbonMat);
  splitter.position.set(0, 0.16, 2.24);
  splitter.castShadow = true;
  bodyPivot.add(splitter);

  [-1.04, 1.04].forEach(cx => {
    const canard = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.14, 0.34), carbonMat);
    canard.position.set(cx, 0.23, 2.24);
    bodyPivot.add(canard);
  });

  // Rear Diffuser + Vertical Aero Strakes + Dual Exhausts
  const diffuser = new THREE.Mesh(new THREE.BoxGeometry(1.94, 0.20, 0.54), carbonMat);
  diffuser.position.set(0, 0.22, -2.20);
  diffuser.rotation.x = -0.24;
  bodyPivot.add(diffuser);

  [-0.55, -0.18, 0.18, 0.55].forEach(fx => {
    const fin = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.16, 0.45), carbonMat);
    fin.position.set(fx, 0.20, -2.25);
    bodyPivot.add(fin);
  });

  [-0.45, 0.45].forEach(ex => {
    const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.18, 12), exhaustMat);
    pipe.rotation.x = Math.PI / 2;
    pipe.position.set(ex, 0.26, -2.32);
    bodyPivot.add(pipe);
  });

  // Full-width GT3 LED brake light bar with tall outer end blocks
  const brakeLightBar = new THREE.Mesh(new THREE.BoxGeometry(1.94, 0.13, 0.08), brakeLightMat);
  brakeLightBar.position.set(0, 0.63, -2.29);
  bodyPivot.add(brakeLightBar);
  [-0.86, 0.86].forEach(bx => {
    const brakeEnd = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.27, 0.08), brakeLightMat);
    brakeEnd.position.set(bx, 0.59, -2.285);
    bodyPivot.add(brakeEnd);
  });

  // Swan-Neck Rear Wing Uprights + Sculpted Wing + Endplates
  [-0.52, 0.52].forEach(px => {
    const pylon = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.58, 0.24), carbonMat);
    pylon.position.set(px, 1.00, -2.14);
    pylon.rotation.x = -0.18;
    bodyPivot.add(pylon);
  });

  const rearWingFlap = new THREE.Group();
  rearWingFlap.position.set(0, 1.30, -2.18);
  rearWingFlap.rotation.x = 0.24;
  const wingBlade = new THREE.Mesh(new THREE.BoxGeometry(2.08, 0.055, 0.46), carbonMat);
  wingBlade.castShadow = true;
  rearWingFlap.add(wingBlade);
  [-1.04, 1.04].forEach(epx => {
    const endplate = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.34, 0.56), paintMat);
    endplate.position.set(epx, -0.05, 0);
    rearWingFlap.add(endplate);
  });
  bodyPivot.add(rearWingFlap);

  // Detailed Alloy Wheels + Brake Discs & Red Calipers
  const wheels = [];
  const wheelOffsets = [
    { id: 'FL', x: -0.96, z: 1.40 }, { id: 'FR', x:  0.96, z: 1.40 },
    { id: 'RL', x: -0.96, z: -1.38 }, { id: 'RR', x:  0.96, z: -1.38 }
  ];

  const tireGeo = new THREE.CylinderGeometry(0.355, 0.355, 0.34, 24);
  tireGeo.rotateZ(Math.PI / 2);
  const tireMat = new THREE.MeshStandardMaterial({ color: 0x111215, roughness: 0.88 });
  const rimGeo = new THREE.CylinderGeometry(0.24, 0.24, 0.355, 16);
  rimGeo.rotateZ(Math.PI / 2);
  const rimMat = configureCarReflection(new THREE.MeshStandardMaterial({
    color: 0xd4af37,
    metalness: 0.90,
    roughness: 0.20
  }), envMap, 1.0);
  const spokeGeo = new THREE.BoxGeometry(0.365, 0.42, 0.045);
  const hubMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.8, roughness: 0.3 });
  const caliperMat = new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.35 });

  wheelOffsets.forEach((w) => {
    const steerPivot = new THREE.Group();
    steerPivot.position.set(w.x, 0.355, w.z);

    // Non-spinning brake caliper
    const caliper = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.16, 0.12), caliperMat);
    caliper.position.set(w.x < 0 ? 0.05 : -0.05, 0.06, -0.10);
    steerPivot.add(caliper);

    const rollMesh = new THREE.Mesh(tireGeo, tireMat);
    rollMesh.castShadow = true;
    const rimMesh = new THREE.Mesh(rimGeo, rimMat);
    rollMesh.add(rimMesh);

    // 5-Spoke Alloy Crossbars
    for (let sp = 0; sp < 3; sp++) {
      const spoke = new THREE.Mesh(spokeGeo, hubMat);
      spoke.rotation.x = (sp * Math.PI) / 3;
      rollMesh.add(spoke);
    }

    steerPivot.add(rollMesh);
    root.add(steerPivot);
    wheels.push({ steerPivot, rollMesh });
  });

  // Every visible body and wheel part casts and receives the sun shadow.
  root.traverse((o) => {
    if (o.isMesh && !o.userData.fxDecal) { o.castShadow = true; o.receiveShadow = true; }
  });
  scene.add(root);
  return {
    root, bodyPivot, mainHull, cockpit, splitter, rearWingFlap, brakeLightMat, wheels, paintMat, hexColor,
    hullBasePos: mainHull.position.clone(),
    splitterBasePos: splitter.position.clone(),
    flapNeutral: 0.24, flapDrs: 0.02
  };
}

// --- 4b. GLTF (collect-cars Hypercar) model factory ---
let carModelTemplate = null;
let carModelLoadPromise = null;
function loadCarModelTemplate() {
  if (carModelLoadPromise) return carModelLoadPromise;
  carModelLoadPromise = new Promise((resolve) => {
    if (typeof THREE === 'undefined' || typeof THREE.GLTFLoader === 'undefined') { resolve(null); return; }
    const loader = new THREE.GLTFLoader();
    if (typeof THREE.DRACOLoader !== 'undefined') {
      const draco = new THREE.DRACOLoader();
      draco.setDecoderPath('https://www.gstatic.com/draco/v1/decoders/');
      loader.setDRACOLoader(draco);
    }
    loader.load(
      'https://raw.githubusercontent.com/drcollect/collect-cars/main/models/hypercar.glb',
      (gltf) => { upgradeGltfCarTemplate(gltf.scene); carModelTemplate = gltf.scene; resolve(carModelTemplate); },
      undefined,
      (err) => { console.warn('Car model load failed', err); resolve(null); }
    );
  });
  return carModelLoadPromise;
}

function setBrakeLight(mat, on) {
  if (!mat) return;
  mat.color.setHex(on ? 0xe00b1b : 0x440000);
  if (mat.emissive) mat.emissive.setHex(on ? 0xff0a18 : 0x330000);
  if (typeof mat.emissiveIntensity === 'number') mat.emissiveIntensity = on ? 1.6 : 0.45;
}

function createGT3CarModel(hexColor) {
  if (!carModelTemplate) return createProceduralGT3CarModel(hexColor);
  const clone = carModelTemplate.clone(true);
  const envMap = hdriEnvMap || getProceduralEnvMap();
  const glassMat = createCarGlassMaterial(envMap);
  let paintMat = null;
  clone.traverse((o) => {
    if (!o.isMesh || !o.material) return;
    o.castShadow = true;
    o.receiveShadow = true;
    const cloned = (Array.isArray(o.material) ? o.material : [o.material]).map((m) => {
      if (!m) return m;
      const nm = m.name || '';
      if (nm === 'Paint_SatinGraphite') {
        // Glossy clearcoat paint with strong HDRI reflections and extra surface depth.
        paintMat = applyCarPaintDepth(configureCarReflection(new THREE.MeshPhysicalMaterial({
          color: hexColor,
          metalness: 0.60,
          roughness: 0.24,
          clearcoat: 0.9,
          clearcoatRoughness: 0.06,
          reflectivity: 0.88,
          side: m.side
        }), envMap, 0.95), 0.18, 0.95);
        paintMat.name = nm;
        return paintMat;
      }
      if (nm === 'Glass_DarkTint') {
        const gm = glassMat.clone();
        gm.name = nm;
        gm.side = m.side;
        return gm;
      }
      const cm = m.clone();
      let desired = 0.32;
      if (nm === 'Carbon_Dark' || nm === 'Trim_Black') desired = 0.32;
      else if (nm === 'Tyre_Rubber') desired = 0.08;
      else if (nm === 'Wheel_Disc') desired = 0.65;
      else if (nm === 'Light_Red' || nm === 'Light_White') desired = 0.22;
      else if (nm === 'Hypercar_IntakeBlack') desired = 0.10;
      configureCarReflection(cm, envMap, desired);
      if (nm === 'Light_Red') {
        cm.color.setHex(0x600808);
        cm.emissive.setHex(0xff0a18);
        cm.emissiveIntensity = 0.6;
      }
      cm.needsUpdate = true;
      return cm;
    });
    o.material = Array.isArray(o.material) ? cloned : cloned[0];
  });
  const carRoot = clone.getObjectByName('Collect_Hypercar') || clone;
  const gltfAO = createCarContactShadow();
  gltfAO.scale.set(3.5, 1, 6.0);
  carRoot.add(gltfAO);

  // The wing nodes are in car space, so tilt them around the wing centre.
  const wingParts = ['Hypercar_Wing', 'Hypercar_WingTip_L', 'Hypercar_WingTip_R']
    .map((n) => carRoot.getObjectByName(n)).filter(Boolean);
  const rearWingFlap = new THREE.Group();
  if (wingParts.length) {
    carRoot.updateMatrixWorld(true);
    const box = new THREE.Box3();
    wingParts.forEach((p) => box.union(new THREE.Box3().setFromObject(p)));
    const center = box.getCenter(new THREE.Vector3());
    rearWingFlap.position.copy(center);
    wingParts.forEach((p) => { p.position.sub(center); rearWingFlap.add(p); });
    carRoot.add(rearWingFlap);
  }

  const bodyMesh = (carRoot.getObjectByName('Hypercar_Body') || null);
  const tailMesh = (carRoot.getObjectByName('Hypercar_TailLight') || null);
  // Wheels: front-left and rear-left parts are yawed 180 deg in the file, so spin sign flips.
  const cornerNames = ['FL', 'FR', 'RL', 'RR'];
  const wheels = [];
  cornerNames.forEach((corner) => {
    const parts = [];
    carRoot.children.forEach((c) => {
      if (c && c.name && c.name.indexOf('Hypercar_Wheel_' + corner + '_') === 0) parts.push(c);
    });
    let cx = 0, cy = 0, cz = 0;
    if (parts.length) {
      parts.forEach((p) => { cx += p.position.x; cy += p.position.y; cz += p.position.z; });
      cx /= parts.length; cy /= parts.length; cz /= parts.length;
    }
    const center = new THREE.Vector3(cx, cy, cz);
    const baseYaw = (parts.length && parts[0].rotation) ? parts[0].rotation.y : 0;
    const spinSign = (Math.abs(baseYaw) > 0.1) ? -1 : 1;
    const steerPivot = new THREE.Group();
    steerPivot.position.copy(center);
    steerPivot.rotation.y = baseYaw;
    const rollGroup = new THREE.Group();
    parts.forEach((p) => {
      p.position.sub(center);
      rollGroup.add(p);
    });
    steerPivot.add(rollGroup);
    carRoot.add(steerPivot);
    wheels.push({ steerPivot, rollMesh: rollGroup, baseYaw, spinSign });
  });
  let brakeLightMat = new THREE.MeshBasicMaterial({ color: 0x550000 });
  if (tailMesh && tailMesh.material) {
    brakeLightMat = Array.isArray(tailMesh.material) ? tailMesh.material[0] : tailMesh.material;
  }
  const wrapper = {
    root: carRoot,
    bodyPivot: carRoot,
    mainHull: bodyMesh || new THREE.Group(),
    splitter: new THREE.Group(),
    rearWingFlap,
    brakeLightMat,
    wheels,
    paintMat,
    hexColor,
    hullBasePos: bodyMesh ? bodyMesh.position.clone() : new THREE.Vector3(),
    splitterBasePos: new THREE.Vector3(0, 0.18, 2.22),
    flapNeutral: 0, flapDrs: -0.14
  };
  scene.add(carRoot);
  return wrapper;
}

let playerVisual = null;

// Smoke System
const smokePuffs = [];
const smokeGeo = new THREE.SphereGeometry(0.35, 7, 7);
const smokeMat = new THREE.MeshBasicMaterial({ color: 0x64748b, transparent: true, opacity: 0.55 });
const fireMat = new THREE.MeshBasicMaterial({ color: 0xf97316, transparent: true, opacity: 0.85 });

function spawnDamageSmoke(x, y, z, isCritical) {
  const mesh = new THREE.Mesh(smokeGeo, isCritical ? fireMat.clone() : smokeMat.clone());
  mesh.position.set(x + (Math.random() - 0.5) * 0.4, y + 0.3, z + (Math.random() - 0.5) * 0.4);
  const scaleInit = 0.5 + Math.random() * 0.4;
  mesh.scale.set(scaleInit, scaleInit, scaleInit);
  scene.add(mesh);
  smokePuffs.push({
    mesh,
    life: 0,
    maxLife: isCritical ? 1.4 : 0.9,
    vx: (Math.random() - 0.5) * 1.5,
    vy: 1.8 + Math.random() * 1.6,
    vz: (Math.random() - 0.5) * 1.5
  });
}

function updateSmokePuffs(dt) {
  for (let i = smokePuffs.length - 1; i >= 0; i--) {
    const p = smokePuffs[i];
    const dx = p.mesh.position.x - camera.position.x;
    const dz = p.mesh.position.z - camera.position.z;
    if (dx * dx + dz * dz > 120 * 120) {
      scene.remove(p.mesh);
      smokePuffs.splice(i, 1);
      continue;
    }
    p.life += dt;
    p.mesh.position.x += p.vx * dt;
    p.mesh.position.y += p.vy * dt;
    p.mesh.position.z += p.vz * dt;
    const progress = p.life / p.maxLife;
    p.mesh.scale.multiplyScalar(1 + dt * 2.2);
    p.mesh.material.opacity = Math.max(0, 0.6 * (1 - progress));
    if (p.life >= p.maxLife) {
      scene.remove(p.mesh);
      smokePuffs.splice(i, 1);
    }
  }
}

// --- TITANIUM SKID-BLOCK BOTTOMING OUT SPARKS PARTICLES ---
const sparkParticles = [];
const sparkGeo = new THREE.BoxGeometry(0.06, 0.04, 0.14);
const sparkMatYellow = new THREE.MeshBasicMaterial({ color: 0xffea00 });
const sparkMatOrange = new THREE.MeshBasicMaterial({ color: 0xff6600 });
const sparkMatWhite  = new THREE.MeshBasicMaterial({ color: 0xffffff });

function spawnFloorSparks(x, y, z, carYaw, carVx, carVz, count = 5) {
  const sinY = Math.sin(carYaw);
  const cosY = Math.cos(carYaw);
  
  for (let i = 0; i < count; i++) {
    const rMat = Math.random() < 0.5 ? sparkMatYellow : (Math.random() < 0.8 ? sparkMatOrange : sparkMatWhite);
    const mesh = new THREE.Mesh(sparkGeo, rMat);
    
    // Spawn under rear skid plank / diffuser
    const lateralJitter = (Math.random() - 0.5) * 0.8;
    const rearOffset = -1.25 - Math.random() * 0.5;
    const px = x + (-cosY * lateralJitter + sinY * rearOffset);
    const pz = z + (sinY * lateralJitter + cosY * rearOffset);
    const py = Math.max(0.05, y + 0.04 + Math.random() * 0.05);
    
    mesh.position.set(px, py, pz);
    mesh.rotation.y = carYaw + (Math.random() - 0.5) * 0.4;
    scene.add(mesh);

    // Eject backwards with high velocity cone
    const ejectSpeed = -(14 + Math.random() * 22);
    const spreadX = (Math.random() - 0.5) * 8;
    const spreadY = 1.5 + Math.random() * 3.5;
    
    const vx = carVx * 0.4 + sinY * ejectSpeed + (-cosY * spreadX);
    const vz = carVz * 0.4 + cosY * ejectSpeed + (sinY * spreadX);
    const vy = spreadY;

    sparkParticles.push({
      mesh,
      life: 0,
      maxLife: 0.16 + Math.random() * 0.18,
      vx, vy, vz,
      baseY: y
    });
  }
}

function updateSparkParticles(dt) {
  for (let i = sparkParticles.length - 1; i >= 0; i--) {
    const sp = sparkParticles[i];
    const dx = sp.mesh.position.x - camera.position.x;
    const dz = sp.mesh.position.z - camera.position.z;
    if (dx * dx + dz * dz > 120 * 120) {
      scene.remove(sp.mesh);
      sparkParticles.splice(i, 1);
      continue;
    }
    sp.life += dt;
    sp.mesh.position.x += sp.vx * dt;
    sp.mesh.position.y += sp.vy * dt;
    sp.mesh.position.z += sp.vz * dt;

    // Gravity & ground bounce
    sp.vy -= 22 * dt;
    if (sp.mesh.position.y <= sp.baseY + 0.02) {
      sp.mesh.position.y = sp.baseY + 0.02;
      sp.vy = -sp.vy * 0.45; // Ground bounce
      sp.vx *= 0.82;
      sp.vz *= 0.82;
    }

    const t = sp.life / sp.maxLife;
    const s = Math.max(0.1, 1.0 - t * 0.8);
    sp.mesh.scale.set(s, s, s);

    if (sp.life >= sp.maxLife) {
      scene.remove(sp.mesh);
      sparkParticles.splice(i, 1);
    }
  }
}

// --- POOLED DRIVING PARTICLES: tyre smoke, gravel kick-up and exhaust bursts ---
let fxSoftTexture = null;
function getFxSoftTexture() {
  if (fxSoftTexture) return fxSoftTexture;
  const c = document.createElement('canvas');
  c.width = 64; c.height = 64;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(32, 32, 1, 32, 32, 31);
  g.addColorStop(0.0, 'rgba(255,255,255,1.0)');
  g.addColorStop(0.35, 'rgba(255,255,255,0.62)');
  g.addColorStop(0.75, 'rgba(255,255,255,0.16)');
  g.addColorStop(1.0, 'rgba(255,255,255,0.0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  fxSoftTexture = new THREE.CanvasTexture(c);
  return fxSoftTexture;
}
function createFxPool(max, blending) {
  const positions = new Float32Array(max * 3);
  const colors = new Float32Array(max * 3);
  const sizes = new Float32Array(max);
  const alphas = new Float32Array(max);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3).setUsage(THREE.DynamicDrawUsage));
  geo.setAttribute('aColor', new THREE.BufferAttribute(colors, 3).setUsage(THREE.DynamicDrawUsage));
  geo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1).setUsage(THREE.DynamicDrawUsage));
  geo.setAttribute('aAlpha', new THREE.BufferAttribute(alphas, 1).setUsage(THREE.DynamicDrawUsage));
  geo.setDrawRange(0, 0);
  const mat = new THREE.ShaderMaterial({
    uniforms: { uMap: { value: getFxSoftTexture() } },
    vertexShader: `
      attribute float aSize;
      attribute float aAlpha;
      attribute vec3 aColor;
      varying float vAlpha;
      varying vec3 vColor;
      void main() {
        vColor = aColor;
        vAlpha = aAlpha;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = clamp(aSize * (190.0 / max(1.0, -mv.z)), 1.0, 190.0);
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: `
      uniform sampler2D uMap;
      varying float vAlpha;
      varying vec3 vColor;
      void main() {
        vec4 t = texture2D(uMap, gl_PointCoord);
        float a = t.a * vAlpha;
        if (a < 0.004) discard;
        gl_FragColor = vec4(vColor, a);
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: blending
  });
  const points = new THREE.Points(geo, mat);
  points.frustumCulled = false;
  points.renderOrder = 5;
  scene.add(points);
  return { max, list: [], geo, points, positions, colors, sizes, alphas };
}
const fxSmoke = createFxPool(240, THREE.NormalBlending);
const fxGlow = createFxPool(120, THREE.AdditiveBlending);
const fxPools = [fxSmoke, fxGlow];

function spawnFx(pool, x, y, z, vx, vy, vz, life, size0, size1, r, g, b, a0, gravity, drag) {
  if (pool.list.length >= pool.max) pool.list.shift();
  pool.list.push({ x, y, z, vx, vy, vz, life: 0, maxLife: life, size0, size1, r, g, b, a0, gravity, drag });
}
function updateFxPool(pool, dt) {
  const list = pool.list;
  if (list.length === 0) {
    // Skip buffer uploads on frames with no live particles.
    if (pool._drawn !== 0) { pool.geo.setDrawRange(0, 0); pool._drawn = 0; }
    return;
  }
  for (let i = list.length - 1; i >= 0; i--) {
    const p = list[i];
    p.life += dt;
    if (p.life >= p.maxLife) { list.splice(i, 1); continue; }
    p.vy -= p.gravity * dt;
    if (p.drag) { const d = Math.max(0, 1 - p.drag * dt); p.vx *= d; p.vy *= d; p.vz *= d; }
    p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt;
    const idx = i * 3;
    pool.positions[idx] = p.x; pool.positions[idx + 1] = p.y; pool.positions[idx + 2] = p.z;
    pool.colors[idx] = p.r; pool.colors[idx + 1] = p.g; pool.colors[idx + 2] = p.b;
    const t = p.life / p.maxLife;
    pool.sizes[i] = p.size0 + (p.size1 - p.size0) * t;
    pool.alphas[i] = p.a0 * (1 - t) * (1 - t * 0.35);
  }
  pool.geo.setDrawRange(0, list.length);
  pool._drawn = list.length;
  const attrs = pool.geo.attributes;
  attrs.position.needsUpdate = true;
  attrs.aColor.needsUpdate = true;
  attrs.aSize.needsUpdate = true;
  attrs.aAlpha.needsUpdate = true;
}
function updateFxPools(dt) {
  updateFxPool(fxSmoke, dt);
  updateFxPool(fxGlow, dt);
}

function emitTireSmoke(x, y, z, dirX, dirZ, intensity, count) {
  for (let i = 0; i < count; i++) {
    const g = 0.72 + Math.random() * 0.14;
    spawnFx(fxSmoke,
      x + (Math.random() - 0.5) * 0.5, y + Math.random() * 0.18, z + (Math.random() - 0.5) * 0.5,
      -dirX * (1.2 + Math.random() * 2.2) + car.vx * 0.10 + (Math.random() - 0.5) * 1.6,
      0.7 + Math.random() * 1.25,
      -dirZ * (1.2 + Math.random() * 2.2) + car.vz * 0.10 + (Math.random() - 0.5) * 1.6,
      0.75 + Math.random() * 0.65, 0.85 + Math.random() * 0.65, 3.4 + Math.random() * 2.2,
      g, g + 0.015, g + 0.04, 0.24 + 0.36 * intensity, -0.10, 1.35);
  }
}
function emitGravelKick(x, y, z, dirX, dirZ, speed, count) {
  for (let i = 0; i < count; i++) {
    const c = 0.48 + Math.random() * 0.14;
    spawnFx(fxSmoke,
      x + (Math.random() - 0.5) * 0.55, y + 0.04, z + (Math.random() - 0.5) * 0.55,
      dirX * (1.2 + Math.random() * 4.2) + (Math.random() - 0.5) * 1.8,
      1.8 + Math.random() * 3.4,
      dirZ * (1.2 + Math.random() * 4.2) + (Math.random() - 0.5) * 1.8,
      0.55 + Math.random() * 0.50, 0.20 + Math.random() * 0.20, 0.85 + Math.random() * 0.75,
      c + 0.10, c + 0.02, c - 0.10, 0.58 + Math.random() * 0.28, 16.0, 0.35);
  }
}
function emitExhaustBurst(yaw, strength) {
  const sinY = Math.sin(yaw), cosY = Math.cos(yaw);
  for (let i = 0; i < 7; i++) {
    const back = 2.12 + Math.random() * 0.28;
    const x = car.x - sinY * back + (Math.random() - 0.5) * 0.22;
    const z = car.z - cosY * back + (Math.random() - 0.5) * 0.22;
    const y = (car.y || 0) + 0.34 + (Math.random() - 0.5) * 0.12;
    spawnFx(fxGlow, x, y, z,
      -sinY * (2.0 + Math.random() * 3.6) + car.vx * 0.28,
      0.25 + Math.random() * 0.85,
      -cosY * (2.0 + Math.random() * 3.6) + car.vz * 0.28,
      0.16 + Math.random() * 0.16, 0.55 + Math.random() * 0.30, 1.7 + Math.random() * 0.9,
      1.0, 0.42 + Math.random() * 0.22, 0.07, 0.75 * strength, -0.25, 2.2);
  }
}

let tireSmokeAcc = 0, gravelAcc = 0;
function updateDrivingParticles(dt) {
  const active = !isMenuOpen && !isRaceFinished && !isPitFreezing && raceStartState === 'none' && !((car.airY || 0) > 0.05);
  const speed = Math.hypot(car.vx, car.vz);
  const sinY = Math.sin(car.yaw), cosY = Math.cos(car.yaw);
  const dirX = speed > 0.5 ? car.vx / speed : sinY;
  const dirZ = speed > 0.5 ? car.vz / speed : cosY;
  const sliding = active ? (car._tireSmokeIntensity || 0) : 0;
  if (sliding > 0.05) {
    tireSmokeAcc = Math.min(3, tireSmokeAcc + dt * (7 + 28 * sliding));
    while (tireSmokeAcc >= 1) {
      tireSmokeAcc -= 1;
      const side = Math.random() < 0.5 ? -1 : 1;
      const wx = car.x + cosY * 0.95 * side + sinY * (-1.4);
      const wz = car.z - sinY * 0.95 * side + cosY * (-1.4);
      emitTireSmoke(wx, (car.y || 0) + 0.16, wz, dirX, dirZ, sliding, 1);
    }
  } else {
    tireSmokeAcc = 0;
  }
  const offTarmac = active && car.surfaceGrip !== undefined && car.surfaceGrip < 0.99;
  if (offTarmac && speed > 5) {
    gravelAcc = Math.min(4, gravelAcc + dt * (speed * 0.55));
    while (gravelAcc >= 1) {
      gravelAcc -= 1;
      const side = Math.random() < 0.5 ? -1 : 1;
      const wx = car.x + cosY * 0.95 * side + sinY * (-1.4);
      const wz = car.z - sinY * 0.95 * side + cosY * (-1.4);
      emitGravelKick(wx, (car.y || 0) + 0.08, wz, -dirX, -dirZ, speed, 1);
    }
  } else {
    gravelAcc = 0;
  }
}
function updateExhaustFX() {
  car._exhaustCooldown = Math.max(0, (car._exhaustCooldown || 0) - 0.016);
  if (car._lastExhaustGear === undefined) { car._lastExhaustGear = car.gear; return; }
  const g = car.gear || 0, last = car._lastExhaustGear;
  const active = !isMenuOpen && !isRaceFinished && raceStartState === 'none' && car.engineAlive !== false;
  if (active && g !== last && car._exhaustCooldown <= 0) {
    if (g > last && car.throttle > 0.5) {
      emitExhaustBurst(car.yaw, 1.0);
      car._exhaustCooldown = 0.12;
    } else if (g < last && car.throttle < 0.35 && (car.rpm || 0) > 5200) {
      emitExhaustBurst(car.yaw, 0.75);
      car._exhaustCooldown = 0.16;
    }
  } else if (active && car.throttle < 0.12 && (car._prevThrottleFX || 0) >= 0.7 && (car.rpm || 0) > 6800 && car._exhaustCooldown <= 0) {
    emitExhaustBurst(car.yaw, 0.9);
    car._exhaustCooldown = 0.22;
  }
  car._lastExhaustGear = g;
  car._prevThrottleFX = car.throttle;
}

// --- TYRE SKID MARKS (instanced dark streaks on tarmac) ---
const SKID_MAX = 360;
const skidGeo = new THREE.PlaneGeometry(1, 1);
skidGeo.rotateX(-Math.PI / 2); // flat on the road, length along local Z
const skidMat = new THREE.MeshBasicMaterial({
  color: 0x050505, transparent: true, opacity: 0.40, depthWrite: false,
  polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2
});
const skidMesh = new THREE.InstancedMesh(skidGeo, skidMat, SKID_MAX);
skidMesh.frustumCulled = false;
skidMesh.renderOrder = 1;
const skidDummy = new THREE.Object3D();
let skidCursor = 0;
const skidLastRear = [null, null];
const skidRearZ = -1.38, skidHalfTrack = 0.92;

function clearSkidMarks() {
  skidDummy.position.set(0, -100, 0);
  skidDummy.rotation.set(0, 0, 0);
  skidDummy.scale.set(0.0001, 0.0001, 0.0001);
  skidDummy.updateMatrix();
  for (let i = 0; i < SKID_MAX; i++) skidMesh.setMatrixAt(i, skidDummy.matrix);
  skidMesh.instanceMatrix.needsUpdate = true;
  skidCursor = 0;
  skidLastRear[0] = null;
  skidLastRear[1] = null;
}
clearSkidMarks();
scene.add(skidMesh);

// Lay a pair of streaks when the rear tyres slide or spin on tarmac.
function updateSkidMarks(dt) {
  if (isMenuOpen || isRaceFinished || isPitFreezing || raceStartState === 'grid') {
    car._tireSmokeIntensity = 0;
    skidLastRear[0] = null; skidLastRear[1] = null;
    return;
  }
  const speed = Math.hypot(car.vx, car.vz);
  const onTarmac = (car.surfaceGrip === undefined || car.surfaceGrip > 0.98) && (car.airY || 0) < 0.05;
  const sinY = Math.sin(car.yaw), cosY = Math.cos(car.yaw);
  const vLong = car.vx * sinY + car.vz * cosY;
  const vLat = car.vx * cosY - car.vz * sinY;
  const slipR = Math.abs(Math.atan2(vLat - 1.41 * car.yawRate, Math.max(Math.abs(vLong), 2.5)));
  const spin = car.wheelSpin || 0;
  const intensity = Math.min(1, Math.max((slipR - 0.10) * 4.0, spin * 2.2));
  if (!onTarmac || speed < 3 || intensity <= 0.02) {
    car._tireSmokeIntensity = 0;
    skidLastRear[0] = null; skidLastRear[1] = null;
    return;
  }
  car._tireSmokeIntensity = intensity;
  // The streak follows the tyre travel, so a drift leaves curved marks.
  const dirX = speed > 0.5 ? car.vx / speed : sinY;
  const dirZ = speed > 0.5 ? car.vz / speed : cosY;
  const roadY = (car.y || 0) + 0.035;
  const width = 0.22 + 0.10 * intensity;
  let wrote = false;
  for (let side = 0; side < 2; side++) {
    const sgn = side === 0 ? -1 : 1;
    const wx = car.x + cosY * (skidHalfTrack * sgn) + sinY * skidRearZ;
    const wz = car.z - sinY * (skidHalfTrack * sgn) + cosY * skidRearZ;
    const prev = skidLastRear[side];
    if (prev) {
      const dx = wx - prev.x, dz = wz - prev.z;
      const dist = Math.hypot(dx, dz);
      if (dist > 0.05 && dist < 12) {
        skidDummy.position.set((wx + prev.x) * 0.5, roadY, (wz + prev.z) * 0.5);
        skidDummy.rotation.set(0, Math.atan2(dx, dz), 0);
        skidDummy.scale.set(width, 1, dist + 0.06);
        skidDummy.updateMatrix();
        skidMesh.setMatrixAt(skidCursor, skidDummy.matrix);
        skidCursor = (skidCursor + 1) % SKID_MAX;
        wrote = true;
      }
    }
    skidLastRear[side] = { x: wx, z: wz };
  }
  if (wrote) skidMesh.instanceMatrix.needsUpdate = true;
}

// --- GHOST CAR (hotlap best lap) ---
// The best lap of the hotlap session is saved as a path. It drives again as a translucent
// ghost on the next laps, synced to the lap clock.
let ghostVisual = null;
const ghostMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.30, depthWrite: false });

function ensureGhostVisual() {
  if (ghostVisual) return ghostVisual;
  ghostVisual = createGT3CarModel(0x38bdf8);
  ghostVisual.root.traverse((o) => {
    if (o.isMesh && !o.userData.fxDecal) { o.material = ghostMat; o.castShadow = false; o.receiveShadow = false; }
  });
  ghostVisual.root.visible = false;
  return ghostVisual;
}

function updateGhostCar() {
  const hide = () => { if (ghostVisual) ghostVisual.root.visible = false; };
  const effTier = currentGraphicsTier === 'auto' ? activeEffectiveTier : currentGraphicsTier;
  if (sessionType !== 'hotlap' || !car.bestTrace || !car.bestPath || effTier === 'low') { hide(); return; }
  if (!car.crossedStart || raceStartState !== 'none' || isMenuOpen || isRaceFinished || isPitFreezing) { hide(); return; }
  const t = performance.now() - car.lapStartTime;
  const trace = car.bestTrace, path = car.bestPath;
  let prevB = -1, nextB = -1;
  for (let b = 0; b < LAP_TRACE_BUCKETS; b++) {
    if (trace[b] === undefined) continue;
    if (trace[b] <= t) prevB = b; else { nextB = b; break; }
  }
  if (prevB < 0 || !path[prevB]) { hide(); return; }
  const g = ensureGhostVisual();
  const p0 = path[prevB];
  let x = p0.x, y = p0.y, z = p0.z, yaw = p0.yaw;
  if (nextB >= 0 && path[nextB] && trace[nextB] > trace[prevB]) {
    const f = THREE.MathUtils.clamp((t - trace[prevB]) / (trace[nextB] - trace[prevB]), 0, 1);
    const p1 = path[nextB];
    x = p0.x + (p1.x - p0.x) * f;
    y = p0.y + (p1.y - p0.y) * f;
    z = p0.z + (p1.z - p0.z) * f;
    let dy = p1.yaw - p0.yaw;
    while (dy > Math.PI) dy -= Math.PI * 2;
    while (dy < -Math.PI) dy += Math.PI * 2;
    yaw = p0.yaw + dy * f;
  }
  g.root.visible = true;
  g.root.position.set(x, y + 0.02, z);
  g.root.rotation.y = yaw;
}

// --- 5. AGGRESSIVE PRO LATE-BRAKING PHYSICS AI ---
const AI_COLORS = [0x38bdf8, 0x10b981, 0xa855f7, 0xf97316, 0xeab308, 0xec4899, 0x6366f1];
const AI_NAMES = ['L. Hamilton', 'M. Verstappen', 'F. Alonso', 'C. Leclerc', 'L. Norris', 'O. Piastri', 'G. Russell'];
let aiCars = [];
let aiSkillMultiplier = 1.0;

// Grand Prix Event State Machine: 'race' | 'quali' | 'weekend'
let sessionType = 'weekend'; // 'weekend', 'race', 'quali', 'hotlap', 'season'
let damageMode = 'simulation'; // 'simulation' | 'arcade' (arcade = no damage)
let sessionPhase = 'race'; // 'quali' or 'race'
let qualiRemainingSec = 120; // 2 minutes shootout
let qualiResults = [];

// Starting grid: slot 0 (pole) sits just behind the start/finish line (sample 0) and each
// later slot is further back, so the whole grid lines up on the main straight.
const GRID_FIRST_BACK = 4;   // samples behind the line for the pole slot
const GRID_SLOT_GAP = 10;    // samples between grid slots
function gridSlot(rank) {
  return {
    idx: ((TRACK_SAMPLES - GRID_FIRST_BACK - rank * GRID_SLOT_GAP) % TRACK_SAMPLES + TRACK_SAMPLES) % TRACK_SAMPLES,
    lane: ((rank % 2 === 0) ? -1 : 1) * 2.8
  };
}

// Race progress within the lap. Cars on the grid are behind the line, so they count as -1
// until they cross the line for the first time.
function raceProgressT(r) {
  return (r.progressT || 0) - (r.crossedStart ? 0 : 1);
}

function spawnAiGrid(count, customGridOrder = null) {
  aiCars.forEach(ai => scene.remove(ai.visual.root));
  aiCars = [];

  for (let i = 0; i < count; i++) {
    const visual = createGT3CarModel(AI_COLORS[i % AI_COLORS.length]);
    // Grid slot determination: custom grid order if from quali, else staggered
    let slotRank = i + 1; // player takes slot 0 (pole) in a plain race; 1 = P2, 2 = P3, etc.
    if (customGridOrder) {
      const foundIdx = customGridOrder.findIndex(c => c.isAi && c.id === (i + 1));
      if (foundIdx !== -1) slotRank = foundIdx;
    }
    const slot = gridSlot(slotRank);
    const startIdx = slot.idx;
    const s = trackSamples[startIdx];
    const lanePref = slot.lane;
    const spawnPos = s.pt.clone().addScaledVector(s.right, lanePref);

    aiCars.push({
      id: i + 1,
      name: AI_NAMES[i % AI_NAMES.length],
      visual,
      x: spawnPos.x,
      z: spawnPos.z,
      yaw: Math.atan2(s.tan.x, s.tan.z),
      vx: 0,
      vz: 0,
      yawRate: 0,
      steerAngle: 0,
      throttle: 0,
      brake: 0,
      mass: 1250, inertia: 2150, wheelbase: 2.75, cgFront: 1.34, cgRear: 1.41,
      wingLevel: 8, compound: 'soft', damageHealth: 100, engineAlive: true, handbrake: false, downforceN: 0,
      tyreWear: 0, tyreGripScale: 1.0,
      targetLat: lanePref, attackCar: null, attackSide: 0, attackTimer: 0, diveTimer: 0,
      defendCar: null, defendSide: 0, defendTimer: 0,
      lanePref,
      laps: 1,
      progressT: s.t,
      crossedStart: false,
      passedHalfway: false,
      lastTrackIdx: startIdx,
      paceFactor: (0.98 + (i / Math.max(1, count)) * 0.08) * aiSkillMultiplier,
      wheelRot: 0,
      drsEligible: false,
      drsActive: false,
      ersBattery: 100,
      ersActive: false,
      ersCooldown: Math.random() * 2.0,
      bestLapMs: null,
      lapStartTime: performance.now(),
      airY: 0, airVY: 0, surfaceGrip: 1.0, sausageCooldown: 0,
      holdTime: 0
    });
    const ai = aiCars[aiCars.length - 1];
    const pace = 0.98 + (i / Math.max(1, count)) * 0.08;
    const commit = THREE.MathUtils.clamp(0.78 + (pace * aiSkillMultiplier - 0.88) * 0.90, 0.72, 0.95);
    ai.commit = commit;
    ai.vProf = buildAiSpeedProfile(trackSamples, totalTrackLength / TRACK_SAMPLES, Math.sqrt(commit * AI_TUNE.cornerGrip));
  }
}

function findNearestTrackSample(x, z, hintIdx = -1) {
  let bestIdx = 0, bestDistSq = Infinity;

  if (hintIdx >= 0 && hintIdx < TRACK_SAMPLES) {
    const windowRadius = 45;
    for (let offset = -windowRadius; offset <= windowRadius; offset++) {
      const i = (hintIdx + offset + TRACK_SAMPLES) % TRACK_SAMPLES;
      const p = trackSamples[i].pt;
      const dSq = (x - p.x)**2 + (z - p.z)**2;
      if (dSq < bestDistSq) { bestDistSq = dSq; bestIdx = i; }
    }
    if (bestDistSq < 1024) { // within 32m, trust local spline tracking
      return {
        index: bestIdx,
        sample: trackSamples[bestIdx],
        dist: Math.sqrt(bestDistSq)
      };
    }
  }

  bestDistSq = Infinity;
  for (let i = 0; i < TRACK_SAMPLES; i++) {
    const p = trackSamples[i].pt;
    const dSq = (x - p.x)**2 + (z - p.z)**2;
    if (dSq < bestDistSq) { bestDistSq = dSq; bestIdx = i; }
  }
  return {
    index: bestIdx,
    sample: trackSamples[bestIdx],
    dist: Math.sqrt(bestDistSq)
  };
}

function stepAiPhysics(dt) {
  const zones = (CIRCUITS[currentCircuitKey] && CIRCUITS[currentCircuitKey].drsZones) || [];
  const racers = [car, ...aiCars];
  const ds = totalTrackLength / TRACK_SAMPLES;
  const trackLen = totalTrackLength;

  // Cache track-relative state for every car (progress score, lateral offset, speed)
  racers.forEach(r => {
    const hint = (typeof r.lastTrackIdx === 'number') ? r.lastTrackIdx : -1;
    const near = findNearestTrackSample(r.x, r.z, hint);
    const s = near.sample;
    r._near = near;
    r._lat = (r.x - s.pt.x) * s.right.x + (r.z - s.pt.z) * s.right.z;
    r._score = (r.laps || 1) + raceProgressT(r);
    r._speed = Math.hypot(r.vx, r.vz);
  });

  aiCars.forEach((ai) => {
    // Start procedure: an AI car waits out its reaction time after lights out.
    if (ai.holdTime > 0) {
      ai.holdTime = Math.max(0, ai.holdTime - dt);
      ai.vx = 0; ai.vz = 0; ai.yawRate = 0;
      return;
    }

    const nearest = ai._near;
    ai.progressT = nearest.sample.t;

    if (nearest.index > 500 && nearest.index < 620) ai.passedHalfway = true;
    const aiCrossedLine = ai.lastTrackIdx > 920 && nearest.index < 80;
    if (aiCrossedLine && ai.passedHalfway) {
      const aiLapTime = performance.now() - (ai.lapStartTime || performance.now());
      if (!ai.bestLapMs || aiLapTime < ai.bestLapMs) {
        ai.bestLapMs = aiLapTime;
      }
      ai.lapStartTime = performance.now();
      ai.laps += 1;
      ai.passedHalfway = false;
    } else if (aiCrossedLine && sessionPhase === 'quali') {
      // Qualifying: timed laps start at the line, not on the grid.
      ai.lapStartTime = performance.now();
    }
    if (aiCrossedLine) ai.crossedStart = true;
    ai.lastTrackIdx = nearest.index;

    const latOff = ai._lat;
    const speedMs = ai._speed;
    const halfWNow = nearest.sample.halfW || TRACK_HALF_WIDTH;

    // Sausage kerb clearance: leave extra room on the inside near a sausage kerb so the
    // AI driver never drives onto it.
    let sausL = false, sausR = false;
    for (let k = -1; k <= 2; k++) {
      const sw = trackSamples[(nearest.index + k + TRACK_SAMPLES) % TRACK_SAMPLES];
      if (sw.hasSausageL) sausL = true;
      if (sw.hasSausageR) sausR = true;
    }
    const edgeL = halfWNow - (sausL ? 4.0 : 1.4);
    const edgeR = halfWNow - (sausR ? 4.0 : 1.4);
    const hardL = halfWNow - (sausL ? 3.9 : 1.0);
    const hardR = halfWNow - (sausR ? 3.9 : 1.0);

    // ---------- Race awareness: cars ahead, behind, and alongside ----------
    let ahead = null, aheadGapM = Infinity, aheadLat = 0;
    let behind = null, behindGapM = Infinity, behindLat = 0;
    const alongside = [];
    for (const other of racers) {
      if (other === ai) continue;
      let dLong = (other._score - ai._score) * trackLen;
      if (dLong > trackLen / 2) dLong -= trackLen;
      if (dLong < -trackLen / 2) dLong += trackLen;
      const dLat = other._lat - latOff;
      if (Math.abs(dLong) < 6.5 && Math.abs(dLat) < 3.1) {
        alongside.push({ car: other, dLong, dLat, lat: other._lat });
      }
      if (dLong > 0.6 && dLong < 55 && Math.abs(dLat) < 5.5 && dLong < aheadGapM) {
        ahead = other; aheadGapM = dLong; aheadLat = other._lat;
      }
      if (dLong < -0.6 && dLong > -45 && Math.abs(dLat) < 6.5 && -dLong < behindGapM) {
        behind = other; behindGapM = -dLong; behindLat = other._lat;
      }
    }

    ai.attackTimer = Math.max(0, ai.attackTimer - dt);
    ai.diveTimer = Math.max(0, ai.diveTimer - dt);
    ai.defendTimer = Math.max(0, ai.defendTimer - dt);

    // ---------- Scan the upcoming corner ----------
    let cornerKappa = 0, cornerDist = Infinity, cornerInside = -1;
    const cornerScan = Math.min(TRACK_SAMPLES - 1, Math.round(150 / ds));
    for (let k = 3; k <= cornerScan; k++) {
      const sK = trackSamples[(nearest.index + k) % TRACK_SAMPLES];
      const kLine = sK.lineKappa || sK.kappa;
      if (kLine > cornerKappa) {
        cornerKappa = kLine;
        cornerDist = k * ds;
        // Inside of a corner is the negative lateral side (lateral offset uses right vector)
        cornerInside = -(Math.sign(sK.curvature) || 1);
      }
    }
    const cornerAhead = cornerKappa > 0.0040;

    // ---------- Attacking: close behind a car, pick a side / divebomb ----------
    if (ai.attackCar) {
      if (ai.attackCar._score <= ai._score || (ai.attackCar !== ahead && aheadGapM > 40)) {
        ai.attackCar = null;
        ai.attackSide = 0;
      }
    }
    if (ahead && aheadGapM < 34 && !ai.attackCar) {
      let side;
      if (cornerAhead && cornerDist < 95) {
        side = cornerInside; // go for the inside
      } else {
        side = aheadLat >= 0 ? -1 : 1; // pass on the side with more room
        if (aheadLat * side > 4.2) side = -side;
      }
      ai.attackCar = ahead;
      ai.attackSide = side;
      ai.attackTimer = 2.4;
    }
    // Divebomb: late brake down the inside into the corner
    // Fraction of physical grip the AI driver uses. Scales with difficulty and grid pace.
    const commit = ai.commit || THREE.MathUtils.clamp(0.72 + (ai.paceFactor - 0.88) * 0.82, 0.68, 0.92);
    if (ahead && aheadGapM < 16 && (aheadGapM / Math.max(speedMs, 15)) < 0.75 &&
        cornerAhead && cornerDist > 14 && cornerDist < 80 &&
        ai.attackCar === ahead && ai.attackSide === cornerInside &&
        ai.defendTimer <= 0 && ai.paceFactor >= 0.93) {
      if (ai.diveTimer <= 0 && cornerDist < 55) {
        ai.diveTimer = 1.8;
      }
    }
    const diving = ai.diveTimer > 0 && ai.attackCar !== null && cornerAhead && cornerDist > 4;

    // ---------- Defending: block the car behind aggressively ----------
    // Any car close behind is a threat. Cover the inside of the next corner from far back and
    // hold it. On a straight, move across to block the side the attacker pulls out to. Only the
    // wheel-to-wheel rule below stops the move, so the car never steers into a car alongside.
    let defending = false;
    let defendTargetLat = 0;
    const inCornerNow = Math.abs(nearest.sample.curvature || 0) > 0.008 || Math.abs(nearest.sample.lineKappa || 0) > 0.008;
    if (behind && behindGapM < 40 && speedMs > 12 && !inCornerNow) {
      const baseLat = nearest.sample.raceOffset;
      if (cornerAhead && cornerDist < 150 && cornerDist > 40) {
        // Cover the inside of the next corner: sit on the inside of the racing line, as far as
        // the edge of the track. The line only shifts a few metres, so the corner speed profile
        // of the racing line stays valid and the car stays on the track.
        defendTargetLat = THREE.MathUtils.clamp(baseLat + cornerInside * 2.0, cornerInside > 0 ? -edgeL : -edgeR, cornerInside > 0 ? edgeR : edgeL);
        defending = true;
        ai.defendSide = cornerInside;
      } else if (behindGapM < 30 && Math.abs(behindLat - baseLat) > 1.0) {
        // Straight: move across to the side the attacker is using, up to 4 m off the line.
        defendTargetLat = THREE.MathUtils.clamp(behindLat, baseLat - 3.0, baseLat + 3.0);
        defendTargetLat = THREE.MathUtils.clamp(defendTargetLat, -edgeL, edgeR);
        defending = true;
        ai.defendSide = Math.sign(behindLat - baseLat) || 1;
      } else if (behindGapM < 16) {
        // Close on the gearbox: hold the racing line so no inside gap opens up.
        defendTargetLat = baseLat;
        defending = true;
      }
    }
    ai.defendCar = defending ? behind : null;
    ai.defendTimer = defending ? 0.4 : Math.max(0, ai.defendTimer - dt);

    // ---------- Target lateral position: racing line plus a small tactical offset ----------
    // Fraction of the reference (soft-tyre, full grip) speed this driver commits to.
    const gripFraction = THREE.MathUtils.clamp(commit * AI_TUNE.cornerGrip, 0.35, 1.0);
    const speedScale = Math.sqrt(gripFraction);
    const cornerBlend = THREE.MathUtils.clamp(cornerKappa * 220, 0, 1);

    // Tactical offset from the racing line (lane position, attack, defend). It is kept
    // small in corners so the car still enters wide and hits the apex.
    let wantOffset = ai.lanePref * 0.45 * (1 - cornerBlend);
    const attacking = ai.attackCar === ahead && ahead !== null;
    if (attacking) {
      const side = ai.attackSide || 1;
      const maxEdge = side > 0 ? hardR : hardL;
      let attackLat = aheadLat + side * (diving ? 2.4 : 2.9);
      attackLat = THREE.MathUtils.clamp(attackLat, -maxEdge, maxEdge);
      const blend = THREE.MathUtils.clamp((34 - aheadGapM) / 16, 0, 1);
      wantOffset = THREE.MathUtils.lerp(wantOffset, attackLat - nearest.sample.raceOffset, blend);
    } else if (defending) {
      // Aim the car at the blocking lateral position.
      wantOffset = defendTargetLat - nearest.sample.raceOffset;
    }
    if (defending && !attacking) {
      // A defending car may use the full width of the track to shut the door.
      wantOffset = THREE.MathUtils.clamp(wantOffset, -edgeL - nearest.sample.raceOffset, edgeR - nearest.sample.raceOffset);
    } else {
      const maxTactOff = THREE.MathUtils.lerp(2.8, 0.9, cornerBlend);
      wantOffset = THREE.MathUtils.clamp(wantOffset, -maxTactOff, maxTactOff);
    }
    ai.tactOffset = THREE.MathUtils.lerp(ai.tactOffset || 0, wantOffset, THREE.MathUtils.clamp(dt * (defending && !attacking ? 4.0 : 3.4), 0, 1));

    // Wheel-to-wheel: if a car is alongside, leave it a car width. Never steer into it.
    // This target also feeds the steering below, so a defending car stops at a car width
    // instead of moving into a car that is already alongside.
    let desiredLat = nearest.sample.raceOffset + ai.tactOffset;
    for (const o of alongside) {
      if (Math.abs(desiredLat - o.lat) < 2.6) {
        const away = Math.sign(desiredLat - o.lat) || (latOff >= o.lat ? 1 : -1);
        desiredLat = o.lat + away * 2.7;
      }
    }
    desiredLat = THREE.MathUtils.clamp(desiredLat, -hardL, hardR);
    ai.targetLat = desiredLat;
    const steerOffset = desiredLat - nearest.sample.raceOffset;

    // ---------- Tyre wear: cornering load and braking wear the tyres during the run ----------
    const aiScrub = Math.min(1.3, Math.abs(ai.ayPrev || 0) / 18 + (ai.brake || 0) * 0.25);
    const aiWearRate = TYRE_WEAR_RATE[ai.compound] || TYRE_WEAR_RATE.medium;
    if (speedMs > 6) ai.tyreWear = Math.min(1, (ai.tyreWear || 0) + aiWearRate * (0.35 + aiScrub) * dt);
    ai.tyreGripScale = 1 - TYRE_WEAR_GRIP * (ai.tyreWear || 0);

    // ---------- Steering: curvature control on the racing line ----------
    // Feed-forward from the line's own curvature plus a PD correction on the lateral and
    // heading error relative to the line. steerForCurvature() turns the commanded curvature
    // into the steady-state steering angle of the car model.
    const sNow = nearest.sample;
    const eLat = latOff - (sNow.raceOffset + steerOffset);
    // Heading error uses the direction of travel (not the body yaw), so the cornering
    // sideslip of the rear axle cannot hold the car off the line.
    const travelYaw = speedMs > 4 ? Math.atan2(ai.vx, ai.vz) : ai.yaw;
    const psiErr = Math.atan2(Math.sin(travelYaw - sNow.lineYaw), Math.cos(travelYaw - sNow.lineYaw));
    const kpFollow = (AI_TUNE.steerOmega * AI_TUNE.steerOmega) / Math.max(400, speedMs * speedMs);
    const kdFollow = (2 * AI_TUNE.steerZeta * AI_TUNE.steerOmega) / Math.max(20, speedMs);
    const leadSamples = Math.max(1, Math.round((0.4 + speedMs * AI_TUNE.previewTime) / ds));
    const kPath = trackSamples[(nearest.index + leadSamples) % TRACK_SAMPLES].lineKappaSigned;
    const kappaCmd = kPath + kpFollow * eLat - kdFollow * psiErr;
    const maxSteerRad = THREE.MathUtils.lerp(0.66, 0.22, THREE.MathUtils.clamp(speedMs / 65, 0, 1));
    let targetSteer = steerForCurvature(kappaCmd, speedMs, (COMPOUND_GRIP[ai.compound] || 1.0), ai.wingLevel, ai.axPrev || 0);
    targetSteer = THREE.MathUtils.clamp(targetSteer, -maxSteerRad, maxSteerRad);
    ai.steerAngle = THREE.MathUtils.lerp(ai.steerAngle, targetSteer, dt * 16);

    // ---------- Speed control: follow the precomputed speed profile ----------
    // ai.vProf holds this driver's corner limit plus the full-braking envelope of every
    // corner ahead. Brake only when the car is above that envelope.
    let wantBrake = 0.0;
    let wantThrottle = 0.0;
    let vAllow;
    if (ai.vProf) {
      const iA = nearest.index, iB = (iA + 1) % TRACK_SAMPLES;
      const sA = trackSamples[iA];
      const frac = THREE.MathUtils.clamp(((ai.x - sA.pt.x) * sA.tan.x + (ai.z - sA.pt.z) * sA.tan.z) / ds, 0, 1);
      vAllow = ai.vProf[iA] + (ai.vProf[iB] - ai.vProf[iA]) * frac;
    } else {
      const sA = nearest.sample;
      const frac = THREE.MathUtils.clamp(((ai.x - sA.pt.x) * sA.tan.x + (ai.z - sA.pt.z) * sA.tan.z) / ds, 0, 1);
      const sB = trackSamples[(nearest.index + 1) % TRACK_SAMPLES];
      vAllow = (sA.lineVRef + (sB.lineVRef - sA.lineVRef) * frac) * speedScale;
    }
    // Worn tyres cut the corner speed the car can hold (the same grip loss as the player).
    if (ai.tyreWear > 0) vAllow *= Math.sqrt(Math.max(0.5, 1 - TYRE_WEAR_GRIP * ai.tyreWear));
    const overSpeed = speedMs - vAllow;
    // Pedal = decel the profile asks for right now (envelope slope over this sample) + a
    // correction on the overspeed
    let profSlope = 0;
    if (ai.vProf) {
      const iA = nearest.index;
      profSlope = (ai.vProf[iA] - ai.vProf[(iA + 1) % TRACK_SAMPLES]) / (trackSamples[iA].lineSpacing || ds);
    }
    const aNeed = profSlope * speedMs + 1.0 * overSpeed;
    // Decel a car gets for free by lifting off the throttle (engine braking + aero drag +
    // rolling resistance). Below this, the AI coasts instead of braking.
    const coastCap = 1.0 + 0.45 * speedMs * speedMs / 1250;
    if (aNeed > coastCap + 1.2) {
      const excess = aNeed - coastCap;
      wantBrake = THREE.MathUtils.clamp(excess / aiBrakeDecel(speedMs), 0.10, 1.0);
      wantThrottle = 0.0;
    } else if (aNeed > 1.2) {
      // Coast: lift the throttle, do not brake.
      wantBrake = 0.0;
      wantThrottle = 0.0;
    } else {
      wantBrake = 0.0;
      // Full send when the profile allows it; ease in near the limit.
      wantThrottle = overSpeed < -3 ? 1.0 : THREE.MathUtils.clamp(1.0 - Math.max(0, overSpeed) / 4, 0.55, 1.0);
    }
    // Recover after a hit or a big slide: ease off and let steering catch the car
    const yawError = Math.abs(ai.yawRate) > 1.4 && speedMs > 20;
    if (yawError && !diving) {
      wantThrottle = Math.min(wantThrottle, 0.75);
    }
    ai.throttle = THREE.MathUtils.lerp(ai.throttle, wantThrottle, dt * 20);
    ai.brake = THREE.MathUtils.lerp(ai.brake, wantBrake, dt * 16);
    ai.handbrake = false;

    // ---------- DRS / ERS ----------
    let inDrsZone = false;
    for (let zIdx = 0; zIdx < zones.length; zIdx++) {
      const z = zones[zIdx];
      const inThis = (z.start > z.end) ? (ai.progressT >= z.start || ai.progressT <= z.end) : (ai.progressT >= z.start && ai.progressT <= z.end);
      if (inThis) { inDrsZone = true; break; }
    }
    const gapToCarAheadSec = ahead ? aheadGapM / Math.max(speedMs, 20) : Infinity;
    if (inDrsZone && gapToCarAheadSec <= 1.000 && ai.brake < 0.05 && speedMs > 32) {
      ai.drsActive = true;
    } else {
      ai.drsActive = false;
    }
    if (ai.brake > 0.08) {
      ai.ersBattery = Math.min(100, (ai.ersBattery || 100) + ai.brake * 36 * dt);
    }
    ai.ersCooldown = (ai.ersCooldown || 0) - dt;
    const wantErs = (ai.throttle > 0.8 && (ai.ersBattery || 100) > 8) &&
      (ai.drsActive || ai.attackCar !== null || gapToCarAheadSec <= 1.3 || (speedMs > 30 && speedMs < 68 && ai.ersCooldown <= 0));
    if (wantErs && (ai.ersBattery || 100) > 0.5) {
      ai.ersActive = true;
      ai.ersBattery = Math.max(0, ai.ersBattery - 18 * dt);
      if (ai.ersBattery <= 8) ai.ersCooldown = 5.0 + Math.random() * 3.0;
    } else {
      ai.ersActive = false;
    }

    // Slipstream drafting for AI.
    let draftAi = 1.0;
    for (const o of [car, ...aiCars]) {
      if (o === ai) continue;
      const dx = o.x - ai.x, dz = o.z - ai.z;
      const dist = Math.hypot(dx, dz);
      if (dist < 22 && dist > 0.5) {
        const fwd = new THREE.Vector3(Math.sin(ai.yaw), 0, Math.cos(ai.yaw));
        if (new THREE.Vector3(dx, 0, dz).dot(fwd) > 0) draftAi = Math.min(draftAi, 0.72);
      }
    }
    ai.draftFactor = draftAi;

    // ---------- Shared physics step (identical to player) ----------
    const halfWAi = nearest.sample.halfW || TRACK_HALF_WIDTH;
    const offTrackAi = Math.abs(latOff) > halfWAi + KERB_WIDTH + 0.3;
    ai.surfaceGrip = isOnSand(nearest.sample, latOff) ? SAND_GRIP : (offTrackAi ? 0.45 : 1.0);
    stepCarDynamics(ai, dt);
    updateAirborne(ai, dt);

    const wallCheck = findNearestTrackSample(ai.x, ai.z, ai.lastTrackIdx).sample;
    const wallRelX = ai.x - wallCheck.pt.x;
    const wallRelZ = ai.z - wallCheck.pt.z;
    const latWall = wallRelX * wallCheck.right.x + wallRelZ * wallCheck.right.z;
    const halfWall = wallCheck.halfW || TRACK_HALF_WIDTH;
    const wallOffWall = wallCheck.wallOff || WALL_OFFSET;
    const maxBarrier = wallOffWall - 1.5;

    // Gravel / runoff slows the car just like the player's car
    const offLimit = halfWall + KERB_WIDTH + 0.3;
    // Off-track no longer stops the car; low grip makes it hard to control.
    // (no hard slowdown)

    // Sausage kerb on the inside apex: launch the car into the air and spin it.
    checkSausageKerb(ai, wallCheck, latWall, Math.hypot(ai.vx, ai.vz), dt, false);

    if (Math.abs(latWall) > maxBarrier) {
      const safe = wallCheck.pt.clone().addScaledVector(wallCheck.right, Math.sign(latWall) * (maxBarrier - 0.05));
      ai.x = safe.x;
      ai.z = safe.z;
      const trackYaw = Math.atan2(wallCheck.tan.x, wallCheck.tan.z);
      ai.yaw = THREE.MathUtils.lerp(ai.yaw, trackYaw, 0.2);
      ai.vx *= 0.8;
      ai.vz *= 0.8;
      ai.yawRate *= 0.5;
    }

    ai.wheelRot += ((ai.vx * Math.sin(ai.yaw) + ai.vz * Math.cos(ai.yaw)) / 0.35) * dt;
    ai.visual.root.position.set(ai.x, wallCheck.pt.y + (ai.airY || 0), ai.z);
    ai.visual.root.rotation.y = ai.yaw;
    setBrakeLight(ai.visual.brakeLightMat, ai.brake > 0.05);

    // AI Bottoming Out Sparks: only on actual kerbs, compression dips, or occasional bump at extreme speed
    const aiNearEdge = Math.abs(latWall) >= (halfWall - 0.5) && Math.abs(latWall) <= (halfWall + KERB_WIDTH + 0.3);
    const aiOnKerb = aiNearEdge && ((latWall < 0 && wallCheck.hasKerbL) || (latWall > 0 && wallCheck.hasKerbR));
    const aiDipStrike = (wallCheck.yCompression || 0) > 0.022 && speedMs > 46;
    const aiBumpStrike = speedMs > 68 && (ai.lastTrackIdx % 47 < 2);
    if ((aiOnKerb && speedMs > 38) || aiDipStrike || aiBumpStrike) {
      if (Math.random() < 0.25) {
        spawnFloorSparks(ai.x, wallCheck.pt.y, ai.z, ai.yaw, ai.vx, ai.vz, 3);
      }
    }

    if (ai.visual.rearWingFlap) {
      const targetFlap = ai.drsActive ? (ai.visual.flapDrs ?? 0.02) : (ai.visual.flapNeutral ?? 0.24);
      ai.visual.rearWingFlap.rotation.x = THREE.MathUtils.lerp(ai.visual.rearWingFlap.rotation.x, targetFlap, dt * 14);
    }

    ai.visual.wheels.forEach((w, idx) => {
      if (idx < 2) w.steerPivot.rotation.y = (w.baseYaw || 0) + ai.steerAngle;
      w.rollMesh.rotation.x = (w.spinSign || 1) * ai.wheelRot;
    });
  });

  // ---------- Two-body contact physics (both cars move; mass and momentum matter) ----------
  const allCars = [car, ...aiCars];
  for (let i = 0; i < allCars.length; i++) {
    for (let j = i + 1; j < allCars.length; j++) {
      const A = allCars[i];
      const B = allCars[j];
      const dx = A.x - B.x;
      const dz = A.z - B.z;
      const dist = Math.hypot(dx, dz);
      const minDist = 2.7;
      if (dist < minDist && dist > 0.01) {
        const nx = dx / dist;
        const nz = dz / dist;
        const overlap = minDist - dist;
        const invA = 1 / (A.mass || 1250);
        const invB = 1 / (B.mass || 1250);
        const invSum = invA + invB;

        A.x += nx * overlap * (invA / invSum);
        A.z += nz * overlap * (invA / invSum);
        B.x -= nx * overlap * (invB / invSum);
        B.z -= nz * overlap * (invB / invSum);

        const rvx = A.vx - B.vx;
        const rvz = A.vz - B.vz;
        const sepVel = rvx * nx + rvz * nz;
        if (sepVel < 0) {
          const impulse = -(1.25 * sepVel) / invSum;
          A.vx += nx * impulse * invA;
          A.vz += nz * impulse * invA;
          B.vx -= nx * impulse * invB;
          B.vz -= nz * impulse * invB;
        }
      }
    }
  }
}

// --- 6. PLAYER STATE WITH REAL MOMENTUM DRS ---
const car = {
  x: 0, y: 0, z: -300, yaw: 0, vx: 0, vz: 0, yawRate: 0,
  mass: 1250, inertia: 2150, wheelbase: 2.75, cgFront: 1.34, cgRear: 1.41, cgHeight: 0.30, trackWidth: 1.96,
  gear: 1, rpm: 1200, idleRpm: 1200, redlineRpm: 8600,
  throttle: 0, brake: 0, handbrake: 0, steerAngle: 0,
  drsAvailable: false, drsActive: false,
  drsGapSec: null, drsCarAhead: null,
  ersBattery: 100, ersActive: false, ersDeployRate: 20, ersHarvestRate: 35,
  compound: 'soft', steerLockScale: 1.0, trailBrakeAssist: 0.85, wingLevel: 8, suspStiffness: 100, brakeBias: 0.12,
  downforceN: 0, wheelSpinRot: 0, wheelSpin: 0, shiftTimer: 0, axPrev: 0, ayPrev: 0, lockupF: false, lockupR: false,
  damageHealth: 100,
  engineAlive: true,
  engineStalled: false,
  smokeCooldown: 0,
  frontCrumple: 0,
  wingCrumple: 0,
  tires: [{ temp: 82, slip: 0 }, { temp: 82, slip: 0 }, { temp: 84, slip: 0 }, { temp: 84, slip: 0 }],
  laps: 1, progressT: 0, lapStartTime: performance.now(),
  bestLapMs: null, lastLapMs: null, passedHalfway: false, crossedStart: false, lastTrackIdx: 0
};

// --- MULTI-TOUCH ERGONOMIC INPUT SYSTEM (SUPPORTS MULTIPLE SIMULTANEOUS TOUCHES) ---
const keys = {};
const touchState = { gas: 0, brake: 0, left: 0, right: 0, handbrake: 0 };

// --- P2P multiplayer state ---
let mpEngine = null;
let mpMode = false;          // true when racing in a P2P session
let mpIsHost = false;
let remoteCars = [];        // [{playerIndex, name, mesh, state, target, ...}]
let mpLastBroadcast = 0;
let cameraMode = 0;

// Track active touches by identifier to enable true simultaneous multi-touch
const activeTouchPoints = new Map();

function setupErgonomicMultiTouch() {
  const btnMapping = [
    { id: 'touchGas', prop: 'gas', isToggle: false },
    { id: 'touchBrake', prop: 'brake', isToggle: false },
    { id: 'touchLeft', prop: 'left', isToggle: false },
    { id: 'touchRight', prop: 'right', isToggle: false },
    { id: 'touchHandbrake', prop: 'handbrake', isToggle: false },
    {
      id: 'touchDrs',
      isToggle: true,
      onPress: () => {
        if (car.drsAvailable && car.brake < 0.05) car.drsActive = !car.drsActive;
      }
    },
    {
      id: 'touchErs',
      isToggle: true,
      onPress: () => {
        if (car.ersBattery > 2) car.ersActive = !car.ersActive;
      }
    }
  ];

  btnMapping.forEach(item => {
    const el = document.getElementById(item.id);
    if (!el) return;

    if (item.isToggle) {
      el.addEventListener('touchstart', (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (item.onPress) item.onPress();
      }, { passive: false });

      el.addEventListener('mousedown', (e) => {
        e.preventDefault();
        if (item.onPress) item.onPress();
      });
      return;
    }

    // Continuous touch buttons (Gas, Brake, Left, Right, Drift)
    el.addEventListener('touchstart', (e) => {
      e.preventDefault();
      e.stopPropagation();
      for (let i = 0; i < e.changedTouches.length; i++) {
        const t = e.changedTouches[i];
        activeTouchPoints.set(t.identifier, item.prop);
      }
      touchState[item.prop] = 1;
    }, { passive: false });

    el.addEventListener('touchend', (e) => {
      e.preventDefault();
      e.stopPropagation();
      for (let i = 0; i < e.changedTouches.length; i++) {
        const t = e.changedTouches[i];
        activeTouchPoints.delete(t.identifier);
      }
      // Re-evaluate if this prop is still held by another finger
      let stillHeld = false;
      for (const prop of activeTouchPoints.values()) {
        if (prop === item.prop) { stillHeld = true; break; }
      }
      touchState[item.prop] = stillHeld ? 1 : 0;
    }, { passive: false });

    el.addEventListener('touchcancel', (e) => {
      e.preventDefault();
      for (let i = 0; i < e.changedTouches.length; i++) {
        activeTouchPoints.delete(e.changedTouches[i].identifier);
      }
      touchState[item.prop] = 0;
    }, { passive: false });

    // Desktop Mouse Fallback
    el.addEventListener('mousedown', (e) => {
      e.preventDefault();
      touchState[item.prop] = 1;
    });
    el.addEventListener('mouseup', () => { touchState[item.prop] = 0; });
    el.addEventListener('mouseleave', () => { touchState[item.prop] = 0; });
  });
}

setupErgonomicMultiTouch();

// --- INPUT DEVICE MODE (PC vs touch) ---
// A narrow PC window must keep the desktop HUD telemetry and must not show touch pedals.
// The touch layout turns on for touch-first devices, or as soon as a real touch arrives.
function isTouchDevice() {
  const coarse = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
  const noHover = window.matchMedia && window.matchMedia('(hover: none)').matches;
  const hasTouch = (navigator.maxTouchPoints || 0) > 0 || 'ontouchstart' in window;
  return !!coarse || (!!noHover && hasTouch);
}
function applyInputModeClass() {
  const sel = document.getElementById('menuTouchControls');
  const pref = sel ? sel.value : 'auto';
  const touch = pref === 'on' ? true : pref === 'off' ? false : isTouchDevice();
  document.body.classList.toggle('touch-mode', touch);
}
applyInputModeClass();
window.addEventListener('touchstart', () => {
  const sel = document.getElementById('menuTouchControls');
  if (sel && sel.value === 'off') return;
  if (!document.body.classList.contains('touch-mode')) document.body.classList.add('touch-mode');
}, { passive: true, capture: true });
const coarseQuery = window.matchMedia ? window.matchMedia('(pointer: coarse)') : null;
if (coarseQuery) {
  if (coarseQuery.addEventListener) coarseQuery.addEventListener('change', applyInputModeClass);
  else if (coarseQuery.addListener) coarseQuery.addListener(applyInputModeClass);
}

// --- FULLSCREEN + CONTROLS HELP ---
const fullscreenBtn = document.getElementById('fullscreenBtn');
function syncFullscreenBtn() {
  if (!fullscreenBtn) return;
  const on = !!(document.fullscreenElement || document.webkitFullscreenElement);
  fullscreenBtn.textContent = on ? '⛶ Exit' : '⛶ Full';
}
function toggleFullscreen() {
  const el = document.documentElement;
  const on = !!(document.fullscreenElement || document.webkitFullscreenElement);
  if (on) {
    if (document.exitFullscreen) document.exitFullscreen().catch(() => {});
    else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
  } else if (el.requestFullscreen) {
    el.requestFullscreen().catch(() => {});
  } else if (el.webkitRequestFullscreen) {
    el.webkitRequestFullscreen();
  }
  setTimeout(syncFullscreenBtn, 120);
}
if (fullscreenBtn) fullscreenBtn.addEventListener('click', toggleFullscreen);
document.addEventListener('fullscreenchange', syncFullscreenBtn);

function toggleControlsHelp(forceShow) {
  const modal = document.getElementById('controlsModal');
  if (!modal) return;
  const show = typeof forceShow === 'boolean' ? forceShow : modal.classList.contains('hidden');
  modal.classList.toggle('hidden', !show);
  if (show && document.activeElement && document.activeElement.blur) document.activeElement.blur();
}
const helpBtn = document.getElementById('helpBtn');
if (helpBtn) helpBtn.addEventListener('click', () => toggleControlsHelp(true));
const controlsCloseBtn = document.getElementById('controlsCloseBtn');
if (controlsCloseBtn) controlsCloseBtn.addEventListener('click', () => toggleControlsHelp(false));

// A mouse click should not leave a HUD button focused, or Space/Enter would press it again.
document.addEventListener('click', (e) => {
  const btn = e.target && e.target.closest ? e.target.closest('button') : null;
  if (btn) btn.blur();
});

window.addEventListener('keydown', (e) => {
  const tag = (e.target && e.target.tagName) || '';
  const isFormField = tag === 'SELECT' || tag === 'INPUT' || tag === 'TEXTAREA';
  if (e.code === 'Escape') {
    const helpModal = document.getElementById('controlsModal');
    const garage = document.getElementById('garageModal');
    if (helpModal && !helpModal.classList.contains('hidden')) { toggleControlsHelp(false); return; }
    if (garage && !garage.classList.contains('hidden')) { garage.classList.add('hidden'); return; }
    toggleMainMenu();
    return;
  }
  if (isFormField) return;
  keys[e.code] = true;
  if (isMenuOpen || isRaceFinished) return;
  if (e.code === 'Space') e.preventDefault();
  if (e.code === 'KeyX' || e.code === 'ShiftLeft' || e.code === 'ShiftRight') {
    if (car.drsAvailable && car.brake < 0.05) car.drsActive = !car.drsActive;
  }
  if (e.code === 'KeyB' || e.code === 'KeyE') {
    if (car.ersBattery > 2) car.ersActive = !car.ersActive;
  }
  if (e.code === 'KeyC') cycleCamera();
  if (e.code === 'KeyR') resetCarToTrack();
  if (e.code === 'KeyL') toggleRacingLine();
  if (e.code === 'KeyF') toggleFullscreen();
  if (e.code === 'KeyH') toggleControlsHelp();
  if (e.code === 'Tab') {
    e.preventDefault();
    document.getElementById('garageModal').classList.toggle('hidden');
  }
});
window.addEventListener('keyup', (e) => { keys[e.code] = false; });

// --- WHEEL / GAMEPAD INPUT (Gamepad API) ---
// Sim wheels (MOZA, Logitech G29, Fanatec, Thrustmaster): steer = axis 0, gas = axis 1,
// brake = axis 2. The rest position of each pedal is learned, so pedals that idle at
// +1 or -1 both work. Standard gamepads (Xbox, PlayStation): left stick steers,
// RT = gas, LT = brake.
const wheelState = {
  connected: false,
  index: -1,
  name: '',
  isPad: false,
  steer: 0,
  throttle: 0,
  brake: 0,
  handbrake: 0,
  rest: { throttle: 0, brake: 0 },
  calibrated: false
};
let wheelPrevButtons = [];

function isWheelDevice(pad) {
  return /moza|logitech|g29|g920|g923|fanatec|thrustmaster|simucube|racing wheel|steering|wheel/i.test(pad.id || '');
}

function setWheelStatus() {
  const el = document.getElementById('wheelStatus');
  if (!el) return;
  if (wheelState.connected) {
    const shortName = wheelState.name.length > 34 ? wheelState.name.slice(0, 34) + '…' : wheelState.name;
    el.textContent = `${wheelState.isPad ? 'Pad' : 'Wheel'}: ${shortName}`;
    el.classList.add('on');
  } else {
    el.textContent = 'Controller: not connected';
    el.classList.remove('on');
  }
}

function pollWheel() {
  if (!navigator.getGamepads) return;
  let pads = [];
  try { pads = Array.from(navigator.getGamepads()).filter(Boolean); } catch (e) { return; }

  // The wheel base has the pedals on its axes. Button-only devices (shifters, button
  // boxes) are ignored here.
  let pad = wheelState.connected ? pads.find(p => p.index === wheelState.index) : null;
  if (!pad && pads.length) {
    const axisPads = pads.filter(p => p.axes && p.axes.length >= 2);
    pad = axisPads.find(isWheelDevice) || axisPads[0] || null;
  }

  if (!pad) {
    if (wheelState.connected) {
      wheelState.connected = false;
      wheelState.index = -1;
      wheelState.isPad = false;
      wheelState.steer = 0; wheelState.throttle = 0; wheelState.brake = 0; wheelState.handbrake = 0;
      wheelPrevButtons = [];
      setWheelStatus();
    }
    return;
  }

  if (!wheelState.connected || wheelState.index !== pad.index) {
    wheelState.connected = true;
    wheelState.index = pad.index;
    wheelState.name = pad.id || 'Gamepad';
    wheelState.isPad = pad.mapping === 'standard' && (pad.axes || []).length >= 4 && (pad.buttons || []).length >= 8;
    wheelState.calibrated = false;
    wheelPrevButtons = [];
    setWheelStatus();
  }

  const ax = pad.axes || [];
  const btns = pad.buttons || [];
  const useCombined = ax.length === 2; // no separate brake axis
  // Standard gamepads (Xbox, PlayStation, etc.) put the triggers on buttons 6 and 7.
  const stdPad = pad.mapping === 'standard' && ax.length >= 4 && btns.length >= 8;
  wheelState.isPad = stdPad;
  const steerRaw = ax.length > 0 ? ax[0] : 0;
  let thrRaw = 0, brkRaw = 0;
  if (stdPad) {
    const trig = (i) => { const b = btns[i]; return b ? ((b.value || 0) > 0 ? b.value : (b.pressed ? 1 : 0)) : 0; };
    thrRaw = trig(7);
    brkRaw = trig(6);
  } else if (useCombined) {
    thrRaw = Math.max(0, ax[1] || 0);
    brkRaw = Math.max(0, -(ax[1] || 0));
  } else {
    thrRaw = ax.length > 1 ? ax[1] : 0;
    brkRaw = ax.length > 2 ? ax[2] : 0;
  }

  if (!wheelState.calibrated) {
    wheelState.rest = stdPad
      ? { throttle: 0, brake: 0 }
      : { throttle: useCombined ? 0 : thrRaw, brake: useCombined ? 0 : brkRaw };
    wheelState.calibrated = true;
  }

  // Steering: 3% dead zone, then linear.
  const dz = 0.03;
  const s = Math.abs(steerRaw) < dz ? 0 : (steerRaw - Math.sign(steerRaw) * dz) / (1 - dz);
  wheelState.steer = THREE.MathUtils.clamp(s, -1, 1);

  // Pedals: movement away from the rest value is a press.
  const pedal = (raw, rest) => {
    const span = Math.max(0.2, 1 - Math.abs(rest));
    return THREE.MathUtils.clamp(Math.abs(raw - rest) / span, 0, 1);
  };
  wheelState.throttle = pedal(thrRaw, wheelState.rest.throttle);
  wheelState.brake = pedal(brkRaw, wheelState.rest.brake);
  if (wheelState.throttle < 0.03) wheelState.throttle = 0;
  if (wheelState.brake < 0.03) wheelState.brake = 0;

  // Buttons: A = DRS, B = ERS, Y = camera, X = reset car to the track, LB = handbrake.
  const pressed = (i) => !!(btns[i] && (btns[i].pressed || btns[i].value > 0.5));
  const justPressed = (i) => pressed(i) && !wheelPrevButtons[i];
  wheelState.handbrake = pressed(4) ? 1 : 0;
  if (!isMenuOpen && !isRaceFinished) {
    if (justPressed(0) && car.drsAvailable && car.brake < 0.05) car.drsActive = !car.drsActive;
    if (justPressed(1) && car.ersBattery > 2) car.ersActive = !car.ersActive;
    if (justPressed(3)) cycleCamera();
    if (justPressed(2)) resetCarToTrack();
  }
  wheelPrevButtons = btns.map((b) => !!(b && (b.pressed || (b.value || 0) > 0.5)));
}

const wheelRecalBtn = document.getElementById('wheelRecalBtn');
if (wheelRecalBtn) {
  wheelRecalBtn.addEventListener('click', () => { wheelState.calibrated = false; });
}

// Audio Engine (layered procedural engine, tyre scrub, wind, surface rumble, impacts)
let audioCtx = null, audioEnabled = false;
let audioMaster = null, audioNoiseBuffer = null;
let engineNodes = null, tireNodes = null, windNodes = null, roadNodes = null, sandNodes = null, ersNodes = null;
let audioLastGear = 0;
let audioLimiterCooldown = 0, audioOverrunTimer = 0, audioOverrunCooldown = 0, audioPrevThrottle = 0;

function setAudioButton() {
  const btn = document.getElementById('audioBtn');
  if (btn) btn.textContent = `Sound · ${audioEnabled ? 'ON' : 'OFF'}`;
}

function makeNoiseSource() {
  const src = audioCtx.createBufferSource();
  src.buffer = audioNoiseBuffer;
  src.loop = true;
  src.start();
  return src;
}

function initAudioIfAllowed() {
  if (audioCtx) {
    if (!audioEnabled) {
      audioEnabled = true;
      if (audioMaster) audioMaster.gain.setTargetAtTime(1.0, audioCtx.currentTime, 0.02);
      setAudioButton();
    }
    if (audioCtx.state === 'suspended') audioCtx.resume();
    return;
  }
  try {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();

    // 2 seconds of white noise, shared by every noise voice.
    const len = audioCtx.sampleRate * 2;
    audioNoiseBuffer = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
    const data = audioNoiseBuffer.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;

    audioMaster = audioCtx.createGain();
    audioMaster.gain.value = 1.0;
    audioMaster.connect(audioCtx.destination);

    // --- Engine: stacked oscillators -> soft clip -> low-pass -> gain ---
    const engGain = audioCtx.createGain();
    engGain.gain.value = 0.0;
    engGain.connect(audioMaster);

    const engFilter = audioCtx.createBiquadFilter();
    engFilter.type = 'lowpass';
    engFilter.frequency.value = 900;
    engFilter.Q.value = 0.9;
    engFilter.connect(engGain);

    const shaper = audioCtx.createWaveShaper();
    const curve = new Float32Array(1024);
    for (let i = 0; i < 1024; i++) {
      const x = (i / 1023) * 2 - 1;
      curve[i] = Math.tanh(x * 2.6);
    }
    shaper.curve = curve;
    shaper.oversample = '2x';
    shaper.connect(engFilter);

    const engineMix = audioCtx.createGain();
    engineMix.gain.value = 1.0;
    engineMix.connect(shaper);

    const makeEngOsc = (type, mult, gain, detune = 0) => {
      const o = audioCtx.createOscillator();
      o.type = type;
      o.frequency.value = 60 * mult;
      o.detune.value = detune;
      const g = audioCtx.createGain();
      g.gain.value = gain;
      o.connect(g);
      g.connect(engineMix);
      o.start();
      return { osc: o, gain: g, mult };
    };
    engineNodes = {
      gain: engGain,
      filter: engFilter,
      oscs: [
        makeEngOsc('sawtooth', 1.0, 0.50),
        makeEngOsc('sawtooth', 2.0, 0.22, 7),
        makeEngOsc('sawtooth', 0.5, 0.36),
        makeEngOsc('square', 1.5, 0.14, -5)
      ]
    };

    // ERS electric whine (quiet, only while boosting)
    const ersGain = audioCtx.createGain();
    ersGain.gain.value = 0;
    ersGain.connect(audioMaster);
    const ersOsc = audioCtx.createOscillator();
    ersOsc.type = 'sine';
    ersOsc.frequency.value = 1400;
    ersOsc.connect(ersGain);
    ersOsc.start();
    ersNodes = { osc: ersOsc, gain: ersGain };

    // --- Tyre skid screech: band-passed noise ---
    const tireGain = audioCtx.createGain();
    tireGain.gain.value = 0;
    tireGain.connect(audioMaster);
    const tireFilter = audioCtx.createBiquadFilter();
    tireFilter.type = 'bandpass';
    tireFilter.frequency.value = 900;
    tireFilter.Q.value = 3.2;
    tireFilter.connect(tireGain);
    makeNoiseSource().connect(tireFilter);
    tireNodes = { gain: tireGain, filter: tireFilter };

    // --- Road rumble: low-passed noise that rises with speed ---
    const roadGain = audioCtx.createGain();
    roadGain.gain.value = 0;
    roadGain.connect(audioMaster);
    const roadFilter = audioCtx.createBiquadFilter();
    roadFilter.type = 'lowpass';
    roadFilter.frequency.value = 320;
    roadFilter.Q.value = 0.7;
    roadFilter.connect(roadGain);
    makeNoiseSource().connect(roadFilter);
    roadNodes = { gain: roadGain, filter: roadFilter };

    // --- Wind: band-passed noise that rises with speed ---
    const windGain = audioCtx.createGain();
    windGain.gain.value = 0;
    windGain.connect(audioMaster);
    const windFilter = audioCtx.createBiquadFilter();
    windFilter.type = 'bandpass';
    windFilter.frequency.value = 900;
    windFilter.Q.value = 0.6;
    windFilter.connect(windGain);
    makeNoiseSource().connect(windFilter);
    windNodes = { gain: windGain, filter: windFilter };

    // --- Sand / gravel scrub: low, gritty band-passed noise ---
    const sandGain = audioCtx.createGain();
    sandGain.gain.value = 0;
    sandGain.connect(audioMaster);
    const sandFilter = audioCtx.createBiquadFilter();
    sandFilter.type = 'bandpass';
    sandFilter.frequency.value = 420;
    sandFilter.Q.value = 0.8;
    sandFilter.connect(sandGain);
    makeNoiseSource().connect(sandFilter);
    sandNodes = { gain: sandGain, filter: sandFilter };

    audioEnabled = true;
    if (audioCtx.state === 'suspended') audioCtx.resume();
    setAudioButton();
  } catch (e) {
    console.warn('AudioContext not allowed yet:', e);
  }
}

function toggleAudio() {
  if (!audioCtx) {
    initAudioIfAllowed();
    return;
  }
  audioEnabled = !audioEnabled;
  if (audioCtx.state === 'suspended') audioCtx.resume();
  if (audioMaster) audioMaster.gain.setTargetAtTime(audioEnabled ? 1.0 : 0.0, audioCtx.currentTime, 0.02);
  setAudioButton();
}
document.getElementById('audioBtn').addEventListener('click', toggleAudio);

// Short one-shot helpers for impacts.
function playNoiseBurst(duration, filterType, freq, q, peakGain, attack = 0.004) {
  if (!audioCtx || !audioEnabled || !audioNoiseBuffer) return;
  try {
    const now = audioCtx.currentTime;
    const src = audioCtx.createBufferSource();
    src.buffer = audioNoiseBuffer;
    const f = audioCtx.createBiquadFilter();
    f.type = filterType;
    f.frequency.value = freq;
    f.Q.value = q;
    const g = audioCtx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, peakGain), now + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    src.connect(f);
    f.connect(g);
    g.connect(audioMaster);
    src.start(now, Math.random() * 1.5);
    src.stop(now + duration + 0.02);
  } catch (e) {}
}

function playThump(freqHi, freqLo, duration, peakGain, type = 'sine') {
  if (!audioCtx || !audioEnabled) return;
  try {
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(freqHi, now);
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqLo), now + duration);
    const g = audioCtx.createGain();
    g.gain.setValueAtTime(peakGain, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(g);
    g.connect(audioMaster);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  } catch (e) {}
}

function playCrashSound(intensity) {
  if (!audioCtx || !audioEnabled) return;
  const k = THREE.MathUtils.clamp(intensity, 0.05, 1.0);
  // Body thump, crunch, metal ring and debris rattle.
  playThump(150 + 60 * k, 34, 0.38, 0.30 * k);
  playNoiseBurst(0.42, 'lowpass', 700 + 500 * k, 0.8, 0.42 * k);
  playNoiseBurst(0.22, 'bandpass', 1100 + 500 * k, 1.4, 0.30 * k);
  playNoiseBurst(0.55, 'highpass', 2600, 0.7, 0.10 + 0.16 * k);
}

function playKerbHitSound(sf) {
  if (!audioCtx || !audioEnabled) return;
  const k = THREE.MathUtils.clamp(sf, 0.3, 1.4) / 1.4;
  playThump(120, 42, 0.16, 0.26 + 0.12 * k, 'triangle');
  playNoiseBurst(0.28, 'bandpass', 1500, 1.8, 0.26 + 0.14 * k);
  playNoiseBurst(0.12, 'lowpass', 480, 0.7, 0.08 + 0.26 * k);
}

function playLandSound() {
  if (!audioCtx || !audioEnabled) return;
  playThump(95, 36, 0.20, 0.24, 'sine');
  playNoiseBurst(0.16, 'lowpass', 500, 0.8, 0.18);
}

function playShiftPop() {
  if (!audioCtx || !audioEnabled) return;
  playNoiseBurst(0.07, 'bandpass', 700, 1.2, 0.16);
  playThump(180, 90, 0.05, 0.10, 'square');
}

// Exhaust crackle on overrun: a short burst of pops after lifting off at high revs.
function playOverrunPop() {
  if (!audioCtx || !audioEnabled) return;
  const k = 0.6 + Math.random() * 0.4;
  playThump(95 * k, 38, 0.09, 0.16, 'square');
  playNoiseBurst(0.075, 'bandpass', 360 + Math.random() * 420, 0.9, 0.22 * k);
  if (Math.random() < 0.35) playNoiseBurst(0.045, 'highpass', 2200, 0.7, 0.10);
}

// Short rev-match blip when the gearbox drops a gear.
function playDownshiftBlip() {
  if (!audioCtx || !audioEnabled) return;
  try {
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(150, now);
    osc.frequency.exponentialRampToValueAtTime(230, now + 0.06);
    const g = audioCtx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(0.09, now + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);
    osc.connect(g);
    g.connect(audioMaster);
    osc.start(now);
    osc.stop(now + 0.11);
  } catch (e) {}
}

function playEngineStallSound() {
  if (!audioCtx || !audioEnabled) return;
  try {
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(260, now);
    osc.frequency.exponentialRampToValueAtTime(45, now + 0.45);
    const f = audioCtx.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.value = 900;
    const g = audioCtx.createGain();
    g.gain.setValueAtTime(0.20, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.55);
    osc.connect(f);
    f.connect(g);
    g.connect(audioMaster);
    osc.start(now);
    osc.stop(now + 0.6);
  } catch (e) {}
}

function playBeep(freq, duration = 0.14, peakGain = 0.14, type = 'square') {
  if (!audioCtx || !audioEnabled) return;
  try {
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    const g = audioCtx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(peakGain, now + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(g);
    g.connect(audioMaster);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  } catch (e) {}
}

// Called once per frame from updateVisualsAndHUD.
function updateAudio(dt) {
  if (!audioCtx || !audioEnabled || !engineNodes) return;
  try {
    const now = audioCtx.currentTime;
    const active = !isMenuOpen && !isRaceFinished;
    const speedMs = active ? Math.hypot(car.vx, car.vz) : 0;
    const speedN = THREE.MathUtils.clamp(speedMs / 78, 0, 1);
    const alive = active && car.engineAlive !== false;
    const throttle = active && !isPitFreezing ? car.throttle : 0;
    const rpm = alive ? (isPitFreezing ? 1300 : car.rpm) : 0;
    const rpmN = THREE.MathUtils.clamp(rpm / (car.redlineRpm || 8600), 0, 1.05);

    // Engine pitch: firing frequency rises with rpm.
    const fireHz = Math.max(24, (rpm / 60) * 3.0);
    engineNodes.oscs.forEach(o => {
      o.osc.frequency.setTargetAtTime(fireHz * o.mult, now, 0.025);
    });
    const cutoff = alive ? (260 + rpmN * 2400 + throttle * 1500) : 200;
    engineNodes.filter.frequency.setTargetAtTime(cutoff, now, 0.04);
    // Louder under load, quieter on the overrun.
    const engTarget = alive ? ((0.045 + throttle * 0.115) * (0.55 + 0.45 * rpmN)) : 0.0;
    engineNodes.gain.gain.setTargetAtTime(engTarget, now, 0.05);

    // ERS boost whine.
    if (ersNodes) {
      const ersOn = active && alive && car.ersActive && car.ersBattery > 0.5 && throttle > 0.1;
      ersNodes.osc.frequency.setTargetAtTime(600 + rpmN * 1700, now, 0.05);
      ersNodes.gain.gain.setTargetAtTime(ersOn ? 0.022 : 0.0, now, 0.06);
    }

    // Tyre skid from the slip of the tyres.
    if (tireNodes) {
      const peakSlip = Math.max(car.tires[0].slip || 0, car.tires[2].slip || 0);
      const speedGate = THREE.MathUtils.clamp((speedMs - 6) / 20, 0, 1);
      const scrub = THREE.MathUtils.clamp((peakSlip - 0.22) * 1.6, 0, 1) * speedGate;
      tireNodes.gain.gain.setTargetAtTime(scrub * 0.16, now, 0.04);
      tireNodes.filter.frequency.setTargetAtTime(760 + peakSlip * 520 + speedN * 420, now, 0.05);
    }

    // Road rumble and wind.
    const onSand = active && car.surfaceGrip < 1;
    if (roadNodes) {
      roadNodes.gain.gain.setTargetAtTime(onSand ? 0.03 : (0.015 + speedN * 0.075), now, 0.08);
      roadNodes.filter.frequency.setTargetAtTime(240 + speedN * 260, now, 0.08);
    }
    if (windNodes) {
      windNodes.gain.gain.setTargetAtTime(speedN * speedN * 0.10, now, 0.10);
      windNodes.filter.frequency.setTargetAtTime(650 + speedN * 1100, now, 0.10);
    }
    if (sandNodes) {
      // Sand / gravel: gritty scrub that follows speed.
      const sandGate = onSand ? THREE.MathUtils.clamp(speedMs / 26, 0, 1) : 0;
      sandNodes.gain.gain.setTargetAtTime(sandGate * (0.09 + speedN * 0.10), now, 0.05);
      sandNodes.filter.frequency.setTargetAtTime(320 + speedN * 380, now, 0.08);
    }

    // Gear-change pop on upshift, rev-match blip on downshift.
    if (active && alive && car.gear !== audioLastGear) {
      if (audioLastGear > 0 && car.gear > audioLastGear && speedMs > 6) playShiftPop();
      else if (audioLastGear > 0 && car.gear < audioLastGear && speedMs > 8) playDownshiftBlip();
      audioLastGear = car.gear;
    }

    // Rev limiter: fast crackle while the engine sits on the redline.
    audioLimiterCooldown = Math.max(0, audioLimiterCooldown - dt);
    if (active && alive && car.throttle > 0.3 && car.rpm >= (car.redlineRpm || 8600) - 70) {
      if (audioLimiterCooldown <= 0) {
        playNoiseBurst(0.035, 'bandpass', 880, 1.0, 0.07);
        playThump(120, 70, 0.03, 0.05, 'square');
        audioLimiterCooldown = 0.07;
      }
    }

    // Overrun crackle: pops from the exhaust for a moment after lifting off at high revs.
    if (active && alive) {
      const lifted = audioPrevThrottle > 0.35 && throttle < 0.08;
      if (lifted && rpm > 5200 && speedMs > 22) audioOverrunTimer = 0.7 + Math.random() * 0.4;
    }
    audioPrevThrottle = throttle;
    audioOverrunTimer = Math.max(0, audioOverrunTimer - dt);
    audioOverrunCooldown = Math.max(0, audioOverrunCooldown - dt);
    if (active && alive && audioOverrunTimer > 0 && audioOverrunCooldown <= 0) {
      playOverrunPop();
      audioOverrunCooldown = 0.06 + Math.random() * 0.12;
    }
  } catch (e) {}
}

let drsZoneEligibleFlags = {};

function evaluateDrsEligibility(carT, speedMs) {
  const zones = CIRCUITS[currentCircuitKey].drsZones || [];
  let currentActiveZone = null;
  let currentActiveZoneIdx = -1;

  for (let i = 0; i < zones.length; i++) {
    const z = zones[i];
    const inThis = (z.start > z.end) ? (carT >= z.start || carT <= z.end) : (carT >= z.start && carT <= z.end);
    if (inThis) {
      currentActiveZone = z;
      currentActiveZoneIdx = i;
      break;
    }
  }

  let minGapAheadSec = Infinity;
  let nearestAheadDist = Infinity;
  let carAheadRef = null;

  const playerHeading = car.yaw;
  const playerForwardX = Math.sin(playerHeading);
  const playerForwardZ = Math.cos(playerHeading);

  aiCars.forEach(ai => {
    let tDelta = ai.progressT - carT;
    if (tDelta < -0.5) tDelta += 1.0;
    else if (tDelta > 0.5) tDelta -= 1.0;

    const dx = ai.x - car.x;
    const dz = ai.z - car.z;
    const forwardProjection = dx * playerForwardX + dz * playerForwardZ;
    const directDist = Math.hypot(dx, dz);

    const isAhead = (forwardProjection > 0.3) && (tDelta > -0.04 && tDelta < 0.45 || (directDist < 90 && forwardProjection > 0.5));

    if (isAhead) {
      let distMeters = directDist;
      if (tDelta > 0 && tDelta < 0.35) {
        distMeters = Math.min(directDist, tDelta * totalTrackLength);
      }

      const referenceSpeed = Math.max(speedMs, 25);
      const gapSec = distMeters / referenceSpeed;

      if (distMeters < nearestAheadDist) {
        nearestAheadDist = distMeters;
        minGapAheadSec = gapSec;
        carAheadRef = ai;
      }
    }
  });

  if (minGapAheadSec !== Infinity) {
    car.drsGapSec = minGapAheadSec;
    car.drsCarAhead = carAheadRef;
  } else {
    car.drsGapSec = null;
    car.drsCarAhead = null;
  }

  zones.forEach((z, i) => {
    const detectPoint = z.detect !== undefined ? z.detect : ((z.start - 0.04 + 1.0) % 1.0);
    let distToDetect = carT - detectPoint;
    if (distToDetect < 0) distToDetect += 1.0;

    if (distToDetect < 0.04) {
      if (minGapAheadSec <= 1.000) {
        drsZoneEligibleFlags[i] = true;
      }
    }
  });

  let isEligible = false;
  if (currentActiveZone) {
    const qualifiedAtDetection = !!drsZoneEligibleFlags[currentActiveZoneIdx];
    const qualifiedCurrentlyClose = (minGapAheadSec !== Infinity && minGapAheadSec <= 1.000);

    if (qualifiedAtDetection || qualifiedCurrentlyClose) {
      isEligible = true;
      drsZoneEligibleFlags[currentActiveZoneIdx] = true;
    }
  } else {
    drsZoneEligibleFlags = {};
  }

  return {
    inZone: !!currentActiveZone,
    eligible: isEligible
  };
}

function endQualifyingSession() {
  if (isRaceFinished) return;
  isRaceFinished = true;

  // Build ranking based on bestLapMs
  const allEntries = [
    { isPlayer: true, name: 'You (Player 1)', bestLapMs: car.bestLapMs || (car.lastLapMs || 92000), color: '#f59e0b' },
    ...aiCars.map(ai => ({
      isAi: true,
      id: ai.id,
      name: ai.name,
      bestLapMs: ai.bestLapMs || ((totalTrackLength / 66) * 1000 / ai.paceFactor + (Math.random() * 1200)),
      color: '#' + (ai.visual.paintMat && ai.visual.paintMat.color ? ai.visual.paintMat.color.getHexString() : (ai.visual.hexColor || 0x38bdf8).toString(16).padStart(6,'0'))
    }))
  ];

  allEntries.sort((a, b) => a.bestLapMs - b.bestLapMs);
  qualiResults = allEntries;

  const modal = document.getElementById('qualiResultsModal');
  const listEl = document.getElementById('qualiGridList');
  const subEl = document.getElementById('qualiSubtitle');
  if (listEl) {
    listEl.innerHTML = '';
    const poleTime = allEntries[0].bestLapMs;
    allEntries.forEach((entry, idx) => {
      const pos = idx + 1;
      const isP = entry.isPlayer;
      const m = Math.floor(entry.bestLapMs / 60000);
      const s = Math.floor((entry.bestLapMs % 60000) / 1000);
      const mil = Math.floor(entry.bestLapMs % 1000);
      const timeStr = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}.${String(mil).padStart(3, '0')}`;
      const gapStr = idx === 0 ? 'POLE POSITION' : `+${((entry.bestLapMs - poleTime) / 1000).toFixed(3)}s`;

      const row = document.createElement('div');
      row.className = `quali-row${isP ? ' player' : ''}`;
      row.style.setProperty('--team', entry.color);
      row.innerHTML = `
        <div class="q-left">
          <span class="q-pos">${pos}</span>
          <span class="q-dot" style="background:${entry.color}"></span>
          <span class="q-name">${entry.name}</span>
        </div>
        <div class="q-right">
          <div class="q-time">${timeStr}</div>
          <div class="q-gap">${gapStr}</div>
        </div>
      `;
      listEl.appendChild(row);
    });
  }

  const playerRank = allEntries.findIndex(e => e.isPlayer) + 1;
  // Career record: a pole position adds to the saved totals.
  if (playerRank === 1) {
    const career = loadCareer();
    career.poles += 1;
    saveCareer(career);
    updateCareerNote();
  }
  if (subEl) {
    subEl.textContent = playerRank === 1 ? '🔥 POLE POSITION EARNED! Starting P1 on the Grand Prix Grid!' : `Qualifying finished: You qualified in P${playerRank}! Ready for the Grand Prix race?`;
  }

  if (modal) modal.classList.remove('hidden');
}

function startChampionshipRaceFromQuali() {
  const modal = document.getElementById('qualiResultsModal');
  if (modal) modal.classList.add('hidden');

  sessionPhase = 'race';
  const towerBadge = document.getElementById('towerSessionBadge');
  if (towerBadge) {
    towerBadge.textContent = 'RACE';
    towerBadge.className = 'tower-badge race';
  }

  const sessionLabel = document.getElementById('sessionModeLabel');
  if (sessionLabel) sessionLabel.textContent = 'LAP';

  // Position player and AI cars based on qualiResults
  const playerRank = qualiResults.findIndex(e => e.isPlayer);
  const playerSlot = playerRank !== -1 ? playerRank : 0;
  
  // Qualifying rank 0 (pole) takes grid slot 0, just behind the line.
  const slot = gridSlot(playerSlot);
  const s = trackSamples[slot.idx];
  const playerPos = s.pt.clone().addScaledVector(s.right, slot.lane);

  car.x = playerPos.x;
  car.y = s.pt.y;
  car.z = playerPos.z;
  car.yaw = Math.atan2(s.tan.x, s.tan.z);
  car.vx = 0; car.vz = 0; car.yawRate = 0;
  car.airY = 0; car.airVY = 0; car.surfaceGrip = 1.0;
  car.gear = 1; car.laps = 1; car.drsActive = false; car.ersActive = false; car.ersBattery = 100;
  car.shiftTimer = 0; car.wheelSpin = 0; car.axPrev = 0; car.ayPrev = 0; car.lockupF = false; car.lockupR = false;
  car.lapStartTime = performance.now();
  car.passedHalfway = false;
  car.crossedStart = false;
  car.lastTrackIdx = slot.idx;
  car.progressT = s.t;
  car.topSpeedKmh = 0;
  car.bestTrace = null; car.bestPath = null;
  resetLapTiming();
  repairAndResetDamage();

  spawnAiGrid(aiCars.length, qualiResults);

  isRaceFinished = false;
  raceStartTime = performance.now();
  car.lapStartTime = raceStartTime;
  document.getElementById('lapCountDisplay').textContent = `1 / ${targetRaceLaps}`;
  beginRaceStart();
}

// --- CHAMPIONSHIP SEASON ---
// Five rounds, points for the top 10, and a standings table saved in this browser.
// The standings decide the grid for each round. The player is 'YOU' in the table.
const SEASON_KEY = 'imtiCorsaGT.season.v1';
const SEASON_CALENDAR = ['solaris', 'monza', 'spa', 'interlagos', 'suzuka'];
const SEASON_POINTS = [25, 18, 15, 12, 10, 8, 6, 4, 2, 1];
let seasonActive = false;
let seasonState = null;

function loadSeasonState() {
  try {
    const raw = localStorage.getItem(SEASON_KEY);
    const st = raw ? JSON.parse(raw) : null;
    if (!st || !Array.isArray(st.drivers) || typeof st.round !== 'number') return null;
    if (!st.points || typeof st.points !== 'object') st.points = {};
    if (!Array.isArray(st.results)) st.results = [];
    st.laps = Math.max(1, parseInt(st.laps, 10) || 3);
    st.aiSkill = parseFloat(st.aiSkill) || 1.0;
    return st;
  } catch (e) { return null; }
}

function saveSeasonState() {
  try {
    if (seasonState) localStorage.setItem(SEASON_KEY, JSON.stringify(seasonState));
  } catch (e) {}
}

function createSeasonState(laps, aiSkill, aiCount) {
  const driverCount = THREE.MathUtils.clamp(aiCount, 1, AI_NAMES.length);
  const drivers = ['YOU', ...AI_NAMES.slice(0, driverCount)];
  const points = {};
  drivers.forEach(n => { points[n] = 0; });
  return { v: 1, round: 0, laps: Math.max(1, laps), aiSkill, drivers, points, results: [] };
}

// Standings sorted by points, then wins, then best finish.
function seasonStandings(st) {
  const drivers = (st && Array.isArray(st.drivers)) ? st.drivers : [];
  const rows = drivers.map(name => {
    let best = 99, wins = 0;
    (st.results || []).forEach(r => {
      const i = Array.isArray(r.order) ? r.order.indexOf(name) : -1;
      if (i >= 0) { best = Math.min(best, i + 1); if (i === 0) wins++; }
    });
    return { name, points: (st.points && typeof st.points[name] === 'number') ? st.points[name] : 0, best, wins };
  });
  rows.sort((a, b) => (b.points - a.points) || (b.wins - a.wins) || (a.best - b.best) || (drivers.indexOf(a.name) - drivers.indexOf(b.name)));
  return rows;
}

// Grid order for the next round, in the format spawnAiGrid expects.
function seasonGridOrder(st) {
  return seasonStandings(st).map(d => d.name === 'YOU'
    ? { isPlayer: true, name: 'YOU' }
    : { isAi: true, name: d.name, id: AI_NAMES.indexOf(d.name) + 1 });
}

// Status line in the menu under the session picker.
function updateSeasonNote() {
  const modeEl = document.getElementById('menuEventMode');
  const box = document.getElementById('seasonBox');
  const note = document.getElementById('seasonNote');
  if (!box || !note || !modeEl) return;
  // The hotlap note only applies to the hotlap session.
  const hotNote = document.getElementById('hotlapNote');
  if (hotNote) hotNote.classList.toggle('hidden', modeEl.value !== 'hotlap');
  if (modeEl.value !== 'season') { box.classList.add('hidden'); return; }
  box.classList.remove('hidden');
  const total = SEASON_CALENDAR.length;
  const st = loadSeasonState();
  const tbl = document.getElementById('seasonTable');
  if (!st) {
    if (tbl) { tbl.innerHTML = ''; tbl.classList.add('hidden'); }
    note.textContent = `New season: ${total} rounds (${SEASON_CALENDAR.map(k => (CIRCUITS[k] && CIRCUITS[k].name) || k).join(', ')}). Points go to the top 10, plus 1 for the fastest lap. The standings set the grid for each round.`;
    return;
  }
  // Full standings table under the note.
  if (tbl) {
    tbl.innerHTML = seasonStandings(st).map((d, i) => `<div class="st-row${d.name === 'YOU' ? ' player' : ''}"><span class="st-pos">${i + 1}</span><span class="st-name">${d.name === 'YOU' ? 'YOU' : d.name}</span><span class="st-pts">${d.points}</span></div>`).join('');
    tbl.classList.remove('hidden');
  }
  if (st.round >= total) {
    note.textContent = 'Season complete. Press "Start a new season" to race again.';
    return;
  }
  const nextKey = SEASON_CALENDAR[st.round];
  const nextName = (CIRCUITS[nextKey] && CIRCUITS[nextKey].name) || nextKey;
  note.textContent = `Round ${st.round + 1} of ${total}: ${nextName} (${st.laps} laps). The grid follows the standings.`;
}

function resetSeasonState() {
  try { localStorage.removeItem(SEASON_KEY); } catch (e) {}
  seasonState = null;
  updateSeasonNote();
}

// Start (or continue) the championship at its current round.
function startSeasonRound() {
  initAudioIfAllowed();
  let st = loadSeasonState();
  if (st && st.round >= SEASON_CALENDAR.length) {
    // The last season is complete: start a fresh one.
    try { localStorage.removeItem(SEASON_KEY); } catch (e) {}
    st = null;
  }
  if (!st) {
    const lapsEl = document.getElementById('menuRaceLaps');
    const skillEl = document.getElementById('menuAiSkill');
    const countEl = document.getElementById('menuAiCount');
    const laps = lapsEl ? parseInt(lapsEl.value, 10) : 3;
    const skill = skillEl ? parseFloat(skillEl.value) : 1.0;
    let count = countEl ? parseInt(countEl.value, 10) : 5;
    if (count < 1) count = 3; // A season needs opponents.
    st = createSeasonState(laps, skill, count);
  }
  seasonState = st;
  seasonActive = true;
  sessionType = 'season';
  targetRaceLaps = st.laps;
  aiSkillMultiplier = st.aiSkill;

  const damageEl = document.getElementById('menuDamageMode');
  damageMode = (damageEl && damageEl.value === 'arcade') ? 'arcade' : 'simulation';
  const lineEl = document.getElementById('menuRacingLine');
  const wantLine = lineEl ? (lineEl.value === 'on') : false;
  const compoundEl = document.getElementById('menuCompound');
  if (compoundEl && compoundEl.value) {
    car.compound = compoundEl.value;
    const badge = document.getElementById('compoundBadge');
    if (badge) badge.textContent = car.compound.toUpperCase();
  }
  saveMenuSettings();
  applyCarPaint((document.getElementById('menuCarColor') || {}).value);

  const circuitKey = SEASON_CALENDAR[st.round];
  loadCircuit(circuitKey);
  toggleRacingLine(wantLine);

  // The grid follows the championship standings. On round 1 the player starts on pole.
  const order = seasonGridOrder(st);
  const playerRank = Math.max(0, order.findIndex(e => e.isPlayer));
  resetCarToStart(playerRank);
  spawnAiGrid(st.drivers.length - 1, order);

  sessionPhase = 'race';
  document.body.classList.remove('hotlap-mode');
  const towerBadge = document.getElementById('towerSessionBadge');
  if (towerBadge) {
    towerBadge.textContent = `ROUND ${st.round + 1}/${SEASON_CALENDAR.length}`;
    towerBadge.className = 'tower-badge race';
  }
  const sessionLabel = document.getElementById('sessionModeLabel');
  if (sessionLabel) sessionLabel.textContent = 'LAP';
  document.getElementById('lapCountDisplay').textContent = `1 / ${targetRaceLaps}`;

  isRaceFinished = false;
  raceStartTime = performance.now();
  car.lapStartTime = raceStartTime;

  const finishModal = document.getElementById('chequeredModal');
  if (finishModal) finishModal.classList.add('hidden');
  const qualiModal = document.getElementById('qualiResultsModal');
  if (qualiModal) qualiModal.classList.add('hidden');
  const stallBanner = document.getElementById('engineStallBanner');
  if (stallBanner) stallBanner.classList.add('hidden');
  const fsBox = document.getElementById('finishSeason');
  if (fsBox) fsBox.classList.add('hidden');
  const againBtn = document.getElementById('finishRestartBtn');
  if (againBtn) againBtn.textContent = '↺ Race Again';

  isMenuOpen = false;
  const menuEl = document.getElementById('mainMenuOverlay');
  if (menuEl) menuEl.classList.add('hidden');
  const resumeBtn = document.getElementById('resumeRaceBtn');
  if (resumeBtn) resumeBtn.classList.remove('hidden');

  saveSeasonState();
  beginRaceStart();
}

// Award points for the round that just ended and show the standings in the finish modal.
function showSeasonFinish(racers, title, sub, fastestLapName) {
  const st = seasonState;
  if (!st) return;
  const roundIdx = st.round; // 0-based index of the round that just ended
  const order = racers.map(r => (r.isPlayer ? 'YOU' : r.name));
  order.forEach((name, i) => {
    if (typeof st.points[name] !== 'number') st.points[name] = 0;
    st.points[name] += SEASON_POINTS[i] || 0;
  });
  // One bonus point for the fastest lap of the round.
  const bonusName = (fastestLapName && typeof st.points[fastestLapName] === 'number') ? fastestLapName : null;
  if (bonusName) st.points[bonusName] += 1;
  st.results.push({ circuit: currentCircuitKey, order, fastestLap: bonusName });
  st.round = roundIdx + 1;
  saveSeasonState();

  const total = SEASON_CALENDAR.length;
  const standings = seasonStandings(st);
  const playerPos = racers.findIndex(r => r.isPlayer) + 1;
  const gained = SEASON_POINTS[playerPos - 1] || 0;
  const complete = st.round >= total;
  const myStanding = Math.max(1, standings.findIndex(r => r.name === 'YOU') + 1);
  const myPoints = (st.points && st.points.YOU) || 0;

  const box = document.getElementById('finishSeason');
  const head = document.getElementById('finishSeasonHead');
  const table = document.getElementById('finishSeasonTable');
  const againBtn = document.getElementById('finishRestartBtn');
  if (box) box.classList.remove('hidden');
  if (head) {
    if (complete) {
      const champ = standings[0];
      head.textContent = (champ && champ.name === 'YOU')
        ? `SEASON COMPLETE · YOU ARE THE CHAMPION with ${champ.points} pts`
        : `SEASON COMPLETE · Champion: ${champ ? champ.name : '-'} (${champ ? champ.points : 0} pts) · You finished P${myStanding} with ${myPoints} pts`;
    } else {
      head.textContent = `Round ${roundIdx + 1} of ${total} done · You scored +${gained + (bonusName === 'YOU' ? 1 : 0)} pts (P${playerPos})${bonusName === 'YOU' ? ' with fastest lap' : ''} · P${myStanding} in the standings`;
    }
  }
  if (table) {
    table.innerHTML = standings.map((r, i) => {
      const isP = r.name === 'YOU';
      const roundPos = racers.findIndex(x => (x.isPlayer ? 'YOU' : x.name) === r.name);
      const gainedNow = (roundPos >= 0 ? (SEASON_POINTS[roundPos] || 0) : 0) + (bonusName === r.name ? 1 : 0);
      return `<div class="finish-row${isP ? ' player' : ''}">`
        + `<span class="fr-pos">${i + 1}</span>`
        + `<span class="fr-name">${isP ? 'YOU' : r.name}</span>`
        + `<span class="fr-gap">${r.points} pts${gainedNow ? ` (+${gainedNow})` : ''}</span></div>`;
    }).join('');
  }
  if (complete) {
    if (title) {
      if (standings[0] && standings[0].name === 'YOU') {
        title.textContent = '🏆 SEASON CHAMPION!';
        title.className = 'modal-title win';
        if (sub) sub.textContent = 'YOU WIN THE CHAMPIONSHIP!';
        // Career record: a season title adds to the saved totals.
        const career = loadCareer();
        career.titles += 1;
        saveCareer(career);
        updateCareerNote();
      } else {
        title.textContent = `SEASON COMPLETE — P${myStanding} IN THE CHAMPIONSHIP`;
        title.className = 'modal-title plain';
        if (sub) sub.textContent = `${standings[0] ? standings[0].name : 'The AI'} takes the title.`;
      }
    }
    if (againBtn) againBtn.textContent = '↺ New Season';
  } else {
    const nextKey = SEASON_CALENDAR[st.round];
    const nextName = (CIRCUITS[nextKey] && CIRCUITS[nextKey].name) || nextKey;
    if (againBtn) againBtn.textContent = `Next Round: ${nextName} →`;
  }
}

function triggerChequeredFlag() {
  if (sessionPhase === 'quali') {
    endQualifyingSession();
    return;
  }

  if (isRaceFinished) return;
  isRaceFinished = true;
  cancelRaceStart();

  const totalMs = performance.now() - raceStartTime;
  const tm = Math.floor(totalMs / 60000);
  const ts = Math.floor((totalMs % 60000) / 1000);
  const tmil = Math.floor(totalMs % 1000);
  const totalStr = `${String(tm).padStart(2, '0')}:${String(ts).padStart(2, '0')}.${String(tmil).padStart(3, '0')}`;

  const pScore = car.laps + raceProgressT(car);
  let finalPos = 1;
  aiCars.forEach(ai => { if ((ai.laps + raceProgressT(ai)) > pScore) finalPos++; });

  const modal = document.getElementById('chequeredModal');
  const title = document.getElementById('finishTitle');
  const sub = document.getElementById('finishSubtitle');
  const posEl = document.getElementById('finishPosition');
  const timeEl = document.getElementById('finishTotalTime');
  const bestEl = document.getElementById('finishBestLap');

  if (finalPos === 1) {
    title.textContent = '🏆 WINNER — P1!';
    title.className = 'modal-title win';
    sub.textContent = 'CHEQUERED FLAG VICTORY!';
  } else if (finalPos <= 3) {
    title.textContent = `PODIUM FINISH — P${finalPos}!`;
    title.className = 'modal-title podium';
    sub.textContent = 'GREAT RACE DRIVE!';
  } else {
    title.textContent = `RACE FINISHED — P${finalPos}`;
    title.className = 'modal-title plain';
    sub.textContent = 'CHECKERED FLAG!';
  }

  posEl.textContent = `P${finalPos} / ${aiCars.length + 1}`;
  timeEl.textContent = totalStr;

  let bestLapFormatted = totalStr;
  if (car.bestLapMs) {
    const bm = Math.floor(car.bestLapMs / 60000);
    const bs = Math.floor((car.bestLapMs % 60000) / 1000);
    const bmil = Math.floor(car.bestLapMs % 1000);
    bestLapFormatted = `${String(bm).padStart(2, '0')}:${String(bs).padStart(2, '0')}.${String(bmil).padStart(3, '0')}`;
  }
  bestEl.textContent = bestLapFormatted;

  const topSpeedEl = document.getElementById('finishTopSpeed');
  if (topSpeedEl) topSpeedEl.textContent = `${car.topSpeedKmh || 0} km/h`;
  const recEl = document.getElementById('finishTrackRecord');
  if (recEl) {
    const rec = getLapRecord(currentCircuitKey);
    recEl.textContent = rec ? formatLapTime(rec.ms) : '--:--.---';
  }
  // Flag the fastest lap of the race when the player holds it.
  const fastestAiBest = aiCars.reduce((m, ai) => Math.min(m, ai.bestLapMs || Infinity), Infinity);
  if (car.bestLapMs && car.bestLapMs <= fastestAiBest) sub.textContent += ' · FASTEST LAP';

  // Full final classification: every car in finishing order with the gap to the winner.
  const racers = [
    { isPlayer: true, name: 'YOU', score: car.laps + raceProgressT(car), color: '#f59e0b' },
    ...aiCars.map(ai => ({
      name: ai.name,
      score: ai.laps + raceProgressT(ai),
      color: '#' + ((ai.visual && ai.visual.paintMat) ? ai.visual.paintMat.color.getHexString() : '38bdf8')
    }))
  ];
  racers.sort((a, b) => b.score - a.score);
  const classEl = document.getElementById('finishClassification');
  if (classEl) {
    const winScore = racers[0].score;
    classEl.innerHTML = racers.map((r, i) => {
      const gapM = (winScore - r.score) * totalTrackLength;
      const gapStr = i === 0 ? 'WINNER' : `+${Math.max(0.1, gapM / 52).toFixed(2)}s`;
      return `<div class="finish-row${r.isPlayer ? ' player' : ''}" style="--team:${r.color}">`
        + `<span class="fr-pos">${i + 1}</span>`
        + `<span class="fr-name"><i class="tr-dot" style="background:${r.color}"></i>${r.name}</span>`
        + `<span class="fr-gap">${gapStr}</span></div>`;
    }).join('');
  }

  // Championship season: award points, update the standings and show the table.
  // Find the fastest lap of the round first: it earns one bonus point in a season.
  let fastestLapMs = (car.bestLapMs && car.bestLapMs > 0) ? car.bestLapMs : Infinity;
  let fastestLapName = fastestLapMs < Infinity ? 'YOU' : null;
  aiCars.forEach(ai => {
    if (ai.bestLapMs && ai.bestLapMs > 0 && ai.bestLapMs < fastestLapMs) {
      fastestLapMs = ai.bestLapMs;
      fastestLapName = ai.name;
    }
  });
  // Career record: add this race to the saved totals.
  const career = loadCareer();
  career.starts += 1;
  if (finalPos === 1) career.wins += 1;
  if (finalPos <= 3) career.podiums += 1;
  if (fastestLapName === 'YOU') career.fastestLaps += 1;
  career.km += (totalTrackLength * Math.max(1, targetRaceLaps)) / 1000;
  saveCareer(career);
  updateCareerNote();

  const finishCard = document.querySelector('#chequeredModal .modal-card');
  if (seasonActive && seasonState) {
    if (finishCard) finishCard.classList.add('season-finish');
    showSeasonFinish(racers, title, sub, fastestLapName);
  } else {
    if (finishCard) finishCard.classList.remove('season-finish');
    const fsBox = document.getElementById('finishSeason');
    if (fsBox) fsBox.classList.add('hidden');
  }

  modal.classList.remove('hidden');

}

// --- SHARED VEHICLE PHYSICS (PLAYER + AI USE THE SAME MODEL) ---
const COMPOUND_GRIP = { soft: 1.08, medium: 1.00, hard: 0.93, drift: 0.84 };

// Tyre temperature model (player car): tyres warm up from cornering, braking and wheelspin,
// and cool down on the straights. Grip is best from 78°C to 112°C.
const TYRE_START_TEMP = { soft: 80, medium: 78, hard: 76, drift: 64 };
const TYRE_TARGET_TEMP = { soft: 88, medium: 92, hard: 96, drift: 82 };

// Tyre wear (player and AI): 0 = new, 1 = fully worn. Wear grows with time on the tyres
// and faster with slides, wheelspin and lockups. Soft wears fastest, hard slowest.
// Grip falls in a straight line to TYRE_WEAR_GRIP less at 100% wear.
const TYRE_WEAR_RATE = { soft: 0.0020, medium: 0.0014, hard: 0.00095, drift: 0.0022 }; // wear per second
const TYRE_WEAR_GRIP = 0.14;

function resetTyreTemps() {
  const start = TYRE_START_TEMP[car.compound] || 78;
  car.tires.forEach((t, i) => { t.temp = start + (i >= 2 ? 2 : 0); t.slip = 0; });
  car.tyreWear = 0;
  car.tyreGripScale = 1.0;
}

function tyreGripFromTemp(temp) {
  if (temp < 78) return 0.94 + 0.06 * THREE.MathUtils.clamp((temp - 50) / 28, 0, 1);
  if (temp > 112) return Math.max(0.92, 1 - (temp - 112) * 0.0035);
  return 1.0;
}

function updateTyreTemps(c, dyn, dt, speedMs) {
  const base = TYRE_TARGET_TEMP[c.compound] || 90;
  const speedN = THREE.MathUtils.clamp(speedMs / 50, 0, 1);
  const frontHeat = Math.min(1.6, Math.abs(dyn.slipAngleF) * 3.8 + c.brake * 0.5 * speedN + (c.lockupF ? 0.4 : 0));
  const rearHeat = Math.min(1.8, Math.abs(dyn.slipAngleR) * 3.8 + (c.wheelSpin || 0) * 2.2 + c.brake * 0.22 * speedN);
  const frontTarget = base - 10 + frontHeat * 42;
  const rearTarget = base - 8 + rearHeat * 42;
  c.tires[0].temp += (frontTarget - c.tires[0].temp) * Math.min(1, dt * 0.10);
  c.tires[1].temp += (frontTarget - c.tires[1].temp) * Math.min(1, dt * 0.10);
  c.tires[2].temp += (rearTarget - c.tires[2].temp) * Math.min(1, dt * 0.085);
  c.tires[3].temp += (rearTarget - c.tires[3].temp) * Math.min(1, dt * 0.085);
  // Small side-to-side offset in a turn so the four corners read a little differently.
  const latSign = Math.sign(c.steerAngle || 0);
  if (latSign !== 0) {
    const sideShift = latSign * 0.5 * dt;
    c.tires[0].temp += sideShift; c.tires[1].temp -= sideShift;
    c.tires[2].temp -= sideShift; c.tires[3].temp += sideShift;
  }
  const avg = (c.tires[0].temp + c.tires[1].temp + c.tires[2].temp + c.tires[3].temp) / 4;

  // Wear: clean driving wears the tyres slowly; slides, wheelspin and lockups wear them faster.
  const scrub = Math.min(1.4, Math.abs(dyn.slipAngleF) * 2.2 + Math.abs(dyn.slipAngleR) * 2.6
    + (c.wheelSpin || 0) * 1.3 + (c.lockupF ? 0.5 : 0) + (c.lockupR ? 0.5 : 0));
  const wearRate = TYRE_WEAR_RATE[c.compound] || TYRE_WEAR_RATE.medium;
  if (speedMs > 6) c.tyreWear = Math.min(1, (c.tyreWear || 0) + wearRate * (0.35 + scrub) * dt);
  c.tyreGripScale = tyreGripFromTemp(avg) * (1 - TYRE_WEAR_GRIP * (c.tyreWear || 0));
}

// Car parameters for the two-axle dynamics model.
// Load moves with acceleration (brake dive, squat, roll), tyre grip falls as wheel load rises,
// and brakes and drive share the tyre grip with cornering.
const CAR_PHYS = {
  g: 9.81,
  mu: 2.0,              // peak tyre grip at nominal load (slick)
  loadSens: 0.14,       // grip falls as wheel load rises
  rollFront: 0.55,      // share of roll load transfer on the front axle
  aeroFront: 0.42,      // share of downforce on the front axle
  cgHeight: 0.30,       // height of the centre of gravity (m) for the load transfer
  rearGrip: 1.08,       // wider rear tyres: extra rear grip for stability
  brakeMax: 24000,      // brake force at full pedal (N)
  brakeFrontBias: 0.12, // extra front share on top of the load split
  driveEff: 0.92,
  wheelR: 0.355,
  handbrakeRearLat: 0.4,
  // Engine (crank torque, Nm) and a 6-speed sequential gearbox (total ratio incl. final drive)
  torquePeak: 640, torquePeakRpm: 5200, torqueSpan: 4200, torqueFloor: 0.6,
  ersTorque: 130,
  idleRpm: 1200, redlineRpm: 8600,
  shiftUpRpm: 8100, shiftDownRpm: 5000, shiftCut: 0.10,
  ratios: [0, 13.2, 9.6, 7.4, 5.95, 4.85, 3.47],
  rollResist: 6
};

// AI driver calibration: how much of the physical grip it uses for corner speed and braking
const AI_TUNE = { cornerGrip: 1.0, steerOmega: 2.2, steerZeta: 0.86, previewTime: 0.13 };

function engineTorqueAt(rpm) {
  const x = (rpm - CAR_PHYS.torquePeakRpm) / CAR_PHYS.torqueSpan;
  return CAR_PHYS.torquePeak * Math.max(CAR_PHYS.torqueFloor, 1 - 0.30 * x * x);
}

// Peak grip force (N) each axle can make at speed v, with longitudinal accel ax (m/s^2,
// positive forward) and lateral accel ay (m/s^2). compoundGrip and wingLevel select the setup.
function carGripLimits(v, ax, ay, compoundGrip, wingLevel, drsActive, antiRoll) {
  const P = CAR_PHYS;
  const m = 1250, g = P.g;
  const L = 2.75, cgF = 1.34, cgR = 1.41, h = P.cgHeight, tw = 1.96;
  const aeroArea = 1.5 + (wingLevel || 8) * 0.25;
  const downforceN = 0.5 * 1.225 * aeroArea * (drsActive ? 0.65 : 1.0) * v * v;
  const dLong = m * ax * h / L;               // forward accel moves load to the rear
  const FzF = Math.max(0.1 * m * g, m * g * cgR / L - dLong + downforceN * P.aeroFront);
  const FzR = Math.max(0.1 * m * g, m * g * cgF / L + dLong + downforceN * (1 - P.aeroFront));
  // Stiffer anti-roll bars keep the body flatter, so the outside tyre takes less extra load.
  const rollScale = THREE.MathUtils.clamp(100 / (antiRoll || 100), 0.62, 1.65);
  const dLat = Math.abs(m * ay * h / tw) * rollScale;
  const grip = compoundGrip === undefined ? 1.0 : compoundGrip;
  const capOf = (Fz, nominal, dLatShare) => {
    const half = Fz * 0.5;
    let lo = half - dLatShare;
    if (lo < 0.08 * Fz) lo = 0.08 * Fz;
    const hi = Fz - lo;
    const muOf = (FzW) => P.mu * Math.pow(Math.max(0.25, FzW / nominal), -P.loadSens);
    return (muOf(lo) * lo + muOf(hi) * hi) * grip;
  };
  const nominalF = m * g * cgR / L * 0.5;
  const nominalR = m * g * cgF / L * 0.5;
  const capF = capOf(FzF, nominalF, dLat * P.rollFront);
  const capR = capOf(FzR, nominalR, dLat * (1 - P.rollFront)) * P.rearGrip;
  return { FzF, FzR, capF, capR, downforceN };
}

// Highest cornering speed (m/s) the car can hold for a racing-line curvature kappa (1/m).
function carCornerSpeedLimit(kappa, compoundGrip, wingLevel) {
  let v = 40;
  for (let i = 0; i < 6; i++) {
    const ay = v * v * kappa;
    const caps = carGripLimits(v, 0, ay, compoundGrip, wingLevel, false);
    const aMax = (caps.capF + caps.capR) / 1250;
    v = Math.sqrt(Math.max(1, aMax) / Math.max(1e-5, kappa));
  }
  return v;
}

// Full-braking deceleration (m/s^2) at speed v with the reference setup (soft tyres, wing 8).
function carBrakeDecel(v) {
  const P = CAR_PHYS;
  let a = 15;
  for (let i = 0; i < 5; i++) {
    const caps = carGripLimits(v, -a, 0, 1.08, 8, false);
    const shareF = THREE.MathUtils.clamp(caps.capF / Math.max(1, caps.capF + caps.capR) + P.brakeFrontBias, 0.55, 0.88);
    const bF = Math.min(caps.capF, P.brakeMax * shareF);
    const bR = Math.min(caps.capR, P.brakeMax * (1 - shareF));
    const drag = 0.5 * 1.225 * (0.62 + 8 * 0.036) * v * v;
    a = Math.max(1, (bF + bR - drag - P.rollResist * v) / 1250);
  }
  return a;
}

// --- SURFACES, AIRBORNE MOTION AND SAUSAGE KERBS ---
// Sand (inside of sharp corners, behind the kerb) removes most of the tyre grip.
// A sausage kerb (raised kerb bump on the inside apex) launches the car into the air,
// takes speed away and spins it toward the track.
const SAND_GRIP = 0.36;
const AIR_GRIP = 0.06;
const SAUSAGE_HALF_CAR = 1.0; // car half width used for kerb contact

function sausageEdges(halfW) {
  const edge = halfW + KERB_WIDTH;
  return { inner: edge - 0.20, outer: edge + 0.90 };
}

function isOnSand(sample, latOff) {
  const side = latOff >= 0 ? 1 : -1;
  const sand = side > 0 ? sample.hasSandR : sample.hasSandL;
  if (!sand) return false;
  const halfW = sample.halfW || TRACK_HALF_WIDTH;
  const hasKerb = side > 0 ? sample.hasKerbR : sample.hasKerbL;
  const edge = halfW + (hasKerb ? KERB_WIDTH - 0.10 : -0.15);
  return Math.abs(latOff) > edge;
}

function onSausageKerb(sample, latOff) {
  const side = latOff >= 0 ? 1 : -1;
  const has = side > 0 ? sample.hasSausageR : sample.hasSausageL;
  if (!has) return false;
  const b = sausageEdges(sample.halfW || TRACK_HALF_WIDTH);
  const d = Math.abs(latOff);
  return d + SAUSAGE_HALF_CAR > b.inner && d - SAUSAGE_HALF_CAR < b.outer;
}

// Vertical motion of a car that a sausage kerb launched into the air.
function updateAirborne(c, dt) {
  if (!c.airY && !c.airVY) return;
  c.airVY = (c.airVY || 0) - 22 * dt;
  c.airY = (c.airY || 0) + c.airVY * dt;
  if (c.airY <= 0) {
    c.airY = 0;
    if (c.airVY < -2.4) {
      c.airVY = -c.airVY * 0.26; // short bounce on landing
      c.vx *= 0.93;
      c.vz *= 0.93;
      c.yawRate += (Math.random() - 0.5) * 0.8;
    } else {
      c.airVY = 0;
    }
  }
}

function hitSausageKerb(c, sample, latOff, speedMs, isPlayer) {
  const side = latOff >= 0 ? 1 : -1;
  const sf = THREE.MathUtils.clamp(speedMs / 35, 0.3, 1.4);
  // Launch: the car climbs the bump and leaves the ground.
  c.airVY = Math.max(c.airVY || 0, (1.9 + 2.8 * sf) * (0.8 + Math.random() * 0.4));
  // Speed loss and a push back toward the track.
  const keep = 0.72 + Math.random() * 0.10;
  c.vx *= keep;
  c.vz *= keep;
  const push = (1.8 + 2.2 * sf) * (0.7 + Math.random() * 0.6);
  c.vx -= sample.right.x * side * push;
  c.vz -= sample.right.z * side * push;
  // The raised side lifts first, so the car yaws away from the kerb.
  c.yawRate += side * (1.1 + 1.3 * Math.random()) * (0.6 + 0.5 * sf);
  c.sausageCooldown = 0.9;
  c.sausageHits = (c.sausageHits || 0) + 1;
  const gy = sample.pt.y || 0;
  if (isPlayer) {
    if (damageMode !== 'arcade') {
      c.damageHealth = Math.max(0, c.damageHealth - (5 + 6 * sf));
      c.wingCrumple = Math.min(0.30, (c.wingCrumple || 0) + 0.05);
    }
    playCrashSound(0.35 + 0.25 * sf);
    playKerbHitSound(sf);
    document.body.classList.remove('shake-impact');
    void document.body.offsetWidth;
    document.body.classList.add('shake-impact');
    for (let s = 0; s < 3; s++) spawnFloorSparks(c.x, gy + 0.05, c.z, c.yaw, c.vx, c.vz, 5);
    spawnDamageSmoke(c.x, gy + 0.3, c.z, false);
  } else {
    for (let s = 0; s < 2; s++) spawnFloorSparks(c.x, gy + 0.05, c.z, c.yaw, c.vx, c.vz, 4);
  }
}

function checkSausageKerb(c, sample, latOff, speedMs, dt, isPlayer) {
  c.sausageCooldown = Math.max(0, (c.sausageCooldown || 0) - dt);
  if (c.sausageCooldown > 0) return;
  if (speedMs < 4) return;
  if (!onSausageKerb(sample, latOff)) return;
  hitSausageKerb(c, sample, latOff, speedMs, isPlayer);
}

// Integrates one physics step from throttle/brake/steer/handbrake/DRS/ERS state.
// Runs the engine, the gearbox and the tyre forces. Mutates c.x, c.z, c.yaw, c.vx, c.vz,
// c.yawRate, c.gear and c.rpm. Returns telemetry.
function stepCarDynamics(c, dt) {
  const P = CAR_PHYS;
  const sinY = Math.sin(c.yaw);
  const cosY = Math.cos(c.yaw);
  const speedMs = Math.hypot(c.vx, c.vz);
  const vLong = c.vx * sinY + c.vz * cosY;
  const vLat  = c.vx * cosY - c.vz * sinY;
  const airborne = (c.airY || 0) > 0.03;
  const surfaceGrip = c.surfaceGrip === undefined ? 1.0 : c.surfaceGrip;

  // ---------- Engine and automatic gearbox ----------
  // Gear and rpm follow the driven wheels. The box shifts up near the redline and down when
  // the next lower gear becomes too slow for the corner.
  let ratio = P.ratios[1];
  let shifting = false;
  let rpmNow = c.rpm || P.idleRpm;
  if (c.engineAlive === false) {
    c.gear = 0;
    c.rpm = THREE.MathUtils.lerp(c.rpm || 0, 0, Math.min(1, dt * 6));
    c.shiftTimer = 0;
    c.wheelSpin = 0;
  } else {
    let gear = c.gear;
    if (!gear || gear < 1 || gear > 6) gear = 1;
    const spin = c.wheelSpin || 0;
    const wheelSpeed = Math.abs(vLong) * (1 + spin) + spin * 10;
    const rpmAt = (g) => wheelSpeed / P.wheelR * P.ratios[g] * 60 / (2 * Math.PI);
    c.shiftTimer = Math.max(0, (c.shiftTimer || 0) - dt);
    if (c.shiftTimer <= 0 && !airborne) {
      if (gear < 6 && rpmAt(gear) > P.shiftUpRpm && c.throttle > 0.1 && vLong > 0) {
        gear += 1;
        c.shiftTimer = P.shiftCut;
      } else if (gear > 1 && rpmAt(gear - 1) < P.shiftDownRpm) {
        gear -= 1;
        c.shiftTimer = P.shiftCut * 0.6;
      }
    }
    c.gear = gear;
    ratio = P.ratios[gear];
    shifting = c.shiftTimer > 0;
    rpmNow = THREE.MathUtils.clamp(rpmAt(gear), P.idleRpm, P.redlineRpm);
    c.rpm = THREE.MathUtils.lerp(c.rpm || P.idleRpm, rpmNow, Math.min(1, dt * 14));
  }

  // ---------- Axle loads and peak grip ----------
  const caps = carGripLimits(speedMs, c.axPrev || 0, c.ayPrev || 0, (COMPOUND_GRIP[c.compound] || 1.0) * (c.tyreGripScale || 1.0), c.wingLevel, c.drsActive, c.suspStiffness);
  c.downforceN = caps.downforceN;
  const tyreMult = surfaceGrip * (airborne ? AIR_GRIP : 1.0);
  const capF = caps.capF * tyreMult;
  const capR = caps.capR * tyreMult;

  // ---------- Tyre slip angles: lateral demand comes first ----------
  const denom = Math.max(Math.abs(vLong), 2.5);
  const slipAngleF = Math.atan2(vLat + c.cgFront * c.yawRate, denom) - c.steerAngle;
  const slipAngleR = Math.atan2(vLat - c.cgRear  * c.yawRate, denom);
  const shapeF = Math.sin(1.3 * Math.atan(9.5 * slipAngleF));
  const shapeR = Math.sin(1.3 * Math.atan(9.8 * slipAngleR));
  const latCapR = capR * (c.handbrake ? P.handbrakeRearLat : 1.0);
  // Tyres make no lateral force at a standstill: steering a stopped car must not
  // push it sideways (this is what caused the tank turn at low speed).
  const latSpeedScale = THREE.MathUtils.clamp(speedMs / 4.0, 0, 1);
  const fLatFd = -shapeF * capF * latSpeedScale;
  const fLatRd = -shapeR * latCapR * latSpeedScale;

  // ---------- Drive force at the rear axle: engine torque + ERS torque through the gears ----------
  const basePower = (c.engineAlive === false) ? 0 : (0.35 + 0.65 * ((c.damageHealth === undefined ? 100 : c.damageHealth) / 100));
  let engineT = 0;
  if (c.engineAlive !== false && c.throttle > 0.02) {
    engineT = engineTorqueAt(c.rpm) * c.throttle * basePower;
    if (shifting) engineT *= 0.35;                                    // torque cut during the shift
    if (c.rpm > P.redlineRpm - 80) engineT *= 0.2;                    // rev limiter
  }
  const ersT = (c.ersActive && c.throttle > 0.1 && c.ersBattery > 0) ? P.ersTorque : 0;
  const driveReq = airborne ? 0 : (engineT + ersT) * ratio * P.driveEff / P.wheelR;
  // Engine braking with the throttle closed
  let engBrake = 0;
  if (c.engineAlive !== false && c.throttle < 0.05 && Math.abs(vLong) > 1 && !airborne) {
    engBrake = Math.sign(vLong) * Math.min(400, engineTorqueAt(Math.max(P.idleRpm, c.rpm)) * 0.06 * ratio * P.driveEff / P.wheelR);
  }

  // ---------- Brakes: split between the axles by their grip, slightly front biased ----------
  const brakeDir = (!airborne && Math.abs(vLong) > 0.3) ? -Math.sign(vLong) : 0;
  const brakeBias = (c.brakeBias !== undefined) ? c.brakeBias : P.brakeFrontBias;
  const shareF = THREE.MathUtils.clamp(capF / Math.max(1, capF + capR) + brakeBias, 0.55, 0.88);
  const brakeReqF = c.brake * P.brakeMax * shareF * brakeDir;
  let brakeReqR = c.brake * P.brakeMax * (1 - shareF) * brakeDir;
  if (c.handbrake && !airborne) brakeReqR += capR * 0.75 * (brakeDir || -Math.sign(vLong || 1));

  // ---------- Grip is shared: cornering takes its part first, brake and drive get the rest ----------
  const latAvailF = Math.sqrt(Math.max(0, capF * capF - fLatFd * fLatFd));
  const latAvailR = Math.sqrt(Math.max(0, capR * capR - fLatRd * fLatRd));

  // Brakes are ABS-limited: they never lock the wheels, so steering grip stays.
  let fLongF, fLatF = fLatFd, lockupF = false;
  fLongF = Math.max(-latAvailF, Math.min(latAvailF, brakeReqF));

  let fLongR, fLatR = fLatRd, lockupR = false, wheelSpinNow = false;
  let driveForce = driveReq;
  if (driveReq > latAvailR + 1 && driveReq > 400 && !airborne) {
    wheelSpinNow = true;                           // power wheelspin: drive is clipped at the grip left
    driveForce = latAvailR * 0.97;
  }
  // Drive and brake share the rear grip; clamp the sum so the rear cannot be over-braked.
  const rearLongReq = driveForce + brakeReqR;
  fLongR = Math.max(-latAvailR, Math.min(latAvailR, rearLongReq));
  // Wheelspin amount for rpm and sound (the rear wheels turn faster than the car).
  const spinExcess = wheelSpinNow ? driveReq / Math.max(1, latAvailR) : 0;
  const spinTarget = wheelSpinNow ? Math.min(0.55, 0.1 + 0.3 * (spinExcess - 1)) : 0;
  c.wheelSpin = (c.wheelSpin || 0) + (spinTarget - (c.wheelSpin || 0)) * Math.min(1, dt * 5);

  // ---------- Sum of forces ----------
  const drsDragMultiplier = c.drsActive ? 0.45 : 1.0;
  const draftFactor = c.draftFactor === undefined ? 1.0 : c.draftFactor;
  const dragForce = 0.5 * 1.225 * (0.62 + c.wingLevel * 0.036) * drsDragMultiplier * draftFactor * vLong * Math.abs(vLong);
  const totalLongForce = fLongF + fLongR - engBrake - dragForce - vLong * P.rollResist;
  const totalLatForce  = fLatF * Math.cos(c.steerAngle) + fLatR;

  const ackermannYawRate = (vLong / c.wheelbase) * Math.tan(c.steerAngle);
  const dynamicYawAccel  = (c.cgFront * fLatF - c.cgRear * fLatR - c.yawRate * 3600) / c.inertia;
  const speedBlend = THREE.MathUtils.clamp((speedMs - 3.0) / 14.0, 0, 1);
  if (airborne) {
    c.yawRate += dynamicYawAccel * dt; // no tyre yaw while the car is in the air
  } else {
    c.yawRate = THREE.MathUtils.lerp(ackermannYawRate, c.yawRate + dynamicYawAccel * dt, speedBlend);
  }

  const axWorld = (totalLongForce * sinY + totalLatForce * cosY) / c.mass;
  const azWorld = (totalLongForce * cosY - totalLatForce * sinY) / c.mass;
  c.vx += axWorld * dt;
  c.vz += azWorld * dt;

  if (speedMs > 0.2 && speedMs < 12.0 && !c.handbrake && Math.abs(c.steerAngle) < 0.2) {
    const align = (1.0 - speedMs / 12.0) * 3.0 * dt;
    const forwardSign = vLong >= -0.1 ? 1 : -1;
    c.vx = THREE.MathUtils.lerp(c.vx, Math.sin(c.yaw) * speedMs * forwardSign, align);
    c.vz = THREE.MathUtils.lerp(c.vz, Math.cos(c.yaw) * speedMs * forwardSign, align);
  }
  // Brakes bring the car to a clean stop instead of creeping.
  if (Math.abs(vLong) < 0.4 && c.brake > 0.05 && c.throttle < 0.05) {
    c.vx *= 0.85;
    c.vz *= 0.85;
  }

  c.x += c.vx * dt;
  c.z += c.vz * dt;
  c.yaw += c.yawRate * dt;

  // Store the accelerations for the load transfer of the next step.
  const vLongNew = c.vx * sinY + c.vz * cosY;
  const axNow = THREE.MathUtils.clamp((vLongNew - vLong) / Math.max(dt, 1e-4), -45, 25);
  const ayNow = THREE.MathUtils.clamp(vLong * c.yawRate, -60, 60);
  const kAcc = Math.min(1, dt * 9);
  c.axPrev = (c.axPrev || 0) + (axNow - (c.axPrev || 0)) * kAcc;
  c.ayPrev = (c.ayPrev || 0) + (ayNow - (c.ayPrev || 0)) * kAcc;
  c.lockupF = lockupF;
  c.lockupR = lockupR;

  return { speedMs, vLong, vLat, slipAngleF, slipAngleR, downforceN: caps.downforceN, lockupF, lockupR, wheelSpin: wheelSpinNow };
}

function stepPlayerPhysics(dt) {
  const wantThrottle = Math.max((keys['KeyW'] || keys['ArrowUp'] || touchState.gas) ? 1 : 0, wheelState.throttle);
  const wantBrake    = Math.max((keys['KeyS'] || keys['ArrowDown'] || touchState.brake) ? 1 : 0, wheelState.brake);
  let steerInput = -wheelState.steer;
  if (keys['KeyA'] || keys['ArrowLeft'] || touchState.left) steerInput += 1;
  if (keys['KeyD'] || keys['ArrowRight'] || touchState.right) steerInput -= 1;
  steerInput = THREE.MathUtils.clamp(steerInput, -1, 1);

  const trailModulation = 1.0 - (Math.abs(steerInput) * 0.42 * car.trailBrakeAssist);
  const targetBrake = wantBrake * trailModulation;

  car.throttle = THREE.MathUtils.lerp(car.throttle, wantThrottle, dt * 14);
  car.brake    = THREE.MathUtils.lerp(car.brake, targetBrake, dt * 16);
  car.handbrake = !!(keys['Space'] || touchState.handbrake || wheelState.handbrake);

  const speedMs = Math.hypot(car.vx, car.vz);
  const sinY = Math.sin(car.yaw);
  const cosY = Math.cos(car.yaw);

  const vLong = car.vx * sinY + car.vz * cosY;
  const vLat  = car.vx * cosY - car.vz * sinY;

  const nearest = findNearestTrackSample(car.x, car.z, car.lastTrackIdx);
  car.progressT = nearest.sample.t;
  
  const drsCheck = evaluateDrsEligibility(car.progressT, speedMs);
  car.drsAvailable = drsCheck.eligible;
  if (!car.drsAvailable || wantBrake > 0.05) car.drsActive = false;

  if (car.brake > 0.08) {
    const harvestAmount = car.brake * (speedMs / 45) * car.ersHarvestRate * dt;
    car.ersBattery = Math.min(100, car.ersBattery + harvestAmount);
  }
  if (car.ersActive) {
    if (car.throttle > 0.1 && car.ersBattery > 0.5) {
      car.ersBattery = Math.max(0, car.ersBattery - car.ersDeployRate * dt);
    } else if (car.ersBattery <= 0.5) {
      car.ersActive = false;
    }
  }

  const maxSteerRad = THREE.MathUtils.lerp(0.66, 0.22, THREE.MathUtils.clamp(speedMs / 65, 0, 1)) * car.steerLockScale;
  car.steerAngle = THREE.MathUtils.lerp(car.steerAngle, steerInput * maxSteerRad, dt * 14);

  // Gear and rpm now come from the engine and gearbox inside stepCarDynamics(car, dt).

  // Off-track (runoff or sand) removes tyre grip, so the car keeps moving but
  // steers, brakes and accelerates badly. Sand is the worst.
  const relPre = new THREE.Vector3(car.x - nearest.sample.pt.x, 0, car.z - nearest.sample.pt.z);
  const latPre = relPre.dot(nearest.sample.right);
  const halfWPre = nearest.sample.halfW || TRACK_HALF_WIDTH;
  const offTrackPre = Math.abs(latPre) > halfWPre + KERB_WIDTH + 0.3;
  car.surfaceGrip = isOnSand(nearest.sample, latPre) ? SAND_GRIP : (offTrackPre ? 0.45 : 1.0);

  // Slipstream drafting: less drag when close behind another car.
  let draft = 1.0;
  for (const o of [car, ...aiCars]) {
    if (o === car) continue;
    const dx = o.x - car.x, dz = o.z - car.z;
    const dist = Math.hypot(dx, dz);
    if (dist < 22 && dist > 0.5) {
      const fwd = new THREE.Vector3(Math.sin(car.yaw), 0, Math.cos(car.yaw));
      if (new THREE.Vector3(dx, 0, dz).dot(fwd) > 0) draft = Math.min(draft, 0.72);
    }
  }
  car.draftFactor = draft;

  // Player and AI share the exact same vehicle dynamics model.
  const dyn = stepCarDynamics(car, dt);
  const slipAngleF = dyn.slipAngleF;
  const slipAngleR = dyn.slipAngleR;
  updateTyreTemps(car, dyn, dt, speedMs);
  car.y = THREE.MathUtils.lerp(car.y || 0, nearest.sample.pt.y, 1 - Math.exp(-18 * dt));
  const wasAirborne = (car.airY || 0) > 0.05;
  updateAirborne(car, dt);
  if (wasAirborne && car.airY === 0) playLandSound();

  const rel = new THREE.Vector3(car.x - nearest.sample.pt.x, 0, car.z - nearest.sample.pt.z);
  const latOff = rel.dot(nearest.sample.right);
  const halfWPlayer = nearest.sample.halfW || TRACK_HALF_WIDTH;
  const wallOffPlayer = nearest.sample.wallOff || WALL_OFFSET;
  const maxWall = wallOffPlayer - 1.4;

  // Sausage kerb on the inside apex: launch the car into the air and spin it.
  checkSausageKerb(car, nearest.sample, latOff, Math.hypot(car.vx, car.vz), dt, true);

  const isOffTrack = Math.abs(latOff) > (halfWPlayer + KERB_WIDTH + 0.3);
  const inKerbBand = Math.abs(latOff) >= (halfWPlayer - 0.3) && Math.abs(latOff) <= (halfWPlayer + KERB_WIDTH + 0.25);
  const isOnActualKerb = inKerbBand && ((latOff < 0 && nearest.sample.hasKerbL) || (latOff > 0 && nearest.sample.hasKerbR));
  car.onKerb = isOnActualKerb;
  const isCompressionDip = (nearest.sample.yCompression || 0) > 0.020 && speedMs > 44;
  const isHighSpeedBump = speedMs > 69 && (nearest.index % 43 < 2);

  // Player Bottoming Out Sparks: only on actual kerb strikes, elevation compression dips, or high-speed tarmac bumps
  if ((isOnActualKerb && speedMs > 36) || isCompressionDip || isHighSpeedBump) {
    if (Math.random() < 0.30) {
      spawnFloorSparks(car.x, nearest.sample.pt.y, car.z, car.yaw, car.vx, car.vz, 4);
    }
  }

  // Off-track no longer stops the car; the low grip makes it hard to control.
  if (isOffTrack && Math.abs(latOff) <= maxWall) {
    if (speedMs > 10 && Math.random() < 0.12) {
      spawnDamageSmoke(car.x, 0.2, car.z, false);
    }
  }

  if (Math.abs(latOff) > maxWall) {
    const safe = nearest.sample.pt.clone().addScaledVector(nearest.sample.right, Math.sign(latOff) * (maxWall - 0.1));
    car.x = safe.x;
    car.z = safe.z;
    const norm = nearest.sample.right.clone().multiplyScalar(Math.sign(latOff));
    const vVec = new THREE.Vector3(car.vx, 0, car.vz);
    const outSpd = vVec.dot(norm);

    if (outSpd > 0) {
      const normalImpactKmh = Math.abs(outSpd) * 3.6;
      const totalSpeedKmh = Math.hypot(car.vx, car.vz) * 3.6;

      if (normalImpactKmh > 36) {
        playCrashSound(Math.min(1.0, normalImpactKmh / 90));
        spawnFloorSparks(car.x, nearest.sample.pt.y, car.z, car.yaw, car.vx, car.vz, Math.min(14, Math.round(4 + normalImpactKmh / 9)));

        const flashEl = document.getElementById('crashOverlay');
        if (flashEl) {
          flashEl.className = 'pointer-events-none fixed inset-0 bg-red-600/35 z-40 transition-colors duration-150';
          setTimeout(() => {
            flashEl.className = 'pointer-events-none fixed inset-0 bg-red-600/0 z-40 transition-colors duration-300';
          }, 120);
        }

        document.body.classList.remove('shake-impact');
        void document.body.offsetWidth;
        document.body.classList.add('shake-impact');

        // Arcade damage mode: hits still slow the car and shake the screen, but do no damage.
        if (damageMode !== 'arcade') {
          const damageLoss = Math.min(65, normalImpactKmh * 0.75);
          car.damageHealth = Math.max(0, car.damageHealth - damageLoss);

          car.frontCrumple = Math.min(0.40, car.frontCrumple + 0.12);
          car.wingCrumple  = Math.min(0.30, car.wingCrumple + 0.08);

          // No smoke on crash: it eats FPS. Sparks only.

          if (car.damageHealth <= 0 || (normalImpactKmh > 65 && Math.random() < 0.90)) {
            car.engineAlive = false;
            car.engineStalled = true;
            car.damageHealth = 0;
            const banner = document.getElementById('engineStallBanner');
            if (banner) banner.classList.remove('hidden');

            playEngineStallSound();
          }
        }
      } else if (totalSpeedKmh > 20) {
        if (damageMode !== 'arcade') {
          car.damageHealth = Math.max(5, car.damageHealth - 1.2 * dt * 30);
        }
        playCrashSound(0.08);
      }

      vVec.addScaledVector(norm, -outSpd * 1.15);
      car.vx = vVec.x * 0.88;
      car.vz = vVec.z * 0.88;
    }
  }

  if (nearest.index > 500 && nearest.index < 620) car.passedHalfway = true;
  const playerCrossedLine = car.lastTrackIdx > 920 && nearest.index < 80;
  const nowMs = performance.now();

  // Sector splits: S1 at one third of the lap, S2 at two thirds.
  if (car.crossedStart && !playerCrossedLine) {
    if (!car.sector1Done && car.lastTrackIdx < SECTOR1_IDX && nearest.index >= SECTOR1_IDX) {
      car.sector1Done = true;
      car.sector1Ms = nowMs - car.lapStartTime;
    } else if (car.sector1Done && !car.sector2Done && car.lastTrackIdx < SECTOR2_IDX && nearest.index >= SECTOR2_IDX) {
      car.sector2Done = true;
      car.sector2Ms = nowMs - car.lapStartTime;
    }
  }

  if (playerCrossedLine && car.passedHalfway) {
    const lapTime = nowMs - car.lapStartTime;
    const prevBestMs = car.bestLapMs;
    car.lastLapMs = lapTime;
    const isSessionBest = !prevBestMs || lapTime < prevBestMs;
    if (isSessionBest) car.bestLapMs = lapTime;
    // Keep the new best lap as the reference for the live delta trace and the ghost car.
    if (isSessionBest && car.lapTrace) {
      car.bestTrace = car.lapTrace.slice();
      if (car.lapPath) car.bestPath = car.lapPath.slice();
    }
    const splits = (typeof car.sector1Ms === 'number' && typeof car.sector2Ms === 'number' && lapTime > car.sector2Ms)
      ? [car.sector1Ms, car.sector2Ms - car.sector1Ms, lapTime - car.sector2Ms]
      : null;
    const deltaToPrevBest = (typeof prevBestMs === 'number' && lapTime > 5000) ? lapTime - prevBestMs : null;
    // A real lap takes more than 5 seconds. This blocks reset and teleport glitches.
    if (lapTime > 5000) {
      const record = saveLapRecord(currentCircuitKey, lapTime);
      // Sector marks: purple for a new circuit sector record, green for a new session best.
      let sectorMarks = null;
      if (splits) {
        if (!car.bestSectorsMs) car.bestSectorsMs = [null, null, null];
        sectorMarks = updateSectorRecords(currentCircuitKey, splits, car.bestSectorsMs).marks;
      }
      if (record.isNew) {
        saveTrackGhost(currentCircuitKey, lapTime, car.lapTrace, car.lapPath);
        showLapToast('NEW TRACK RECORD', lapTime, 'record', splits, deltaToPrevBest, sectorMarks);
        playBeep(1040, 0.12, 0.12, 'triangle');
        setTimeout(() => playBeep(1320, 0.2, 0.12, 'triangle'), 120);
        updateTrackRecordNote();
      } else if (isSessionBest) {
        showLapToast('PERSONAL BEST', lapTime, 'best', splits, deltaToPrevBest, sectorMarks);
        playBeep(880, 0.1, 0.09, 'triangle');
      } else {
        showLapToast('LAP COMPLETE', lapTime, 'plain', splits, deltaToPrevBest, sectorMarks);
      }
    }
    car.lapStartTime = nowMs;
    car.passedHalfway = false;
    car.laps += 1;
    resetLapTiming();

    if (sessionType === 'hotlap') {
      // Hotlap: no lap limit and no finish. Show the lap number you are on.
      document.getElementById('lapCountDisplay').textContent = `${car.laps}`;
    } else if (car.laps > targetRaceLaps) {
      triggerChequeredFlag();
    } else {
      document.getElementById('lapCountDisplay').textContent = `${car.laps} / ${targetRaceLaps}`;
      if (car.laps === targetRaceLaps) {
        setTimeout(() => showRaceNotice('FINAL LAP · PUSH NOW', 'record'), 3400);
      }
    }
  } else if (playerCrossedLine) {
    // Timed laps start at the line, not on the grid.
    car.lapStartTime = nowMs;
  }
  if (playerCrossedLine) {
    if (!car.crossedStart) resetLapTiming();
    car.crossedStart = true;
  } else if (car.crossedStart && car.lapTrace) {
    // Record the time at this point of the lap for the live delta.
    const b = Math.min(LAP_TRACE_BUCKETS - 1, Math.floor((nearest.index / TRACK_SAMPLES) * LAP_TRACE_BUCKETS));
    if (car.lapTrace[b] === undefined) {
      car.lapTrace[b] = nowMs - car.lapStartTime;
      if (car.lapPath) car.lapPath[b] = { x: car.x, y: car.y || 0, z: car.z, yaw: car.yaw };
    }
  }
  car.lastTrackIdx = nearest.index;

  const slipMagF = Math.min(1, Math.abs(slipAngleF) * 2.8 + (car.brake * 0.35));
  const slipMagR = Math.min(1, Math.abs(slipAngleR) * 2.8 + (car.handbrake * 0.7));
  car.tires[0].slip = slipMagF; car.tires[1].slip = slipMagF;
  car.tires[2].slip = slipMagR; car.tires[3].slip = slipMagR;

}

// --- 7. RENDERING, MINIMAP & HUD UPDATES ---
const gCanvas = document.getElementById('gForceCanvas');
const gCtx = gCanvas ? gCanvas.getContext('2d') : null;
const mapCanvas = document.getElementById('minimapCanvas');
const mapCtx = mapCanvas.getContext('2d');

function drawMinimap() {
  mapCtx.clearRect(0, 0, 105, 88);
  const spanX = Math.max(1, maxX - minX);
  const spanZ = Math.max(1, maxZ - minZ);
  const scale = Math.min(92 / spanX, 76 / spanZ);
  const ox = (105 - spanX * scale) * 0.5;
  const oz = (88  - spanZ * scale) * 0.5;
  const mapX = (wx) => ox + (wx - minX) * scale;
  const mapZ = (wz) => oz + (wz - minZ) * scale;

  // Track: dark casing first, then the grey road line on top.
  mapCtx.lineJoin = 'round';
  mapCtx.lineCap = 'round';
  mapCtx.beginPath();
  for (let i = 0; i < TRACK_SAMPLES; i += 10) {
    const p = trackSamples[i].pt;
    if (i === 0) mapCtx.moveTo(mapX(p.x), mapZ(p.z));
    else mapCtx.lineTo(mapX(p.x), mapZ(p.z));
  }
  mapCtx.closePath();
  mapCtx.strokeStyle = 'rgba(2, 6, 23, 0.85)';
  mapCtx.lineWidth = 4.4;
  mapCtx.stroke();
  mapCtx.strokeStyle = '#94a3b8';
  mapCtx.lineWidth = 1.9;
  mapCtx.stroke();

  // DRS zones in green.
  (CIRCUITS[currentCircuitKey].drsZones || []).forEach(z => {
    const from = Math.floor(z.start * TRACK_SAMPLES);
    const endIdx = Math.floor(z.end * TRACK_SAMPLES);
    const to = endIdx > from ? endIdx : endIdx + TRACK_SAMPLES;
    mapCtx.strokeStyle = '#22c55e';
    mapCtx.lineWidth = 2.2;
    mapCtx.beginPath();
    for (let i = from; i <= to; i += 8) {
      const p = trackSamples[i % TRACK_SAMPLES].pt;
      if (i === from) mapCtx.moveTo(mapX(p.x), mapZ(p.z));
      else mapCtx.lineTo(mapX(p.x), mapZ(p.z));
    }
    mapCtx.stroke();
  });

  // Start / finish line across the track.
  const s0 = trackSamples[0];
  const sx = mapX(s0.pt.x), sy = mapZ(s0.pt.z);
  const rl = Math.hypot(s0.right.x, s0.right.z) || 1;
  mapCtx.strokeStyle = '#f8fafc';
  mapCtx.lineWidth = 2;
  mapCtx.beginPath();
  mapCtx.moveTo(sx - (s0.right.x / rl) * 4, sy - (s0.right.z / rl) * 4);
  mapCtx.lineTo(sx + (s0.right.x / rl) * 4, sy + (s0.right.z / rl) * 4);
  mapCtx.stroke();

  // AI cars: cyan dots with a dark rim so they read on any background.
  aiCars.forEach(ai => {
    const ax = mapX(ai.x), ay = mapZ(ai.z);
    mapCtx.fillStyle = 'rgba(2, 6, 23, 0.85)';
    mapCtx.beginPath();
    mapCtx.arc(ax, ay, 3.5, 0, Math.PI * 2);
    mapCtx.fill();
    mapCtx.fillStyle = '#38bdf8';
    mapCtx.beginPath();
    mapCtx.arc(ax, ay, 2.3, 0, Math.PI * 2);
    mapCtx.fill();
  });

  // Player: amber arrow that turns with the car heading.
  const px = mapX(car.x), py = mapZ(car.z);
  const heading = Math.atan2(Math.cos(car.yaw), Math.sin(car.yaw));
  mapCtx.save();
  mapCtx.translate(px, py);
  mapCtx.rotate(heading);
  mapCtx.fillStyle = 'rgba(2, 6, 23, 0.9)';
  mapCtx.beginPath();
  mapCtx.arc(0, 0, 5.2, 0, Math.PI * 2);
  mapCtx.fill();
  mapCtx.fillStyle = '#f59e0b';
  mapCtx.beginPath();
  mapCtx.moveTo(5.4, 0);
  mapCtx.lineTo(-3.4, -3.2);
  mapCtx.lineTo(-1.4, 0);
  mapCtx.lineTo(-3.4, 3.2);
  mapCtx.closePath();
  mapCtx.fill();
  mapCtx.restore();
}

function updateVisualsAndHUD(dt) {
  updateAudio(dt);
  playerVisual.root.position.set(car.x, (car.y || 0) + (car.airY || 0), car.z);
  playerVisual.root.rotation.y = car.yaw;
  setBrakeLight(playerVisual.brakeLightMat, car.brake > 0.05);

  const targetFlapAngle = car.drsActive ? (playerVisual.flapDrs ?? 0.02) : (playerVisual.flapNeutral ?? 0.24);
  playerVisual.rearWingFlap.rotation.x = THREE.MathUtils.lerp(playerVisual.rearWingFlap.rotation.x, targetFlapAngle, dt * 14);

  const thrEl = document.getElementById('throttleBar');
  const brkEl = document.getElementById('brakeBar');
  if (thrEl) thrEl.style.height = `${Math.min(100, Math.round(car.throttle * 100))}%`;
  if (brkEl) brkEl.style.height = `${Math.min(100, Math.round(car.brake * 100))}%`;

  playerVisual.mainHull.position.z = (playerVisual.hullBasePos ? playerVisual.hullBasePos.z : 0) - car.frontCrumple * 0.4;
  playerVisual.splitter.position.z = (playerVisual.splitterBasePos ? playerVisual.splitterBasePos.z : 2.24) - car.frontCrumple * 0.6;

  // Damaged cars no longer emit smoke (FPS saver).

  const vLong = car.vx * Math.sin(car.yaw) + car.vz * Math.cos(car.yaw);
  car.wheelSpinRot += (vLong / 0.35) * dt;
  playerVisual.wheels.forEach((w, idx) => {
    if (idx < 2) w.steerPivot.rotation.y = (w.baseYaw || 0) + car.steerAngle;
    w.rollMesh.rotation.x = (w.spinSign || 1) * car.wheelSpinRot;
  });

  updateSkidMarks(dt);
  updateGhostCar();
  updateDrivingParticles(dt);
  updateExhaustFX();

  const forward = new THREE.Vector3(Math.sin(car.yaw), 0, Math.cos(car.yaw));
  const speedN = THREE.MathUtils.clamp(Math.hypot(car.vx, car.vz) / 82, 0, 1);
  // FOV opens up with speed and with DRS, so fast sections feel faster.
  const baseFov = cameraMode === 0 ? 58 : (cameraMode === 1 ? 64 : 62);
  const targetFOV = baseFov + speedN * (cameraMode === 0 ? 8 : 5) + (car.drsActive ? 5 : 0);
  camera.fov = THREE.MathUtils.lerp(camera.fov, targetFOV, dt * 5);
  camera.updateProjectionMatrix();

  // Light vibration: a little at high speed, more on kerbs, grass and gravel.
  const nowSec = performance.now() * 0.001;
  const rough = car.surfaceGrip < 0.99;
  let shake = (speedN > 0.3 ? (speedN - 0.3) * 0.045 : 0);
  if (rough) shake += Math.min(1, speedN * 2.2) * 0.07;
  if (car.onKerb) shake += Math.min(1, speedN * 2.2) * 0.05;
  const shakeX = Math.sin(nowSec * 37.1) * shake;
  const shakeY = Math.sin(nowSec * 43.7) * shake * 0.7;
  const shakeZ = Math.cos(nowSec * 31.3) * shake;

  const cy = (car.y || 0) + (car.airY || 0);
  if (cameraMode === 0) {
    const targetCam = new THREE.Vector3(car.x + shakeX, cy + 2.6 + shakeY, car.z + shakeZ).addScaledVector(forward, -6.5);
    camera.position.lerp(targetCam, 1 - Math.exp(-12 * dt));
    camera.lookAt(new THREE.Vector3(car.x, cy + 0.9, car.z).addScaledVector(forward, 6.0));
  } else if (cameraMode === 1) {
    camera.position.copy(new THREE.Vector3(car.x + shakeX * 0.6, cy + 1.15 + shakeY * 0.6, car.z + shakeZ * 0.6).addScaledVector(forward, 0.4));
    camera.lookAt(new THREE.Vector3(car.x, cy + 0.95, car.z).addScaledVector(forward, 16.0));
  } else {
    // Hood camera: low view over the nose of the car.
    camera.position.copy(new THREE.Vector3(car.x + shakeX * 0.8, cy + 0.95 + shakeY * 0.8, car.z + shakeZ * 0.8).addScaledVector(forward, 1.5));
    camera.lookAt(new THREE.Vector3(car.x, cy + 0.85, car.z).addScaledVector(forward, 18.0));
  }

  const drsBadge = document.getElementById('drsBadge');
  const drsGapText = document.getElementById('drsGapText');
  const aeroText = document.getElementById('aeroDragText');

  if (car.drsGapSec !== null && car.drsGapSec !== Infinity) {
    const gapDisplay = car.drsGapSec.toFixed(3);
    if (car.drsGapSec <= 1.000) {
      drsGapText.textContent = '+' + gapDisplay + 's · within 1.0s';
      drsGapText.className = 'ok';
    } else {
      drsGapText.textContent = '+' + gapDisplay + 's · over 1.0s';
      drsGapText.className = 'no';
    }
  } else {
    drsGapText.textContent = 'NO CAR AHEAD';
    drsGapText.className = 'idle';
  }

  if (car.drsActive) {
    drsBadge.textContent = 'DRS OPEN · -55% DRAG';
    drsBadge.className = 'open';
    aeroText.textContent = 'DRS + MOMENTUM SURGE';
    aeroText.className = 'aero-tag drs';
  } else if (car.drsAvailable) {
    drsBadge.textContent = 'DRS READY';
    drsBadge.className = 'ready';
    aeroText.textContent = 'DRS ZONE ELIGIBLE';
    aeroText.className = 'aero-tag on';
  } else {
    const inZoneAny = CIRCUITS[currentCircuitKey].drsZones.some(z => (z.start > z.end) ? (car.progressT >= z.start || car.progressT <= z.end) : (car.progressT >= z.start && car.progressT <= z.end));
    if (inZoneAny) {
      drsBadge.textContent = 'DRS DENIED';
      drsBadge.className = 'deny';
    } else {
      drsBadge.textContent = 'DRS LOCKED';
      drsBadge.className = 'lock';
    }
    aeroText.textContent = car.ersActive ? 'ERS HYBRID ACTIVE' : 'AERO · FULL WING';
    aeroText.className = car.ersActive ? 'aero-tag ers' : 'aero-tag';
  }

  const ersFill = document.getElementById('ersBatteryFill');
  const ersStatus = document.getElementById('ersStatusText');
  const ersMode = document.getElementById('ersModeText');
  if (ersFill && ersStatus) {
    ersFill.style.width = Math.floor(car.ersBattery) + '%';
    if (car.ersActive) {
      ersStatus.textContent = Math.floor(car.ersBattery) + '% DEPLOYING';
      ersStatus.className = 'deploy';
      ersMode.textContent = 'BOOST ENGAGED (+160 BHP)';
      ersMode.className = 'deploy';
    } else if (car.brake > 0.08) {
      ersStatus.textContent = Math.floor(car.ersBattery) + '% RECHARGING';
      ersStatus.className = 'charge';
      ersMode.textContent = 'HARVESTING BRAKE ENERGY';
      ersMode.className = 'charge';
    } else {
      ersStatus.textContent = Math.floor(car.ersBattery) + '% READY';
      ersStatus.className = car.ersBattery > 20 ? 'ready' : 'low';
      ersMode.textContent = 'READY (PRESS B / E)';
      ersMode.className = 'idle';
    }
  }

  const speedKmh = Math.round(Math.hypot(car.vx, car.vz) * 3.6);
  if (speedKmh > (car.topSpeedKmh || 0)) car.topSpeedKmh = speedKmh;
  document.getElementById('speedDisplay').textContent = speedKmh;

  // Wrong-way warning: the car moves against the track direction for a moment.
  const wwEl = document.getElementById('wrongWayBanner');
  if (wwEl) {
    const wwSample = trackSamples[Math.min(TRACK_SAMPLES - 1, Math.max(0, car.lastTrackIdx || 0))];
    const along = wwSample ? (car.vx * wwSample.tan.x + car.vz * wwSample.tan.z) : 0;
    const against = !isMenuOpen && !isRaceFinished && raceStartState === 'none' && !isPitFreezing && Math.hypot(car.vx, car.vz) > 4 && along < -3;
    car.wrongWayTimer = against ? (car.wrongWayTimer || 0) + dt : 0;
    wwEl.classList.toggle('hidden', !(car.wrongWayTimer > 0.8));
  }
  const gearEl = document.getElementById('gearDisplay');
  gearEl.textContent = car.engineAlive ? car.gear : 'OFF';
  document.getElementById('rpmText').textContent = car.engineAlive ? `${Math.round(car.rpm)} RPM` : 'ENGINE STALLED';
  document.getElementById('rpmBar').style.width = car.engineAlive ? `${Math.min(100, (car.rpm / car.redlineRpm) * 100)}%` : '0%';
  // Shift lights: amber glow near the redline, red flash on the limiter.
  const rpmStrip = document.getElementById('rpmStrip');
  if (rpmStrip) {
    const onThrottle = car.engineAlive && car.throttle > 0.2;
    rpmStrip.classList.toggle('near-red', onThrottle && car.rpm > car.redlineRpm - 900 && car.rpm < car.redlineRpm - 60);
    rpmStrip.classList.toggle('limiter', onThrottle && car.rpm >= car.redlineRpm - 60);
  }
  gearEl.classList.toggle('redline', car.engineAlive && car.throttle > 0.2 && car.rpm > car.redlineRpm - 450);

  const damageFill = document.getElementById('damageHealthFill');
  const damageStatus = document.getElementById('carDamageStatus');
  if (damageFill && damageStatus) {
    damageFill.style.width = `${car.damageHealth}%`;
    if (damageMode === 'arcade' && car.engineAlive) {
      damageStatus.textContent = 'ARCADE · NO DAMAGE';
      damageStatus.className = 'ok';
      damageFill.className = 'fill-ok';
    } else if (!car.engineAlive) {
      damageStatus.textContent = '0% · ENGINE DEAD';
      damageStatus.className = 'dead';
      damageFill.className = 'fill-dead';
    } else if (car.damageHealth < 40) {
      damageStatus.textContent = `${Math.round(car.damageHealth)}% · CRITICAL`;
      damageStatus.className = 'bad';
      damageFill.className = 'fill-bad';
    } else if (car.damageHealth < 75) {
      damageStatus.textContent = `${Math.round(car.damageHealth)}% · DAMAGED`;
      damageStatus.className = 'warn';
      damageFill.className = 'fill-warn';
    } else {
      damageStatus.textContent = `${Math.round(car.damageHealth)}% HEALTH`;
      damageStatus.className = 'ok';
      damageFill.className = 'fill-ok';
    }
  }

  // The clock stays at zero during the start lights and until the first line crossing in hotlap.
  const hotlapWaiting = (sessionType === 'hotlap' && !car.crossedStart);
  const curMs = (raceStartState === 'grid' || hotlapWaiting) ? 0 : performance.now() - car.lapStartTime;
  const m = Math.floor(curMs / 60000);
  const s = Math.floor((curMs % 60000) / 1000);
  const mil = Math.floor(curMs % 1000);
  document.getElementById('currentLapTime').textContent = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}.${String(mil).padStart(3, '0')}`;
  const lastLapEl = document.getElementById('lastLapTime');
  if (lastLapEl && car.lastLapMs) {
    const lm = Math.floor(car.lastLapMs / 60000);
    const ls = Math.floor((car.lastLapMs % 60000) / 1000);
    const lmil = Math.floor(car.lastLapMs % 1000);
    lastLapEl.textContent = `${String(lm).padStart(2, '0')}:${String(ls).padStart(2, '0')}.${String(lmil).padStart(3, '0')}`;
  }
  if (car.bestLapMs) {
    const bm = Math.floor(car.bestLapMs / 60000);
    const bs = Math.floor((car.bestLapMs % 60000) / 1000);
    const bmil = Math.floor(car.bestLapMs % 1000);
    const el = document.getElementById('bestLapTime');
    if (el) el.textContent = `${String(bm).padStart(2, '0')}:${String(bs).padStart(2, '0')}.${String(bmil).padStart(3, '0')}`;
  }

  // Live delta to this session's best lap, sampled from the best lap's trace.
  // Speed vignette: the view narrows at high speed and with DRS open.
  const vignetteEl = document.getElementById('speedVignette');
  if (vignetteEl) {
    const v = THREE.MathUtils.clamp((speedN - 0.5) / 0.5, 0, 1) * 0.85 + (car.drsActive ? 0.12 : 0);
    vignetteEl.style.opacity = (isMenuOpen || isRaceFinished) ? '0' : Math.min(1, v).toFixed(2);
  }

  const deltaEl = document.getElementById('lapDelta');
  if (deltaEl) {
    let deltaMs = null;
    if (car.bestTrace && car.crossedStart && car.lapTrace && !hotlapWaiting && curMs > 0) {
      const b = Math.min(LAP_TRACE_BUCKETS - 1, Math.floor((car.progressT || 0) * LAP_TRACE_BUCKETS));
      for (let k = b; k >= 0; k--) {
        if (car.bestTrace[k] !== undefined) { deltaMs = curMs - car.bestTrace[k]; break; }
      }
    }
    if (deltaMs === null) {
      deltaEl.textContent = '--.---';
      deltaEl.className = 'delta';
    } else {
      deltaEl.textContent = (deltaMs <= 0 ? '-' : '+') + Math.abs(deltaMs / 1000).toFixed(3);
      deltaEl.className = 'delta ' + (deltaMs <= 0 ? 'green' : 'red');
    }
  }

  const pScore = car.laps + raceProgressT(car);
  let pos = 1;
  aiCars.forEach(ai => { if ((ai.laps + raceProgressT(ai)) > pScore) pos++; });
  document.getElementById('racePosDisplay').textContent = `P${pos}/${aiCars.length + 1}`;

  // Race-control notice when the player gains or loses a place on track.
  const posNoticeOn = aiCars.length > 0 && !isMenuOpen && !isRaceFinished && raceStartState === 'none'
    && sessionType !== 'hotlap' && sessionPhase === 'race';
  if (posNoticeOn) {
    if (lastPlayerPos !== null && pos !== lastPlayerPos && performance.now() - lastPosNoticeAt > 1800) {
      const gained = pos < lastPlayerPos;
      lastPosNoticeAt = performance.now();
      showRaceNotice(gained ? `POSITION GAINED · P${pos}` : `POSITION LOST · P${pos}`, gained ? 'record' : 'plain');
    }
    lastPlayerPos = pos;
  } else {
    lastPlayerPos = null;
  }

  // --- LIVE INTERVAL TIMING TOWER UPDATE ---
  updateLeaderboardTimingTower();

  const ids = ['fl', 'fr', 'rl', 'rr'];
  let avgTyreTemp = 0;
  car.tires.forEach((t, i) => {
    avgTyreTemp += t.temp / 4;
    const bar = document.getElementById(`${ids[i]}SlipBar`);
    if (bar) bar.style.height = `${Math.min(100, t.slip * 100)}%`;
    const tempEl = document.getElementById(`${ids[i]}Temp`);
    if (tempEl) {
      const tempC = Math.round(t.temp);
      tempEl.textContent = `${tempC}°C`;
      tempEl.className = 'tyre-temp' + (tempC < 75 ? ' cold' : tempC > 112 ? ' hot' : '');
    }
  });

  // Tyre life bar: 100% is new, 0% is fully worn.
  const wearFill = document.getElementById('tyreWearFill');
  const wearText = document.getElementById('tyreWearText');
  if (wearFill && wearText) {
    const life = Math.max(0, Math.min(100, Math.round((1 - (car.tyreWear || 0)) * 100)));
    const wearState = life < 15 ? ' crit' : life < 40 ? ' warn' : '';
    wearFill.style.width = `${life}%`;
    wearFill.className = 'tyre-wear-fill' + wearState;
    wearText.textContent = `${life}%`;
    wearText.className = 'tyre-wear-text' + wearState;
  }

  // Telemetry notices: ERS empty and tyres running too hot.
  const ersLowNow = car.ersBattery <= 0.5;
  if (ersLowNow && !lastErsLowNotice && !isMenuOpen && !isRaceFinished) showRaceNotice('ERS EMPTY · HARVEST ON BRAKING', 'plain');
  lastErsLowNotice = ersLowNow;
  if (avgTyreTemp > 120 && !isMenuOpen && !isRaceFinished && performance.now() - lastTyreHotNoticeAt > 12000) {
    lastTyreHotNoticeAt = performance.now();
    showRaceNotice('TYRES HOT · EASE THE SLIDE', 'plain');
  }
  // Tyres near the end of their life: warn once, with a long cooldown.
  if (car.tyreWear > 0.85 && !lastTyreWornNotice && !isMenuOpen && !isRaceFinished) {
    showRaceNotice('TYRES WORN · GRIP IS LOW', 'plain');
  }
  lastTyreWornNotice = car.tyreWear > 0.85;

  if (gCtx) {
    gCtx.clearRect(0, 0, 80, 80);
    gCtx.strokeStyle = '#334155';
    gCtx.beginPath(); gCtx.arc(40, 40, 16, 0, Math.PI * 2); gCtx.stroke();
    gCtx.beginPath(); gCtx.arc(40, 40, 32, 0, Math.PI * 2); gCtx.stroke();
    gCtx.beginPath(); gCtx.moveTo(40, 4); gCtx.lineTo(40, 76); gCtx.moveTo(4, 40); gCtx.lineTo(76, 40); gCtx.stroke();

    const latG = (car.vx * Math.cos(car.yaw) - car.vz * Math.sin(car.yaw)) * 0.12;
    const lonG = (car.throttle * 0.8 - car.brake * 1.2);
    const gx = THREE.MathUtils.clamp(40 + latG * 18, 6, 74);
    const gy = THREE.MathUtils.clamp(40 - lonG * 18, 6, 74);
    gCtx.fillStyle = '#f59e0b';
    gCtx.beginPath(); gCtx.arc(gx, gy, 4, 0, Math.PI * 2); gCtx.fill();
    document.getElementById('gForceText').textContent = `${Math.abs(latG).toFixed(1)}G | ${Math.abs(lonG).toFixed(1)}G`;
  }

  drawMinimap();
}

function updateLeaderboardTimingTower() {
  const towerEl = document.getElementById('leaderboardTower');
  const rowsEl = document.getElementById('timingTowerRows');
  if (!rowsEl || !towerEl) return;

  const allRacers = [
    { isPlayer: true, name: 'YOU', score: car.laps + raceProgressT(car), color: '#f59e0b', bestLapMs: car.bestLapMs, tire: car.compound },
    ...aiCars.map(ai => ({
      isAi: true,
      name: ai.name,
      score: ai.laps + raceProgressT(ai),
      color: '#' + ((ai.visual && ai.visual.paintMat) ? ai.visual.paintMat.color.getHexString() : '38bdf8'),
      bestLapMs: ai.bestLapMs,
      tire: 'soft'
    }))
  ];

  if (sessionPhase === 'quali' || sessionType === 'hotlap') {
    // In Qualifying and Hotlap: rank by best lap time
    allRacers.sort((a, b) => {
      const aTime = a.bestLapMs || 999999;
      const bTime = b.bestLapMs || 999999;
      return aTime - bTime;
    });
  } else {
    // In Race: Rank by track progression score
    allRacers.sort((a, b) => b.score - a.score);
  }

  let html = '';
  const leaderScore = allRacers[0].score;
  const leaderTime = allRacers[0].bestLapMs;
  const avgSpeedMs = 52.0; // approximate reference speed for delta calculation

  allRacers.forEach((r, idx) => {
    const isPlayer = r.isPlayer;
    let gapDisplay = 'LEADER';
    
    if (sessionPhase === 'quali' || sessionType === 'hotlap') {
      if (idx === 0) {
        gapDisplay = r.bestLapMs ? formatLapTime(r.bestLapMs) : (sessionType === 'hotlap' ? 'NO TIME' : 'POLE');
      } else {
        if (r.bestLapMs && leaderTime) {
          gapDisplay = `+${((r.bestLapMs - leaderTime) / 1000).toFixed(2)}s`;
        } else {
          gapDisplay = 'NO TIME';
        }
      }
    } else {
      if (idx > 0) {
        const distDiffMeters = (leaderScore - r.score) * totalTrackLength;
        const gapSeconds = Math.max(0.05, distDiffMeters / avgSpeedMs);
        gapDisplay = `+${gapSeconds.toFixed(2)}s`;
      }
    }

    const rowClass = isPlayer ? 'timing-row player-row' : (idx === 0 ? 'timing-row leader-row' : 'timing-row');

    html += `
      <div class="${rowClass}" style="--team:${r.color}">
        <span class="tr-pos">${idx + 1}</span>
        <span class="tr-name">
          <i class="tr-dot" style="background:${r.color}"></i>
          <span class="txt">${r.name}</span>
          <i class="tr-tyre ${r.tire}"></i>
        </span>
        <span class="tr-gap">${gapDisplay}</span>
      </div>
    `;
  });

  rowsEl.innerHTML = html;
}

function formatLapTimeShort(ms) {
  const m = Math.floor(ms / 60000);
  const s = Math.floor((ms % 60000) / 1000);
  const mil = Math.floor((ms % 1000) / 100);
  return `${m}:${String(s).padStart(2, '0')}.${mil}`;
}

function formatLapTime(ms) {
  const m = Math.floor(ms / 60000);
  const s = Math.floor((ms % 60000) / 1000);
  const mil = Math.floor(ms % 1000);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}.${String(mil).padStart(3, '0')}`;
}

// --- CAR PAINT CHOICE ---
const CAR_PAINTS = {
  crimson: 0xe11d48, sunset: 0xf97316, amber: 0xf5b301, lime: 0x84cc16,
  azure: 0x2563eb, violet: 0x7c3aed, pearl: 0xe2e8f0, graphite: 0x475569
};

function applyCarPaint(key) {
  if (!playerVisual || !playerVisual.paintMat) return;
  const hex = CAR_PAINTS[key] || CAR_PAINTS.crimson;
  playerVisual.paintMat.color.setHex(hex);
  playerVisual.paintMat.needsUpdate = true;
}

// --- REMEMBER MENU SETTINGS (saved in this browser) ---
const SETTINGS_KEY = 'imtiCorsaGT.settings.v1';

function saveMenuSettings() {
  try {
    const get = (id) => { const el = document.getElementById(id); return el ? el.value : undefined; };
    const data = {
      circuit: get('menuCircuitSelect'),
      eventMode: get('menuEventMode'),
      raceLaps: get('menuRaceLaps'),
      aiSkill: get('menuAiSkill'),
      aiCount: get('menuAiCount'),
      compound: get('menuCompound'),
      racingLine: get('menuRacingLine'),
      damageMode: get('menuDamageMode'),
      graphicsTier: get('menuGraphicsTier'),
      carColor: get('menuCarColor'),
      touchControls: get('menuTouchControls'),
      setup: {
        steerLock: get('setupSteerLock'),
        trailAssist: get('setupTrailAssist'),
        wing: get('setupWing'),
        susp: get('setupSusp'),
        brakeBias: get('setupBrakeBias')
      }
    };
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(data));
  } catch (e) {}
}

function restoreMenuSettings() {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return;
    const d = JSON.parse(raw);
    if (!d || typeof d !== 'object') return;
    const setSelect = (id, value) => {
      const el = document.getElementById(id);
      if (!el || value === undefined || value === null) return;
      if (Array.from(el.options).some(o => o.value === String(value))) el.value = String(value);
    };
    setSelect('menuCircuitSelect', d.circuit);
    setSelect('menuEventMode', d.eventMode);
    setSelect('menuRaceLaps', d.raceLaps);
    setSelect('menuAiSkill', d.aiSkill);
    setSelect('menuAiCount', d.aiCount);
    setSelect('menuCompound', d.compound);
    setSelect('menuRacingLine', d.racingLine);
    setSelect('menuDamageMode', d.damageMode);
    setSelect('menuGraphicsTier', d.graphicsTier);
    setSelect('menuCarColor', d.carColor);
    setSelect('menuTouchControls', d.touchControls);
    applyInputModeClass();
    // Garage setup sliders are saved too, so a tuned car stays tuned after a reload.
    if (d.setup && typeof d.setup === 'object') {
      const setSlider = (id, value) => {
        const el = document.getElementById(id);
        if (!el || value === undefined || value === null) return;
        const n = Number(value);
        if (!Number.isFinite(n)) return;
        const lo = parseFloat(el.min), hi = parseFloat(el.max);
        el.value = String(Math.min(hi, Math.max(lo, n)));
      };
      setSlider('setupSteerLock', d.setup.steerLock);
      setSlider('setupTrailAssist', d.setup.trailAssist);
      setSlider('setupWing', d.setup.wing);
      setSlider('setupSusp', d.setup.susp);
      setSlider('setupBrakeBias', d.setup.brakeBias);
      if (typeof applyGarageSetupFromDOM === 'function') applyGarageSetupFromDOM();
    }
  } catch (e) {}
}

// --- CAREER RECORD (saved in this browser across all sessions) ---
const CAREER_KEY = 'imtiCorsaGT.career.v1';

function loadCareer() {
  try {
    const d = JSON.parse(localStorage.getItem(CAREER_KEY) || 'null');
    const c = (d && typeof d === 'object') ? d : {};
    return { starts: c.starts || 0, wins: c.wins || 0, podiums: c.podiums || 0, poles: c.poles || 0, fastestLaps: c.fastestLaps || 0, titles: c.titles || 0, km: c.km || 0 };
  } catch (e) { return { starts: 0, wins: 0, podiums: 0, poles: 0, fastestLaps: 0, titles: 0, km: 0 }; }
}

function saveCareer(c) {
  try { localStorage.setItem(CAREER_KEY, JSON.stringify(c)); } catch (e) {}
}

function updateCareerNote() {
  const el = document.getElementById('careerNote');
  if (!el) return;
  const c = loadCareer();
  if (c.starts + c.poles + c.titles === 0) {
    el.textContent = 'Career: no races yet. Race finishes, wins, poles and titles add up here.';
    return;
  }
  const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;
  el.textContent = `Career: ${plural(c.starts, 'race', 'races')} · ${plural(c.wins, 'win', 'wins')} · ${plural(c.podiums, 'podium', 'podiums')} · ${plural(c.poles, 'pole', 'poles')} · ${plural(c.fastestLaps, 'fastest lap', 'fastest laps')} · ${plural(c.titles, 'title', 'titles')} · ${Math.round(c.km)} km`;
}

// --- SECTOR TIMING AND LIVE DELTA ---
// The best lap of a session is saved as a trace: the time at each point around the lap.
// The HUD compares the current lap against that trace for a live delta.
const LAP_TRACE_BUCKETS = 250;
const SECTOR1_IDX = Math.floor(TRACK_SAMPLES / 3);
const SECTOR2_IDX = Math.floor((TRACK_SAMPLES * 2) / 3);

// Clear the current lap trace and sector flags. The best trace is kept.
function resetLapTiming() {
  car.lapTrace = new Array(LAP_TRACE_BUCKETS);
  car.lapPath = new Array(LAP_TRACE_BUCKETS);
  car.sector1Done = false;
  car.sector2Done = false;
  car.sector1Ms = null;
  car.sector2Ms = null;
}

// --- TRACK LAP RECORDS (saved in this browser per circuit) ---
const LAP_RECORD_KEY = 'imtiCorsaGT.lapRecords.v1';
const GHOST_KEY = 'imtiCorsaGT.ghost.v1';

// Save the lap trace and path of a new track record, so its ghost can run from the
// first lap of the next hotlap session on this circuit.
function saveTrackGhost(circuitKey, ms, trace, path) {
  if (!trace || !path) return;
  try {
    const raw = localStorage.getItem(GHOST_KEY);
    const all = raw ? (JSON.parse(raw) || {}) : {};
    all[circuitKey] = {
      ms: Math.round(ms),
      trace: trace.map(v => (typeof v === 'number' ? Math.round(v) : null)),
      path: path.map(p => p ? [Math.round(p.x * 100) / 100, Math.round(p.y * 100) / 100, Math.round(p.z * 100) / 100, Math.round(p.yaw * 1000) / 1000] : null)
    };
    localStorage.setItem(GHOST_KEY, JSON.stringify(all));
  } catch (e) {}
}

function loadTrackGhost(circuitKey) {
  try {
    const raw = localStorage.getItem(GHOST_KEY);
    const all = raw ? (JSON.parse(raw) || {}) : {};
    const g = all[circuitKey];
    if (!g || !Array.isArray(g.trace) || !Array.isArray(g.path) || g.trace.length !== LAP_TRACE_BUCKETS) return null;
    return {
      ms: g.ms,
      trace: g.trace.map(v => (typeof v === 'number' ? v : undefined)),
      path: g.path.map(a => (Array.isArray(a) && a.length >= 4) ? { x: a[0], y: a[1], z: a[2], yaw: a[3] } : undefined)
    };
  } catch (e) { return null; }
}

function loadLapRecords() {
  try {
    const raw = localStorage.getItem(LAP_RECORD_KEY);
    const data = raw ? JSON.parse(raw) : {};
    return (data && typeof data === 'object') ? data : {};
  } catch (e) {
    return {};
  }
}

function getLapRecord(circuitKey) {
  const rec = loadLapRecords()[circuitKey];
  return (rec && typeof rec.ms === 'number' && rec.ms > 0) ? rec : null;
}

// Save the lap if it beats the stored record. Returns { isNew, prevMs }.
function saveLapRecord(circuitKey, ms) {
  const prev = getLapRecord(circuitKey);
  if (prev && prev.ms <= ms) return { isNew: false, prevMs: prev.ms };
  try {
    const all = loadLapRecords();
    all[circuitKey] = { ms: Math.round(ms), at: Date.now() };
    localStorage.setItem(LAP_RECORD_KEY, JSON.stringify(all));
  } catch (e) {}
  return { isNew: true, prevMs: prev ? prev.ms : null };
}

// --- SECTOR RECORDS (best time in each third of the lap, saved per circuit) ---
const SECTOR_RECORD_KEY = 'imtiCorsaGT.sectors.v1';

function loadSectorRecords() {
  try {
    const raw = localStorage.getItem(SECTOR_RECORD_KEY);
    const data = raw ? JSON.parse(raw) : {};
    return (data && typeof data === 'object') ? data : {};
  } catch (e) { return {}; }
}

function getSectorRecords(circuitKey) {
  const rec = loadSectorRecords()[circuitKey];
  return (Array.isArray(rec) && rec.length === 3) ? rec.map(v => (typeof v === 'number' && v > 0 ? v : null)) : [null, null, null];
}

// Compare the three sector times with the circuit sector records and the session best.
// marks: 'purple' = new circuit sector record, 'green' = new session best sector, 'plain' = slower.
// sessionBest is the car's best sector array and is updated in place.
function updateSectorRecords(circuitKey, splits, sessionBest) {
  const rec = getSectorRecords(circuitKey);
  const marks = [];
  let changed = false;
  splits.forEach((v, i) => {
    if (typeof v !== 'number' || v <= 0) { marks.push('plain'); return; }
    const ms = Math.round(v);
    if (!rec[i] || ms < rec[i]) { rec[i] = ms; marks.push('purple'); changed = true; }
    else if (!sessionBest[i] || ms < sessionBest[i]) marks.push('green');
    else marks.push('plain');
    if (!sessionBest[i] || ms < sessionBest[i]) sessionBest[i] = ms;
  });
  if (changed) {
    try {
      const all = loadSectorRecords();
      all[circuitKey] = rec;
      localStorage.setItem(SECTOR_RECORD_KEY, JSON.stringify(all));
    } catch (e) {}
  }
  return { marks, records: rec };
}

function updateTrackRecordNote(key) {
  const el = document.getElementById('trackRecordNote');
  if (!el) return;
  const ck = (key && CIRCUITS[key]) ? key : currentCircuitKey;
  const spec = CIRCUITS[ck];
  const rec = getLapRecord(ck);
  const bits = [];
  if (spec.sub) bits.push(spec.sub);
  if (spec._lengthM) bits.push(`${(spec._lengthM / 1000).toFixed(2)} km`);
  bits.push(rec ? `lap record ${formatLapTime(rec.ms)}` : 'no lap record yet');
  const sr = getSectorRecords(ck);
  if (sr.some(v => v)) bits.push(`best sectors ${sr.map(v => v ? (v / 1000).toFixed(3) : '--').join(' / ')}`);
  el.textContent = `${spec.name} · ${bits.join(' · ')}`;
}

// Short race-control style notice in the toast slot. It never cuts a lap toast short.
function showRaceNotice(text, kind) {
  const el = document.getElementById('lapToast');
  if (!el || el.classList.contains('show')) return;
  const k = document.getElementById('lapToastKicker');
  const t = document.getElementById('lapToastTime');
  const sec = document.getElementById('lapToastSectors');
  const dl = document.getElementById('lapToastDelta');
  if (k) k.textContent = text;
  if (t) t.textContent = '';
  if (sec) sec.textContent = '';
  if (dl) { dl.textContent = ''; dl.className = ''; }
  el.className = 'lap-toast notice ' + (kind || 'plain');
  void el.offsetWidth;
  el.classList.add('show');
  clearTimeout(lapToastTimer);
  lapToastTimer = setTimeout(() => el.classList.remove('show'), 2600);
}

let lastErsLowNotice = false;
let lastTyreHotNoticeAt = 0;
let lastTyreWornNotice = false;
let lastPlayerPos = null;
let lastPosNoticeAt = 0;

let lapToastTimer = null;
function showLapToast(kicker, timeMs, kind, sectorSplits, deltaToPrevBestMs, sectorMarks) {
  const el = document.getElementById('lapToast');
  if (!el) return;
  const k = document.getElementById('lapToastKicker');
  const t = document.getElementById('lapToastTime');
  if (k) k.textContent = kicker;
  if (t) t.textContent = formatLapTime(timeMs);
  const sec = document.getElementById('lapToastSectors');
  if (sec) {
    if (sectorSplits && sectorSplits.every(v => typeof v === 'number' && v > 0)) {
      sec.innerHTML = sectorSplits.map((v, i) => {
        const m = (sectorMarks && sectorMarks[i]) || 'plain';
        return `<span class="sec ${m}">S${i + 1} ${(v / 1000).toFixed(3)}</span>`;
      }).join('<span class="sec-sep">·</span>');
    } else {
      sec.textContent = '';
    }
  }
  const dl = document.getElementById('lapToastDelta');
  if (dl) {
    if (typeof deltaToPrevBestMs === 'number') {
      dl.textContent = `${deltaToPrevBestMs <= 0 ? '' : '+'}${(deltaToPrevBestMs / 1000).toFixed(3)}s vs previous best`;
      dl.className = deltaToPrevBestMs <= 0 ? 'neg' : 'pos';
    } else {
      dl.textContent = '';
      dl.className = '';
    }
  }
  el.className = 'lap-toast ' + (kind || 'plain');
  void el.offsetWidth;
  el.classList.add('show');
  clearTimeout(lapToastTimer);
  lapToastTimer = setTimeout(() => el.classList.remove('show'), 3200);
}

// --- RACE START PROCEDURE: FIVE RED LIGHTS, THEN LIGHTS OUT ---
// The lights come on one by one on the gantry. When they go out, the race starts.
// Gas held when the lights go out is a jump start: the car is held for a short time.
const START_LIGHT_STEP = 0.65; // seconds between each red light
const START_JUMP_HOLD = 1.5;   // seconds the player is held for a jump start
let raceStartState = 'none';   // 'none' | 'grid' | 'out'
let raceStartTimer = 0;
let raceStartHold = 1.0;       // random pause after the fifth light
let raceStartLightsOn = 0;
let raceStartPenalty = 0;
let raceStartJump = false;
// Launch reaction: ms from lights out until the driver asks for throttle.
let raceReactionMs = null;
let raceReactionPending = false;
let raceReactionShown = false;

function setGantryLights(onCount) {
  startGantryLights.forEach((lamp, i) => {
    lamp.material.color.setHex(i < onCount ? 0xff2233 : 0x2a0507);
  });
}

function setStartLightsUI(onCount, text, mode) {
  const wrap = document.getElementById('startLights');
  if (!wrap) return;
  wrap.classList.remove('hidden', 'go', 'jump');
  if (mode === 'go') wrap.classList.add('go');
  else if (mode === 'jump') wrap.classList.add('jump');
  wrap.querySelectorAll('.start-light').forEach((el, i) => el.classList.toggle('on', i < onCount));
  const txt = document.getElementById('startLightsText');
  if (txt) txt.textContent = text;
}

function hideStartLightsUI() {
  const wrap = document.getElementById('startLights');
  if (wrap) wrap.classList.add('hidden');
}

function beginRaceStart() {
  raceStartState = 'grid';
  raceStartTimer = 0;
  raceStartLightsOn = 0;
  raceStartHold = 0.5 + Math.random() * 1.1;
  raceStartPenalty = 0;
  raceStartJump = false;
  raceReactionMs = null;
  raceReactionPending = false;
  raceReactionShown = false;
  car.vx = 0; car.vz = 0; car.yawRate = 0;
  car.throttle = 0; car.brake = 1.0; car.gear = 1;
  car.drsActive = false; car.ersActive = false;
  car.shiftTimer = 0; car.wheelSpin = 0; car.axPrev = 0; car.ayPrev = 0; car.lockupF = false; car.lockupR = false;
  aiCars.forEach(ai => {
    ai.holdTime = 0.14 + Math.random() * 0.38;
    ai.vx = 0; ai.vz = 0; ai.yawRate = 0; ai.throttle = 0;
  });
  setGantryLights(0);
  setStartLightsUI(0, 'GET READY', null);
}

function cancelRaceStart() {
  raceStartState = 'none';
  raceStartTimer = 0;
  raceStartLightsOn = 0;
  raceStartPenalty = 0;
  raceStartJump = false;
  raceReactionPending = false;
  setGantryLights(0);
  hideStartLightsUI();
}

// Runs every frame. Times the launch, then shows the reaction as a race notice
// after the start lights have gone away. A jump start keeps its own message.
function updateStartReaction() {
  if (!raceReactionPending) return;
  const since = performance.now() - raceStartTime;
  if (raceReactionMs === null) {
    if (car.throttle > 0.35 || (car.vx * car.vx + car.vz * car.vz) > 0.04) {
      raceReactionMs = Math.max(0, Math.round(since));
    } else if (since > 6000) {
      raceReactionPending = false;
      return;
    }
  }
  if (raceReactionMs !== null && !raceReactionShown && since > 950) {
    raceReactionPending = false;
    raceReactionShown = true;
    car.lastReactionMs = raceReactionMs;
    const rt = (raceReactionMs / 1000).toFixed(3);
    const grade = raceReactionMs <= 350 ? 'GREAT START' : raceReactionMs <= 650 ? 'GOOD START' : 'CLEAN START';
    showRaceNotice(`REACTION ${rt}s · ${grade}`, raceReactionMs <= 350 ? 'record' : 'plain');
  }
}

function updateRaceStart(dt) {
  const wantThrottle = Math.max((keys['KeyW'] || keys['ArrowUp'] || touchState.gas) ? 1 : 0, wheelState.throttle);
  car.throttle = THREE.MathUtils.lerp(car.throttle, wantThrottle, dt * 12);

  if (raceStartState === 'grid') {
    car.vx = 0; car.vz = 0; car.yawRate = 0;
    car.rpm = THREE.MathUtils.lerp(car.rpm, 1300 + car.throttle * 5200, dt * 7);
    raceStartTimer += dt;

    const due = Math.min(5, Math.floor(raceStartTimer / START_LIGHT_STEP) + 1);
    while (raceStartLightsOn < due) {
      raceStartLightsOn += 1;
      setGantryLights(raceStartLightsOn);
      playBeep(520, 0.12, 0.12, 'square');
    }

    const lightsOutAt = 5 * START_LIGHT_STEP + raceStartHold;
    if (raceStartTimer >= lightsOutAt) {
      // Lights out: the race clock starts now.
      const now = performance.now();
      raceStartTime = now;
      car.lapStartTime = now;
      aiCars.forEach(ai => { ai.lapStartTime = now; });
      raceStartJump = wantThrottle > 0.5;
      raceStartPenalty = raceStartJump ? START_JUMP_HOLD : 0;
      raceStartState = 'out';
      raceStartTimer = 0;
      raceReactionMs = null;
      raceReactionShown = false;
      raceReactionPending = !raceStartJump;
      car.brake = 0;
      setGantryLights(0);
      playBeep(880, 0.3, 0.16, 'triangle');
      setStartLightsUI(0, raceStartJump ? `JUMP START · HOLD ${START_JUMP_HOLD.toFixed(1)}s` : 'GO!', raceStartJump ? 'jump' : 'go');
    } else if (wantThrottle > 0.5 && raceStartLightsOn > 0) {
      setStartLightsUI(raceStartLightsOn, 'JUMP START · RELEASE GAS', 'jump');
    } else {
      setStartLightsUI(raceStartLightsOn, raceStartLightsOn < 5 ? 'GET READY' : 'HOLD · LIGHTS OUT SOON', null);
    }
    return;
  }

  // 'out': the lights are off. A jump start holds the player for a short time.
  raceStartTimer += dt;
  if (raceStartPenalty > 0) {
    raceStartPenalty = Math.max(0, raceStartPenalty - dt);
    car.vx = 0; car.vz = 0; car.yawRate = 0; car.throttle = 0;
    if (raceStartPenalty > 0) {
      setStartLightsUI(0, `JUMP START · HOLD ${raceStartPenalty.toFixed(1)}s`, 'jump');
    } else {
      raceStartJump = false;
      setStartLightsUI(0, 'GO!', 'go');
    }
  } else {
    stepPlayerPhysics(dt * 0.5);
    stepPlayerPhysics(dt * 0.5);
  }
  stepAiPhysics(dt * 0.5);
  stepAiPhysics(dt * 0.5);

  if (raceStartTimer >= 0.9) {
    raceStartState = 'none';
    raceStartPenalty = 0;
    hideStartLightsUI();
  }
}

// --- 8. MENU & UI ACTION HANDLERS ---
function toggleMainMenu() {
  isMenuOpen = !isMenuOpen;
  document.getElementById('mainMenuOverlay').classList.toggle('hidden', !isMenuOpen);
  document.getElementById('resumeRaceBtn').classList.remove('hidden');
  const restartBtn = document.getElementById('restartSessionBtn');
  if (restartBtn) restartBtn.classList.remove('hidden');
  updateSeasonNote();
  updateCareerNote();
}

let isPitFreezing = false;
let pitFreezeRemaining = 0;

function triggerPitRepairWithFreeze() {
  const nearRes = findNearestTrackSample(car.x, car.z);
  const nearest = nearRes.sample;
  car.x = nearest.pt.x;
  car.y = nearest.pt.y;
  car.z = nearest.pt.z;
  car.yaw = Math.atan2(nearest.tan.x, nearest.tan.z);
  // Keep the lap tracking in step with the new spot, so a reset cannot count as a lap.
  car.lastTrackIdx = nearRes.index;
  car.progressT = nearest.t;
  car.vx = 0;
  car.vz = 0;
  car.yawRate = 0;
  car.throttle = 0;
  car.brake = 1.0;
  car.gear = 1;
  car.shiftTimer = 0; car.wheelSpin = 0; car.axPrev = 0; car.ayPrev = 0;
  car.drsActive = false;

  car.damageHealth = 100;
  car.engineAlive = true;
  car.engineStalled = false;
  car.frontCrumple = 0;
  car.wingCrumple = 0;
  car.airY = 0; car.airVY = 0; car.surfaceGrip = 1.0;
  skidLastRear[0] = null; skidLastRear[1] = null;

  if (playerVisual) {
    playerVisual.mainHull.position.copy(playerVisual.hullBasePos || new THREE.Vector3());
    playerVisual.splitter.position.copy(playerVisual.splitterBasePos || new THREE.Vector3(0, 0.16, 2.24));
  }

  const stallBanner = document.getElementById('engineStallBanner');
  if (stallBanner) stallBanner.classList.add('hidden');

  isPitFreezing = true;
  pitFreezeRemaining = 5.0;

  const overlay = document.getElementById('pitFreezeOverlay');
  if (overlay) overlay.classList.remove('hidden');

  playThump(420, 120, 0.32, 0.16, 'sawtooth');
}

function repairAndResetDamage() {
  car.damageHealth = 100;
  car.engineAlive = true;
  car.engineStalled = false;
  car.frontCrumple = 0;
  car.wingCrumple = 0;
  car.airY = 0; car.airVY = 0; car.surfaceGrip = 1.0;
  if (playerVisual) {
    playerVisual.mainHull.position.copy(playerVisual.hullBasePos || new THREE.Vector3());
    playerVisual.splitter.position.copy(playerVisual.splitterBasePos || new THREE.Vector3(0, 0.16, 2.24));
  }
  const stallBanner = document.getElementById('engineStallBanner');
  if (stallBanner) stallBanner.classList.add('hidden');
  const pitOverlay = document.getElementById('pitFreezeOverlay');
  if (pitOverlay) pitOverlay.classList.add('hidden');
  resetTyreTemps();
  isPitFreezing = false;
  audioLastGear = 0;
  audioOverrunTimer = 0;
  audioPrevThrottle = 0;
}

function startConfiguredRaceSession() {
  initAudioIfAllowed();

  // Championship mode runs the season calendar, not the circuit picker.
  const modePickEl = document.getElementById('menuEventMode');
  if (modePickEl && modePickEl.value === 'season') {
    startSeasonRound();
    return;
  }
  seasonActive = false;

  const circuitEl = document.getElementById('menuCircuitSelect');
  const chosen = circuitEl ? circuitEl.value : 'solaris';

  const modeEl = document.getElementById('menuEventMode');
  sessionType = modeEl ? modeEl.value : 'weekend';

  const damageEl = document.getElementById('menuDamageMode');
  damageMode = (damageEl && damageEl.value === 'arcade') ? 'arcade' : 'simulation';

  const aiCountEl = document.getElementById('menuAiCount');
  const aiCount = aiCountEl ? parseInt(aiCountEl.value, 10) : 5;

  const aiSkillEl = document.getElementById('menuAiSkill');
  aiSkillMultiplier = aiSkillEl ? parseFloat(aiSkillEl.value) : 1.0;

  const raceLapsEl = document.getElementById('menuRaceLaps');
  targetRaceLaps = raceLapsEl ? parseInt(raceLapsEl.value, 10) : 3;

  const lineEl = document.getElementById('menuRacingLine');
  const wantLine = lineEl ? (lineEl.value === 'on') : false;

  const compoundEl = document.getElementById('menuCompound');
  if (compoundEl && compoundEl.value) {
    car.compound = compoundEl.value;
    const badge = document.getElementById('compoundBadge');
    if (badge) badge.textContent = car.compound.toUpperCase();
  }

  saveMenuSettings();
  applyCarPaint((document.getElementById('menuCarColor') || {}).value);
  loadCircuit(chosen);
  toggleRacingLine(wantLine);

  repairAndResetDamage();
  resetCarToStart();

  const towerBadge = document.getElementById('towerSessionBadge');
  const sessionLabel = document.getElementById('sessionModeLabel');

  if (sessionType === 'weekend' || sessionType === 'quali') {
    sessionPhase = 'quali';
    qualiRemainingSec = 90; // 90 seconds shootout
    document.body.classList.remove('hotlap-mode');
    if (towerBadge) {
      towerBadge.textContent = 'QUALIFYING';
      towerBadge.className = 'tower-badge quali';
    }
    if (sessionLabel) sessionLabel.textContent = 'TIME LEFT';
    document.getElementById('lapCountDisplay').textContent = `${Math.ceil(qualiRemainingSec)}s`;
    spawnAiGrid(aiCount);
  } else if (sessionType === 'hotlap') {
    // Hotlap: solo time attack. No AI, no lap limit, no start lights.
    sessionPhase = 'race';
    document.body.classList.add('hotlap-mode');
    if (towerBadge) {
      towerBadge.textContent = 'HOTLAP';
      towerBadge.className = 'tower-badge race';
    }
    if (sessionLabel) sessionLabel.textContent = 'LAP';
    document.getElementById('lapCountDisplay').textContent = '1';
    spawnAiGrid(0);
  } else {
    sessionPhase = 'race';
    document.body.classList.remove('hotlap-mode');
    if (towerBadge) {
      towerBadge.textContent = 'RACE';
      towerBadge.className = 'tower-badge race';
    }
    if (sessionLabel) sessionLabel.textContent = 'LAP';
    document.getElementById('lapCountDisplay').textContent = `1 / ${targetRaceLaps}`;
    spawnAiGrid(aiCount);
  }

  isRaceFinished = false;
  raceStartTime = performance.now();
  car.lapStartTime = raceStartTime;

  const finishModal = document.getElementById('chequeredModal');
  if (finishModal) finishModal.classList.add('hidden');
  const finishCardEl = document.querySelector('#chequeredModal .modal-card');
  if (finishCardEl) finishCardEl.classList.remove('season-finish');
  const finishSeasonBox = document.getElementById('finishSeason');
  if (finishSeasonBox) finishSeasonBox.classList.add('hidden');
  const finishAgainBtn = document.getElementById('finishRestartBtn');
  if (finishAgainBtn) finishAgainBtn.textContent = '↺ Race Again';

  const qualiModal = document.getElementById('qualiResultsModal');
  if (qualiModal) qualiModal.classList.add('hidden');

  const stallBanner = document.getElementById('engineStallBanner');
  if (stallBanner) stallBanner.classList.add('hidden');

  isMenuOpen = false;
  const menuEl = document.getElementById('mainMenuOverlay');
  if (menuEl) menuEl.classList.add('hidden');

  const resumeBtn = document.getElementById('resumeRaceBtn');
  if (resumeBtn) resumeBtn.classList.remove('hidden');

  if (sessionPhase === 'race' && sessionType !== 'hotlap') {
    beginRaceStart();
  } else {
    cancelRaceStart();
  }
}

function toggleRacingLine(forceVal) {
  showRacingLine = typeof forceVal === 'boolean' ? forceVal : !showRacingLine;
  if (racingLineMesh) racingLineMesh.visible = showRacingLine;
  const btn = document.getElementById('racingLineBtn');
  if (btn) btn.textContent = `Line · ${showRacingLine ? 'ON' : 'OFF'}`;
}

function cycleCamera() {
  cameraMode = (cameraMode + 1) % 3;
  const names = ['Chase', 'Cockpit', 'Bumper'];
  document.getElementById('cameraBtn').textContent = `Cam · ${names[cameraMode]}`;
}

function resetCarToStart(gridRank = 0) {
  // Player takes the given grid slot. Slot 0 is pole, just behind the start/finish line.
  const slot = gridSlot(gridRank);
  const s = trackSamples[slot.idx];
  const pos = s.pt.clone().addScaledVector(s.right, slot.lane);
  car.x = pos.x; car.y = s.pt.y; car.z = pos.z;
  car.yaw = Math.atan2(s.tan.x, s.tan.z);
  car.vx = 0; car.vz = 0; car.yawRate = 0;
  car.airY = 0; car.airVY = 0; car.surfaceGrip = 1.0; car.onKerb = false;
  car.gear = 1; car.laps = 1; car.drsActive = false; car.ersActive = false; car.ersBattery = 100; car.drsGapSec = null;
  car.shiftTimer = 0; car.wheelSpin = 0; car.axPrev = 0; car.ayPrev = 0; car.lockupF = false; car.lockupR = false;
  car.lapStartTime = performance.now();
  car.passedHalfway = false;
  car.crossedStart = false;
  car.lastTrackIdx = slot.idx;
  car.progressT = s.t;
  car.bestLapMs = null; car.lastLapMs = null; car.topSpeedKmh = 0;
  car.bestTrace = null; car.bestPath = null; car.wrongWayTimer = 0;
  car.bestSectorsMs = [null, null, null];
  lastPlayerPos = null; lastPosNoticeAt = 0;
  resetLapTiming();
  // Hotlap: race the saved track record ghost from the first lap.
  if (sessionType === 'hotlap') {
    const storedGhost = loadTrackGhost(currentCircuitKey);
    if (storedGhost) { car.bestTrace = storedGhost.trace; car.bestPath = storedGhost.path; }
  }
  clearSkidMarks();
  document.getElementById('lapCountDisplay').textContent = (sessionType === 'hotlap') ? '1' : `1 / ${targetRaceLaps}`;
  const bestLapEl = document.getElementById('bestLapTime');
  if (bestLapEl) bestLapEl.textContent = '--:--.---';
  const lastLapEl = document.getElementById('lastLapTime');
  if (lastLapEl) lastLapEl.textContent = '--:--.---';
  repairAndResetDamage();
}

function resetCarToTrack() {
  triggerPitRepairWithFreeze();
}

document.getElementById('startRaceBtn').addEventListener('click', startConfiguredRaceSession);
const restartSessionBtn = document.getElementById('restartSessionBtn');
if (restartSessionBtn) restartSessionBtn.addEventListener('click', startConfiguredRaceSession);
document.getElementById('resumeRaceBtn').addEventListener('click', toggleMainMenu);
document.getElementById('openMenuBtn').addEventListener('click', toggleMainMenu);
document.getElementById('cameraBtn').addEventListener('click', cycleCamera);
document.getElementById('racingLineBtn').addEventListener('click', () => toggleRacingLine());
document.getElementById('resetCarBtn').addEventListener('click', resetCarToTrack);
const repairBtn = document.getElementById('repairEngineBtn');
if (repairBtn) repairBtn.addEventListener('click', resetCarToTrack);
document.getElementById('setupToggleBtn').addEventListener('click', () => {
  document.getElementById('garageModal').classList.toggle('hidden');
});
document.getElementById('closeGarageBtn').addEventListener('click', () => {
  document.getElementById('garageModal').classList.add('hidden');
});

document.getElementById('finishRestartBtn').addEventListener('click', () => {
  // In a season this starts the next round (or a fresh season after the last round).
  if (sessionType === 'season') { startSeasonRound(); return; }
  startConfiguredRaceSession();
});
const eventModeSel = document.getElementById('menuEventMode');
if (eventModeSel) eventModeSel.addEventListener('change', updateSeasonNote);
const seasonResetBtn = document.getElementById('seasonResetBtn');
if (seasonResetBtn) seasonResetBtn.addEventListener('click', resetSeasonState);
document.getElementById('finishMenuBtn').addEventListener('click', () => {
  document.getElementById('chequeredModal').classList.add('hidden');
  toggleMainMenu();
});

const qualiToRaceBtn = document.getElementById('qualiToRaceBtn');
if (qualiToRaceBtn) qualiToRaceBtn.addEventListener('click', startChampionshipRaceFromQuali);
const qualiRestartBtn = document.getElementById('qualiRestartBtn');
if (qualiRestartBtn) qualiRestartBtn.addEventListener('click', () => {
  document.getElementById('qualiResultsModal').classList.add('hidden');
  startConfiguredRaceSession();
});

// Read every garage slider into the car, and refresh the value labels beside them.
const GARAGE_DEFAULTS = { setupSteerLock: 100, setupTrailAssist: 85, setupWing: 8, setupSusp: 100, setupBrakeBias: 61 };
function applyGarageSetupFromDOM() {
  const steerEl = document.getElementById('setupSteerLock');
  const trailEl = document.getElementById('setupTrailAssist');
  const wingEl = document.getElementById('setupWing');
  const suspEl = document.getElementById('setupSusp');
  const biasEl = document.getElementById('setupBrakeBias');
  if (steerEl) {
    car.steerLockScale = parseInt(steerEl.value, 10) / 100;
    const lbl = document.getElementById('valSteerLock');
    if (lbl) lbl.textContent = `${steerEl.value}%`;
  }
  if (trailEl) {
    car.trailBrakeAssist = parseInt(trailEl.value, 10) / 100;
    const lbl = document.getElementById('valTrailAssist');
    if (lbl) lbl.textContent = `${trailEl.value}%`;
  }
  if (wingEl) {
    car.wingLevel = parseInt(wingEl.value, 10);
    const lbl = document.getElementById('valWing');
    if (lbl) lbl.textContent = `${car.wingLevel} (${car.wingLevel > 7 ? 'High Grip' : car.wingLevel < 4 ? 'Low Drag' : 'Balanced'})`;
  }
  if (suspEl) {
    car.suspStiffness = parseInt(suspEl.value, 10);
    const lbl = document.getElementById('valSusp');
    if (lbl) lbl.textContent = `${car.suspStiffness} kN/m`;
  }
  if (biasEl) {
    const pct = parseInt(biasEl.value, 10);
    car.brakeBias = THREE.MathUtils.clamp((pct - 49) / 100, 0, 0.25);
    const lbl = document.getElementById('valBrakeBias');
    if (lbl) lbl.textContent = `${pct}% front`;
  }
}
['setupSteerLock', 'setupTrailAssist', 'setupWing', 'setupSusp', 'setupBrakeBias'].forEach(id => {
  const el = document.getElementById(id);
  if (el) el.addEventListener('input', () => { applyGarageSetupFromDOM(); saveMenuSettings(); });
});
const resetSetupBtn = document.getElementById('resetSetupBtn');
if (resetSetupBtn) {
  resetSetupBtn.addEventListener('click', () => {
    Object.keys(GARAGE_DEFAULTS).forEach(id => {
      const el = document.getElementById(id);
      if (el) el.value = String(GARAGE_DEFAULTS[id]);
    });
    applyGarageSetupFromDOM();
    saveMenuSettings();
  });
}

document.querySelectorAll('.gfx-pick-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    applyGraphicsTier(btn.dataset.tier);
  });
});

const gfxSelect = document.getElementById('menuGraphicsTier');
if (gfxSelect) {
  gfxSelect.addEventListener('change', (e) => {
    applyGraphicsTier(e.target.value);
  });
}

// Arcade damage mode applies at once when picked in the pause menu.
const circuitSelectEl = document.getElementById('menuCircuitSelect');
if (circuitSelectEl) {
  circuitSelectEl.addEventListener('change', () => updateTrackRecordNote(circuitSelectEl.value));
}

['menuCircuitSelect', 'menuEventMode', 'menuRaceLaps', 'menuAiSkill', 'menuAiCount', 'menuCompound', 'menuRacingLine', 'menuDamageMode', 'menuGraphicsTier', 'menuCarColor', 'menuTouchControls'].forEach(id => {
  const el = document.getElementById(id);
  if (el) el.addEventListener('change', saveMenuSettings);
});
const touchControlsSelect = document.getElementById('menuTouchControls');
if (touchControlsSelect) touchControlsSelect.addEventListener('change', applyInputModeClass);

// The paint pick shows on the car at once while the menu is open.
const carColorSelect = document.getElementById('menuCarColor');
if (carColorSelect) carColorSelect.addEventListener('change', () => applyCarPaint(carColorSelect.value));

const damageSelect = document.getElementById('menuDamageMode');
if (damageSelect) {
  damageSelect.addEventListener('change', (e) => {
    damageMode = (e.target.value === 'arcade') ? 'arcade' : 'simulation';
    if (damageMode === 'arcade') {
      car.damageHealth = 100;
      car.engineAlive = true;
      car.engineStalled = false;
      car.frontCrumple = 0;
      car.wingCrumple = 0;
      const banner = document.getElementById('engineStallBanner');
      if (banner) banner.classList.add('hidden');
    }
  });
}

const quickGfxBtn = document.getElementById('graphicsQuickBtn');
if (quickGfxBtn) {
  quickGfxBtn.addEventListener('click', () => {
    const cycle = { 'auto': 'low', 'low': 'medium', 'medium': 'ultra', 'ultra': 'auto' };
    applyGraphicsTier(cycle[currentGraphicsTier] || 'auto');
  });
}

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  resizePostFX();
});

// Start Simulation & Detect Hardware Tier
detectHardwareProfile();
async function initGame() {
  loadTreeModelAssets();
  await loadCarModelTemplate();
  playerVisual = createGT3CarModel(0xe11d48);
  initCloudsAndFog();
  initHDRIEnvironment();
  restoreMenuSettings();
  updateSeasonNote();
  updateCareerNote();
  applyCarPaint((document.getElementById('menuCarColor') || {}).value);
  const savedTier = (document.getElementById('menuGraphicsTier') || {}).value || 'auto';
  applyGraphicsTier(savedTier);
  loadCircuit((document.getElementById('menuCircuitSelect') || {}).value || 'solaris');
  // Apply the saved racing line choice to the scene before the first session.
  toggleRacingLine((document.getElementById('menuRacingLine') || {}).value === 'on');
  resetCarToStart();
  spawnAiGrid(5);
  requestAnimationFrame(animate);
}
initGame();

let lastTime = performance.now();
function animate(now) {
  requestAnimationFrame(animate);
  const dt = Math.min((now - lastTime) / 1000, 0.04);
  lastTime = now;

  pollWheel();
  evaluateAdaptivePerformance(dt);
  updateAtmosphereMotion(dt);

  if (!isMenuOpen && !isRaceFinished) {
    if (sessionPhase === 'quali') {
      qualiRemainingSec = Math.max(0, qualiRemainingSec - dt);
      const lapCountDisplay = document.getElementById('lapCountDisplay');
      if (lapCountDisplay) {
        const qm = Math.floor(qualiRemainingSec / 60);
        const qs = Math.floor(qualiRemainingSec % 60);
        lapCountDisplay.textContent = `${qm}:${String(qs).padStart(2, '0')}`;
      }
      if (qualiRemainingSec <= 0) {
        endQualifyingSession();
      }
    }

    if (isPitFreezing) {
      pitFreezeRemaining -= dt;
      car.vx = 0;
      car.vz = 0;
      car.yawRate = 0;
      car.throttle = 0;
      car.brake = 1.0;

      // Frozen pit time does not count on the lap clock.
      car.lapStartTime += dt * 1000;
      aiCars.forEach(ai => { ai.lapStartTime += dt * 1000; });

      const timerText = document.getElementById('pitTimerCount');
      const timerBar  = document.getElementById('pitTimerBar');
      if (timerText) timerText.textContent = `${Math.max(0, pitFreezeRemaining).toFixed(1)}s`;
      if (timerBar) timerBar.style.width = `${Math.max(0, (pitFreezeRemaining / 5.0) * 100)}%`;

      if (pitFreezeRemaining <= 0) {
        isPitFreezing = false;
        const overlay = document.getElementById('pitFreezeOverlay');
        if (overlay) overlay.classList.add('hidden');
      }

      stepAiPhysics(dt * 0.5);
      stepAiPhysics(dt * 0.5);
    } else if (raceStartState !== 'none') {
      updateRaceStart(dt);
    } else {
      stepPlayerPhysics(dt * 0.5);
      stepPlayerPhysics(dt * 0.5);
      stepAiPhysics(dt * 0.5);
      stepAiPhysics(dt * 0.5);
    }
  }

  updateStartReaction();
  updateSmokePuffs(dt);
  updateSparkParticles(dt);
  updateFxPools(dt);
  puddleReflectFrame++;
  if (mpMode) { broadcastMpState(); updateRemoteCars(dt); }
  updateVisualsAndHUD(dt);
  updateSunShadowFollow();

  // Motion blur follows real speed and eases in and out, so it ramps up smoothly.
  const speedForBlur = THREE.MathUtils.clamp(Math.hypot(car.vx, car.vz) / 82, 0, 1);
  const blurTarget = (!isMenuOpen && !isRaceFinished && raceStartState === 'none' && !isPitFreezing)
    ? Math.min(1, Math.pow(speedForBlur, 1.6) + (car.drsActive ? 0.12 : 0))
    : 0;
  postFX.blur = THREE.MathUtils.lerp(postFX.blur, blurTarget, 1 - Math.exp(-6 * dt));
  renderFrame();
}

// ---------------------------------------------------------------------------
// P2P MULTIPLAYER LOBBY + RACE SYNC
// ---------------------------------------------------------------------------
const MP_COLORS = [0xff3355, 0x33ff88, 0xffaa33, 0xaa33ff, 0x33aaff, 0xffff33, 0xff33aa];

function openMpLobby() {
  const m = document.getElementById('mpLobbyModal');
  if (m) m.classList.remove('hidden');
  const st = document.getElementById('mpStatus');
  if (st) st.textContent = '';
  const cd = document.getElementById('mpConnected');
  if (cd) cd.textContent = '';
  const sb = document.getElementById('mpStartBtn');
  if (sb) sb.classList.add('hidden');
}

function closeMpLobby() {
  const m = document.getElementById('mpLobbyModal');
  if (m) m.classList.add('hidden');
}

function mpCleanup() {
  if (mpEngine) { try { mpEngine.destroy(); } catch(e){} mpEngine = null; }
  remoteCars.forEach(rc => { if (rc.visual && rc.visual.root) scene.remove(rc.visual.root); });
  remoteCars = [];
  mpMode = false;
}

function setupMpHost() {
  mpCleanup();
  mpIsHost = true;
  mpEngine = new MultiPeerEngine({
    gamePrefix: 'racing',
    maxPlayers: 8,
    onStatus: (s) => {
      const el = document.getElementById('mpStatus');
      if (el) el.textContent = s;
    },
    onPlayerJoined: (client) => {
      const el = document.getElementById('mpConnected');
      if (el) el.textContent = `Connected: ${mpEngine.clientConns.length + 1} / 8`;
      const sb = document.getElementById('mpStartBtn');
      if (sb) sb.classList.remove('hidden');
    },
    onPlayerLeft: () => {
      const el = document.getElementById('mpConnected');
      if (el && mpEngine) el.textContent = `Connected: ${mpEngine.clientConns.length + 1} / 8`;
    },
    onData: (data, client) => handleMpMessage(data, client)
  });
  const code = mpEngine.initHost();
  const codeEl = document.getElementById('mpHostCode');
  if (codeEl) { codeEl.classList.remove('hidden'); codeEl.textContent = `Room code: ${code.toUpperCase()}`; }
  const sb = document.getElementById('mpStartBtn');
  if (sb) sb.classList.remove('hidden');
}

function setupMpJoin(code) {
  mpCleanup();
  mpIsHost = false;
  mpEngine = new MultiPeerEngine({
    gamePrefix: 'racing',
    maxPlayers: 8,
    onStatus: (s) => {
      const el = document.getElementById('mpStatus');
      if (el) el.textContent = s;
    },
    onPlayerJoined: () => {},
    onData: (data, client) => handleMpMessage(data, client)
  });
  mpEngine.initJoin(code);
}

function handleMpMessage(data, client) {
  if (!data || !data.type) return;
  if (data.type === '_SYS_ASSIGN_SLOT') return;
  if (data.type === '_SYS_LOBBY_UPDATE') {
    const el = document.getElementById('mpConnected');
    if (el) el.textContent = `Connected: ${data.totalConnected} / ${data.maxPlayers}`;
    return;
  }
  if (data.type === 'MP_START') {
    mpMode = true;
    isMenuOpen = false;
    isRaceFinished = false;
    seasonActive = false;
    sessionType = 'race';
    sessionPhase = 'race';
    cancelRaceStart();
    const mo = document.getElementById('mainMenuOverlay');
    if (mo) mo.classList.add('hidden');
    const fm = document.getElementById('chequeredModal');
    if (fm) fm.classList.add('hidden');
    loadCircuit(data.circuit || 'solaris');
    try { spawnAiGrid(0); } catch(e){}
    toggleRacingLine(false);
    repairAndResetDamage();
    resetCarToStart();
    const lapEl = document.getElementById('lapCountDisplay');
    if (lapEl) lapEl.textContent = `1 / ${targetRaceLaps}`;
    const badge = document.getElementById('towerSessionBadge');
    if (badge) { badge.textContent = 'RACE'; badge.className = 'tower-badge race'; }
    const lbl = document.getElementById('sessionModeLabel');
    if (lbl) lbl.textContent = 'LAP';
    setupRemoteCars(data.roster || []);
    closeMpLobby();
    mpLastBroadcast = 0;
    return;
  }
  if (data.type === 'MP_STATE') {
    const rc = remoteCars.find(r => r.playerIndex === data.playerIndex);
    if (rc) {
      rc.target = { x: data.x, z: data.z, yaw: data.yaw };
    }
    return;
  }
}

function setupRemoteCars(roster) {
  remoteCars.forEach(rc => { if (rc.visual && rc.visual.root) scene.remove(rc.visual.root); });
  remoteCars = [];
  const myIdx = mpEngine ? (mpEngine.myPlayerIndex || 0) : 0;
  roster.forEach((p) => {
    if (p.playerIndex === myIdx) return;
    const color = MP_COLORS[p.playerIndex % MP_COLORS.length];
    const visual = createGT3CarModel(color);
    if (visual.root) visual.root.visible = false;
    remoteCars.push({
      playerIndex: p.playerIndex,
      name: p.name || ('Player ' + (p.playerIndex + 1)),
      visual, target: null, x: 0, z: 0, yaw: 0,
      trackIdx: -1, wheelRot: 0, lastX: null, lastZ: null
    });
  });
}

function startMpRace() {
  if (!mpEngine || !mpEngine.isHost) return;
  const roster = [{ playerIndex: 0, name: 'Host' }, ...mpEngine.clientConns.map(c => ({ playerIndex: c.playerIndex, name: c.name }))];
  const circuit = (document.getElementById('menuCircuitSelect') || {}).value || 'solaris';
  mpEngine.broadcast({ type: 'MP_START', circuit, roster });
  handleMpMessage({ type: 'MP_START', circuit, roster }, null);
}

setTimeout(() => {
  const btn = document.getElementById('mpLobbyBtn');
  if (btn) btn.addEventListener('click', openMpLobby);
  const closeBtn = document.getElementById('mpCloseBtn');
  if (closeBtn) closeBtn.addEventListener('click', closeMpLobby);
  const hostBtn = document.getElementById('mpHostBtn');
  if (hostBtn) hostBtn.addEventListener('click', setupMpHost);
  const joinBtn = document.getElementById('mpJoinBtn');
  if (joinBtn) joinBtn.addEventListener('click', () => {
    const code = (document.getElementById('mpJoinInput') || {}).value || '';
    if (code.trim()) setupMpJoin(code.trim());
  });
  const startBtn = document.getElementById('mpStartBtn');
  if (startBtn) startBtn.addEventListener('click', startMpRace);
}, 0);

function broadcastMpState() {
  if (!mpMode || !mpEngine) return;
  const now = performance.now();
  if (now - mpLastBroadcast < 50) return;
  mpLastBroadcast = now;
  mpEngine.send({ type: 'MP_STATE', playerIndex: (mpEngine.myPlayerIndex || 0), x: car.x, z: car.z, yaw: car.yaw });
}

function updateRemoteCars(dt) {
  remoteCars.forEach(rc => {
    if (!rc.target) return;
    const t = rc.target;
    if (rc.lastX === null) {
      rc.x = t.x; rc.z = t.z; rc.yaw = t.yaw;
      if (rc.visual && rc.visual.root) rc.visual.root.visible = true;
    } else {
      rc.x += (t.x - rc.x) * Math.min(1, dt * 8);
      rc.z += (t.z - rc.z) * Math.min(1, dt * 8);
      let dy = t.yaw - rc.yaw;
      while (dy > Math.PI) dy -= 2*Math.PI;
      while (dy < -Math.PI) dy += 2*Math.PI;
      rc.yaw += dy * Math.min(1, dt * 10);
    }
    if (rc.visual && rc.visual.root) {
      // Roll the wheels from the distance the car moved, and sit on the track surface.
      const moved = rc.lastX === null ? 0 : Math.hypot(rc.x - rc.lastX, rc.z - rc.lastZ);
      rc.wheelRot += moved / 0.35;
      rc.lastX = rc.x; rc.lastZ = rc.z;
      const nearest = findNearestTrackSample(rc.x, rc.z, rc.trackIdx);
      rc.trackIdx = nearest.index;
      rc.visual.root.position.set(rc.x, nearest.sample.pt.y, rc.z);
      rc.visual.root.rotation.y = rc.yaw;
      rc.visual.wheels.forEach((w) => { w.rollMesh.rotation.x = (w.spinSign || 1) * rc.wheelRot; });
    }
  });
}
