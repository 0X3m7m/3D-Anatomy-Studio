import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

// ============================================================================
// Canonical VBL LAB-01 oks003 (1.0.0-rc1) Scene Metadata & Exact 7B Grouping
// ============================================================================
const SCENES = {
  complete: {
    id: 'complete',
    url: './assets/oks003_complete_assembly_preview.glb',
    title: 'Complete Assembly',
    statsText: '16 structures · 284,890 tris · glTF metres (×1000 = mm)',
    defaultTarget: new THREE.Vector3(0.010, 0.020, 0.000),
    defaultDist: 0.40,
  },
  rupture: {
    id: 'rupture',
    url: './assets/oks003_rupture_stumps_preview.glb',
    title: 'Rupture Stumps (s* = 0.37)',
    statsText: '4 structures · 73,864 tris · planar closed caps at s* = 0.37',
    defaultTarget: new THREE.Vector3(0.006, 0.016, -0.001),
    defaultDist: 0.36,
  },
};

const BONE_NODES = new Set(['femur', 'tibia', 'patella', 'fibula']);
const CORE_NODES = new Set(['femur', 'tibia', 'acl']);

const STRUCTURE_CATALOG = {
  // Core LAB-01 (3)
  femur: { label: 'Femur', group: 'Core LAB-01 (3)', role: 'Core reference bone (fixed)', swatch: '#EDE3D0', tris: 30000 },
  tibia: { label: 'Tibia', group: 'Core LAB-01 (3)', role: 'Core reference bone (anterior pull axis)', swatch: '#EDE3D0', tris: 30000 },
  acl: { label: 'Anterior Cruciate Ligament (ACL)', group: 'Core LAB-01 (3)', role: 'Load-bearing isolated ACL', swatch: '#E4CBB8', tris: 13500 },
  // Scene 2 Stumps
  acl_stump_femoral: { label: 'ACL Femoral Stump (s ≤ 0.37)', group: 'Pre-Split Rupture Stumps (2)', role: 'Closed planar cap (92 verts / 90 faces)', swatch: '#999999', tris: 6020 },
  acl_stump_tibial: { label: 'ACL Tibial Stump (s ≥ 0.37)', group: 'Pre-Split Rupture Stumps (2)', role: 'Closed planar cap (92 verts / 90 faces)', swatch: '#999999', tris: 7844 },
  // Optional Group 1: Other Ligaments (3) — Decision 7B
  pcl: { label: 'Posterior Cruciate Ligament (PCL)', group: 'Other Ligaments (3)', role: 'Visual context only (no load)', swatch: '#DBC7B2', tris: 4698 },
  mcl: { label: 'Medial Collateral Ligament (MCL)', group: 'Other Ligaments (3)', role: 'Visual context only (no load)', swatch: '#DBC7B2', tris: 19440 },
  lcl: { label: 'Lateral Collateral Ligament (LCL)', group: 'Other Ligaments (3)', role: 'Visual context only (1.380 mm source clearance)', swatch: '#DBC7B2', tris: 4638 },
  // Optional Group 2: Menisci (2) — Decision 7B
  meniscus_medial: { label: 'Medial Meniscus', group: 'Menisci (2)', role: 'Visual context only (no load)', swatch: '#DCC4A4', tris: 11664 },
  meniscus_lateral: { label: 'Lateral Meniscus', group: 'Menisci (2)', role: 'Visual context only (no load)', swatch: '#DCC4A4', tris: 12448 },
  // Optional Group 3: Articular Cartilage (4) — Decision 7B
  cartilage_femoral: { label: 'Femoral Articular Cartilage', group: 'Articular Cartilage (4)', role: 'Visual context only (5 µm manifold repair)', swatch: '#DCE7E6', tris: 40824 },
  cartilage_patellar: { label: 'Patellar Articular Cartilage', group: 'Articular Cartilage (4)', role: 'Visual context only (no load)', swatch: '#DCE7E6', tris: 21756 },
  cartilage_tibial_medial: { label: 'Medial Tibial Cartilage', group: 'Articular Cartilage (4)', role: 'Visual context only (no load)', swatch: '#DCE7E6', tris: 20580 },
  cartilage_tibial_lateral: { label: 'Lateral Tibial Cartilage', group: 'Articular Cartilage (4)', role: 'Visual context only (no load)', swatch: '#DCE7E6', tris: 25578 },
  // Optional Group 4: Adjacent Bones & Extensor (4) — Decision 7B
  patella: { label: 'Patella', group: 'Adjacent Bones & Extensor (4)', role: 'Visual context only (no load)', swatch: '#EDE3D0', tris: 17280 },
  fibula: { label: 'Fibula', group: 'Adjacent Bones & Extensor (4)', role: 'Visual context only (lateral landmark)', swatch: '#EDE3D0', tris: 7584 },
  patellar_ligament: { label: 'Patellar Ligament', group: 'Adjacent Bones & Extensor (4)', role: 'Visual context only (no load)', swatch: '#E5D8C6', tris: 12600 },
  quadriceps_tendon: { label: 'Quadriceps Tendon', group: 'Adjacent Bones & Extensor (4)', role: 'Visual context only (no load)', swatch: '#E5D8C6', tris: 12300 },
};

const COMPLETE_GROUPS = [
  { title: 'Core LAB-01 (3)', tag: 'Startup 7A', ids: ['femur', 'tibia', 'acl'] },
  { title: 'Other Ligaments (3)', tag: 'Optional 7B', ids: ['pcl', 'mcl', 'lcl'] },
  { title: 'Menisci (2)', tag: 'Optional 7B', ids: ['meniscus_medial', 'meniscus_lateral'] },
  { title: 'Articular Cartilage (4)', tag: 'Optional 7B', ids: ['cartilage_femoral', 'cartilage_patellar', 'cartilage_tibial_medial', 'cartilage_tibial_lateral'] },
  { title: 'Adjacent Bones & Extensor (4)', tag: 'Optional 7B', ids: ['patella', 'fibula', 'patellar_ligament', 'quadriceps_tendon'] },
];

const RUPTURE_GROUPS = [
  { title: 'Pre-Split ACL Stumps (2)', tag: 's* = 0.37', ids: ['acl_stump_femoral', 'acl_stump_tibial'] },
  { title: 'Reference Bones (2)', tag: 'Context', ids: ['femur', 'tibia'] },
];

