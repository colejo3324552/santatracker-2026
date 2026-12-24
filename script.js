import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

const LAUNCH_UTC = Date.UTC(2026, 11, 24, 10, 0, 0); // 10:00 UTC = 04:00 CST Dec 24
const EARTH_R = 2.0;
const MIN_ZOOM = 2.35;
const MAX_ZOOM = 10.5;

// Massive 60-stop route spanning the entire globe
const stops = [
  { name: "Kiritimati, Kiribati", short: "Kiritimati", detail: "The first stop • UTC+14", lat: 1.8721, lng: -157.4278, gifts: 600000 },
  { name: "Apia, Samoa", short: "Apia", detail: "South Pacific", lat: -13.8333, lng: -171.7667, gifts: 1750000 },
  { name: "Suva, Fiji", short: "Suva", detail: "Melanesia", lat: -18.1416, lng: 178.4419, gifts: 3900000 },
  { name: "Auckland, New Zealand", short: "Auckland", detail: "North Island", lat: -36.8509, lng: 174.7645, gifts: 7250000 },
  { name: "Wellington, New Zealand", short: "Wellington", detail: "Capital City", lat: -41.2865, lng: 174.7762, gifts: 10500000 },
  { name: "Sydney, Australia", short: "Sydney", detail: "East Coast", lat: -33.8688, lng: 151.2093, gifts: 22500000 },
  { name: "Melbourne, Australia", short: "Melbourne", detail: "Victoria", lat: -37.8136, lng: 144.9631, gifts: 34000000 },
  { name: "Port Moresby, PNG", short: "Port Moresby", detail: "Papua New Guinea", lat: -9.4438, lng: 147.1803, gifts: 41000000 },
  { name: "Tokyo, Japan", short: "Tokyo", detail: "East Asia", lat: 35.6762, lng: 139.6503, gifts: 75000000 },
  { name: "Kyoto, Japan", short: "Kyoto", detail: "Kansai Region", lat: 35.0116, lng: 135.7681, gifts: 92500000 },
  { name: "Seoul, South Korea", short: "Seoul", detail: "Korean Peninsula", lat: 37.5665, lng: 126.9780, gifts: 120000000 },
  { name: "Beijing, China", short: "Beijing", detail: "North China", lat: 39.9042, lng: 116.4074, gifts: 190000000 },
  { name: "Shanghai, China", short: "Shanghai", detail: "East China", lat: 31.2304, lng: 121.4737, gifts: 275000000 },
  { name: "Taipei, Taiwan", short: "Taipei", detail: "East Asia", lat: 25.0330, lng: 121.5654, gifts: 310000000 },
  { name: "Manila, Philippines", short: "Manila", detail: "Southeast Asia", lat: 14.5995, lng: 120.9842, gifts: 375000000 },
  { name: "Jakarta, Indonesia", short: "Jakarta", detail: "Java", lat: -6.2088, lng: 106.8456, gifts: 460000000 },
  { name: "Singapore", short: "Singapore", detail: "Malay Peninsula", lat: 1.3521, lng: 103.8198, gifts: 525000000 },
  { name: "Kuala Lumpur, Malaysia", short: "Kuala Lumpur", detail: "Malaysia", lat: 3.1390, lng: 101.6869, gifts: 590000000 },
  { name: "Bangkok, Thailand", short: "Bangkok", detail: "Southeast Asia", lat: 13.7563, lng: 100.5018, gifts: 675000000 },
  { name: "Dhaka, Bangladesh", short: "Dhaka", detail: "South Asia", lat: 23.8103, lng: 90.4125, gifts: 800000000 },
  { name: "Kathmandu, Nepal", short: "Kathmandu", detail: "Himalayas", lat: 27.7172, lng: 85.3240, gifts: 840000000 },
  { name: "New Delhi, India", short: "New Delhi", detail: "North India", lat: 28.6139, lng: 77.2090, gifts: 1050000000 },
  { name: "Mumbai, India", short: "Mumbai", detail: "West Coast India", lat: 19.0760, lng: 72.8777, gifts: 1300000000 },
  { name: "Karachi, Pakistan", short: "Karachi", detail: "Arabian Sea Coast", lat: 24.8607, lng: 67.0011, gifts: 1475000000 },
  { name: "Dubai, UAE", short: "Dubai", detail: "Middle East", lat: 25.2048, lng: 55.2708, gifts: 1550000000 },
  { name: "Riyadh, Saudi Arabia", short: "Riyadh", detail: "Arabian Peninsula", lat: 24.7136, lng: 46.6753, gifts: 1675000000 },
  { name: "Nairobi, Kenya", short: "Nairobi", detail: "East Africa", lat: -1.2921, lng: 36.8219, gifts: 1900000000 },
  { name: "Cairo, Egypt", short: "Cairo", detail: "North Africa", lat: 30.0444, lng: 31.2357, gifts: 2100000000 },
  { name: "Athens, Greece", short: "Athens", detail: "Southern Europe", lat: 37.9838, lng: 23.7275, gifts: 2225000000 },
  { name: "Istanbul, Turkey", short: "Istanbul", detail: "Eurasia", lat: 41.0082, lng: 28.9784, gifts: 2400000000 },
  { name: "Rome, Italy", short: "Rome", detail: "Mediterranean", lat: 41.9028, lng: 12.4964, gifts: 2550000000 },
  { name: "Berlin, Germany", short: "Berlin", detail: "Central Europe", lat: 52.5200, lng: 13.4050, gifts: 2725000000 },
  { name: "Paris, France", short: "Paris", detail: "Western Europe", lat: 48.8566, lng: 2.3522, gifts: 2900000000 },
  { name: "Madrid, Spain", short: "Madrid", detail: "Iberian Peninsula", lat: 40.4168, lng: -3.7038, gifts: 3075000000 },
  { name: "London, UK", short: "London", detail: "United Kingdom", lat: 51.5072, lng: -0.1276, gifts: 3250000000 },
  { name: "Dublin, Ireland", short: "Dublin", detail: "Ireland", lat: 53.3498, lng: -6.2603, gifts: 3350000000 },
  { name: "Reykjavik, Iceland", short: "Reykjavik", detail: "North Atlantic", lat: 64.1466, lng: -21.9426, gifts: 3400000000 },
  { name: "Nuuk, Greenland", short: "Nuuk", detail: "Greenland", lat: 64.1814, lng: -51.6941, gifts: 3450000000 },
  { name: "Rio de Janeiro, Brazil", short: "Rio", detail: "South America", lat: -22.9068, lng: -43.1729, gifts: 3750000000 },
  { name: "São Paulo, Brazil", short: "São Paulo", detail: "Brazil", lat: -23.5505, lng: -46.6333, gifts: 4100000000 },
  { name: "Buenos Aires, Argentina", short: "Buenos Aires", detail: "Argentina", lat: -34.6037, lng: -58.3816, gifts: 4300000000 },
  { name: "Santiago, Chile", short: "Santiago", detail: "Andes", lat: -33.4489, lng: -70.6693, gifts: 4475000000 },
  { name: "Lima, Peru", short: "Lima", detail: "Pacific Coast", lat: -12.0464, lng: -77.0428, gifts: 4650000000 },
  { name: "Bogotá, Colombia", short: "Bogotá", detail: "Colombia", lat: 4.7110, lng: -74.0721, gifts: 4875000000 },
  { name: "Panama City, Panama", short: "Panama City", detail: "Central America", lat: 8.9824, lng: -79.5199, gifts: 4975000000 },
  { name: "San José, Costa Rica", short: "San José", detail: "Central America", lat: 9.9281, lng: -84.0907, gifts: 5050000000 },
  { name: "Mexico City, Mexico", short: "Mexico City", detail: "North America", lat: 19.4326, lng: -99.1332, gifts: 5500000000 },
  { name: "Miami, USA", short: "Miami", detail: "Florida", lat: 25.7617, lng: -80.1918, gifts: 5750000000 },
  { name: "New York, USA", short: "New York", detail: "East Coast USA", lat: 40.7128, lng: -74.0060, gifts: 6250000000 },
  { name: "Toronto, Canada", short: "Toronto", detail: "Canada", lat: 43.6510, lng: -79.3470, gifts: 6500000000 },
  { name: "Chicago, USA", short: "Chicago", detail: "Midwest USA", lat: 41.8781, lng: -87.6298, gifts: 6800000000 },
  { name: "Houston, USA", short: "Houston", detail: "Texas", lat: 29.7604, lng: -95.3698, gifts: 7100000000 },
  { name: "Denver, USA", short: "Denver", detail: "Rocky Mountains", lat: 39.7392, lng: -104.9903, gifts: 7350000000 },
  { name: "Los Angeles, USA", short: "Los Angeles", detail: "Southern California", lat: 34.0522, lng: -118.2437, gifts: 7750000000 },
  { name: "San Francisco, USA", short: "San Francisco", detail: "Northern California", lat: 37.7749, lng: -122.4194, gifts: 8050000000 },
  { name: "Seattle, USA", short: "Seattle", detail: "Pacific Northwest", lat: 47.6062, lng: -122.3321, gifts: 8250000000 },
  { name: "Vancouver, Canada", short: "Vancouver", detail: "British Columbia", lat: 49.2827, lng: -123.1207, gifts: 8400000000 },
  { name: "Anchorage, USA", short: "Anchorage", detail: "Alaska", lat: 61.2181, lng: -149.9003, gifts: 8550000000 },
  { name: "Honolulu, USA", short: "Honolulu", detail: "Hawaii", lat: 21.3099, lng: -157.8581, gifts: 8750000000 },
  { name: "North Pole", short: "North Pole", detail: "Mission complete • Back home", lat: 90, lng: 0, gifts: 9000000000 }
];

