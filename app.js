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
  },
  rupture: {
    id: 'rupture',
    url: './assets/oks003_rupture_stumps_preview.glb',
    title: 'Rupture Stumps (s* = 0.37)',
    statsText: '4 structures · 73,864 tris · glTF metres (×1000 = mm)',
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
  three_quarter: new THREE.Vector3(0.785262289016634, 0.164905080693493, -0.596799339652642).normalize(), // Anterolateral 3/4 (8B)
  anterior: new THREE.Vector3(1.0, 0, 0.0).normalize(),         // Patella front, fibula right
  posterior: new THREE.Vector3(-1.0, 0, 0.0).normalize(),       // Fibula left
  medial: new THREE.Vector3(0.0, 0, 1.0).normalize(),           // +Z Medial
  lateral: new THREE.Vector3(0.0, 0, -1.0).normalize(),         // -Z Lateral (fibula facing)
  proximal: new THREE.Vector3(0, 1, 0).normalize(),      // +Y Proximal / Top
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
  lightAngleDeg: 5,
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
let keyLight, fillLight, rimLight, floorGroup;
let activeModelRoot = null;
let clippingPlane = new THREE.Plane(new THREE.Vector3(0, 0, -1), 10);
let camAnim = null;
let pointerDownPos = { x: 0, y: 0 };

const raycaster = new THREE.Raycaster();
const pointerNDC = new THREE.Vector2();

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
  invalidate();
}

