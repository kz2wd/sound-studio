const byId = id => document.getElementById(id);
const map = byId('map');
const world = byId('world');
const panel = byId('focus');
const camera = { x: 0, y: 0, scale: 1 };
const xs = sounds.map(sound => sound.x), ys = sounds.map(sound => sound.y);
const dragThreshold = 5;
let drag;

function drawMap() {
  const { scale } = camera;
  // Keep the outermost sounds within reach even after a long drag.
  camera.x = Math.min(-Math.min(...xs) * scale, Math.max(-Math.max(...xs) * scale, camera.x));
  camera.y = Math.min(-Math.min(...ys) * scale, Math.max(-Math.max(...ys) * scale, camera.y));
  world.style.transform = `translate(${camera.x}px, ${camera.y}px) scale(${scale})`;
  map.style.backgroundSize = `${32 * scale}px ${32 * scale}px, cover`;
  map.style.backgroundPosition = `calc(50% + ${camera.x}px) calc(50% + ${camera.y}px), center`;
  byId('home').textContent = `${Math.round(scale * 100)}%`;
}

function zoom(factor, x = 0, y = 0) {
  const scale = Math.max(.65, Math.min(2, camera.scale * factor));
  camera.x = x + (camera.x - x) * scale / camera.scale;
  camera.y = y + (camera.y - y) * scale / camera.scale;
  camera.scale = scale;
  drawMap();
}

map.addEventListener('wheel', event => {
  event.preventDefault();
  const rect = map.getBoundingClientRect();
  zoom(Math.exp(-event.deltaY * .0015), event.clientX - rect.width / 2,
    event.clientY - rect.top - rect.height / 2);
}, { passive: false });
byId('minus').onclick = () => zoom(1 / 1.2);
byId('plus').onclick = () => zoom(1.2);
byId('home').onclick = () => {
  Object.assign(camera, { x: 0, y: 0, scale: 1 });
  drawMap();
};

map.onpointerdown = event => {
  if (event.button !== 0 || !event.isPrimary) return;
  drag = { id: event.pointerId, x: event.clientX, y: event.clientY, start: { ...camera } };
  event.target.setPointerCapture(event.pointerId);
};
map.onpointermove = event => {
  if (drag?.id !== event.pointerId) return;
  const dx = event.clientX - drag.x, dy = event.clientY - drag.y;
  if (!drag.moved && Math.hypot(dx, dy) < dragThreshold) return;
  // Capture on the map so releasing a drag over a sound does not play it.
  if (!drag.moved) map.setPointerCapture(event.pointerId);
  drag.moved = true;
  camera.x = drag.start.x + dx;
  camera.y = drag.start.y + dy;
  drawMap();
};
map.onpointerup = map.onpointercancel = event => {
  if (drag?.id !== event.pointerId) return;
  drag = null;
};

let audio, source, active, frame;
const buffers = new Map();
const play = byId('play');
const cursor = document.querySelector('#wave i');

function drawWave(buffer, color) {
  const canvas = document.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  const samples = buffer.getChannelData(0);
  const { width, height } = canvas;
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = color;
  const stride = samples.length / width;
  for (let x = 0; x < width; x += 4) {
    let peak = 0;
    for (let i = Math.floor(x * stride); i < (x + 4) * stride && i < samples.length; i++) {
      peak = Math.max(peak, Math.abs(samples[i]));
    }
    const h = Math.max(1, peak * height);
    ctx.fillRect(x, height / 2 - h, 3, 2 * h);
  }
}

function setStatus(text) {
  byId('status').textContent = `${text} · ${active.sound.seconds.toFixed(1)} s`;
}

function stop(ended = false) {
  if (!source) return;
  cancelAnimationFrame(frame);
  source.onended = null;
  if (!ended) source.stop();
  source.disconnect();
  source = null;
  cursor.style.left = ended ? '100%' : '0';
  active.button.classList.remove('playing');
  play.textContent = 'Replay';
  setStatus(ended ? 'Finished' : 'Stopped');
}

function audition() {
  const { sound, button } = active;
  audio ??= new AudioContext();
  audio.resume();
  if (!buffers.has(sound)) buffers.set(sound, renderSound(audio, sound));
  const buffer = buffers.get(sound);
  drawWave(buffer, sound.color);
  source = audio.createBufferSource();
  source.buffer = buffer;
  source.connect(audio.destination);
  source.onended = () => stop(true);
  const start = audio.currentTime;
  source.start();
  button.classList.add('playing');
  play.textContent = 'Stop';
  setStatus('Playing');
  function updateCursor() {
    cursor.style.left = `${Math.min(1, (audio.currentTime - start) / buffer.duration) * 100}%`;
    frame = requestAnimationFrame(updateCursor);
  }
  updateCursor();
}

function focusSound(sound, button) {
  stop();
  active?.button.setAttribute('aria-pressed', 'false');
  active = { sound, button };
  button.setAttribute('aria-pressed', 'true');
  panel.style.setProperty('--tone', sound.color);
  byId('name').textContent = sound.name;
  panel.hidden = false;
  // Put the panel opposite the clicked sound without moving the camera.
  panel.classList.toggle('above', button.getBoundingClientRect().top > innerHeight / 2);
  audition();
}

function closeFocus() {
  stop();
  panel.hidden = true;
  active?.button.setAttribute('aria-pressed', 'false');
  active = null;
  map.focus({ preventScroll: true });
}
play.onclick = () => source ? stop() : audition();
byId('close').onclick = closeFocus;
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') closeFocus();
});

byId('count').textContent = sounds.length;
for (const sound of sounds) {
  const button = document.createElement('button');
  button.className = 'sound';
  button.style.left = `${sound.x}px`;
  button.style.top = `${sound.y}px`;
  button.style.setProperty('--tone', sound.color);
  button.setAttribute('aria-pressed', 'false');
  const orb = document.createElement('span');
  orb.className = 'orb';
  for (let i = -3; i <= 3; i++) {
    const bar = document.createElement('b');
    bar.style.height = `${6 + (4 - Math.abs(i)) * (4 + 3 * Math.sin(sound.x + i))}px`;
    orb.append(bar);
  }
  button.append(orb, sound.name);
  button.onclick = () => focusSound(sound, button);
  button.onfocus = () => {
    if (drag || !button.matches(':focus-visible')) return;
    camera.x = -sound.x * camera.scale;
    camera.y = -sound.y * camera.scale;
    drawMap();
  };
  world.append(button);
}
drawMap();