const $ = id => document.getElementById(id);
const mapEl = $('map');
const labelsLayer = $('labelsLayer');

// 1. Scene Setup
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x020813);

const camera = new THREE.PerspectiveCamera(38, 1, 0.05, 100);
let targetZoom = 6.2;
camera.position.z = targetZoom;

const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;
mapEl.appendChild(renderer.domElement);

const world = new THREE.Group();
scene.add(world);

// Math helper for coordinates
function latLngToVec(lat, lng, r = EARTH_R) {
  const phi = (90 - lat) * Math.PI / 180;
  const theta = (lng + 180) * Math.PI / 180;
  return new THREE.Vector3(
    -r * Math.sin(phi) * Math.cos(theta),
    r * Math.cos(phi),
    r * Math.sin(phi) * Math.sin(theta)
  );
}

// Compute accurate real-time sun position
function getRealSunDirection() {
  const now = new Date();
  const start = new Date(Date.UTC(now.getUTCFullYear(), 0, 0));
  const dayOfYear = Math.floor((now - start) / 86400000);
  const declination = -23.44 * Math.cos((2 * Math.PI / 365) * (dayOfYear + 10));
  const utcHours = now.getUTCHours() + now.getUTCMinutes() / 60 + now.getUTCSeconds() / 3600;
  const subSolarLng = (12 - utcHours) * 15;
  return latLngToVec(declination, subSolarLng, 1).normalize();
}