// Camera unit vectors in canonical VBL Left-Knee frame (+X Anterior, +Y Proximal, +Z Medial)
const CAMERA_DIRS = {
  three_quarter: new THREE.Vector3(0.76, 0.18, -0.62).normalize(), // Anterolateral 3/4 (8B)
  anterior: new THREE.Vector3(1.0, 0.02, 0.0).normalize(),         // Patella front, fibula right
  posterior: new THREE.Vector3(-1.0, 0.02, 0.0).normalize(),       // Fibula left
  medial: new THREE.Vector3(0.0, 0.02, 1.0).normalize(),           // +Z Medial
  lateral: new THREE.Vector3(0.0, 0.02, -1.0).normalize(),         // -Z Lateral (fibula facing)
  proximal: new THREE.Vector3(-0.06, 0.998, 0.0).normalize(),      // +Y Proximal / Top
};

// ============================================================================
// Application State
// ============================================================================
const state = {
  activeSceneId: 'complete',
  boneOpacity: 1.0,
  wireframe: false,
  showLandmarks: false,
  showFloor: true,
  lightAngleDeg: 180,
  bgTheme: 'pearl',
  autoOrbit: false,
  slicerAxis: 'off',
  slicerPosMm: 0,
  slicerFlip: false,
  selectedNodeName: null,
  landmarksData: null,
  loadedScenes: {},   // id -> { root, nodesByName }
};

let renderer, scene, camera, controls;
let keyLight, fillLight, rimLight, floorGroup, landmarkGroup;
let activeModelRoot = null;
let clippingPlane = new THREE.Plane(new THREE.Vector3(0, 0, -1), 10);
let camAnim = null;
let pointerDownPos = { x: 0, y: 0 };

const raycaster = new THREE.Raycaster();
const pointerNDC = new THREE.Vector2();
const labelElements = [];

// DOM References
const dom = {
  canvas: document.getElementById('gl-canvas'),
  labelLayer: document.getElementById('label-layer'),
  compassCanvas: document.getElementById('compass-canvas'),
  loadingOverlay: document.getElementById('loading-overlay'),
  loadingTitle: document.getElementById('loading-title'),
  loadingBar: document.getElementById('loading-bar'),
  loadingDetail: document.getElementById('loading-detail'),
  errorBanner: document.getElementById('error-banner'),
  errorTitle: document.getElementById('error-title'),
  errorMessage: document.getElementById('error-message'),
  sceneStats: document.getElementById('scene-stats'),
  sceneBtnComplete: document.getElementById('scene-btn-complete'),
  sceneBtnRupture: document.getElementById('scene-btn-rupture'),
  presetsLabel: document.getElementById('presets-label'),
  presetsComplete: document.getElementById('presets-complete'),
  presetsRupture: document.getElementById('presets-rupture'),
  boneOpacitySlider: document.getElementById('bone-opacity-slider'),
  boneOpacityVal: document.getElementById('bone-opacity-val'),
  btnOpacity35: document.getElementById('btn-opacity-35'),
  btnOpacity100: document.getElementById('btn-opacity-100'),
  chkLandmarks: document.getElementById('chk-landmarks'),
  chkWireframe: document.getElementById('chk-wireframe'),
  chkFloor: document.getElementById('chk-floor'),
  lightAngleSlider: document.getElementById('light-angle-slider'),
  lightAngleVal: document.getElementById('light-angle-val'),
  slicerStatus: document.getElementById('slicer-status'),
  slicerControls: document.getElementById('slicer-controls'),
  slicerPosSlider: document.getElementById('slicer-pos-slider'),
  slicerPosVal: document.getElementById('slicer-pos-val'),
  btnSlicerFlip: document.getElementById('btn-slicer-flip'),
  structuresLabel: document.getElementById('structures-label'),
  structureList: document.getElementById('structure-list'),
  btnShowAll: document.getElementById('btn-show-all'),
  btnCoreOnly: document.getElementById('btn-core-only'),
  btnResetAll: document.getElementById('btn-reset-all'),
  btnOrbit: document.getElementById('btn-orbit'),
  btnPng: document.getElementById('btn-png'),
  btnFullscreen: document.getElementById('btn-fullscreen'),
  btnShowUi: document.getElementById('btn-show-ui'),
  selectionPill: document.getElementById('selection-pill'),
  selectionDot: document.getElementById('selection-dot'),
  selectionName: document.getElementById('selection-name'),
  selectionMeta: document.getElementById('selection-meta'),
  selectionClose: document.getElementById('selection-close'),
  mobileDrawerBtn: document.getElementById('mobile-drawer-btn'),
  sidebar: document.getElementById('control-sidebar'),
};

// ============================================================================
// Initialization
// ============================================================================
function showError(title, message) {
  dom.loadingOverlay.classList.add('hidden');
  dom.errorTitle.textContent = title;
  dom.errorMessage.textContent = message;
  dom.errorBanner.classList.remove('hidden');
}

function setLoading(visible, title = '', detail = '', pct = 10) {
  if (!visible) {
    dom.loadingOverlay.classList.add('hidden');
    return;
  }
  dom.loadingOverlay.classList.remove('hidden');
  if (title) dom.loadingTitle.textContent = title;
  if (detail) dom.loadingDetail.textContent = detail;
  dom.loadingBar.style.width = `${Math.max(5, Math.min(100, pct))}%`;
}

async function init() {
  if (window.location.protocol === 'file:') {
    showError(
      'Local HTTP server required',
      'Browsers block loading .glb and .json assets directly over file://. Open the hosted GitHub Pages URL, or run "python -m http.server 8091" inside the site/ folder and open http://127.0.0.1:8091/.'
    );
    return;
  }

  try {
    initRendererAndScene();
  } catch (err) {
    showError('WebGL initialization failed', `Your browser or device could not create a WebGL2 context: ${err.message}`);
    return;
  }

  wireEvents();

  try {
    setLoading(true, 'Loading Canonical Metadata…', 'Reading verified 1.0.0-rc1 landmarks…', 12);
    const resp = await fetch('./landmarks_rc1.json', { cache: 'no-cache' });
    if (!resp.ok) throw new Error(`HTTP ${resp.status} loading landmarks_rc1.json`);
    state.landmarksData = await resp.json();
    buildLandmarkOverlay(state.landmarksData);
  } catch (err) {
    console.error(err);
    showError('Failed to load landmarks_rc1.json', err.message);
    return;
  }

  await switchScene('complete', { applyInitialPreset: true });
  animate();
}

