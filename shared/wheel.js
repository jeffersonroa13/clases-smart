'use strict';

/* ============================================================
   Wheel of names: a top-bar button (data-action="wheel") opens a
   spinning wheel with an editable list of names, like wheelofnames.com.
   Names and results are saved per lesson (Store). Shortcut: R.
   ============================================================ */
const Wheel = (() => {
  const COLORS = () => {
    const c = Object.values(SECTIONS).map(s => s.color);
    const sun = getComputedStyle(document.documentElement).getPropertyValue('--sun').trim();
    return sun ? [...c, sun] : c;
  };
  let names = Store.get('wheel:names', null);
  let results = Store.get('wheel:results', []);
  let removeWinner = Store.get('wheel:remove', false);
  let angle = 0, spinning = false, el = null;

  const defaults = () => {
    const fromRoster = (typeof App !== 'undefined' ? App.roster : []).filter(Boolean);
    return fromRoster.length ? fromRoster : Array.from({ length: 10 }, (_, i) => `S${i + 1}`);
  };
  if (!names || !names.length) names = defaults();
  const save = () => { Store.set('wheel:names', names); Store.set('wheel:results', results); Store.set('wheel:remove', removeWinner); };

  function build() {
    el = document.createElement('div');
    el.className = 'wheel-overlay';
    el.hidden = true;
    el.innerHTML = `
      <div class="wheel-box" role="dialog" aria-label="Wheel of names">
        <button class="icon-btn wheel-close" data-w="close" aria-label="Close">${ic('x')}</button>
        <div class="wheel-left">
          <div class="wheel-wrap">
            <canvas width="900" height="900" aria-hidden="true"></canvas>
            <button class="wheel-hub" data-w="spin">${ic('play', 'fill')}<span>Spin</span></button>
            <span class="wheel-pointer"></span>
          </div>
          <p class="wheel-hint">Click the wheel or press <kbd>Space</kbd> to spin</p>
        </div>
        <div class="wheel-side">
          <div class="wheel-tabs">
            <button class="on" data-tab="entries">Entries <b class="wheel-count"></b></button>
            <button data-tab="results">Results <b class="wheel-rcount"></b></button>
          </div>
          <div data-pane="entries">
            <div class="row">
              <button class="btn ghost small" data-w="shuffle">${ic('shuffle')} Shuffle</button>
              <button class="btn ghost small" data-w="sort">${ic('sort-ascending')} Sort</button>
              <button class="btn ghost small" data-w="roster" title="Use the names from the class roster on slide 1">${ic('users-three')} Class list</button>
            </div>
            <textarea class="wheel-names" spellcheck="false" placeholder="One name per line"></textarea>
            <label class="wheel-opt"><input type="checkbox" data-w="remove"> Remove the name after it wins</label>
          </div>
          <div data-pane="results" hidden>
            <ol class="wheel-results"></ol>
            <button class="btn ghost small" data-w="clear">${ic('trash')} Clear results</button>
          </div>
        </div>
        <div class="wheel-winner" hidden><span>${ic('confetti', 'fill')}</span><b></b><small>Your turn!</small><button class="btn" data-w="ok">OK</button></div>
      </div>`;
    document.body.appendChild(el);

    const ta = $('.wheel-names', el);
    ta.value = names.join('\n');
    ta.addEventListener('input', () => {
      names = ta.value.split('\n').map(s => s.trim()).filter(Boolean);
      save(); draw(); counts();
    });
    $('[data-w=remove]', el).checked = removeWinner;
    $('[data-w=remove]', el).addEventListener('change', e => { removeWinner = e.target.checked; save(); });
    el.addEventListener('click', e => {
      if (e.target === el) return close();
      const t = e.target.closest('[data-w], [data-tab], canvas');
      if (!t) return;
      if (t.tagName === 'CANVAS') return spin();
      if (t.dataset.tab) return tab(t.dataset.tab);
      switch (t.dataset.w) {
        case 'close': close(); break;
        case 'spin': spin(); break;
        case 'shuffle': names.sort(() => Math.random() - .5); sync(); break;
        case 'sort': names.sort((a, b) => a.localeCompare(b)); sync(); break;
        case 'roster': names = defaults(); sync(); break;
        case 'clear': results = []; save(); renderResults(); counts(); break;
        case 'ok': $('.wheel-winner', el).hidden = true; break;
      }
    });
  }

  function sync() { $('.wheel-names', el).value = names.join('\n'); save(); draw(); counts(); }
  function counts() { $('.wheel-count', el).textContent = names.length; $('.wheel-rcount', el).textContent = results.length; }
  function tab(name) {
    $$('[data-tab]', el).forEach(b => b.classList.toggle('on', b.dataset.tab === name));
    $$('[data-pane]', el).forEach(p => { p.hidden = p.dataset.pane !== name; });
    if (name === 'results') renderResults();
  }
  function renderResults() {
    $('.wheel-results', el).innerHTML = results.length ? results.map(r => `<li>${esc(r)}</li>`).join('') : '<li class="muted">No spins yet.</li>';
  }

  function draw() {
    const cv = $('canvas', el), ctx = cv.getContext('2d');
    const W = cv.width, R = W / 2 - 12, cx = W / 2, cy = W / 2;
    ctx.clearRect(0, 0, W, W);
    const list = names.length ? names : ['Add names'];
    const n = list.length, seg = 2 * Math.PI / n, colors = COLORS();
    list.forEach((name, i) => {
      const a0 = angle + i * seg;
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, R, a0, a0 + seg); ctx.closePath();
      let col = colors[i % colors.length];
      if (n % colors.length === 1 && i === n - 1) col = colors[1];
      ctx.fillStyle = col; ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.lineWidth = 4; ctx.stroke();
      ctx.save();
      ctx.translate(cx, cy); ctx.rotate(a0 + seg / 2);
      ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
      const size = Math.max(22, Math.min(64, 520 / Math.max(n, 6), seg * R * .55));
      ctx.font = `800 ${size}px Nunito, system-ui, sans-serif`;
      const light = /#FF?BD00|#FFBE0B|#F6E7C8|#FDF0D5/i.test(col);
      ctx.fillStyle = light ? '#2B2100' : '#fff';
      const label = name.length > 16 ? name.slice(0, 15) + '…' : name;
      ctx.fillText(label, R - 30, 0);
      ctx.restore();
    });
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, 2 * Math.PI); ctx.lineWidth = 10; ctx.strokeStyle = 'rgba(0,0,0,.12)'; ctx.stroke();
  }

  // The pointer is on the right (angle 0): the winner is the segment under it.
  function winnerIndex() {
    const n = names.length, seg = 2 * Math.PI / n;
    const a = ((-angle) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI);
    return Math.floor(a / seg) % n;
  }

  function spin() {
    if (spinning || names.length < 2) { if (names.length < 2) shake($('.wheel-wrap', el)); return; }
    spinning = true;
    $('.wheel-winner', el).hidden = true;
    const start = angle, total = (6 + Math.random() * 4) * 2 * Math.PI + Math.random() * 2 * Math.PI;
    const dur = 4200 + Math.random() * 1200, t0 = performance.now();
    const ease = t => 1 - Math.pow(1 - t, 4);
    let lastTick = -1;
    const step = now => {
      const t = Math.min(1, (now - t0) / dur);
      angle = start + total * ease(t);
      draw();
      const w = winnerIndex();
      if (w !== lastTick) { lastTick = w; $('.wheel-pointer', el).animate([{ transform: 'translateY(-50%) rotate(-18deg)' }, { transform: 'translateY(-50%) rotate(0)' }], { duration: 120 }); }
      if (t < 1) return requestAnimationFrame(step);
      spinning = false;
      const name = names[winnerIndex()];
      results.unshift(name);
      $('.wheel-winner b', el).textContent = name;
      $('.wheel-winner', el).hidden = false;
      if (typeof confetti === 'function') confetti(50);
      if (removeWinner) { names.splice(winnerIndex(), 1); sync(); }
      save(); counts();
    };
    requestAnimationFrame(step);
  }

  function open() {
    if (!el) build();
    el.hidden = false;
    draw(); counts(); renderResults();
  }
  function close() { if (el) el.hidden = true; }
  const isOpen = () => el && !el.hidden;

  document.addEventListener('click', e => { if (e.target.closest('[data-action=wheel]')) open(); });
  document.addEventListener('keydown', e => {
    if (e.target.closest('input, textarea, select, [contenteditable]')) return;
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (isOpen()) {
      if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); e.stopImmediatePropagation(); spin(); }
      else if (e.key === 'Escape') { e.stopImmediatePropagation(); close(); }
      else if (!['r', 'R'].includes(e.key)) e.stopImmediatePropagation();
      return;
    }
    if (e.key === 'r' || e.key === 'R') { e.preventDefault(); open(); }
  }, true);

  return { open, close, spin };
})();