// Textures & Loaders
function makeFallbackTexture(isNight = false) {
  const c = document.createElement('canvas');
  c.width = 1024; c.height = 512;
  const x = c.getContext('2d');
  x.fillStyle = isNight ? '#040914' : '#0b3557';
  x.fillRect(0, 0, 1024, 512);
  x.fillStyle = isNight ? '#0e1726' : '#4d7850';
  const shapes = [
    [[-168,70],[-140,72],[-120,55],[-105,48],[-95,28],[-80,8],[-100,15],[-120,30],[-130,48]],
    [[-80,10],[-60,8],[-45,-10],[-50,-30],[-70,-55],[-78,-25]],
    [[-12,70],[35,70],[50,48],[38,25],[30,5],[15,-35],[-5,-30],[-18,5]],
    [[35,70],[90,72],[145,55],[155,40],[120,10],[100,5],[70,25],[45,35]],
    [[112,-10],[150,-15],[153,-35],[130,-45],[114,-30]]
  ];
  for (const poly of shapes) {
    x.beginPath();
    poly.forEach(([lon, lat], i) => {
      const a = (lon + 180) / 360 * 1024;
      const b = (90 - lat) / 180 * 512;
      i ? x.lineTo(a, b) : x.moveTo(a, b);
    });
    x.closePath();
    x.fill();
  }
  if (isNight) {
    for (const s of stops) {
      const a = (s.lng + 180) / 360 * 1024;
      const b = (90 - s.lat) / 180 * 512;
      const g = x.createRadialGradient(a, b, 0, a, b, 9);
      g.addColorStop(0, 'rgba(255, 220, 130, 0.9)');
      g.addColorStop(1, 'rgba(255, 160, 40, 0)');
      x.fillStyle = g;
      x.beginPath(); x.arc(a, b, 9, 0, Math.PI * 2); x.fill();
    }
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// 2. Custom Day/Night Shaders (Earth & Atmosphere)
const earthUniforms = {
  dayMap: { value: makeFallbackTexture(false) },
  nightMap: { value: makeFallbackTexture(true) },
  sunDir: { value: getRealSunDirection() },
  forceDay: { value: 0.0 },
  forceNight: { value: 0.0 }
};

const earthMaterial = new THREE.ShaderMaterial({
  uniforms: earthUniforms,
  vertexShader: `
    varying vec2 vUv;
    varying vec3 vLocalNormal;
    void main() {
      vUv = uv;
      vLocalNormal = normalize(normal);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    uniform sampler2D dayMap;
    uniform sampler2D nightMap;
    uniform vec3 sunDir;
    uniform float forceDay;
    uniform float forceNight;
    
    varying vec2 vUv;
    varying vec3 vLocalNormal;

    void main() {
      vec3 dayColor = texture2D(dayMap, vUv).rgb;
      vec3 nightColor = texture2D(nightMap, vUv).rgb;

      float sunDot = dot(normalize(vLocalNormal), normalize(sunDir));
      float dayFactor = smoothstep(-0.15, 0.22, sunDot);
      
      // Blend factors based on UI buttons
      dayFactor = mix(dayFactor, 1.0, forceDay);
      dayFactor = mix(dayFactor, 0.0, forceNight);

      vec3 boostedNight = nightColor * vec3(1.5, 1.35, 1.1) + dayColor * 0.04;
      
      // Amber twilight band
      float twilight = exp(-pow(sunDot * 5.0, 2.0)) * (1.0 - forceDay) * (1.0 - forceNight);
      vec3 twilightColor = vec3(0.8, 0.35, 0.15) * twilight * 0.18;

      vec3 finalColor = mix(boostedNight, dayColor * 1.05, dayFactor) + twilightColor;
      gl_FragColor = vec4(finalColor, 1.0);
    }
  `
});

const earth = new THREE.Mesh(new THREE.SphereGeometry(EARTH_R, 128, 128), earthMaterial);
world.add(earth);

// Dynamic Atmosphere Shader (Glows on the sun-lit side)
const atmosMat = new THREE.ShaderMaterial({
  uniforms: earthUniforms,
  vertexShader: `
    varying vec3 vNormal;
    varying vec3 vLocalNormal;
    varying vec3 vViewPosition;
    void main() {
      vLocalNormal = normalize(normal);
      vNormal = normalize(normalMatrix * normal);
      vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
      vViewPosition = -mvPos.xyz;
      gl_Position = projectionMatrix * mvPos;
    }
  `,
  fragmentShader: `
    uniform vec3 sunDir;
    uniform float forceDay;
    uniform float forceNight;
    
    varying vec3 vNormal;
    varying vec3 vLocalNormal;
    varying vec3 vViewPosition;
    
    void main() {
      // Fresnel edge glow
      float intensity = pow(0.68 - dot(vNormal, normalize(vViewPosition)), 3.2);
      
      // Calculate if this side faces the sun
      float sunDot = dot(vLocalNormal, normalize(sunDir));
      float dayFactor = smoothstep(-0.25, 0.15, sunDot);
      
      dayFactor = mix(dayFactor, 1.0, forceDay);
      dayFactor = mix(dayFactor, 0.0, forceNight);
      
      vec3 atmColor = vec3(0.28, 0.65, 1.0) * mix(0.08, 1.0, dayFactor);
      gl_FragColor = vec4(atmColor, 1.0) * clamp(intensity, 0.0, 1.0);
    }
  `,
  blending: THREE.AdditiveBlending,
  side: THREE.BackSide,
  transparent: true,
  depthWrite: false
});
world.add(new THREE.Mesh(new THREE.SphereGeometry(EARTH_R + 0.15, 96, 96), atmosMat));

// Load High-Res Textures
const loader = new THREE.TextureLoader();
const maxAniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());
let loadedCount = 0;
const checkLoaded = () => { if (++loadedCount >= 2) $('globeLoading').style.opacity = '0'; };

loader.load('https://cdn.jsdelivr.net/npm/three-globe@2.31.1/example/img/earth-blue-marble.jpg', tex => {
  tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = maxAniso;
  earthUniforms.dayMap.value = tex; checkLoaded();
}, undefined, checkLoaded);

loader.load('https://cdn.jsdelivr.net/npm/three-globe@2.31.1/example/img/earth-night.jpg', tex => {
  tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = maxAniso;
  earthUniforms.nightMap.value = tex; checkLoaded();
}, undefined, checkLoaded);

// Procedural Clouds
function makeCloudTexture() {
  const c = document.createElement('canvas'); c.width = 512; c.height = 256;
  const ctx = c.getContext('2d');
  for (let i = 0; i < 150; i++) {
    const cx = Math.random() * 512, cy = Math.random() * 256;
    const rx = 14 + Math.random() * 40, ry = 5 + Math.random() * 12;
    const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, rx);
    grad.addColorStop(0, 'rgba(255,255,255,0.22)');
    grad.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.save(); ctx.translate(cx, cy); ctx.scale(1, ry / rx);
    ctx.fillStyle = grad; ctx.beginPath(); ctx.arc(0, 0, rx, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  }
  const t = new THREE.CanvasTexture(c); t.wrapS = THREE.RepeatWrapping; return t;
}
const clouds = new THREE.Mesh(
  new THREE.SphereGeometry(EARTH_R + 0.015, 64, 64),
  new THREE.MeshBasicMaterial({ map: makeCloudTexture(), transparent: true, opacity: 0.28, depthWrite: false })
);
world.add(clouds);

// Starfield
const starPos = [];
for (let i = 0; i < 2000; i++) {
  const r = THREE.MathUtils.randFloat(12, 32);
  const t = Math.random() * Math.PI * 2;
  const p = Math.acos(THREE.MathUtils.randFloatSpread(2));
  starPos.push(r * Math.sin(p) * Math.cos(t), r * Math.cos(p), r * Math.sin(p) * Math.sin(t));
}
const sg = new THREE.BufferGeometry();
sg.setAttribute('position', new THREE.Float32BufferAttribute(starPos, 3));
scene.add(new THREE.Points(sg, new THREE.PointsMaterial({ color: 0xcfe4ff, size: 0.04, transparent: true, opacity: 0.8 })));

// 3D Flight Arcs
const routePoints = [];
for (let i = 0; i < stops.length - 1; i++) {
  const a = latLngToVec(stops[i].lat, stops[i].lng, EARTH_R + 0.025);
  const b = latLngToVec(stops[i + 1].lat, stops[i + 1].lng, EARTH_R + 0.025);
  const mid = a.clone().add(b).multiplyScalar(0.5);
  const arcHeight = 0.08 + a.distanceTo(b) * 0.08;
  mid.normalize().multiplyScalar(EARTH_R + arcHeight);
  routePoints.push(...new THREE.QuadraticBezierCurve3(a, mid, b).getPoints(24));
}
world.add(new THREE.Line(
  new THREE.BufferGeometry().setFromPoints(routePoints),
  new THREE.LineBasicMaterial({ color: 0xffd477, transparent: true, opacity: 0.45 })
));

// HTML labels (3D dots removed)
const cityLabels = stops.map((stop, idx) => {
  const pos = latLngToVec(stop.lat, stop.lng, EARTH_R + 0.025);
  const el = document.createElement('div');
  el.className = 'city-label'; el.textContent = stop.short;
  labelsLayer.appendChild(el);
  return { stop, idx, localPos: pos, el, active: false };
});

// Santa Sprite
const sc = document.createElement('canvas'); sc.width = sc.height = 128;
const cx = sc.getContext('2d');
cx.shadowColor = '#ffd477'; cx.shadowBlur = 24; cx.font = '86px serif';
cx.textAlign = 'center'; cx.textBaseline = 'middle'; cx.fillText('🎅', 64, 66);
const santa = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(sc), transparent: true, depthTest: true, depthWrite: false }));
santa.scale.set(0.28, 0.28, 1);
world.add(santa);