function initRendererAndScene() {
  renderer = new THREE.WebGLRenderer({
    canvas: dom.canvas,
    antialias: true,
    alpha: true,
    preserveDrawingBuffer: true, // Enables crisp PNG snapshots
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.03;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.localClippingEnabled = false;

  scene = new THREE.Scene();

  // Soft clinical studio IBL environment
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;
  scene.environmentIntensity = 0.52;
  pmrem.dispose();

  camera = new THREE.PerspectiveCamera(34, window.innerWidth / window.innerHeight, 0.002, 6.0);
  camera.up.set(0, 1, 0);

  controls = new OrbitControls(camera, dom.canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.075;
  controls.rotateSpeed = 0.78;
  controls.zoomSpeed = 0.9;
  controls.panSpeed = 0.75;
  controls.minDistance = 0.045;
  controls.maxDistance = 1.1;
  controls.autoRotateSpeed = 1.15;

  // Clinical 3-point lighting rig
  const hemi = new THREE.HemisphereLight(0xf8fbff, 0xd8e2e8, 0.62);
  scene.add(hemi);

  keyLight = new THREE.DirectionalLight(0xfffdf8, 1.35);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(1024, 1024);
  keyLight.shadow.camera.near = 0.05;
  keyLight.shadow.camera.far = 1.2;
  const s = 0.16;
  keyLight.shadow.camera.left = -s;
  keyLight.shadow.camera.right = s;
  keyLight.shadow.camera.top = s;
  keyLight.shadow.camera.bottom = -s;
  keyLight.shadow.bias = -0.0005;
  scene.add(keyLight);

  fillLight = new THREE.DirectionalLight(0xe3f1fb, 0.55);
  fillLight.position.set(-0.35, 0.18, 0.35);
  scene.add(fillLight);

  rimLight = new THREE.DirectionalLight(0xffffff, 0.48);
  rimLight.position.set(-0.32, 0.25, -0.35);
  scene.add(rimLight);

  updateKeyLightPosition();
  buildStudioFloor();

  landmarkGroup = new THREE.Group();
  landmarkGroup.name = 'landmark_overlay_8c';
  landmarkGroup.renderOrder = 20;
  scene.add(landmarkGroup);
}

function updateKeyLightPosition() {
  const rad = THREE.MathUtils.degToRad(state.lightAngleDeg);
  const r = 0.45;
  keyLight.position.set(Math.cos(rad) * r, 0.36, -Math.sin(rad) * r);
}

function buildStudioFloor() {
  floorGroup = new THREE.Group();
  floorGroup.position.set(0.008, -0.067, 0.0);

  // Subtle shadow receiver disc
  const shadowGeo = new THREE.CircleGeometry(0.16, 64);
  const shadowMat = new THREE.ShadowMaterial({ opacity: 0.13 });
  const shadowDisc = new THREE.Mesh(shadowGeo, shadowMat);
  shadowDisc.rotation.x = -Math.PI / 2;
  shadowDisc.receiveShadow = true;
  floorGroup.add(shadowDisc);

  // Concentric studio rings matching medical atlas aesthetic
  const ringRadii = [0.062, 0.105, 0.145];
  ringRadii.forEach((rad, idx) => {
    const pts = [];
    const segs = 96;
    for (let i = 0; i <= segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      pts.push(new THREE.Vector3(Math.cos(a) * rad, 0.0002, Math.sin(a) * rad));
    }
    const geo = new THREE.BufferGeometry().setFromPoints(pts);
    const mat = new THREE.LineBasicMaterial({
      color: idx === 1 ? 0x8aa8b5 : 0xa9c0cb,
      transparent: true,
      opacity: idx === 1 ? 0.42 : 0.28,
    });
    floorGroup.add(new THREE.Line(geo, mat));
  });

  // Subtle crosshair ticks
  const crossPts = [
    new THREE.Vector3(-0.145, 0.0003, 0), new THREE.Vector3(0.145, 0.0003, 0),
    new THREE.Vector3(0, 0.0003, -0.145), new THREE.Vector3(0, 0.0003, 0.145),
  ];
  const crossGeo = new THREE.BufferGeometry().setFromPoints(crossPts);
  const crossMat = new THREE.LineBasicMaterial({ color: 0x99b3bf, transparent: true, opacity: 0.22 });
  floorGroup.add(new THREE.LineSegments(crossGeo, crossMat));

  scene.add(floorGroup);
}

// ============================================================================
// Landmark Overlay (Decision 8C: pF, pT, s* = 0.37, u_hat)
// ============================================================================
function buildLandmarkOverlay(lm) {
  const pF = new THREE.Vector3(...lm.pF_m);
  const pT = new THREE.Vector3(...lm.pT_m);
  const sPt = new THREE.Vector3(...lm.split_point_m);
  const uHat = new THREE.Vector3(...lm.u_hat).normalize();

  // Straight attachment axis line pF -> pT
  const lineGeo = new THREE.BufferGeometry().setFromPoints([pF, pT]);
  const lineMat = new THREE.LineBasicMaterial({ color: 0x0f766e, depthTest: false, transparent: true, opacity: 0.92 });
  const axisLine = new THREE.Line(lineGeo, lineMat);
  axisLine.renderOrder = 25;
  landmarkGroup.add(axisLine);

  const makeMarker = (pos, colorHex, radius = 0.0015) => {
    const m = new THREE.Mesh(
      new THREE.SphereGeometry(radius, 20, 20),
      new THREE.MeshBasicMaterial({ color: colorHex, depthTest: false })
    );
    m.position.copy(pos);
    m.renderOrder = 26;
    landmarkGroup.add(m);
  };

  makeMarker(pF, 0x0f766e, 0.0015);
  makeMarker(pT, 0xc2410c, 0.0015);
  makeMarker(sPt, 0xb91c1c, 0.0014);

  // Split plane ring at s* = 0.37 perpendicular to split_normal
  const splitNormal = new THREE.Vector3(...lm.split_normal).normalize();
  const ringGeo = new THREE.RingGeometry(0.0044, 0.0051, 48);
  const ringMat = new THREE.MeshBasicMaterial({
    color: 0xb91c1c,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.78,
    depthTest: false,
  });
  const splitRing = new THREE.Mesh(ringGeo, ringMat);
  splitRing.position.copy(sPt);
  splitRing.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), splitNormal);
  splitRing.renderOrder = 25;
  landmarkGroup.add(splitRing);

  // Pull direction arrow u_hat (+X anterior) from pT
  const arrowLen = 0.024;
  const arrow = new THREE.ArrowHelper(uHat, pT, arrowLen, 0x1d4ed8, 0.0048, 0.0028);
  arrow.line.material.depthTest = false;
  arrow.cone.material.depthTest = false;
  arrow.line.renderOrder = 26;
  arrow.cone.renderOrder = 26;
  landmarkGroup.add(arrow);

  // Screen-space crisp pills
  dom.labelLayer.innerHTML = '';
  labelElements.length = 0;

  const defs = [
    { text: 'pF (Femoral)', cls: 'lm-pf', pos: pF.clone(), offset: { x: 0, y: -22 } },
    { text: 's* = 0.37', cls: 'lm-sstar', pos: sPt.clone(), offset: { x: -58, y: -4 } },
    { text: 'pT (Tibial)', cls: 'lm-pt', pos: pT.clone(), offset: { x: 48, y: 24 } },
    { text: 'û (+X · 60.11°)', cls: 'lm-uhat', pos: pT.clone().addScaledVector(uHat, arrowLen + 0.003), offset: { x: -64, y: -6 } },
  ];

  defs.forEach((d) => {
    const el = document.createElement('div');
    el.className = `lm-label ${d.cls}`;
    el.textContent = d.text;
    dom.labelLayer.appendChild(el);
    labelElements.push({ el, pos: d.pos, offset: d.offset });
  });

  landmarkGroup.visible = state.showLandmarks;
}

function updateProjectedLabels() {
  if (!state.showLandmarks || document.body.classList.contains('ui-hidden')) {
    dom.labelLayer.style.visibility = 'hidden';
    return;
  }
  dom.labelLayer.style.visibility = 'visible';

  const w = window.innerWidth;
  const h = window.innerHeight;
  const rightLimit = w > 960 ? w - 344 : w - 16;
  const v = new THREE.Vector3();
  const placed = [];

  labelElements.forEach(({ el, pos, offset }) => {
    v.copy(pos).project(camera);
    if (v.z > 1 || v.z < -1) {
      el.style.display = 'none';
      return;
    }
    el.style.display = 'block';
    const bw = el.offsetWidth || 88;
    const bh = el.offsetHeight || 22;
    let sx = (v.x * 0.5 + 0.5) * w + offset.x;
    let sy = (-v.y * 0.5 + 0.5) * h + offset.y;

    // Clamp cleanly inside safe viewport frame away from header/sidebar/footer
    sx = Math.max(16 + bw / 2, Math.min(rightLimit - bw / 2, sx));
    sy = Math.max(96 + bh / 2, Math.min(h - 122 - bh / 2, sy));
    placed.push({ el, sx, sy, bw, bh });
  });

  // Iterative 2D box repulsion so no two pills ever overlap from any camera angle
  const padX = 8;
  const padY = 6;
  for (let iter = 0; iter < 6; iter++) {
    for (let i = 0; i < placed.length; i++) {
      for (let j = i + 1; j < placed.length; j++) {
        const a = placed[i];
        const b = placed[j];
        const overlapX = (a.bw + b.bw) / 2 + padX - Math.abs(a.sx - b.sx);
        const overlapY = (a.bh + b.bh) / 2 + padY - Math.abs(a.sy - b.sy);
        if (overlapX > 0 && overlapY > 0) {
          const push = overlapY / 2 + 1;
          if (a.sy <= b.sy) {
            a.sy = Math.max(96 + a.bh / 2, a.sy - push);
            b.sy = Math.min(h - 122 - b.bh / 2, b.sy + push);
          } else {
            b.sy = Math.max(96 + b.bh / 2, b.sy - push);
            a.sy = Math.min(h - 122 - a.bh / 2, a.sy + push);
          }
        }
      }
    }
  }

  placed.forEach(({ el, sx, sy }) => {
    el.style.left = `${sx.toFixed(1)}px`;
    el.style.top = `${sy.toFixed(1)}px`;
  });
}

// ============================================================================
// GLB Scene Loading & Material Preservation
// ============================================================================
function loadGLB(sceneId) {
  if (state.loadedScenes[sceneId]) {
    return Promise.resolve(state.loadedScenes[sceneId]);
  }
  const cfg = SCENES[sceneId];
  setLoading(true, `Loading ${cfg.title}…`, `Downloading ${cfg.url.split('/').pop()}…`, 18);

  return new Promise((resolve, reject) => {
    const loader = new GLTFLoader();
    loader.load(
      cfg.url,
      (gltf) => {
        const root = gltf.scene;
        root.name = `scene_${sceneId}`;
        const nodesByName = {};

        root.traverse((obj) => {
          if (!obj.isMesh) return;
          const nodeName = obj.name || obj.parent?.name || '';
          if (!nodeName) return;
          nodesByName[nodeName] = obj;
          obj.userData.nodeName = nodeName;
          obj.userData.isBone = BONE_NODES.has(nodeName);

          // Clone material per mesh so individual highlight/opacity changes stay isolated
          const mat = obj.material.clone();
          mat.userData.origColor = mat.color.clone();
          mat.userData.origEmissive = mat.emissive ? mat.emissive.clone() : new THREE.Color(0x000000);
          mat.userData.origOpacity = mat.opacity;
          obj.material = mat;

          obj.castShadow = true;
          obj.receiveShadow = true;
        });

        const entry = { root, nodesByName };
        state.loadedScenes[sceneId] = entry;
        setLoading(false);
        resolve(entry);
      },
      (xhr) => {
        if (xhr.total > 0) {
          const pct = 15 + Math.round((xhr.loaded / xhr.total) * 80);
          const mb = (xhr.loaded / (1024 * 1024)).toFixed(2);
          const tot = (xhr.total / (1024 * 1024)).toFixed(2);
          setLoading(true, `Loading ${cfg.title}…`, `${mb} / ${tot} MB`, pct);
        }
      },
      (err) => {
        setLoading(false);
        reject(err);
      }
    );
  });
}

async function switchScene(sceneId, { applyInitialPreset = false } = {}) {
  clearSelection();
  state.activeSceneId = sceneId;

  // Update scene tabs
  dom.sceneBtnComplete.classList.toggle('active', sceneId === 'complete');
  dom.sceneBtnComplete.setAttribute('aria-selected', String(sceneId === 'complete'));
  dom.sceneBtnRupture.classList.toggle('active', sceneId === 'rupture');
  dom.sceneBtnRupture.setAttribute('aria-selected', String(sceneId === 'rupture'));

  // Toggle context panels
  const isComplete = sceneId === 'complete';
  dom.presetsComplete.classList.toggle('hidden', !isComplete);
  dom.presetsRupture.classList.toggle('hidden', isComplete);
  dom.presetsLabel.textContent = isComplete ? 'LAB-01 REVIEW PRESETS' : 'RUPTURE CAP INSPECTION (s* = 0.37)';
  dom.structuresLabel.textContent = isComplete ? 'ANATOMICAL STRUCTURES (16)' : 'RUPTURE SCENE PARTS (4)';
  dom.btnCoreOnly.classList.toggle('hidden', !isComplete);
  dom.sceneStats.textContent = SCENES[sceneId].statsText;

  try {
    const entry = await loadGLB(sceneId);
    if (activeModelRoot) {
      scene.remove(activeModelRoot);
    }
    activeModelRoot = entry.root;
    scene.add(activeModelRoot);

    buildStructureChecklist(sceneId);
    applyBoneOpacity(state.boneOpacity);
    applyWireframe(state.wireframe);
    applyClippingPlane();

    if (isComplete) {
      if (applyInitialPreset) {
        applyCompletePreset('full_opaque', false);
        setLandmarksUI(false);
      } else {
        applyCompletePreset('full_opaque', true);
      }
    } else {
      applyStumpMode('both', true);
    }
  } catch (err) {
    console.error(err);
    showError('Failed to load GLB asset', `Could not load ${SCENES[sceneId].url}: ${err.message || err}`);
  }
}

// ============================================================================
// Presets, Stump Inspection, Bone Opacity & Slicer
// ============================================================================
function setPresetButtonActive(container, selector) {
  container.querySelectorAll('.pill-btn').forEach((b) => b.classList.remove('active'));
  const target = container.querySelector(selector);
  if (target) target.classList.add('active');
}

function setNodeVisibilityMap(visFn) {
  const entry = state.loadedScenes[state.activeSceneId];
  if (!entry) return;
  Object.entries(entry.nodesByName).forEach(([name, mesh]) => {
    mesh.visible = Boolean(visFn(name));
  });
  syncChecklistFromScene();
}

function applyCompletePreset(preset, animateCam = true) {
  setPresetButtonActive(dom.presetsComplete, `[data-preset="${preset}"]`);
  const cfg = SCENES.complete;

  if (preset === 'startup') {
    // 7A: Core 3 only, 6A: 35% bone opacity, 8B: Anterolateral 3/4, 8C: Landmarks ON
    setNodeVisibilityMap((n) => CORE_NODES.has(n));
    setBoneOpacityUI(35);
    setLandmarksUI(true);
    moveCameraToView('three_quarter', cfg.defaultTarget, 0.34, animateCam);
  } else if (preset === 'full_translucent') {
    setNodeVisibilityMap(() => true);
    setBoneOpacityUI(35);
    moveCameraToView('three_quarter', cfg.defaultTarget, cfg.defaultDist, animateCam);
  } else if (preset === 'full_opaque') {
    setNodeVisibilityMap(() => true);
    setBoneOpacityUI(100);
    moveCameraToView('three_quarter', cfg.defaultTarget, cfg.defaultDist, animateCam);
  } else if (preset === 'soft_tissues') {
    setNodeVisibilityMap((n) => !BONE_NODES.has(n));
    moveCameraToView('three_quarter', new THREE.Vector3(0.012, 0.016, 0.0), 0.24, animateCam);
  }
}

function applyStumpMode(mode, animateCam = true) {
  setPresetButtonActive(dom.presetsRupture, `[data-stump-mode="${mode}"]`);
  const lm = state.landmarksData;
  const splitPt = lm ? new THREE.Vector3(...lm.split_point_m) : new THREE.Vector3(0.0025, 0.0131, -0.0026);
  const splitNorm = lm ? new THREE.Vector3(...lm.split_normal).normalize() : new THREE.Vector3(0.50, -0.85, 0.19).normalize();

  if (mode === 'both') {
    setNodeVisibilityMap(() => true);
    setBoneOpacityUI(35);
    setLandmarksUI(true);
    moveCameraToView('three_quarter', SCENES.rupture.defaultTarget, SCENES.rupture.defaultDist, animateCam);
  } else if (mode === 'inspect_tibial_cap') {
    // Hide femoral stump & bones; turn off landmarks so the planar tibial cap rim/face is unobstructed
    setNodeVisibilityMap((n) => n !== 'acl_stump_femoral' && !BONE_NODES.has(n));
    setLandmarksUI(false);
    const camDir = splitNorm.clone().negate().add(new THREE.Vector3(0.35, 0.15, -0.28)).normalize();
    moveCameraToVector(camDir, splitPt, 0.088, animateCam);
  } else if (mode === 'inspect_femoral_cap') {
    // Hide tibial stump & bones; turn off landmarks so the planar femoral cap rim/face is unobstructed
    setNodeVisibilityMap((n) => n !== 'acl_stump_tibial' && !BONE_NODES.has(n));
    setLandmarksUI(false);
    const camDir = splitNorm.clone().add(new THREE.Vector3(0.35, 0.08, -0.28)).normalize();
    moveCameraToVector(camDir, splitPt, 0.088, animateCam);
  } else if (mode === 'isolate_stumps') {
    setNodeVisibilityMap((n) => !BONE_NODES.has(n));
    setLandmarksUI(false);
    moveCameraToView('three_quarter', splitPt, 0.105, animateCam);
  }
}

function setBoneOpacityUI(pct) {
  const clamped = Math.max(0, Math.min(100, Math.round(pct)));
  state.boneOpacity = clamped / 100;
  dom.boneOpacitySlider.value = String(clamped);
  dom.boneOpacityVal.textContent = `${clamped}%`;
  dom.btnOpacity35.classList.toggle('active', clamped === 35);
  dom.btnOpacity100.classList.toggle('active', clamped === 100);
  // Keep Scene 1 opacity-labelled preset pills synchronized when user adjusts opacity manually
  if (state.activeSceneId === 'complete') {
    const entry = state.loadedScenes.complete;
    if (entry) {
      const allVis = Object.values(entry.nodesByName).every((m) => m.visible);
      if (allVis && clamped === 100) {
        setPresetButtonActive(dom.presetsComplete, '[data-preset="full_opaque"]');
      } else if (allVis && clamped === 35) {
        setPresetButtonActive(dom.presetsComplete, '[data-preset="full_translucent"]');
      } else if (allVis) {
        dom.presetsComplete.querySelectorAll('.pill-btn').forEach((b) => b.classList.remove('active'));
      }
    }
  }
  applyBoneOpacity(state.boneOpacity);
}

function applyBoneOpacity(alpha) {
  const entry = state.loadedScenes[state.activeSceneId];
  if (!entry) return;

  Object.entries(entry.nodesByName).forEach(([, mesh]) => {
    const mat = mesh.material;
    if (mesh.userData.isBone) {
      if (alpha >= 0.995) {
        // Solid opaque mode: disable blending and enable depthWrite for artifact-free rendering
        mat.transparent = false;
        mat.opacity = 1.0;
        mat.depthWrite = true;
        mat.side = THREE.FrontSide;
        mesh.renderOrder = 0;
        mesh.castShadow = true;
      } else {
        // Translucent 6A mode: keep soft tissues inside crisp without z-fighting
        mat.transparent = true;
        mat.opacity = Math.max(0.0, alpha);
        mat.depthWrite = false;
        mat.side = THREE.FrontSide;
        mesh.renderOrder = 10;
        mesh.castShadow = alpha > 0.15;
      }
      mat.needsUpdate = true;
    } else {
      mat.transparent = false;
      mat.opacity = 1.0;
      mat.depthWrite = true;
      mesh.renderOrder = 2;
    }
  });
}

function applyWireframe(enabled) {
  state.wireframe = enabled;
  Object.values(state.loadedScenes).forEach(({ nodesByName }) => {
    Object.values(nodesByName).forEach((mesh) => {
      mesh.material.wireframe = enabled;
    });
  });
}

function setLandmarksUI(enabled) {
  state.showLandmarks = enabled;
  dom.chkLandmarks.checked = enabled;
  if (landmarkGroup) landmarkGroup.visible = enabled;
}

function applyClippingPlane() {
  const active = state.slicerAxis !== 'off';
  renderer.localClippingEnabled = active;
  dom.slicerStatus.textContent = active ? state.slicerAxis.toUpperCase() : 'OFF';
  dom.slicerControls.classList.toggle('hidden', !active);

  const posM = state.slicerPosMm / 1000.0;
  const sign = state.slicerFlip ? -1 : 1;

  if (state.slicerAxis === 'sagittal') {
    // Sagittal plane normal along Medial-Lateral (Z)
    clippingPlane.set(new THREE.Vector3(0, 0, -sign), sign * posM);
  } else if (state.slicerAxis === 'coronal') {
    // Coronal plane normal along Anterior-Posterior (X)
    clippingPlane.set(new THREE.Vector3(-sign, 0, 0), sign * posM);
  } else if (state.slicerAxis === 'axial') {
    // Axial plane normal along Proximal-Distal (Y)
    clippingPlane.set(new THREE.Vector3(0, -sign, 0), sign * posM);
  }

  Object.values(state.loadedScenes).forEach(({ nodesByName }) => {
    Object.values(nodesByName).forEach((mesh) => {
      mesh.material.clippingPlanes = active ? [clippingPlane] : [];
      mesh.material.clipShadows = active;
    });
  });
}

// ============================================================================
// Structure Checklist & Click-to-Inspect
// ============================================================================
function buildStructureChecklist(sceneId) {
  const groups = sceneId === 'complete' ? COMPLETE_GROUPS : RUPTURE_GROUPS;
  dom.structureList.innerHTML = '';

  groups.forEach((grp) => {
    const sec = document.createElement('div');
    const h = document.createElement('div');
    h.className = 'struct-group-title';
    h.innerHTML = `<span>${grp.title}</span><span class="struct-group-tag">${grp.tag}</span>`;
    sec.appendChild(h);

    grp.ids.forEach((nodeId) => {
      const info = STRUCTURE_CATALOG[nodeId];
      if (!info) return;
      const row = document.createElement('label');
      row.className = 'struct-item';
      row.dataset.node = nodeId;
      row.innerHTML = `
        <input type="checkbox" data-node-chk="${nodeId}" checked />
        <span class="swatch" style="background:${info.swatch}"></span>
        <span class="struct-name" title="${info.label}">${info.label}</span>
        <span class="struct-tris">${(info.tris / 1000).toFixed(1)}k</span>
      `;
      const chk = row.querySelector('input');
      chk.addEventListener('change', () => {
        const entry = state.loadedScenes[state.activeSceneId];
        if (entry && entry.nodesByName[nodeId]) {
          entry.nodesByName[nodeId].visible = chk.checked;
        }
      });
      sec.appendChild(row);
    });

    dom.structureList.appendChild(sec);
  });
}

function syncChecklistFromScene() {
  const entry = state.loadedScenes[state.activeSceneId];
  if (!entry) return;
  dom.structureList.querySelectorAll('input[data-node-chk]').forEach((chk) => {
    const id = chk.dataset.nodeChk;
    if (entry.nodesByName[id]) {
      chk.checked = entry.nodesByName[id].visible;
    }
  });
}

function selectStructure(nodeName) {
  clearSelection();
  if (!nodeName) return;
  const entry = state.loadedScenes[state.activeSceneId];
  const mesh = entry?.nodesByName[nodeName];
  const info = STRUCTURE_CATALOG[nodeName];
  if (!mesh || !info) return;

  state.selectedNodeName = nodeName;
  if (mesh.material.emissive) {
    mesh.material.emissive.setHex(0x0b5d5e);
    mesh.material.emissiveIntensity = 0.35;
  }

  dom.selectionDot.style.background = info.swatch;
  dom.selectionName.textContent = info.label;
  dom.selectionMeta.textContent = `${info.group} · ${info.tris.toLocaleString()} tris · ${info.role}`;
  dom.selectionPill.classList.remove('hidden');

  dom.structureList.querySelectorAll('.struct-item').forEach((el) => {
    el.classList.toggle('selected', el.dataset.node === nodeName);
  });
}

function clearSelection() {
  if (state.selectedNodeName) {
    const entry = state.loadedScenes[state.activeSceneId];
    const mesh = entry?.nodesByName[state.selectedNodeName];
    if (mesh && mesh.material.emissive) {
      mesh.material.emissive.copy(mesh.material.userData.origEmissive || new THREE.Color(0x000000));
      mesh.material.emissiveIntensity = 1.0;
    }
  }
  state.selectedNodeName = null;
  dom.selectionPill.classList.add('hidden');
  dom.structureList.querySelectorAll('.struct-item.selected').forEach((el) => el.classList.remove('selected'));
}

// ============================================================================
// Smooth Camera Presets
// ============================================================================
function setActiveCameraBtn(viewKey) {
  document.querySelectorAll('.cam-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.view === viewKey);
  });
}

