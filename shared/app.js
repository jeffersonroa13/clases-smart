'use strict';

const App = {
  i: 0,
  roster: Object.assign(Array(10).fill(''), Store.get('roster', [])),
  explainer: Store.get('explainer', 0),
  clock: Store.get('clock', { running: false, startedAt: 0, elapsed: 0 }),
  saveRoster() { Store.set('roster', this.roster); renderExplainer(); }
};

const stage = $('#stage');
const fmt = mins => `${Math.floor(mins / 60)}:${String(Math.floor(mins % 60)).padStart(2, '0')}`;

/* ---------- Rendering ---------- */
function go(index, dir) {
  const next = Math.max(0, Math.min(SLIDES.length - 1, index));
  if (dir === undefined) dir = next >= App.i ? 'next' : 'prev';
  App.i = next;
  stopAudio();
  const s = SLIDES[next];
  const sec = SECTIONS[s.section];
  document.body.dataset.section = s.section;
  document.body.style.setProperty('--accent', sec.color);
  stage.innerHTML = `
    <article class="slide enter-${dir}">
      <div class="kicker"><span class="kicker-chip">${ic(sec.icon)} ${sec.name}</span> <span class="time">${ic('clock')} Slide ${next + 1} · ${fmt(s.start)}–${fmt(s.start + s.dur)} · ${s.dur} min</span></div>
      <div class="slide-body">${s.body()}</div>
    </article>`;
  $$('.slide-body > *', stage).forEach((el, k) => el.style.setProperty('--i', k));
  bindAll(stage);
  if (s.mount) s.mount(stage);
  $$('[data-player]', stage).forEach(p => { const label = recordedLabel(p.dataset.player); if (label) markRecorded(p.dataset.player, label); });
  stage.scrollTop = 0;

  $('#sectionChip').innerHTML = `${ic(sec.icon)} ${sec.name}`;
  $('#counter').textContent = `${next + 1} / ${SLIDES.length}`;
  $('#notesBody').innerHTML = `<h3 style="font-size:18px">${next + 1}. ${s.title}</h3>${s.notes || ''}`;
  $$('#progress button').forEach((b, k) => {
    b.classList.toggle('current', k === next);
    b.classList.toggle('done', k < next);
  });
  $$('.ov').forEach((b, k) => b.classList.toggle('current', k === next));
  if (location.hash !== '#' + (next + 1)) history.replaceState(null, '', '#' + (next + 1));
  Store.set('slide', next);
  tickClock();
}

function buildChrome() {
  $('#progress').innerHTML = SLIDES.map((s, k) =>
    `<button style="--c:${SECTIONS[s.section].color};--w:${Math.max(s.dur, 2)}" data-go="${k}" data-label="${k + 1}. ${esc(s.title)} · ${s.dur} min" aria-label="Slide ${k + 1}: ${esc(s.title)}"><span>${k + 1}</span></button>`
  ).join('');
  $('#overviewGrid').innerHTML = SLIDES.map((s, k) =>
    `<button class="ov" style="--c:${SECTIONS[s.section].color};--i:${k}" data-go="${k}">
      <small>${k + 1} · ${SECTIONS[s.section].name} · ${fmt(s.start)}</small>
      <b>${esc(s.title)}</b>
      <small>${s.dur} min</small>
    </button>`
  ).join('');
}

/* ---------- Explainer rotation ---------- */
// Rotation covers S1–S5, or more when names are entered further down the roster (up to 10).
function rosterSize() {
  let last = -1;
  App.roster.forEach((n, i) => { if (n) last = i; });
  return Math.max(5, last + 1);
}
function rosterNames() {
  return Array.from({ length: rosterSize() }, (_, i) => App.roster[i] || `S${i + 1}`);
}
function renderExplainer() {
  const k = App.explainer % rosterSize();
  const name = App.roster[k] ? `${App.roster[k]} <span class="muted">(S${k + 1})</span>` : `S${k + 1}`;
  $('#explainer').innerHTML = `${ic(typeof EXPLAINER_ICON !== 'undefined' ? EXPLAINER_ICON : 'chalkboard-teacher')} ${typeof EXPLAINER_LABEL !== 'undefined' ? EXPLAINER_LABEL : 'Explainer'}: <b>${name}</b>`;
}
function nextExplainer() {
  App.explainer = (App.explainer + 1) % rosterSize();
  Store.set('explainer', App.explainer);
  renderExplainer();
  const pill = $('#explainer');
  pill.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.08)' }, { transform: 'scale(1)' }], { duration: 300 });
}