function setSanta(lat, lng) {
  santa.position.copy(latLngToVec(lat, lng, EARTH_R + 0.055));
}
setSanta(90, 0);

// 3. Controls & Interaction
let targetRotX = 0.35, targetRotY = -1.2;
world.rotation.set(targetRotX, targetRotY, 0);
let isDragging = false, lastX = 0, lastY = 0, autoRotate = true, followSanta = true;
let activePinchDist = null;
const canvas = renderer.domElement;

canvas.addEventListener('pointerdown', e => {
  isDragging = true; autoRotate = false;
  lastX = e.clientX; lastY = e.clientY;
  canvas.setPointerCapture(e.pointerId);
});
canvas.addEventListener('pointermove', e => {
  if (!isDragging) return;
  const zoomFactor = THREE.MathUtils.clamp((camera.position.z - EARTH_R) / 4.2, 0.14, 1.0);
  targetRotY += (e.clientX - lastX) * 0.007 * zoomFactor;
  targetRotX = THREE.MathUtils.clamp(targetRotX + (e.clientY - lastY) * 0.007 * zoomFactor, -1.45, 1.45);
  lastX = e.clientX; lastY = e.clientY;
});
canvas.addEventListener('pointerup', () => isDragging = false);
canvas.addEventListener('pointercancel', () => isDragging = false);