function initRendererAndScene() {
  renderer = new THREE.WebGLRenderer({
    canvas: dom.canvas,
    antialias: true,
    alpha: true,
    preserveDrawingBuffer: true, // Enables crisp PNG snapshots
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.97;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.localClippingEnabled = false;

  scene = new THREE.Scene();

  // Soft clinical studio IBL environment
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;
  scene.environmentIntensity = 0.20;
  pmrem.dispose();

  camera = new THREE.PerspectiveCamera(28, 1, 0.0005, 6.0);
  camera.up.set(0, 1, 0);

  controls = new OrbitControls(camera, dom.canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.075;
  controls.rotateSpeed = 0.78;
  controls.zoomSpeed = 0.9;
  controls.panSpeed = 0.75;
  controls.minDistance = 0.008;
  controls.maxDistance = 1.1;
  controls.autoRotateSpeed = 1.15;

  resize();
  new ResizeObserver(resize).observe(dom.canvas.parentElement);
  controls.addEventListener('change', invalidate);
  dom.canvas.addEventListener('webglcontextlost',()=>showError('Graphics context lost','Reload this page to restore the model.'));
  // Clinical 3-point lighting rig
  const hemi = new THREE.HemisphereLight(0xf8fbff, 0xc7d7e2, 0.18);
  scene.add(hemi);

  keyLight = new THREE.DirectionalLight(0xfffdf8, 1.85);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(1024, 1024);
  keyLight.shadow.camera.near = 0.05;
  keyLight.shadow.camera.far = 1.2;
  const s = 0.16;
  keyLight.shadow.camera.left = -s;
  keyLight.shadow.camera.right = s;
  keyLight.shadow.camera.top = s;
  keyLight.shadow.camera.bottom = -s;
  keyLight.shadow.bias = -0.00018;
  keyLight.shadow.normalBias = 0.00045;
  keyLight.shadow.radius = 3;
  scene.add(keyLight);

  fillLight = new THREE.DirectionalLight(0xe3f1fb, 0.52);
  fillLight.position.set(-0.35, 0.18, 0.35);
  scene.add(fillLight);

  rimLight = new THREE.DirectionalLight(0xffffff, 0.85);
  rimLight.position.set(-0.32, 0.25, -0.35);
  scene.add(rimLight);

  updateKeyLightPosition();
  buildStudioFloor();

}

function updateKeyLightPosition() {
  const rad = THREE.MathUtils.degToRad(state.lightAngleDeg);
  const r = 0.45;
  keyLight.position.set(Math.cos(rad) * r, 0.36, -Math.sin(rad) * r);
}

function buildStudioFloor() {
  floorGroup = new THREE.Group();
  floorGroup.position.set(0.008, -0.070, 0.0);

  // Diffuse studio contact cue beneath the long bones
  const canvas=document.createElement('canvas');
  canvas.width=canvas.height=256;
  const context=canvas.getContext('2d');
  const gradient=context.createRadialGradient(128,128,0,128,128,128);
  gradient.addColorStop(0,'#18354565');
  gradient.addColorStop(1,'#18354500');
  context.fillStyle=gradient;context.fillRect(0,0,256,256);
  const shadowDisc=new THREE.Mesh(new THREE.PlaneGeometry(.115,.115),
    new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(canvas),transparent:true,depthWrite:false}));
  shadowDisc.rotation.x=-Math.PI/2;
  floorGroup.add(shadowDisc);
  const ringRadii = [0.064, 0.095, 0.119];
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
      opacity: idx === 1 ? 0.37 : 0.24,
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
// Project at double precision. Labels stay in screen space, independent of zoom.
let overlayPoints;
function buildLandmarkOverlay(lm) {
  const metres = xyz => new THREE.Vector3(...xyz).divideScalar(1000);
  const start=metres(lm.pF_mm), end=metres(lm.pT_mm);
  overlayPoints=[start,metres(lm.split_point_mm),end,end.clone().addScaledVector(new THREE.Vector3(...lm.u_hat),.024)];
}
function updateProjectedLabels(){
  dom.labelLayer.hidden=!state.showLandmarks||!Object.values(nodes()).some(n=>n.visible);
  if(!state.showLandmarks || !overlayPoints)return;
  const w=dom.canvas.clientWidth,h=dom.canvas.clientHeight;
  const pts=overlayPoints.map(point=>{
    const v=point.clone().project(camera);
    return {x:(1+v.x)*w/2,y:(1-v.y)*h/2,ok:Math.abs(v.z)<=1};
  });
  const [f,s,t,u]=pts;
  const compact=w<695 || h<320;
  const names=compact?['pF','s* 0.37','pT','û 60.11°']:['pF · Femoral','s* = 0.37','pT · Tibial','û · +X  60.11°'];
  const colors=['#007b75','#b34059','#b75c13','#2862bc'];
  let out='<svg width="100%" height="100%" style="width:100%;height:100%;overflow:hidden" xmlns="http://www.w3.org/2000/svg"><defs><marker id="arrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0 0L6 3L0 6Z" fill="#2862bc"/></marker></defs>';
  if(f.ok&&t.ok)out+='<path d="M'+f.x+' '+f.y+'L'+t.x+' '+t.y+'" stroke="#007774" stroke-width="2"/>';
  if(t.ok&&u.ok)out+='<path d="M'+t.x+' '+t.y+'L'+u.x+' '+u.y+'" stroke="#2862bc" stroke-width="2" marker-end="url(#arrow)"/>';
  // Two sorted label columns keep leaders clear when landmarks project close together.
  const left=u.x<=t.x;
  for(const [side,ids] of [[left?-1:1,[1,3]],[left?1:-1,[0,2]]]){
    ids.sort((a,b)=>pts[a].y-pts[b].y);
    let prev=-100;
    ids.forEach((i,k)=>{
      const {x,y,ok}=pts[i];
      if(!ok||x<0||y<0||x>w||y>h)return;
      const c=colors[i],bw=compact?Math.max(42,names[i].length*6.6+12):names[i].length*6.9+20;
      const edge=side<0?Math.max(bw+6,Math.min(x-26,w/2-Math.min(184,w*.19))):Math.min(w-6-bw,Math.max(x+26,w/2+Math.min(184,w*.19)));
      const cy=THREE.MathUtils.clamp(y+(k?1:-1)*(compact?28:51),Math.max(18,prev+34),h-18-(1-k)*34);
      prev=cy;
      const cx=edge+side*bw/2;
      out+='<path fill="none" d="M'+x+' '+y+' L'+(edge-side*16)+' '+cy+' H'+edge+'" stroke="'+c+'" stroke-width="1.4"/>'+
        '<rect x="'+(cx-bw/2)+'" y="'+(cy-14)+'" rx="8" width="'+bw+'" height="28" fill="white" stroke="'+c+'" stroke-opacity=".36"/>'+
        '<text x="'+cx+'" y="'+(cy+4)+'" text-anchor="middle" fill="'+c+'" font-size="'+(compact?11:12)+'" font-weight="650">'+names[i]+'</text>';
    });
  }
  pts.slice(0,3).forEach(({x,y,ok},i)=>{if(ok)out+='<circle cx="'+x+'" cy="'+y+'" r="5" fill="'+colors[i]+'" stroke="white" stroke-width="2"/>';});
  dom.labelLayer.innerHTML=out+'</svg>';
}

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

          const triangles = obj.geometry.index.count / 3;
          if (!STRUCTURE_CATALOG[nodeName] || triangles !== STRUCTURE_CATALOG[nodeName].tris) throw Error('Unexpected structure: '+nodeName);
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
  soloMemory = null;
  $('#filter').value = '';
  setPanel('review');
  clearCut();
  state.activeSceneId = sceneId;

  // Update scene tabs
  dom.sceneBtnComplete.classList.toggle('active', sceneId === 'complete');
  dom.sceneBtnRupture.classList.toggle('active', sceneId === 'rupture');

  // Toggle context panels
  const isComplete = sceneId === 'complete';
  dom.presetsComplete.classList.toggle('hidden', !isComplete);
  dom.presetsRupture.classList.toggle('hidden', isComplete);
  dom.presetsLabel.textContent = isComplete ? 'View presets' : 'Cap inspection · s* = 0.37';
  dom.structuresLabel.textContent = isComplete ? 'Structures' : 'Stumps & bones';
  dom.btnCoreOnly.classList.toggle('hidden', !isComplete);
  dom.sceneBtnComplete.setAttribute('aria-pressed',String(isComplete));
  dom.sceneBtnRupture.setAttribute('aria-pressed',String(!isComplete));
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
      applyCompletePreset('startup', !applyInitialPreset);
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
  clearSelection(); soloMemory=null; clearCut();
  setPresetButtonActive(dom.presetsComplete, `[data-preset="${preset}"]`);
  setLandmarksUI(preset === 'startup');

  if (preset === 'startup') {
    // 7A: Core 3 only, 6A: 35% bone opacity, 8B: Anterolateral 3/4, 8C: Landmarks ON
    setNodeVisibilityMap((n) => CORE_NODES.has(n));
    setBoneOpacityUI(35);
    setLandmarksUI(true);
    moveCameraToView('three_quarter', animateCam);
  } else if (preset === 'full_translucent') {
    setNodeVisibilityMap(() => true);
    setBoneOpacityUI(35);
    moveCameraToView('three_quarter', animateCam);
  } else if (preset === 'full_opaque') {
    setNodeVisibilityMap(() => true);
    setBoneOpacityUI(100);
    moveCameraToView('three_quarter', animateCam);
  } else if (preset === 'soft_tissues') {
    setNodeVisibilityMap((n) => !BONE_NODES.has(n));
    moveCameraToView('three_quarter', animateCam);
  }
}

function applyStumpMode(mode, animateCam = true) {
  clearSelection(); soloMemory=null; clearCut();
  setPresetButtonActive(dom.presetsRupture, `[data-stump-mode="${mode}"]`);
  const lm = state.landmarksData;
  const splitNorm = lm ? new THREE.Vector3(...lm.split_normal).normalize() : new THREE.Vector3(0.50, -0.85, 0.19).normalize();

  if (mode === 'both') {
    setNodeVisibilityMap(() => true);
    setBoneOpacityUI(35);
    setLandmarksUI(true);
    moveCameraToView('three_quarter', animateCam);
  } else if (mode === 'inspect_tibial_cap') {
    // Hide femoral stump & bones; turn off landmarks so the planar tibial cap rim/face is unobstructed
    setNodeVisibilityMap((n) => n !== 'acl_stump_femoral' && !BONE_NODES.has(n));
    setLandmarksUI(false);
    const camDir = splitNorm.clone().negate().add(new THREE.Vector3(0.10, 0.05, -0.16)).normalize();
    setActiveCameraBtn(mode);
    frame(camDir,animateCam);
  } else if (mode === 'inspect_femoral_cap') {
    // Hide tibial stump & bones; turn off landmarks so the planar femoral cap rim/face is unobstructed
    setNodeVisibilityMap((n) => n !== 'acl_stump_tibial' && !BONE_NODES.has(n));
    setLandmarksUI(false);
    const camDir = splitNorm.clone().add(new THREE.Vector3(0.13, 0.03, -0.24)).normalize();
    setActiveCameraBtn(mode);
    frame(camDir,animateCam);
  } else if (mode === 'isolate_stumps') {
    setNodeVisibilityMap((n) => !BONE_NODES.has(n));
    setLandmarksUI(false);
    moveCameraToView('three_quarter', animateCam);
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

  applyBoneOpacity(state.boneOpacity);
  syncChecklistFromScene();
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
        mesh.castShadow = false;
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
  dom.chkLandmarks.checked = enabled;invalidate();
}

function applyClippingPlane() {
  invalidate();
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
let soloMemory=null;
const nodes=()=>state.loadedScenes[state.activeSceneId]?.nodesByName||{};
function buildStructureChecklist(sceneId){
  const groups=sceneId==='complete'?COMPLETE_GROUPS:RUPTURE_GROUPS;
  dom.structureList.replaceChildren();
  for(const group of groups){
    const section=document.createElement('div');
    section.innerHTML='<label class="struct-group-title"><input type="checkbox">'+group.title+'</label>';
    const all=section.querySelector('input');
    all.onchange=()=>{
      group.ids.forEach(id=>nodes()[id].visible=all.checked);
      customLayers();
    };
    for(const id of group.ids){
      const info=STRUCTURE_CATALOG[id],row=document.createElement('div');
      row.className='struct-item';row.dataset.node=id;
      row.innerHTML='<input aria-label="Show '+info.label+'" type="checkbox" data-node-chk="'+id+'"><span class="swatch" style="background:'+info.swatch+'"></span><button title="'+info.role+'">'+info.label+'</button><span class="struct-tris">'+(info.tris/1000).toFixed(1)+'k</span>';
      row.querySelector('input').onchange=e=>{nodes()[id].visible=e.target.checked;customLayers();};
      row.querySelector('button').onclick=()=>{
        nodes()[id].visible=true; customLayers();selectStructure(id);
        frame(direction());drawer(false);
      };
      section.append(row);
    }
    dom.structureList.append(section);
  }
  filterLayers();
}
function filterLayers(){
  const query=$('#filter').value.trim().toLowerCase();
  for(const section of dom.structureList.children){
    const group=section.querySelector('label').textContent.toLowerCase();
    for(const row of section.querySelectorAll('.struct-item')){
      row.hidden=!(group+' '+row.dataset.node+' '+row.textContent).toLowerCase().includes(query);
    }
    section.hidden=!section.querySelector('.struct-item:not([hidden])');
  }
  $('#none').hidden=!!dom.structureList.querySelector('.struct-item:not([hidden])');
}
function customLayers(){
  soloMemory=null;clearSelection();syncChecklistFromScene();
  if(Object.values(nodes()).some(n=>n.visible))frame(direction());
}
function syncChecklistFromScene(){
  const all=nodes();
  if(!Object.keys(all).length)return;
  const visible=Object.keys(all).filter(id=>all[id].visible);
  const noBones=!visible.some(id=>BONE_NODES.has(id));
  $('#review .slider-row').hidden=noBones;
  $('#inspection-hint').hidden=!noBones;
  $('#inspection-hint').textContent=state.activeSceneId==='rupture'
    ? (visible.length===1 ? 'Rotate to inspect the flat cut face and its continuous rim.' : 'The caps coincide at rest. Inspect each cap separately to see the cut surface.')
    : 'Bones are hidden. Select a surface to inspect it in isolation.';
  $('#visible').textContent=visible.length+' / '+Object.keys(all).length+' visible';
  if(state.selectedNodeName&&!visible.includes(state.selectedNodeName))clearSelection();
  for(const section of dom.structureList.children){
    const checks=[...section.querySelectorAll('[data-node-chk]')];
    checks.forEach(c=>c.checked=all[c.dataset.nodeChk].visible);
    const a=section.querySelector('label input');
    a.checked=checks.every(c=>c.checked);a.indeterminate=!a.checked&&checks.some(c=>c.checked);
  }
  const match=fn=>Object.keys(all).every(id=>all[id].visible===fn(id));
  let key='';
  if(state.activeSceneId==='complete'){
    if(match(id=>CORE_NODES.has(id))&&state.boneOpacity===.35) key='startup';
    if(match(id=>!BONE_NODES.has(id)))key='soft_tissues';
    if(visible.length===16)key=state.boneOpacity===1?'full_opaque':state.boneOpacity===.35?'full_translucent':'';
  }else if(visible.length===4)key='both';
  else if(match(id=>!BONE_NODES.has(id)))key='isolate_stumps';
  else if(visible.length===1&&visible[0].startsWith('acl_stump_'))key='inspect_'+visible[0].split('_').pop()+'_cap';
  document.querySelectorAll('.pill-btn').forEach(b=>{
    const yes=(b.dataset.preset||b.dataset.stumpMode)===key;
    b.classList.toggle('active',yes); b.setAttribute('aria-pressed',yes);
  });
  invalidate();
}
function toggleSolo(){
  const id=state.selectedNodeName;
  if(soloMemory){
    const saved=soloMemory;soloMemory=null;
    setNodeVisibilityMap(n=>saved.ids.includes(n));
    setLandmarksUI(saved.show);clearSelection();
  }else if(id){
    soloMemory={ids:Object.keys(nodes()).filter(n=>nodes()[n].visible),show:state.showLandmarks};
    setNodeVisibilityMap(n=>n===id);setLandmarksUI(false);clearSelection();
  }
  $('#restore').hidden=!soloMemory;
  frame(direction());
}

function selectStructure(nodeName) {
  invalidate();
  clearSelection();
  if (!nodeName) return;
  const entry = state.loadedScenes[state.activeSceneId];
  const mesh = entry?.nodesByName[nodeName];
  const info = STRUCTURE_CATALOG[nodeName];
  if (!mesh || !info) return;

  state.selectedNodeName = nodeName;
  if (mesh.material.emissive) {
    mesh.material.color.setHex(0x49b9b4);
    mesh.material.emissive.setHex(0x0b5d5e);
    mesh.material.emissiveIntensity = 0.35;
  }

  dom.selectionMeta.title=info.role;
  $('#solo').textContent=soloMemory?'Restore':'Isolate';
  dom.selectionDot.style.background = info.swatch;
  dom.selectionName.textContent = info.label;
  dom.selectionMeta.textContent = `${info.group} · ${info.tris.toLocaleString('en-US')} tris`;
  dom.selectionPill.classList.remove('hidden');

  dom.structureList.querySelectorAll('.struct-item').forEach((el) => {
    el.classList.toggle('selected', el.dataset.node === nodeName);
  });
}

function clearSelection() {
  invalidate();
  if (state.selectedNodeName) {
    const entry = state.loadedScenes[state.activeSceneId];
    const mesh = entry?.nodesByName[state.selectedNodeName];
    if (mesh && mesh.material.emissive) {
      mesh.material.color.copy(mesh.material.userData.origColor);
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
  $('#viewName').textContent=({three_quarter:'Anterolateral · 3/4',proximal:'Proximal / Top',inspect_tibial_cap:'Tibial cap',inspect_femoral_cap:'Femoral cap'})[viewKey] || (viewKey ? viewKey[0].toUpperCase()+viewKey.slice(1):'Free orbit');
  document.querySelectorAll('.cam-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.view === viewKey);
  });
}

function moveCameraToView(viewKey, animateTransition = true) {
  setActiveCameraBtn(viewKey);
  const dir = CAMERA_DIRS[viewKey] || CAMERA_DIRS.three_quarter;
  frame(dir,animateTransition);
}
function direction(){
  return camera.position.clone().sub(controls.target).normalize();
}
function resize(){
  const w=dom.canvas.clientWidth,h=dom.canvas.clientHeight;
  if(!w||!h)return;
  camera.aspect=w/h;camera.updateProjectionMatrix();
  renderer.setSize(w,h,false);
  if(activeModelRoot) frame(camAnim?.dir||direction(),false);
  invalidate();
}
// Fit the visible vertices in camera coordinates. No transformations to the meshes.
function frame(dir,animateTransition=true){
  const meshes=Object.values(nodes()).filter(m=>m.visible&&m.material.opacity>0);
  if(!meshes.length){invalidate();return;}
  const right=new THREE.Vector3().crossVectors(camera.up,dir);
  if(right.lengthSq()<1e-10)right.set(0,0,-1);
  right.normalize();
  const up=new THREE.Vector3().crossVectors(dir,right);
  const bounds=new THREE.Box3(),v=new THREE.Vector3(),local=new THREE.Vector3();
  function project(fn){
    for(const mesh of meshes){
      const pos=mesh.geometry.attributes.position;
      for(let i=0;i<pos.count;i++){
        v.fromBufferAttribute(pos,i);
        fn(local.set(v.dot(right),v.dot(up),v.dot(dir)));
      }
    }
  }
  project(p=>bounds.expandByPoint(p));
  const mid=bounds.getCenter(new THREE.Vector3());
  const target=new THREE.Vector3().addScaledVector(right,mid.x).addScaledVector(up,mid.y).addScaledVector(dir,mid.z);
  const fy=Math.tan(camera.fov*Math.PI/360),fx=fy*camera.aspect;
  const widthFactor=dom.canvas.clientWidth < 600 ? .76 : .84;
  let distance=.009;
  project(p=>{
    p.sub(mid);
    distance=Math.max(distance,p.z+Math.max(Math.abs(p.x)/(fx*widthFactor),Math.abs(p.y)/(fy*.90)));
  });
  controls.autoRotate=state.autoOrbit=false;
  dom.btnOrbit.classList.remove('active');
  controls.enableDamping=false;controls.update();controls.enableDamping=true;
  const end=new THREE.Spherical().setFromVector3(dir),start=new THREE.Spherical().setFromVector3(direction());
  if(dir.y===1)end.theta=Math.PI/2;
  end.theta-=Math.round((end.theta-start.theta)/(2*Math.PI))*2*Math.PI;
  camAnim={dir,from:controls.target.clone(),target,start,end,distance,initial:camera.position.distanceTo(controls.target),at:performance.now()};
  if(!animateTransition||matchMedia('(prefers-reduced-motion: reduce)').matches)stepCamera(1);
  invalidate();
}
function stepCamera(t){
  const {from,target,start,end,distance,initial}=camAnim;
  const ease=t*t*(3-2*t),lerp=(a,b)=>a+(b-a)*ease;
  controls.target.lerpVectors(from,target,ease);
  camera.position.setFromSphericalCoords(lerp(initial,distance),lerp(start.phi,end.phi),lerp(start.theta,end.theta)).add(controls.target);
  if(t===1)camAnim=null;
  controls.update();
}

const compassCtx = dom.compassCanvas.getContext('2d');

function drawCompass() {
  const ctx = compassCtx;
  const w = 92, h = 92;
  if(dom.compassCanvas.width!==276) dom.compassCanvas.width=dom.compassCanvas.height=276;
  ctx.setTransform(3,0,0,3,0,0);
  const cx = w / 2;
  const cy = h / 2;
  const arm = 29;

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

  const occupied=[];
  axes.forEach((a) => {
    let ex = cx + a.x * arm, ey = cy - a.y * arm;
    // Offset only the badge, leaving the projected axis direction intact.
    const tipX=ex,tipY=ey;
    if(occupied.some(p=>Math.hypot(p.x-ex,p.y-ey)<21)){
      const angle=Math.atan2(ey-cy,ex-cx);
      for(let i=1;i<24;i++){
        const t=angle+(i%2?1:-1)*Math.ceil(i/2)*Math.PI/12;
        ex=cx+Math.cos(t)*32;ey=cy+Math.sin(t)*32;
        if(occupied.every(p=>Math.hypot(p.x-ex,p.y-ey)>21))break;
      }
    }
    occupied.push({x:ex,y:ey});

    // Axis shaft
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(tipX,tipY);ctx.lineTo(ex, ey);
    ctx.strokeStyle = a.color;
    ctx.lineWidth = a.z >= 0 ? 2.4 : 1.5;
    ctx.globalAlpha = 1;
    ctx.stroke();

    // Tip badge
    ctx.beginPath();
    ctx.arc(ex, ey, 10, 0, Math.PI * 2);
    ctx.fillStyle = a.color;
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.font = '700 10px "Segoe UI", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(a.label, ex, ey + 0.4);
    ctx.globalAlpha = 1.0;
  });

  // Origin dot
}
function wireEvents() {
  wireStudio();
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
  dom.btnShowAll.addEventListener('click', () => {setNodeVisibilityMap(() => true);customLayers();});
  dom.btnCoreOnly.addEventListener('click', () => {setNodeVisibilityMap((n) => CORE_NODES.has(n));customLayers();});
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
    state.lightAngleDeg = 5;
    dom.lightAngleSlider.value = '5';
    dom.lightAngleVal.textContent = '5°';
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
      applyCompletePreset('startup', true);
    } else {
      setLandmarksUI(false);
      applyStumpMode('both', true);
    }
  });

  // Camera Preset Buttons
  document.querySelectorAll('.cam-btn').forEach((btn) => {
    btn.addEventListener('click', () => moveCameraToView(btn.dataset.view, true));
  });

  // Orbit / PNG / Clean UI
  dom.btnOrbit.addEventListener('click', () => {
    state.autoOrbit = !state.autoOrbit;
    controls.autoRotate = state.autoOrbit; if(state.autoOrbit)setActiveCameraBtn(null);
    dom.btnOrbit.classList.toggle('active', state.autoOrbit);
  });

  dom.selectionClose.addEventListener('click',clearSelection);
  dom.canvas.addEventListener('wheel',()=>{camAnim=null;},{passive:true});
  dom.canvas.addEventListener('pointerdown', (e) => {
    pointerDownPos = { x: e.clientX, y: e.clientY };
    camAnim = null; // User manual orbit overrides preset tween
  });

  dom.canvas.addEventListener('pointerup', (e) => {
    if(!e.isPrimary || e.button!==0)return;
    const dx = e.clientX - pointerDownPos.x;
    const dy = e.clientY - pointerDownPos.y;
    if (Math.hypot(dx, dy) > 5) {setActiveCameraBtn(null);return;} // Was a drag, not a click

    const entry = state.loadedScenes[state.activeSceneId];
    if (!entry) return;

    const rect = dom.canvas.getBoundingClientRect();
    pointerNDC.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointerNDC.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointerNDC, camera);

    const visibleMeshes = Object.values(entry.nodesByName).filter((m) => m.visible);
    const hits = raycaster.intersectObjects(visibleMeshes, false).filter(h=>h.object.material.opacity>0 && (state.slicerAxis==='off'||clippingPlane.distanceToPoint(h.point)>=0));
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
const $=s=>document.querySelector(s);
const paths={
  plus:'M5 12h14M12 5v14',minus:'M5 12h14',
  expand:'M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5',
  fit:'M3 9V4h5m8 0h5v5m0 6v5h-5m-8 0H3v-5M8 12a4 4 0 1 0 8 0a4 4 0 1 0-8 0',
  orbit:'M15 6c5 .5 7 3 7 6s-5 6-10 6S2 15 2 12c0-2 2-4 5-5m-1-3 3 3-3 3M10 12a2 2 0 1 0 4 0a2 2 0 1 0-4 0',
  camera:'M3 7h4l2-3h6l2 3h4v13H3ZM8 13a4 4 0 1 0 8 0a4 4 0 1 0-8 0',
  info:'M2 12a10 10 0 1 0 20 0a10 10 0 1 0-20 0M12 11v5m0-9v.5',
  close:'M6 6l12 12M6 18L18 6',reset:'M4 4v6h6M4 10a8 8 0 1 1 1 7',
  tune:'M3 7h5m4 0h9M3 17h9m4 0h5M8 7a2 2 0 1 0 4 0a2 2 0 1 0-4 0M12 17a2 2 0 1 0 4 0a2 2 0 1 0-4 0',
  cube:'M12 2 3 7v10l9 5 9-5V7ZM3 7l9 5 9-5M12 12v10',
  layers:'M2 7l10-5 10 5-10 5ZM2 12l10 5 10-5M2 17l10 5 10-5',
  sun:'M7 12a5 5 0 1 0 10 0a5 5 0 1 0-10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5M18.5 18.5L20 20M4 20l1.5-1.5M18.5 5.5L20 4',
  mouse:'M5 9a7 7 0 0 1 14 0v6a7 7 0 0 1-14 0ZM12 6v4'
};
function setPanel(name){
  document.querySelectorAll('[data-tab]').forEach(b=>{
    const on=b.dataset.tab===name;
    b.classList.toggle('active',on);b.setAttribute('aria-pressed',on);
    $('#'+b.dataset.tab).hidden=!on;
  });
  $('.sidebar-scroll').scrollTop=0;
}
function drawer(on){
  dom.sidebar.classList.toggle('drawer-open',on);
  dom.mobileDrawerBtn.setAttribute('aria-expanded',on);
  $('#veil').hidden=!on;
  document.querySelector('header').inert=on;
  $('#stage').inert=on;
  $('footer').inert=on;
  if(on)$('#close-drawer').focus();
}
function clearCut(){
  state.slicerFlip=false;
  if(state.slicerAxis!=='off')$('[data-slice=off]').click();
}
function full(on){
  drawer(false);
  document.body.classList.toggle('ui-hidden',on);
  dom.btnShowUi.classList.toggle('hidden',!on);
  if(on)document.documentElement.requestFullscreen?.().catch(()=>{});
  else if(document.fullscreenElement)document.exitFullscreen();
}
function png(){
  renderer.render(scene,camera);
  const snap=document.createElement('canvas'),ctx=snap.getContext('2d');
  snap.width=dom.canvas.width;snap.height=dom.canvas.height;
  ctx.fillStyle=({dark:'#213447',lab:'#c6e7e9',pearl:'#eef4f6'})[state.bgTheme];
  ctx.fillRect(0,0,snap.width,snap.height);ctx.drawImage(dom.canvas,0,0);
  const save=()=>{
    const a=document.createElement('a');
    a.download='VBL_oks003_rc1_'+state.activeSceneId+'.png';
    a.href=snap.toDataURL();a.click();
  };
  const svg=dom.labelLayer.querySelector('svg');
  if(!state.showLandmarks||!svg)return save();
  const copy=svg.cloneNode(true);
  copy.setAttribute('viewBox','0 0 '+dom.canvas.clientWidth+' '+dom.canvas.clientHeight);
  copy.style.width=snap.width+'px';copy.style.height=snap.height+'px';copy.style.fontFamily='Arial';
  const img=new Image();
  img.onload=()=>{ctx.drawImage(img,0,0,snap.width,snap.height);save();};
  img.onerror=save;
  img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(copy.outerHTML);
}
function wireStudio(){
  document.querySelectorAll('[data-icon]').forEach(el=>el.insertAdjacentHTML('afterbegin','<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[el.dataset.icon]+'"/></svg>'));
  document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>setPanel(b.dataset.tab));
  $('#empty').onclick=()=>{dom.btnResetAll.click();setPanel('review');};
  $('#to-layers').onclick=()=>setPanel('layers');
  $('#info').onclick=$('#credits').onclick=()=>$('#about').showModal();
  $('#close-info').onclick=()=>$('#about').close();
  dom.mobileDrawerBtn.onclick=()=>drawer(true);
  $('#veil').onclick=$('#close-drawer').onclick=()=>drawer(false);
  matchMedia('(max-width:980px),(max-height:540px)').onchange=()=>drawer(false);
  $('#filter').oninput=filterLayers;
  $('#solo').onclick=$('#restore').onclick=toggleSolo;

  $('#closer').onclick=()=>zoom(.8);
  $('#farther').onclick=()=>zoom(1.25);
  $('#fit').onclick=()=>frame(direction());
  dom.btnPng.onclick=png;
  dom.btnFullscreen.onclick=()=>full(true);
  dom.btnShowUi.onclick=()=>full(false);
  document.onfullscreenchange=()=>{if(!document.fullscreenElement)full(false);};
  document.addEventListener('keydown',e=>{
    if(e.target.type==='search'||e.altKey||e.ctrlKey||e.metaKey||$('#about').open)return;
    if(e.key.toLowerCase()==='h')full(!document.body.classList.contains('ui-hidden'));
    if(e.key==='Escape'){drawer(false);clearSelection();full(false);}
  });
  dom.lightAngleSlider.value=state.lightAngleDeg;
  dom.lightAngleVal.textContent=state.lightAngleDeg+'°';
  document.addEventListener('input',invalidate);
  document.addEventListener('click',e=>{
    if(e.target.closest('.pill-btn,.cam-btn,#btn-reset-all'))drawer(false);
    if(e.target.closest('[data-scene]'))setPanel('review');
    invalidate();
  });
}
function zoom(factor){
  camAnim=null;
  const r=camera.position.distanceTo(controls.target);
  camera.position.copy(controls.target.clone().addScaledVector(direction(),r*factor));
  controls.update();
}
let pending=false;
function invalidate(){
  if(!pending){pending=true;requestAnimationFrame(render);}
}
function render(now){
  pending=false;
  if(!activeModelRoot)return;
  if(camAnim)stepCamera(THREE.MathUtils.clamp((now-camAnim.at)/420,0,1));
  controls.update();
  floorGroup.visible=state.showFloor && controls.target.distanceTo(camera.position)>.19 && direction().y>0.035;
  dom.btnOrbit.setAttribute('aria-pressed', String(state.autoOrbit));
  renderer.render(scene,camera);
  drawCompass();
  updateProjectedLabels();
  $('#restore').hidden=!soloMemory||!!state.selectedNodeName;
  $('#empty').hidden=Object.values(nodes()).some(n=>n.visible&&n.material.opacity>0);
  if(camAnim||state.autoOrbit)invalidate();
}

window.__VBL_QA__ = {
  getCamera:()=>({camera,controls,camAnim}),
  getState: () => ({ ...state, activeSceneLoaded: Boolean(state.loadedScenes[state.activeSceneId]) }),
  switchScene: (id) => switchScene(id),
  applyCompletePreset: (p) => applyCompletePreset(p, false),
  applyStumpMode: (m) => applyStumpMode(m, false),
  moveCameraToView: (v) => moveCameraToView(v, false),
  setBoneOpacity: (pct) => setBoneOpacityUI(pct),
  setLandmarks: (b) => setLandmarksUI(b),
  selectStructure: (n) => selectStructure(n),
};

init();