function moveCameraToView(viewKey, targetOverride = null, distOverride = null, animateTransition = true) {
  setActiveCameraBtn(viewKey);
  const dir = CAMERA_DIRS[viewKey] || CAMERA_DIRS.three_quarter;
  const cfg = SCENES[state.activeSceneId];
  const target = (targetOverride || cfg.defaultTarget).clone();
  const dist = distOverride || cfg.defaultDist;
  moveCameraToVector(dir, target, dist, animateTransition);
}

function moveCameraToVector(dirUnit, target, dist, animateTransition = true) {
  const endPos = target.clone().addScaledVector(dirUnit.clone().normalize(), dist);
  if (!animateTransition) {
    camAnim = null;
    camera.position.copy(endPos);
    controls.target.copy(target);
    controls.update();
    return;
  }
  camAnim = {
    startPos: camera.position.clone(),
    endPos,
    startTarget: controls.target.clone(),
    endTarget: target.clone(),
    t: 0,
    duration: 0.42,
  };
}

// ============================================================================
// Anatomical Compass Gizmo (Strict 1B: P = Proximal, A = Anterior, Me = Medial)
// ============================================================================
const compassCtx = dom.compassCanvas.getContext('2d');

function drawCompass() {
  const ctx = compassCtx;
  const w = dom.compassCanvas.width;
  const h = dom.compassCanvas.height;
  const cx = w / 2;
  const cy = h / 2;
  const arm = 27;

  ctx.clearRect(0, 0, w, h);

  // Subtle background circle
  ctx.beginPath();
  ctx.arc(cx, cy, 39, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(241, 247, 249, 0.85)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(23, 63, 86, 0.14)';
  ctx.lineWidth = 1;
  ctx.stroke();

  const invQ = camera.quaternion.clone().invert();
  const axes = [
    { vec: new THREE.Vector3(1, 0, 0), label: 'A', color: '#dc2626' },  // +X Anterior
    { vec: new THREE.Vector3(0, 1, 0), label: 'P', color: '#059669' },  // +Y Proximal (NOT S)
    { vec: new THREE.Vector3(0, 0, 1), label: 'Me', color: '#2563eb' }, // +Z Medial
  ].map((a) => {
    const p = a.vec.clone().applyQuaternion(invQ);
    return { ...a, x: p.x, y: p.y, z: p.z };
  });

  // Sort back-to-front by camera-space Z
  axes.sort((a, b) => a.z - b.z);

  axes.forEach((a) => {
    const ex = cx + a.x * arm;
    const ey = cy - a.y * arm;

    // Axis shaft
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(ex, ey);
    ctx.strokeStyle = a.color;
    ctx.lineWidth = a.z >= 0 ? 2.4 : 1.5;
    ctx.globalAlpha = a.z >= 0 ? 1.0 : 0.45;
    ctx.stroke();

    // Tip badge
    ctx.beginPath();
    ctx.arc(ex, ey, 8.5, 0, Math.PI * 2);
    ctx.fillStyle = a.color;
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.font = '700 9px "Segoe UI", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(a.label, ex, ey + 0.4);
    ctx.globalAlpha = 1.0;
  });

  // Origin dot
  ctx.beginPath();
  ctx.arc(cx, cy, 2.8, 0, Math.PI * 2);
  ctx.fillStyle = '#173f56';
  ctx.fill();
}

// ============================================================================
// Event Wiring
// ============================================================================
function wireEvents() {
  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  // Scene tabs
  dom.sceneBtnComplete.addEventListener('click', () => {
    if (state.activeSceneId !== 'complete') switchScene('complete');
  });
  dom.sceneBtnRupture.addEventListener('click', () => {
    if (state.activeSceneId !== 'rupture') switchScene('rupture');
  });

  // Scene 1 Presets
  dom.presetsComplete.querySelectorAll('.pill-btn').forEach((btn) => {
    btn.addEventListener('click', () => applyCompletePreset(btn.dataset.preset, true));
  });

  // Scene 2 Stump Helpers
  dom.presetsRupture.querySelectorAll('.pill-btn').forEach((btn) => {
    btn.addEventListener('click', () => applyStumpMode(btn.dataset.stumpMode, true));
  });

  // Bone Opacity
  dom.boneOpacitySlider.addEventListener('input', () => setBoneOpacityUI(Number(dom.boneOpacitySlider.value)));
  dom.btnOpacity35.addEventListener('click', () => setBoneOpacityUI(35));
  dom.btnOpacity100.addEventListener('click', () => setBoneOpacityUI(100));

  // Toggles
  dom.chkLandmarks.addEventListener('change', () => setLandmarksUI(dom.chkLandmarks.checked));
  dom.chkWireframe.addEventListener('change', () => applyWireframe(dom.chkWireframe.checked));
  dom.chkFloor.addEventListener('change', () => {
    state.showFloor = dom.chkFloor.checked;
    floorGroup.visible = state.showFloor;
  });

  // Light angle
  dom.lightAngleSlider.addEventListener('input', () => {
    state.lightAngleDeg = Number(dom.lightAngleSlider.value);
    dom.lightAngleVal.textContent = `${state.lightAngleDeg}°`;
    updateKeyLightPosition();
  });

  // Background themes
  document.querySelectorAll('[data-bg]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-bg]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      document.body.classList.remove('bg-pearl', 'bg-lab', 'bg-dark');
      document.body.classList.add(`bg-${btn.dataset.bg}`);
      state.bgTheme = btn.dataset.bg;
    });
  });

  // Anatomical Slicer
  document.querySelectorAll('[data-slice]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-slice]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      state.slicerAxis = btn.dataset.slice;
      if (state.slicerAxis === 'sagittal') {
        dom.slicerPosSlider.min = '-50';
        dom.slicerPosSlider.max = '50';
        dom.slicerPosSlider.value = '0';
        state.slicerPosMm = 0;
      } else if (state.slicerAxis === 'coronal') {
        dom.slicerPosSlider.min = '-30';
        dom.slicerPosSlider.max = '65';
        dom.slicerPosSlider.value = '10';
        state.slicerPosMm = 10;
      } else if (state.slicerAxis === 'axial') {
        dom.slicerPosSlider.min = '-65';
        dom.slicerPosSlider.max = '115';
        dom.slicerPosSlider.value = '13';
        state.slicerPosMm = 13;
      }
      dom.slicerPosVal.textContent = `${Number(state.slicerPosMm).toFixed(1)} mm`;
      applyClippingPlane();
    });
  });

  dom.slicerPosSlider.addEventListener('input', () => {
    state.slicerPosMm = Number(dom.slicerPosSlider.value);
    dom.slicerPosVal.textContent = `${state.slicerPosMm.toFixed(1)} mm`;
    applyClippingPlane();
  });

  dom.btnSlicerFlip.addEventListener('click', () => {
    state.slicerFlip = !state.slicerFlip;
    applyClippingPlane();
  });

  // Structure Bulk Actions
  dom.btnShowAll.addEventListener('click', () => setNodeVisibilityMap(() => true));
  dom.btnCoreOnly.addEventListener('click', () => setNodeVisibilityMap((n) => CORE_NODES.has(n)));
  dom.btnResetAll.addEventListener('click', () => {
    clearSelection();
    state.slicerAxis = 'off';
    state.slicerFlip = false;
    document.querySelectorAll('[data-slice]').forEach((b) => b.classList.toggle('active', b.dataset.slice === 'off'));
    applyClippingPlane();
    applyWireframe(false);
    dom.chkWireframe.checked = false;
    state.showFloor = true;
    dom.chkFloor.checked = true;
    floorGroup.visible = true;
    state.lightAngleDeg = 180;
    dom.lightAngleSlider.value = '180';
    dom.lightAngleVal.textContent = '180°';
    updateKeyLightPosition();
    document.querySelectorAll('[data-bg]').forEach((b) => b.classList.toggle('active', b.dataset.bg === 'pearl'));
    document.body.classList.remove('bg-lab', 'bg-dark');
    document.body.classList.add('bg-pearl');
    state.bgTheme = 'pearl';
    state.autoOrbit = false;
    controls.autoRotate = false;
    dom.btnOrbit.classList.remove('active');
    if (state.activeSceneId === 'complete') {
      setLandmarksUI(false);
      applyCompletePreset('full_opaque', true);
    } else {
      setLandmarksUI(false);
      applyStumpMode('both', true);
    }
  });

  // Camera Preset Buttons
  document.querySelectorAll('.cam-btn').forEach((btn) => {
    btn.addEventListener('click', () => moveCameraToView(btn.dataset.view, null, null, true));
  });

  // Orbit / PNG / Clean UI
  dom.btnOrbit.addEventListener('click', () => {
    state.autoOrbit = !state.autoOrbit;
    controls.autoRotate = state.autoOrbit;
    dom.btnOrbit.classList.toggle('active', state.autoOrbit);
  });

  dom.btnPng.addEventListener('click', () => {
    renderer.render(scene, camera);
    const a = document.createElement('a');
    a.download = `vbl_lab01_oks003_rc1_${state.activeSceneId}.png`;
    a.href = dom.canvas.toDataURL('image/png');
    a.click();
  });

  const toggleUiHidden = () => {
    const hidden = document.body.classList.toggle('ui-hidden');
    dom.btnShowUi.classList.toggle('hidden', !hidden);
  };
  dom.btnFullscreen.addEventListener('click', toggleUiHidden);
  dom.btnShowUi.addEventListener('click', toggleUiHidden);
  window.addEventListener('keydown', (e) => {
    if ((e.key === 'h' || e.key === 'H') && !e.ctrlKey && !e.metaKey && !e.altKey) {
      toggleUiHidden();
    }
  });

  // Selection close & Mobile Drawer
  dom.selectionClose.addEventListener('click', clearSelection);
  dom.mobileDrawerBtn.addEventListener('click', () => {
    const open = dom.sidebar.classList.toggle('drawer-open');
    dom.mobileDrawerBtn.setAttribute('aria-expanded', String(open));
    dom.mobileDrawerBtn.textContent = open ? 'Close' : 'Controls';
  });

  // Click-to-Inspect Raycasting (distinguish click from orbit drag)
  dom.canvas.addEventListener('pointerdown', (e) => {
    pointerDownPos = { x: e.clientX, y: e.clientY };
    camAnim = null; // User manual orbit overrides preset tween
  });

  dom.canvas.addEventListener('pointerup', (e) => {
    const dx = e.clientX - pointerDownPos.x;
    const dy = e.clientY - pointerDownPos.y;
    if (Math.hypot(dx, dy) > 5) return; // Was a drag, not a click

    const entry = state.loadedScenes[state.activeSceneId];
    if (!entry) return;

    const rect = dom.canvas.getBoundingClientRect();
    pointerNDC.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointerNDC.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointerNDC, camera);

    const visibleMeshes = Object.values(entry.nodesByName).filter((m) => m.visible);
    const hits = raycaster.intersectObjects(visibleMeshes, false);
    if (hits.length > 0) {
      // Prefer opaque soft-tissue hit if clicking through translucent bone
      const preferred = hits.find((h) => !h.object.userData.isBone || state.boneOpacity >= 0.995) || hits[0];
      selectStructure(preferred.object.userData.nodeName);
    } else {
      clearSelection();
    }
  });
}