canvas.addEventListener('wheel', e => {
  e.preventDefault();
  targetZoom = THREE.MathUtils.clamp(targetZoom + e.deltaY * 0.0028, MIN_ZOOM, MAX_ZOOM);
}, { passive: false });

canvas.addEventListener('touchstart', e => {
  if (e.touches.length === 2) {
    isDragging = false;
    activePinchDist = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
  }
}, { passive: true });
canvas.addEventListener('touchmove', e => {
  if (e.touches.length === 2 && activePinchDist !== null) {
    e.preventDefault();
    const dist = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
    targetZoom = THREE.MathUtils.clamp(targetZoom + (activePinchDist - dist) * 0.012, MIN_ZOOM, MAX_ZOOM);
    activePinchDist = dist;
  }
}, { passive: false });
canvas.addEventListener('touchend', () => activePinchDist = null);

$('zoomInBtn').addEventListener('click', () => targetZoom = THREE.MathUtils.clamp(targetZoom - 0.85, MIN_ZOOM, MAX_ZOOM));
$('zoomOutBtn').addEventListener('click', () => targetZoom = THREE.MathUtils.clamp(targetZoom + 0.85, MIN_ZOOM, MAX_ZOOM));
$('followBtn').addEventListener('click', () => {
  followSanta = !followSanta;
  $('followBtn').classList.toggle('active', followSanta);
});