/* ---------- Lesson clock ---------- */
function elapsedMs() {
  return App.clock.elapsed + (App.clock.running ? Date.now() - App.clock.startedAt : 0);
}
function tickClock() {
  const ms = elapsedMs();
  const mins = ms / 60000;
  $('#clockTime').textContent = `${Math.floor(mins)}:${String(Math.floor((ms / 1000) % 60)).padStart(2, '0')}`;
  const s = SLIDES[App.i];
  $('#clockPlan').textContent = `plan ${fmt(s.start)}–${fmt(s.start + s.dur)}`;
  const clock = $('#clock');
  const started = ms > 0;
  clock.classList.toggle('behind', started && mins > s.start + s.dur);
  clock.classList.toggle('ahead', started && mins < s.start);
  $('#clockBtn').innerHTML = ic(App.clock.running ? 'pause' : 'play', 'fill');
}
function toggleClock() {
  if (App.clock.running) {
    App.clock.elapsed = elapsedMs();
    App.clock.running = false;
  } else {
    App.clock.startedAt = Date.now();
    App.clock.running = true;
  }
  Store.set('clock', App.clock);
  tickClock();
}
function resetClock() {
  App.clock = { running: false, startedAt: 0, elapsed: 0 };
  Store.set('clock', App.clock);
  tickClock();
}

/* ---------- Panels ---------- */
function toggleNotes(force) {
  const n = $('#notes');
  n.classList.toggle('open', force !== undefined ? force : !n.classList.contains('open'));
}
function toggleOverview(force) {
  const o = $('#overview');
  o.hidden = force !== undefined ? !force : !o.hidden;
}
function toggleFullscreen() {
  if (!document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(() => {});
  else document.exitFullscreen?.();
}

/* ---------- Events ---------- */
document.addEventListener('click', e => {
  const goBtn = e.target.closest('[data-go]');
  if (goBtn) { go(+goBtn.dataset.go); toggleOverview(false); return; }
  const a = e.target.closest('[data-action]');
  if (!a) return;
  switch (a.dataset.action) {
    case 'prev': go(App.i - 1, 'prev'); break;
    case 'next': go(App.i + 1, 'next'); break;
    case 'notes': toggleNotes(); break;
    case 'overview': toggleOverview(); break;
    case 'fullscreen': toggleFullscreen(); break;
    case 'waterfall': runFlash('waterfall'); break;
    case 'next-explainer': nextExplainer(); break;
    case 'clock': toggleClock(); break;
    case 'clock-reset': resetClock(); break;
  }
});
$('#clock').addEventListener('dblclick', e => { if (!e.target.closest('button')) resetClock(); });
$('#clock').title = 'Lesson clock · double-click the time to reset';
$('#flash').addEventListener('click', closeFlash);

document.addEventListener('keydown', e => {
  if (e.target.closest('input, textarea, select, [contenteditable]')) return;
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  const flashOpen = !$('#flash').hidden;
  switch (e.key) {
    case 'ArrowRight': case 'PageDown': go(App.i + 1, 'next'); break;
    case 'ArrowLeft': case 'PageUp': go(App.i - 1, 'prev'); break;
    case 'Home': go(0, 'prev'); break;
    case 'End': go(SLIDES.length - 1, 'next'); break;
    case 'n': case 'N': toggleNotes(); break;
    case 'g': case 'G': toggleOverview(); break;
    case 'f': case 'F': toggleFullscreen(); break;
    case 'w': case 'W': runFlash('waterfall'); break;
    case 'e': case 'E': nextExplainer(); break;
    case 'Escape':
      if (flashOpen) closeFlash();
      else if (!$('#overview').hidden) toggleOverview(false);
      else toggleNotes(false);
      break;
    default: return;
  }
  e.preventDefault();
});

window.addEventListener('hashchange', () => {
  const n = parseInt(location.hash.slice(1), 10);
  if (n && n - 1 !== App.i) go(n - 1);
});

/* ---------- Lesson theme ---------- */
// A lesson can define THEME = { '--bg': '#...', ... } in its slides.js to recolour the light mode.
// Dark mode keeps the shared dark palette (its selector is more specific).
if (typeof THEME !== 'undefined') {
  const style = document.createElement('style');
  style.textContent = `:root { ${Object.entries(THEME).map(([k, v]) => `${k}: ${v};`).join(' ')} }`;
  document.head.appendChild(style);
}

/* ---------- Start ---------- */
buildChrome();
renderExplainer();
probeRecordings();
const fromHash = parseInt(location.hash.slice(1), 10);
go(fromHash ? fromHash - 1 : Store.get('slide', 0), 'next');
setInterval(tickClock, 1000);