// ============================================================================
// Render Loop
// ============================================================================
let lastTs = performance.now();

function animate(now = performance.now()) {
  requestAnimationFrame(animate);
  const dt = Math.min((now - lastTs) / 1000, 0.05);
  lastTs = now;

  if (camAnim) {
    camAnim.t += dt / camAnim.duration;
    const u = Math.min(1, camAnim.t);
    const ease = 1 - Math.pow(1 - u, 3);
    camera.position.lerpVectors(camAnim.startPos, camAnim.endPos, ease);
    controls.target.lerpVectors(camAnim.startTarget, camAnim.endTarget, ease);
    if (u >= 1) camAnim = null;
  }

  controls.update();
  renderer.render(scene, camera);
  drawCompass();
  updateProjectedLabels();
}

// Expose deterministic QA hook for automated verification without polluting UI
window.__VBL_QA__ = {
  getState: () => ({ ...state, activeSceneLoaded: Boolean(state.loadedScenes[state.activeSceneId]) }),
  switchScene: (id) => switchScene(id),
  applyCompletePreset: (p) => applyCompletePreset(p, false),
  applyStumpMode: (m) => applyStumpMode(m, false),
  moveCameraToView: (v) => moveCameraToView(v, null, null, false),
  setBoneOpacity: (pct) => setBoneOpacityUI(pct),
  setLandmarks: (b) => setLandmarksUI(b),
  selectStructure: (n) => selectStructure(n),
};

init();