// Day/Night cycling with smooth shader lerping
let currentMode = 0, targetForceDay = 0, targetForceNight = 0;
const sunModes = [
  { icon: '◐', title: 'Live Day/Night (UTC)', td: 0, tn: 0 },
  { icon: '☀', title: 'Always Day', td: 1, tn: 0 },
  { icon: '☾', title: 'Always Night (City Lights)', td: 0, tn: 1 }
];
$('sunModeBtn').addEventListener('click', () => {
  currentMode = (currentMode + 1) % sunModes.length;
  const m = sunModes[currentMode];
  targetForceDay = m.td;
  targetForceNight = m.tn;
  $('sunModeBtn').textContent = m.icon;
  $('sunModeBtn').title = m.title;
  $('sunModeBtn').classList.toggle('active', currentMode !== 0);
});

function resize() {
  const w = mapEl.clientWidth, h = mapEl.clientHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h; camera.updateProjectionMatrix();
}
new ResizeObserver(resize).observe(mapEl);
resize();

// 4. Mission Logic & UI Updates
let previewTimer = null, previewIndex = 0, previewProgress = 0, launchLogged = false;

function addFeed(icon, title, copy) {
  const item = document.createElement('div');
  item.className = 'feed-item';
  item.innerHTML = `<div class="feed-icon">${icon}</div><div><strong>${title}</strong>${copy}</div>`;
  $('activityFeed').prepend(item);
  while ($('activityFeed').children.length > 5) $('activityFeed').lastElementChild.remove();
}

