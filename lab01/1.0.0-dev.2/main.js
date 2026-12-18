import { mountLab01, lab01 } from './index.js';

const container = document.getElementById('lab');
const debug = new URL(location.href).searchParams.has('diagnostics');
const tools = document.getElementById('tools');
const history = { lab01, progress: [], errors: [], frames: [], userAgent: navigator.userAgent };
let handle, latest;
const base = new URL('.', import.meta.url);
async function resolveAsset(path, signal) {
  const url = new URL(path, base);
  if (!url.href.startsWith(base.href)) throw Error('Outside the SDK resource root');
  const response = await fetch(url, { signal, credentials: 'omit', redirect: 'error' });
  if (!response.ok) throw Error(String(response.status));
  return new Uint8Array(await response.arrayBuffer());
}
const options = {
  manifest: 'resources/lab01.json',
  resolveAsset,
  onProgress(file, fraction) {
    if (debug) history.progress.push({ file, fraction, time: performance.now() });
  },
  onError(error) {
    if (debug) history.errors.push(error.toJSON());
  }
};
if (debug) options.onFrame = frame => {
  latest = frame;
  history.frames.push(frame);
  if (history.frames.length >= 36000) history.frames.splice(0, 6000);
};
let timer;
async function launch() {
  handle?.dispose();
  history.started = performance.now();
  handle = await mountLab01(container, options);
  history.ready = performance.now();
  if (!debug) return;
  tools.hidden = false;
  window.diagnostics = { handle, history, launch };
  clearInterval(timer);
  timer = setInterval(() => {
    if (!tools.open) return;
    const {frame, experiment, recoil, replay, revision} = handle.getState();
    document.getElementById('snapshot').textContent = JSON.stringify({
      version:lab01.version, revision, digest:experiment.digest, L0:experiment.params.L0, dFail:experiment.dFail,
      d:replay?.d??frame.d, force:replay?.force??frame.force, epsMax:replay?null:frame.state.epsMax,
      rupture:frame.rupture, time:recoil.time, analysis:recoil.tips, latest
    },null,2);
  },250);
}
document.getElementById('boot').remove();
document.getElementById('trace').onclick = () => {
  const a = document.createElement('a');
  const data = {...history, viewport:[innerWidth,innerHeight,devicePixelRatio]};
  a.href = URL.createObjectURL(new Blob([JSON.stringify(data)],{type:'application/json'}));
  a.download = 'LAB01-trace.json';
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href),1000);
};
document.getElementById('again').onclick = () => launch().catch(showError);
document.getElementById('stop').onclick = () => handle.pause();
document.getElementById('bench').onclick = async () => {
  history.setupStarted=performance.now();
  history.frames.length=0;
  if (handle.getState().experiment.geometryMode !== 'anatomical') await handle.setGeometryMode('anatomical');
  const send = handle.dispatch;
  if (handle.getState().replay) send({type:'replay',enabled:false});
  send({type:'defaults'});
  handle.reset();
  send({type:'clearGhosts'});
  send({type:'resetView'});
  send({type:'opacity',target:'bones',value:.35});
  for (const mm of [0,7,12]) {
    send({type:'displacement',mm});
    send({type:'saveGhost'});
    await new Promise(requestAnimationFrame);
  }
  handle.reset();
  send({type:'speed',mmPerSecond:2});
  send({type:'recoilRate',rate:.25});
  for (const option of ['vectors','components','landmarks']) send({type:'visual',option,enabled:true});
  tools.open = false;
  // Let the three GPU readbacks and the restored rest pose present before
  // play. Export all setup samples separately, including any slow readback.
  await new Promise(requestAnimationFrame);
  await new Promise(requestAnimationFrame);
  history.setupFrames=history.frames.splice(0);
  history.playStarted=performance.now();
  send({type:'play'});
};
function showError(error) {
  if (!container.childElementCount) container.textContent=error.message;
}
addEventListener('pagehide', e => { if (!e.persisted) { clearInterval(timer); handle?.dispose(); } });
launch().catch(showError);
