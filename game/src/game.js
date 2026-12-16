// Twin Lanterns: game state, input, markers, hints and scoring.
import { LEVELS } from './levels.js';
import { SCENE_PAINTERS } from './scenes.js';
import { sfx, setSoundEnabled } from './audio.js';

const $ = id => document.getElementById(id);
const panels = [$('leftCanvas'), $('rightCanvas')];
const state = {
  levelIndex: 0, found: new Set(), misses: 0, score: 0, hints: 3,
  startedAt: 0, elapsed: 0, penalty: 0, playing: false, raf: 0,
  ripples: [], crosses: [], hintAt: null, stars: {},
};

function level() { return LEVELS[state.levelIndex]; }

function drawPanel(canvas, alt) {
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, 640, 480);
  SCENE_PAINTERS[level().id](ctx, alt);
  const now = performance.now();
  for (const d of level().differences) {
    if (!state.found.has(d.id)) continue;
    const pulse = 1 + Math.sin(now / 260) * 0.05;
    ctx.strokeStyle = '#ff5d73'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(d.x, d.y, d.r * 0.82 * pulse, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.arc(d.x, d.y, d.r * 0.82 * pulse + 4, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = '#ff5d73';
    ctx.beginPath(); ctx.arc(d.x + d.r * 0.58, d.y - d.r * 0.58, 11, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 2.6; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(d.x + d.r * 0.58 - 5, d.y - d.r * 0.58);
    ctx.lineTo(d.x + d.r * 0.58 - 1.4, d.y - d.r * 0.58 + 4);
    ctx.lineTo(d.x + d.r * 0.58 + 5.4, d.y - d.r * 0.58 - 4.4);
    ctx.stroke();
  }
  for (const r of state.ripples) {
    const age = (now - r.at) / 650;
    if (age > 1) continue;
    ctx.strokeStyle = `rgba(255,215,106,${1 - age})`; ctx.lineWidth = 3.4;
    ctx.beginPath(); ctx.arc(r.x, r.y, 12 + age * 46, 0, Math.PI * 2); ctx.stroke();
  }
  for (const c of state.crosses) {
    if (c.canvas !== canvas) continue;
    const age = (now - c.at) / 700;
    if (age > 1) continue;
    ctx.strokeStyle = `rgba(255,70,70,${1 - age * 0.6})`; ctx.lineWidth = 4.4; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(c.x - 13, c.y - 13); ctx.lineTo(c.x + 13, c.y + 13);
    ctx.moveTo(c.x + 13, c.y - 13); ctx.lineTo(c.x - 13, c.y + 13);
    ctx.stroke();
  }
  if (state.hintAt && now - state.hintAt.at < 1800) {
    const d = state.hintAt.d, age = (now - state.hintAt.at) / 1800;
    ctx.strokeStyle = `rgba(57,208,196,${0.95 - age * 0.5})`; ctx.lineWidth = 3.6;
    ctx.setLineDash([9, 7]); ctx.lineDashOffset = -now / 40;
    ctx.beginPath(); ctx.arc(d.x, d.y, d.r + 16 + Math.sin(now / 140) * 5, 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]);
  }
}

function draw() {
  drawPanel(panels[0], new Set());
  drawPanel(panels[1], new Set(level().differences.map(d => d.id)));
}

function fmt(sec) {
  sec = Math.max(0, Math.floor(sec));
  return `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`;
}

function refreshHud() {
  const total = level().differences.length;
  $('remaining').textContent = total - state.found.size;
  $('found').textContent = `${state.found.size} / ${total}`;
  $('score').textContent = state.score;
  $('misses').textContent = state.misses;
  $('timer').textContent = fmt(state.elapsed + state.penalty);
  $('hintsLeft').textContent = `(${state.hints} left)`;
  $('progress').innerHTML = level().differences
    .map(d => `<i class="${state.found.has(d.id) ? 'on' : ''}"></i>`).join('');
}

let toastTimer = 0;
function toast(msg) {
  const el = $('toast');
  el.textContent = msg; el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.hidden = true; }, 1900);
}

function loop() {
  if (state.playing) state.elapsed = (performance.now() - state.startedAt) / 1000;
  draw(); refreshHud();
  state.raf = requestAnimationFrame(loop);
}

function startLevel(index) {
  state.levelIndex = (index + LEVELS.length) % LEVELS.length;
  state.found = new Set(); state.misses = 0; state.score = 0; state.hints = 3;
  state.elapsed = 0; state.penalty = 0; state.ripples = []; state.crosses = [];
  state.hintAt = null; state.playing = true; state.startedAt = performance.now();
  $('winCard').hidden = true;
  document.querySelectorAll('.level-btn').forEach((b, i) => b.classList.toggle('active', i === state.levelIndex));
  toast(`${level().name} — ${level().differences.length} differences to find`);
  draw(); refreshHud();
}