function updateCountdown() {
  const diff = LAUNCH_UTC - Date.now();
  if (diff <= 0) {
    ['days', 'hours', 'minutes', 'seconds'].forEach(id => $(id).textContent = '00');
    if (!previewTimer && !launchLogged) setMissionStarted();
    return;
  }
  const d = Math.floor(diff / 86400000), h = Math.floor((diff % 86400000) / 3600000);
  const m = Math.floor((diff % 3600000) / 60000), s = Math.floor((diff % 60000) / 1000);
  $('days').textContent = String(d).padStart(2, '0'); $('hours').textContent = String(h).padStart(2, '0');
  $('minutes').textContent = String(m).padStart(2, '0'); $('seconds').textContent = String(s).padStart(2, '0');
}

function setMissionStarted() {
  $('networkState').textContent = 'MISSION ACTIVE'; $('missionTag').textContent = 'IN FLIGHT';
  $('mainStatus').textContent = 'Santa is on his way!';
  $('statusCopy').textContent = 'The global journey has begun. Follow the route as Santa makes his way around the world.';
  $('mapStatus').innerHTML = 'MISSION ACTIVE<br>LIVE SIMULATION';
  if (!launchLogged) {
    addFeed('🚀', 'Santa has departed!', 'Kiritimati, Kiribati • The journey begins.');
    launchLogged = true;
  }
}

function focusOnLatLng(lat, lng) {
  targetRotX = THREE.MathUtils.clamp(THREE.MathUtils.degToRad(lat) * 0.85, -1.25, 1.25);
  targetRotY = THREE.MathUtils.degToRad(-lng - 90);
}

function showStop(i, p = 0) {
  const a = stops[i], b = stops[Math.min(i + 1, stops.length - 1)];
  const lat = a.lat + (b.lat - a.lat) * p;
  let dl = b.lng - a.lng;
  if (dl > 180) dl -= 360; else if (dl < -180) dl += 360;
  const lng = a.lng + dl * p;

  setSanta(lat, lng);
  if (followSanta && !isDragging) focusOnLatLng(lat, lng);

  cityLabels.forEach((lbl, idx) => {
    lbl.active = (idx === i);
    lbl.el.classList.toggle('active', lbl.active);
  });

  $('location').textContent = a.name;
  $('coordinates').textContent = `${lat.toFixed(2)}°, ${lng.toFixed(2)}° • ${a.detail}`;
  $('countries').textContent = String(i + 1);
  $('gifts').textContent = (Math.round(a.gifts / 100000) / 10).toFixed(1) + 'M';
  
  // Calculate running distance over 60 stops
  $('distance').textContent = Math.round(i * 1250 + p * 1250).toLocaleString() + ' km';
  $('speed').textContent = '25,000 km/h';
  
  const pct = Math.min(100, ((i + p) / (stops.length - 1)) * 100);
  $('routeFill').style.width = pct + '%';
  $('routePercent').textContent = Math.round(pct) + '% COMPLETE';
  $('mapStatus').innerHTML = 'SANTA IN TRANSIT<br>' + a.name.toUpperCase();
  $('mainStatus').textContent = 'Delivering Christmas magic';
  $('missionTag').textContent = 'IN FLIGHT';
  $('networkState').textContent = 'MISSION ACTIVE';
  if (p === 0 && i !== 0) addFeed('🎁', 'Arrived near ' + a.name, 'Santa is making deliveries in the area.');
}

function startPreview() {
  if (previewTimer) clearInterval(previewTimer);
  autoRotate = false; previewIndex = 0; previewProgress = 0; launchLogged = false;
  setMissionStarted(); showStop(0, 0);
  
  previewTimer = setInterval(() => {
    previewProgress += 0.06; // Slightly faster to accommodate 60 stops
    if (previewProgress >= 1) {
      previewProgress = 0; previewIndex++;
      if (previewIndex >= stops.length - 1) {
        clearInterval(previewTimer); previewTimer = null;
        showStop(stops.length - 1, 0);
        $('mainStatus').textContent = 'Mission complete!';
        $('missionTag').textContent = 'COMPLETE';
        $('networkState').textContent = 'MISSION COMPLETE';
        $('statusCopy').textContent = 'Santa has completed the simulated journey and returned to the North Pole.';
        addFeed('🏁', 'Mission complete', 'Santa has returned to the North Pole.');
        return;
      }
    }
    showStop(previewIndex, previewProgress);
  }, 160);
}