function finish() {
  state.playing = false;
  const secs = Math.floor(state.elapsed + state.penalty);
  const bonus = Math.max(0, level().timeBonus - secs) * 2;
  state.score += bonus;
  const stars = state.misses === 0 && state.hints === 3 ? 3 : state.misses <= 3 ? 2 : 1;
  state.stars[level().id] = Math.max(state.stars[level().id] || 0, stars);
  buildLevelButtons();
  $('winTitle').textContent = `${'★'.repeat(stars)}${'☆'.repeat(3 - stars)} Scene complete!`;
  $('winText').textContent =
    `All ${level().differences.length} found in ${fmt(secs)} · ${state.misses} misses · score ${state.score} (time bonus +${bonus})`;
  $('winCard').hidden = false;
  sfx.win(); refreshHud();
}

function clickPanel(canvas, ev) {
  if (!state.playing) return;
  const rect = canvas.getBoundingClientRect();
  const x = (ev.clientX - rect.left) * 640 / rect.width;
  const y = (ev.clientY - rect.top) * 480 / rect.height;
  const hit = level().differences
    .filter(d => !state.found.has(d.id))
    .map(d => ({ d, dist: Math.hypot(d.x - x, d.y - y) }))
    .filter(o => o.dist <= o.d.r)
    .sort((a, b) => a.dist - b.dist)[0];
  if (hit) {
    state.found.add(hit.d.id);
    state.score += 100;
    state.ripples.push({ x: hit.d.x, y: hit.d.y, at: performance.now() });
    sfx.found();
    const left = level().differences.length - state.found.size;
    toast(left ? `Found: ${hit.d.label} · ${left} to go` : `Found: ${hit.d.label}`);
    if (!left) finish();
  } else {
    state.misses++; state.penalty += 5; state.score = Math.max(0, state.score - 25);
    state.crosses.push({ canvas, x, y, at: performance.now() });
    canvas.closest('.panel').classList.remove('shake');
    void canvas.offsetWidth;
    canvas.closest('.panel').classList.add('shake');
    sfx.miss();
    toast('Not there — −25 points, +5s');
  }
  draw(); refreshHud();
}

function useHint() {
  if (!state.playing) return;
  const left = level().differences.filter(d => !state.found.has(d.id));
  if (!left.length) return;
  if (state.hints <= 0) { toast('No hints left — trust your eyes'); return; }
  state.hints--; state.score = Math.max(0, state.score - 40);
  state.hintAt = { d: left[Math.floor(Math.random() * left.length)], at: performance.now() };
  sfx.hint(); toast('Hint: look inside the teal ring (−40)');
  refreshHud();
}

function buildLevelButtons() {
  $('levels').innerHTML = LEVELS.map((l, i) =>
    `<button type="button" class="level-btn${i === state.levelIndex ? ' active' : ''}" data-level="${i}">
       ${i + 1}. ${l.name}<span class="stars">${'★'.repeat(state.stars[l.id] || 0)}</span>
     </button>`).join('');
  document.querySelectorAll('.level-btn').forEach(b =>
    b.addEventListener('click', () => { sfx.click(); startLevel(Number(b.dataset.level)); }));
}

panels.forEach(c => c.addEventListener('click', ev => clickPanel(c, ev)));
$('hintBtn').addEventListener('click', useHint);
$('restartBtn').addEventListener('click', () => startLevel(state.levelIndex));
$('againBtn').addEventListener('click', () => startLevel(state.levelIndex));
$('nextBtn').addEventListener('click', () => startLevel(state.levelIndex + 1));
$('soundToggle').addEventListener('change', e => setSoundEnabled(e.target.checked));
window.addEventListener('keydown', e => {
  if (e.key >= '1' && e.key <= '3') startLevel(Number(e.key) - 1);
  else if (e.key.toLowerCase() === 'h') useHint();
  else if (e.key.toLowerCase() === 'r') startLevel(state.levelIndex);
});

buildLevelButtons();
startLevel(0);

// Screenshot/demo hook: ?demo=<level>&found=<n> opens a scene mid-hunt with
// n differences already ringed, exactly as a player would see it.
const params = new URLSearchParams(location.search);
if (params.has('demo')) {
  const idx = Math.min(2, Math.max(0, Number(params.get('demo')) || 0));
  startLevel(idx);
  const n = Math.min(level().differences.length - 1, Math.max(0, Number(params.get('found')) || 0));
  level().differences.slice(0, n).forEach(d => state.found.add(d.id));
  state.score = n * 100; state.elapsed = 47 + idx * 23; state.penalty = 0;
  state.startedAt = performance.now() - state.elapsed * 1000;
  $('toast').hidden = true;
  draw(); refreshHud();
}
cancelAnimationFrame(state.raf);
loop();