function resetPreview() {
  if (previewTimer) clearInterval(previewTimer);
  previewTimer = null; previewIndex = 0; previewProgress = 0; launchLogged = false; autoRotate = true;
  setSanta(90, 0);
  cityLabels.forEach((lbl, idx) => {
    lbl.active = (idx === stops.length - 1);
    lbl.el.classList.toggle('active', lbl.active);
  });
  $('countries').textContent = '0'; $('gifts').textContent = '0';
  $('distance').textContent = '0 km'; $('speed').textContent = '—';
  $('location').textContent = 'North Pole 🎄';
  $('coordinates').textContent = 'Awaiting takeoff • 90.00°, 0.00°';
  $('routeFill').style.width = '0%'; $('routePercent').textContent = '0% COMPLETE';
  $('mainStatus').textContent = 'Santa is preparing...';
  $('missionTag').textContent = 'STANDBY'; $('networkState').textContent = 'SYSTEM READY';
  $('statusCopy').textContent = 'The North Pole team is getting everything ready. Tracking begins when Christmas arrives in the world’s earliest time zone.';
  $('mapStatus').innerHTML = 'AWAITING DEPARTURE<br>DEC 24 • 04:00 CST';
  $('activityFeed').innerHTML =
    '<div class="feed-item"><div class="feed-icon">🛰️</div><div><strong>Tracking network initialized</strong>Waiting for the global launch window.</div></div>' +
    '<div class="feed-item"><div class="feed-icon">🌏</div><div><strong>First stop identified</strong>Kiritimati, Kiribati • UTC+14.</div></div>';
}

$('previewBtn').addEventListener('click', startPreview);
$('resetBtn').addEventListener('click', resetPreview);
updateCountdown(); setInterval(updateCountdown, 1000);

// Init states
setInterval(() => earthUniforms.sunDir.value.copy(getRealSunDirection()), 60000);
cityLabels[stops.length - 1].active = true;
cityLabels[stops.length - 1].el.classList.add('active');

// 5. Main Render Loop
const tmpWorld = new THREE.Vector3(), tmpProj = new THREE.Vector3(), camDir = new THREE.Vector3();

function animate() {
  requestAnimationFrame(animate);
  
  if (autoRotate && !isDragging) targetRotY += 0.0011;
  world.rotation.x += (targetRotX - world.rotation.x) * 0.09;
  world.rotation.y += (targetRotY - world.rotation.y) * 0.09;
  camera.position.z += (targetZoom - camera.position.z) * 0.1;
  clouds.rotation.y += 0.00022;

  // Smooth UI shader toggling
  earthUniforms.forceDay.value += (targetForceDay - earthUniforms.forceDay.value) * 0.1;
  earthUniforms.forceNight.value += (targetForceNight - earthUniforms.forceNight.value) * 0.1;

  // Dynamic sprite scaling
  const spriteScale = THREE.MathUtils.clamp((camera.position.z - 1.5) * 0.06, 0.12, 0.34);
  santa.scale.set(spriteScale, spriteScale, 1);

  renderer.render(scene, camera);

  // Update HTML City Labels (Transform changed to -50%, -50% to perfectly center)
  const w = mapEl.clientWidth, h = mapEl.clientHeight;
  const zoomRatio = THREE.MathUtils.clamp((5.8 - camera.position.z) / 2.2, 0, 1);
  
  for (const item of cityLabels) {
    tmpWorld.copy(item.localPos).applyMatrix4(world.matrixWorld);
    camDir.copy(camera.position).sub(tmpWorld).normalize();
    const facing = tmpWorld.clone().normalize().dot(camDir);

    if (facing < 0.08) { item.el.style.opacity = '0'; continue; }

    const opacity = item.active 
      ? THREE.MathUtils.clamp((facing - 0.08) * 3, 0, 1) 
      : zoomRatio * THREE.MathUtils.clamp((facing - 0.12) * 2.5, 0, 1);

    if (opacity < 0.05) { item.el.style.opacity = '0'; continue; }

    tmpProj.copy(tmpWorld).project(camera);
    item.el.style.opacity = opacity.toFixed(2);
    item.el.style.transform = `translate(${(tmpProj.x * 0.5 + 0.5) * w}px, ${(-tmpProj.y * 0.5 + 0.5) * h}px) translate(-50%, -50%)`;
  }
}
animate();
