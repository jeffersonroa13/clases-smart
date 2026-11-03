'use strict';

/* ============================================================
   Utilities
   ============================================================ */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const sleep = ms => new Promise(r => setTimeout(r, ms));
// Phosphor icon: ic('play') or ic('star', 'fill')
const ic = (name, weight = 'bold') => `<i class="ph-${weight} ph-${name}" aria-hidden="true"></i>`;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// Saved state is namespaced per lesson (<body data-lesson="...">), so classes don't share answers.
const STORE_PREFIX = 'lsl:' + ((typeof document !== 'undefined' && document.body && document.body.dataset && document.body.dataset.lesson) || 'default') + ':';
const Store = {
  get(key, fallback) {
    try {
      const v = localStorage.getItem(STORE_PREFIX + key);
      return v == null ? fallback : JSON.parse(v);
    } catch (e) { return fallback; }
  },
  set(key, value) {
    try { localStorage.setItem(STORE_PREFIX + key, JSON.stringify(value)); } catch (e) { /* storage unavailable */ }
  }
};

/* ============================================================
   Transcript markup: [[type|text]]
   key = evidence for the answer, wm = word match trap,
   mr = mentioned but rejected, ws = wrong speaker / partial truth
   ============================================================ */
const MARK_LABEL = { key: 'Key evidence', wm: 'Word match', mr: 'Mentioned but rejected', ws: 'Wrong speaker / partial' };
const MARK_RE = /\[\[(key|wm|mr|ws)\|([^\]]+)\]\]/g;
// {{es|sancocho}} = read this word with a voice in another language (see shared/tools/generate-audio.js).
const LANG_RE = /\{\{([a-z]{2})\|([^}]+)\}\}/g;
const stripLang = t => t.replace(LANG_RE, '$2');
const stripMarks = t => stripLang(t.replace(MARK_RE, '$2'));

function parseMarks(text, clauses = false) {
  text = stripLang(text);
  const out = [];
  let last = 0;
  const plain = s => {
    if (!clauses) return esc(s);
    return s.split(/(?<=[,.;:?!])\s+/).map(c => {
      if (!c) return '';
      if (/^[\s,.;:?!…]*$/.test(c)) return esc(c) + ' ';
      return `<span class="cl" tabindex="0">${esc(c)}</span> `;
    }).join('');
  };
  text.replace(MARK_RE, (m, type, inner, idx) => {
    if (idx > last) out.push(plain(text.slice(last, idx)));
    out.push(`<span class="mk mk-${type}" data-type="${type}" data-label="${MARK_LABEL[type]}"${clauses ? ' tabindex="0"' : ''}>${esc(inner)}</span>`);
    last = idx + m.length;
    return m;
  });
  if (last < text.length) out.push(plain(text.slice(last)));
  return out.join('');
}

/* ============================================================
   Speech engine (Web Speech API) + optional recorded MP3s
   Drop audio/<CLIP_ID>.mp3 next to index.html to replace a voice.
   ============================================================ */
const Speech = (() => {
  const supported = 'speechSynthesis' in window;
  let voices = [];
  const load = () => {
    if (!supported) return;
    voices = speechSynthesis.getVoices().filter(v => /^en([-_]|$)/i.test(v.lang));
  };
  if (supported) {
    load();
    speechSynthesis.addEventListener ? speechSynthesis.addEventListener('voiceschanged', load) : (speechSynthesis.onvoiceschanged = load);
  }
  // Each role is tied to an accent: a voice is only used if its language matches.
  const ROLES = {
    f: { label: 'American female', lang: 'en-US', prefs: ['Ava', 'Microsoft Ava', 'Microsoft Jenny', 'Microsoft Aria', 'Allison', 'Susan', 'Zoe', 'Samantha', 'Google US English'] },
    m: { label: 'British male', lang: 'en-GB', prefs: ['Daniel', 'Google UK English Male', 'Arthur', 'Oliver', 'Jamie', 'Microsoft Ryan', 'Microsoft Thomas', 'Reed', 'Eddy', 'Rocko'] },
    f2: { label: 'Australian female', lang: 'en-AU', prefs: ['Karen', 'Catherine', 'Matilda', 'Microsoft Natasha', 'Microsoft Freya'] },
    f3: { label: 'American female 2', lang: 'en-US', prefs: ['Allison', 'Microsoft Jenny', 'Microsoft Aria', 'Susan', 'Samantha', 'Google US English'] },
    m2: { label: 'American male', lang: 'en-US', prefs: ['Alex', 'Evan', 'Nathan', 'Tom', 'Aaron', 'Microsoft Andrew', 'Microsoft Guy', 'Microsoft Christopher', 'Microsoft Davis', 'Reed', 'Eddy', 'Rocko'] }
  };
  // macOS ships joke/robotic voices that should never read exam audio.
  const NOVELTY = /^(Albert|Bad News|Bahh|Bells|Boing|Bubbles|Cellos|Wobble|Good News|Jester|Junior|Organ|Superstar|Trinoids|Whisper|Zarvox|Grandma|Grandpa|Ralph|Fred|Kathy)\b/;
  const norm = lang => lang.replace('_', '-').toLowerCase();
  const overrides = Store.get('voices', {});

  function candidates(role) {
    const want = ROLES[role].lang.toLowerCase();
    return voices.filter(v => norm(v.lang).startsWith(want) && !NOVELTY.test(v.name));
  }

  function pick(role) {
    const r = ROLES[role] || ROLES.f;
    if (overrides[role]) {
      const v = voices.find(v => v.name === overrides[role]);
      if (v) return v;
    }
    const pool = candidates(role);
    const quality = v => /premium|enhanced|natural|online/i.test(v.name) ? 0 : 1;
    for (const p of r.prefs) {
      const hits = pool.filter(v => v.name.startsWith(p) || v.name.includes(p + ' ') || v.name.includes(p + ' ('));
      if (hits.length) return hits.sort((a, b) => quality(a) - quality(b))[0];
    }
    if (pool.length) return pool.sort((a, b) => quality(a) - quality(b))[0];
    return null;
  }

  function setOverride(role, name) {
    if (name) overrides[role] = name; else delete overrides[role];
    Store.set('voices', overrides);
  }

  function say(text, role = 'f', rate = 1, onWord) {
    return new Promise(resolve => {
      if (!supported) return resolve();
      const u = new SpeechSynthesisUtterance(text);
      const v = pick(role);
      if (v) { u.voice = v; u.lang = v.lang; } else { u.lang = (ROLES[role] || ROLES.f).lang; }
      u.rate = rate;
      let done = false;
      const finish = () => { if (!done) { done = true; clearTimeout(guard); resolve(); } };
      // Some browsers occasionally skip onend; resolve after an estimated duration.
      const guard = setTimeout(finish, (text.split(/\s+/).length / 2.3 / rate) * 1000 + 2500);
      u.onend = finish;
      u.onerror = finish;
      // Word positions let a paused sentence continue from the last word, not from the start.
      if (onWord) u.onboundary = e => { if (e.name !== 'sentence') onWord(e.charIndex); };
      speechSynthesis.speak(u);
    });
  }
  const cancel = () => { if (supported) speechSynthesis.cancel(); };
  return { supported, say, cancel, pick, candidates, setOverride, ROLES, onVoices: fn => supported && speechSynthesis.addEventListener('voiceschanged', fn) };
})();

const Recorded = {};
const RecordedLines = {};
// audio/<CLIP>.mp3 replaces a whole clip; audio/<CLIP>-<line>.mp3 replaces one line
// (e.g. audio/E1-2.mp3 = second line of E1), so one speaker can be recorded on its own.
function probeRecordings() {
  const probe = (src, onOk) => {
    const a = new Audio();
    a.preload = 'metadata';
    a.addEventListener('loadedmetadata', onOk);
    a.src = src;
  };
  Object.keys(CLIPS).forEach(id => {
    probe(`audio/${id}.mp3`, () => {
      Recorded[id] = `audio/${id}.mp3`;
      markRecorded(id, 'Recorded audio');
    });
    CLIPS[id].lines.forEach((line, i) => {
      probe(`audio/${id}-${i + 1}.mp3`, () => {
        (RecordedLines[id] = RecordedLines[id] || {})[i] = `audio/${id}-${i + 1}.mp3`;
        if (!Recorded[id]) markRecorded(id, 'Recorded + synthetic voices');
      });
    });
  });
}
function markRecorded(id, text) {
  $$(`[data-player="${id}"] .src`).forEach(el => { el.textContent = text; });
}
function recordedLabel(id) {
  if (Recorded[id]) return 'Recorded audio';
  if (RecordedLines[id]) return 'Recorded + synthetic voices';
  return null;
}

function playFile(src, ctl) {
  const a = new Audio(src);
  a.playbackRate = ctl.userRate || 1;
  ctl.audio = a;
  return new Promise(r => { a.onended = r; a.onerror = r; a.play().catch(r); });
}

function segments(text) {
  const segs = [];
  text.split(/(\.\.\.|…)/).forEach(part => {
    if (part === '...' || part === '…') { segs.push({ pause: 750 }); return; }
    part.split(/(?<=[.!?])\s+/).forEach(s => { if (s.trim()) segs.push({ text: s.trim() }); });
  });
  return segs;
}

let activeCtl = null;
function stopAudio() {
  if (activeCtl) {
    activeCtl.cancelled = true;
    if (activeCtl.audio) activeCtl.audio.pause();
    if (activeCtl.el) activeCtl.el.classList.remove('is-playing', 'is-preview', 'is-pause');
    if (activeCtl.onStop) activeCtl.onStop();
  }
  activeCtl = null;
  Speech.cancel();
}

// Pause: wait here until the teacher presses Resume (or Stop).
async function untilResumed(ctl) { while (ctl.paused && !ctl.cancelled) await sleep(150); }

async function playClipOnce(id, ctl) {
  const clip = CLIPS[id];
  if (Recorded[id]) { await playFile(Recorded[id], ctl); return; }
  const lineFiles = RecordedLines[id] || {};
  for (const [i, line] of clip.lines.entries()) {
    await untilResumed(ctl);
    if (ctl.cancelled) return;
    if (lineFiles[i]) {
      await playFile(lineFiles[i], ctl);
    } else {
      for (const seg of segments(line.say || stripMarks(line.t))) {
        await untilResumed(ctl);
        if (ctl.cancelled) return;
        if (seg.pause) { await sleep(seg.pause); continue; }
        // A pause cuts the sentence off; on Resume it continues from the word where it stopped.
        let rest = seg.text;
        do {
          ctl.interrupted = false;
          let pos = 0;
          await untilResumed(ctl);
          if (ctl.cancelled) return;
          await Speech.say(rest, line.v, ctl.rate, i => { pos = i; });
          if (ctl.interrupted) rest = rest.slice(pos).trim() || rest;
        } while (ctl.interrupted && !ctl.cancelled);
      }
    }
    if (ctl.cancelled) return;
    await sleep(clip.lines.length > 1 ? 380 : 0);
  }
}

/* ============================================================
   HTML builders (used by slides.js)
   ============================================================ */
const RING_LEN = 2 * Math.PI * 28;

function player(id, opts = {}) {
  const clip = CLIPS[id];
  const preview = opts.preview || 0;
  const compact = opts.compact;
  return `
  <div class="player${compact ? ' compact' : ''}" data-player="${id}" data-preview="${preview}">
    <div class="player-head">
      <div class="player-visual">
        <div class="wave"><i></i><i></i><i></i><i></i><i></i></div>
        <div class="ring"><svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="28" stroke-dasharray="${RING_LEN}" stroke-dashoffset="0"/></svg><span>10</span></div>
      </div>
      <div>
        <div class="player-title">${esc(opts.title || clip.title)}</div>
        <div class="player-meta">
          ${opts.hideLevel
            ? `<button class="tag ${clip.level.startsWith('C') ? 'c1' : 'b2'} lvl-hidden" data-act="lvl" data-level="${clip.level}" title="Show or hide the level">${ic('eye')} Level ?</button>`
            : `<span class="tag ${clip.level.startsWith('C') ? 'c1' : 'b2'}">${clip.level}</span>`}
          <span>${clip.length}</span>
          <span class="plays" title="Times played"><span class="dot"></span><span class="dot"></span></span>
          <span class="src">${Speech.supported ? 'Synthetic voice' : 'No speech support: teacher reads script'}</span>
        </div>
      </div>
    </div>
    ${compact ? '' : `<div class="status" aria-live="polite">${preview ? 'Ready: use Exam mode for real test timing.' : 'Ready: press Play.'}</div>`}
    <div class="player-controls">
      <button class="btn" data-act="play">${ic('play', 'fill')} Play</button>
      ${preview ? `<button class="btn line" data-act="exam" title="${preview}s preview, then plays twice like the real test">${ic('timer')} Exam mode · ${preview}s + 2 plays</button>` : ''}
      <button class="btn ghost" data-act="pause" disabled>${ic('pause', 'fill')} Pause</button>
      <button class="btn ghost" data-act="stop">${ic('stop', 'fill')} Stop</button>
      ${compact ? '' : `<select data-act="rate" aria-label="Speed">
        <option value="0.85">Slower</option>
        <option value="1" selected>Normal speed</option>
        <option value="1.12">Faster</option>
      </select>`}
    </div>
  </div>`;
}

function mcq(c) {
  const letters = Object.keys(c.options);
  return `
  <div class="mcq card" data-mcq="${c.id}" data-answer="${c.answer}"${c.group ? ` data-group="${c.group}"` : ''}>
    <div class="mcq-q">${c.n ? `<span class="mcq-n">${c.n}</span>` : ''}${c.q}</div>
    <div class="opts">
      ${letters.map(L => `<button class="opt" data-letter="${L}"><span class="letter">${L}</span><span>${c.options[L]}</span></button>`).join('')}
    </div>
    <div class="mcq-actions">
      <button class="btn" data-act="check">${ic('check')} Check answer</button>
      <button class="btn ghost" data-act="reset">${ic('arrow-counter-clockwise')} Try again</button>
    </div>
    <div class="explain">
      <div class="verdict"></div>
      ${c.key ? `<div><b>Key line:</b> “${c.key}”</div>` : ''}
      ${letters.map(L => c.why && c.why[L] ? `<div class="why ${L === c.answer ? 'yes' : 'no'}">${ic(L === c.answer ? 'check-circle' : 'x-circle', 'fill')}<div><b>${L}</b> ${c.why[L]}</div></div>` : '').join('')}
    </div>
  </div>`;
}

function choices(id, items, labels = ['True', 'False']) {
  return `<div class="choices">${items.map((it, i) => `
    <div class="choice" data-choice="${id}-${i}" data-answer="${it.a}">
      <div>${it.t}</div>
      <div class="choice-btns">${labels.map((l, k) => `<button data-letter="${'ABCD'[k]}">${l}</button>`).join('')}</div>
      <div class="fb">${it.fb || ''}</div>
    </div>`).join('')}</div>`;
}

function poll(id, options) {
  return `<div class="poll" data-poll="${id}">${options.map((o, i) => `
    <div class="prow" data-k="${i}">
      <span class="num">${i + 1}</span><span>${o}</span>
      <div class="bar"><i></i></div>
      <span class="count">0</span>
      <span class="pm"><button data-d="-1" aria-label="Minus">${ic('minus')}</button><button data-d="1" aria-label="Plus">${ic('plus')}</button></span>
    </div>`).join('')}
    <div class="row"><button class="btn ghost" data-act="clear">${ic('arrow-counter-clockwise')} Reset votes</button></div>
  </div>`;
}

function chips(id, placeholder, label = 'Add') {
  return `<div class="chips" data-chips="${id}">
    <form><input type="text" placeholder="${esc(placeholder)}" maxlength="80" aria-label="${esc(placeholder)}"><button class="btn" type="submit">${ic('plus')} ${label}</button></form>
    <div class="chip-list"></div>
  </div>`;
}

function reveal(label, html, cls = 'btn line') {
  return `<div class="reveal"><button class="${cls}" data-reveal data-label="${esc(label)}">${ic('eye')} ${esc(label)}</button><div class="reveal-body" hidden>${html}</div></div>`;
}

function transcriptHTML(id, clauses = false) {
  const clip = CLIPS[id];
  return `<div class="transcript">${clip.lines.map(l => `<p>${l.s ? `<b>${esc(l.s)}:</b>` : ''}${parseMarks(l.t, clauses)}</p>`).join('')}</div>`;
}

function legend(types = ['key', 'wm', 'mr', 'ws']) {
  return `<div class="legend">${types.map(t => `<span class="mk-${t}">${MARK_LABEL[t]}</span>`).join('')}</div>`;
}

function transcript(id, label = 'Reveal transcript') {
  return reveal(label, `<div class="card">${transcriptHTML(id)}<div style="margin-top:12px">${legend()}</div></div>`, 'btn ghost');
}

function steps(list) {
  return `<ol class="steps">${list.map((s, i) => `<li style="--n:${i}"><div><b>${s[0]}</b><span>${s[1]}</span></div></li>`).join('')}</ol>`;
}

const fmtSecs = s => s >= 60 ? `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}` : String(s);

function timerDemo(seconds, label, sub = 'Click start and use the time like in the exam.') {
  return `<div class="timer card" data-timer="${seconds}">
    <div class="timer-ring"><svg viewBox="0 0 64 64"><circle class="track" cx="32" cy="32" r="28"/><circle class="fill" cx="32" cy="32" r="28" stroke-dasharray="${RING_LEN}" stroke-dashoffset="0"/></svg><span>${fmtSecs(seconds)}</span></div>
    <div><b>${label}</b><div class="small muted timer-sub">${sub}</div></div>
    <button class="btn" data-act="start">${ic('play', 'fill')} Start</button>
  </div>`;
}

/* Voice picker: one row per accent with a voice menu and a test button. */
const VOICE_TEST = {
  f: 'Hello there! Can you listen to me?',
  m: 'Good morning. This is the British male voice. Can you hear me clearly?',
  f2: "G'day! This is the Australian voice. Thumbs up if you can hear me.",
  m2: 'Hi there! This is the American male voice. Can everybody hear me okay?'
};
// Roles shown in the slide 1 picker (the Australian voice is used only in the recorded clips).
const PICKER_ROLES = ['f', 'm', 'm2'];
function mountVoicePicker(box) {
  if (!box) return;
  if (!Speech.supported) { box.innerHTML = '<p class="small muted">This browser has no speech support. Read the scripts aloud or add MP3s in audio/.</p>'; return; }
  const draw = () => {
    const saved = Store.get('voices', {});
    box.innerHTML = Object.entries(Speech.ROLES).filter(([role]) => PICKER_ROLES.includes(role)).map(([role, r]) => {
      const pool = Speech.candidates(role);
      const current = Speech.pick(role);
      const opts = pool.map(v => `<option value="${esc(v.name)}"${saved[role] === v.name ? ' selected' : ''}>${esc(v.name)}</option>`).join('');
      return `<div class="voice-row">
        <span class="voice-label">${r.label}</span>
        ${pool.length
          ? `<select data-role="${role}" aria-label="${r.label} voice"><option value="">Auto (${esc(current ? current.name : 'none')})</option>${opts}</select>`
          : `<span class="small muted">No ${r.lang} voice installed</span>`}
        <button class="btn ghost" data-test="${role}"${pool.length ? '' : ' disabled'} aria-label="Test voice">${ic('speaker-high')}</button>
      </div>`;
    }).join('');
    $$('select[data-role]', box).forEach(sel => sel.addEventListener('change', () => {
      Speech.setOverride(sel.dataset.role, sel.value);
      stopAudio();
      Speech.say(VOICE_TEST[sel.dataset.role], sel.dataset.role);
    }));
    $$('[data-test]', box).forEach(b => b.addEventListener('click', () => { stopAudio(); Speech.say(VOICE_TEST[b.dataset.test], b.dataset.test); }));
  };
  draw();
  Speech.onVoices(() => { if (box.isConnected) draw(); });
}

/* Gap-fill: items = [{ t: 'Text with ___ gap', opts: [...], a: 'answer', fb: 'why' }].
   Pass `bank` to show the word list above the sentences.
   Pass `buttons: true` to show the options as buttons on the page instead of a dropdown
   (dropdown menus don't appear when sharing the screen). */
function gapfill(id, items, { bank, buttons = false } = {}) {
  return `<div class="gapfill card${buttons ? ' gf-buttons' : ''}" data-gapfill="${id}">
    ${bank ? `<div class="bank">${bank.map(w => `<span>${esc(w)}</span>`).join('')}</div>` : ''}
    <ol class="gf-list">${items.map((it, i) => {
      const [before, after = ''] = it.t.split('___');
      const gap = buttons
        ? `<span class="gf-blank" data-k="${i}"></span>`
        : `<select data-k="${i}" aria-label="Gap ${i + 1}"><option value="">choose…</option>${it.opts.map(o => `<option>${esc(o)}</option>`).join('')}</select>`;
      const opts = buttons ? `<div class="gf-opts">${it.opts.map(o => `<button data-v="${esc(o)}">${esc(o)}</button>`).join('')}</div>` : '';
      return `<li data-answer="${esc(it.a)}"><span>${before}${gap}${after}</span><span class="gf-fb">${ic('check-circle', 'fill')} ${esc(it.a)}${it.fb ? ` · ${it.fb}` : ''}</span>${opts}</li>`;
    }).join('')}</ol>
    <div class="row">
      <button class="btn" data-act="check">${ic('check')} Check answers</button>
      <button class="btn ghost" data-act="reset">${ic('arrow-counter-clockwise')} Reset</button>
      <span class="gf-score" aria-live="polite"></span>
    </div>
  </div>`;
}

/* "Who's next?" wheel: picks a student from the roster, and optionally a topic or question. */
function picker(id, { topics, label = 'Spin' } = {}) {
  return `<div class="picker card" data-picker="${id}"${topics ? ` data-topics='${esc(JSON.stringify(topics))}'` : ''}>
    <div class="picker-stage">
      <div class="picker-name"><span class="picker-label">${ic('user-circle')} Who's next?</span><b>?</b></div>
      ${topics ? `<div class="picker-topic"><span class="picker-label">${ic('chat-circle-dots')} Topic</span><b>…</b></div>` : ''}
    </div>
    <div class="row">
      <button class="btn" data-act="spin">${ic('shuffle')} ${esc(label)}</button>
      <span class="small muted picker-left"></span>
    </div>
  </div>`;
}

/* Matching game: pairs = [[left, right], ...]. Left items are numbered, right items are
   shuffled and lettered, so students can call out "3 is B!". A stopwatch times the group. */
function match(id, pairs, { left = 'Words', right = 'Meanings' } = {}) {
  const order = pairs.map((_, i) => i).sort(() => Math.random() - .5);
  return `<div class="match card" data-match="${id}" data-total="${pairs.length}">
    <div class="match-head">
      <span class="scoreboard">Matched <b>0/${pairs.length}</b></span>
      <span class="stopwatch">${ic('timer')} <b>0:00</b></span>
      <button class="btn ghost" data-act="reset">${ic('arrow-counter-clockwise')} Reset</button>
    </div>
    <div class="match-cols">
      <div><div class="match-title">${esc(left)}</div>${pairs.map((p, i) => `<button class="mcard left" data-k="${i}"><span class="tagnum">${i + 1}</span><span>${p[0]}</span></button>`).join('')}</div>
      <div><div class="match-title">${esc(right)}</div>${order.map((k, j) => `<button class="mcard right" data-k="${k}"><span class="tagnum">${'ABCDEFGHIJKL'[j]}</span><span>${pairs[k][1]}</span></button>`).join('')}</div>
    </div>
  </div>`;
}

/* Chat: a text-message conversation revealed one message at a time.
   lines = [{ s: 'Name', t: 'text with [[key|marks]]' }]; `right` = the speaker shown on the right.
   avatars = { Name: 'phosphor-icon' } or { Name: '<svg…>' } (a picture, e.g. from avatars.js). Marked words are highlighted only after "Highlight". */
function chat(id, lines, { right, avatars = {}, title = 'Chat', compact = false } = {}) {
  const names = [...new Set(lines.map(l => l.s))];
  const av = n => { const a = avatars[n]; return a && a.startsWith('<') ? `<span class="chat-av pic">${a}</span>` : `<span class="chat-av">${a ? ic(a, 'fill') : esc(n[0])}</span>`; };
  const btn = (act, icon, label, cls) => `<button class="btn ${cls}" data-act="${act}" title="${label}" aria-label="${label}">${ic(icon)}${compact && act !== 'next' ? '' : ` ${label}`}</button>`;
  return `<div class="chat card${compact ? ' compact' : ''}" data-chat="${id}">
    <div class="chat-head">${names.map(av).join('')}<b>${esc(title)}</b><span class="small muted chat-count"></span></div>
    <div class="chat-log">
      ${lines.map(l => `<div class="bubble ${l.s === right ? 'right' : 'left'}">${av(l.s)}<div class="bubble-body"><span class="bubble-name">${esc(l.s)}</span>${parseMarks(l.t)}</div></div>`).join('')}
      <div class="bubble typing left"><span class="chat-av">…</span><div class="bubble-body"><i></i><i></i><i></i></div></div>
    </div>
    <div class="row chat-controls">
      ${btn('next', 'chat-circle-dots', compact ? 'Next' : 'Next message', '')}
      ${btn('all', 'list', 'Show all', 'ghost')}
      ${btn('marks', 'highlighter', 'Highlight today’s words', 'line')}
      ${btn('restart', 'arrow-counter-clockwise', 'Restart', 'ghost')}
    </div>
  </div>`;
}

/* Tracker: the group collects items (e.g. structures heard while speaking). */
function tracker(id, items) {
  return `<div class="tracker" data-tracker="${id}">
    <div class="tracker-grid">${items.map((t, i) => `<button class="trk" data-k="${i}">${ic('check-circle', 'fill')}<span>${t}</span></button>`).join('')}</div>
    <div class="row"><span class="scoreboard">Collected <b>0/${items.length}</b></span><button class="btn ghost" data-act="clear">${ic('arrow-counter-clockwise')} Reset</button></div>
  </div>`;
}

/* Open gap-fill: html contains ___ for each gap, in order; gaps = [{ a: ['but', 'yet'], fb: 'why' }].
   Students type one word per gap; the first accepted answer is shown as the key. */
function opengap(id, html, gaps) {
  let k = 0;
  const text = html.replace(/___/g, () => {
    const i = k++;
    return `<span class="og-gap" data-k="${i}" data-answer="${esc(gaps[i].a.join('|'))}"><span class="og-n">${i + 1}</span><input type="text" placeholder=" " autocomplete="off" spellcheck="false" aria-label="Gap ${i + 1}"></span>`;
  });
  return `<div class="opengap card" data-opengap="${id}">
    <div class="passage">${text}</div>
    <ol class="og-key">${gaps.map(g => `<li><b>${esc(g.a.join(' / '))}</b>${g.fb ? ` · ${g.fb}` : ''}</li>`).join('')}</ol>
    <div class="row">
      <button class="btn" data-act="check">${ic('check')} Check answers</button>
      <button class="btn ghost" data-act="reset">${ic('arrow-counter-clockwise')} Reset</button>
      <span class="gf-score" aria-live="polite"></span>
    </div>
  </div>`;
}

/* Timed text: the text stays blurred until the timer starts, then blurs again when time is up. */
function timedText(id, seconds, html, label = 'Show the text') {
  return `<div class="timed card" data-timed="${seconds}">
    <div class="row timed-bar">
      <button class="btn" data-act="show">${ic('eye')} ${esc(label)} · ${fmtSecs(seconds)} s</button>
      <span class="timed-left scoreboard" hidden>${ic('timer')} <b>${fmtSecs(seconds)}</b></span>
      <button class="btn ghost" data-act="open">${ic('lock-simple-open')} Unblur</button>
    </div>
    <div class="passage blurred">${html}</div>
  </div>`;
}

function downloadText(filename, text) {
  const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
}

/* ============================================================
   Effects
   ============================================================ */
function confetti(n = 90) {
  const box = document.createElement('div');
  box.className = 'confetti';
  const colors = ['#FF9F1C', '#3D7BFF', '#12B886', '#FF5C8A', '#FFD23F'];
  for (let i = 0; i < n; i++) {
    const p = document.createElement('i');
    p.style.left = Math.random() * 100 + 'vw';
    p.style.background = colors[i % colors.length];
    p.style.setProperty('--dx', (Math.random() * 240 - 120) + 'px');
    p.style.setProperty('--r', (Math.random() * 900 - 450) + 'deg');
    p.style.animationDuration = (1.6 + Math.random() * 1.4) + 's';
    p.style.animationDelay = Math.random() * .35 + 's';
    box.appendChild(p);
  }
  document.body.appendChild(box);
  setTimeout(() => box.remove(), 3600);
}

function shake(el) {
  el.classList.remove('shake');
  void el.offsetWidth;
  el.classList.add('shake');
  setTimeout(() => el.classList.remove('shake'), 500);
}

async function ringCountdown(ringEl, seconds, ctl, fmt = String) {
  const circle = ringEl.querySelector('circle.fill') || ringEl.querySelector('circle');
  const num = ringEl.querySelector('span');
  circle.style.transition = 'none';
  circle.style.strokeDashoffset = 0;
  void circle.getBoundingClientRect();
  circle.style.transition = '';
  for (let s = seconds; s > 0; s--) {
    if (ctl) await untilResumed(ctl);
    if (ctl && ctl.cancelled) return false;
    num.textContent = fmt(s);
    circle.style.strokeDashoffset = RING_LEN * (1 - (s - 1) / seconds);
    await sleep(1000);
  }
  num.textContent = '0';
  return !(ctl && ctl.cancelled);
}

/* ============================================================
   Behaviour binding (called after each slide renders)
   ============================================================ */
function bindAll(root) {
  $$('[data-player]', root).forEach(bindPlayer);
  $$('[data-mcq]', root).forEach(bindMcq);
  $$('[data-choice]', root).forEach(bindChoice);
  $$('[data-reset-choices]', root).forEach(bindResetChoices);
  $$('[data-poll]', root).forEach(bindPoll);
  $$('[data-chips]', root).forEach(bindChips);
  $$('[data-reveal]', root).forEach(bindReveal);
  $$('[data-timer]', root).forEach(bindTimer);
  $$('[data-gapfill]', root).forEach(bindGapfill);
  $$('[data-picker]', root).forEach(bindPicker);
  $$('[data-tracker]', root).forEach(bindTracker);
  $$('[data-match]', root).forEach(bindMatch);
  $$('[data-chat]', root).forEach(bindChat);
  $$('[data-opengap]', root).forEach(bindOpengap);
  $$('[data-timed]', root).forEach(bindTimed);
  $$('.steps li', root).forEach(li => li.addEventListener('click', () => li.classList.toggle('done')));
  $$('[data-say]', root).forEach(b => b.addEventListener('click', () => { stopAudio(); Speech.say(b.dataset.say, b.dataset.voice || 'f'); }));
  $$('[data-score]', root).forEach(el => updateScore(el.dataset.score, false));
}

function bindPlayer(el) {
  const id = el.dataset.player;
  const preview = +el.dataset.preview || 0;
  const dots = $$('.dot', el);
  const status = $('.status', el);
  const ring = $('.ring', el);
  const rateSel = $('[data-act=rate]', el);
  let plays = 0;
  const setPlays = n => { plays = n; dots.forEach((d, i) => d.classList.toggle('on', i < n)); };
  const setStatus = t => { if (status) status.textContent = t; };
  const pauseBtn = $('[data-act=pause]', el);
  const showPause = (on, enabled) => {
    pauseBtn.innerHTML = on ? `${ic('play', 'fill')} Resume` : `${ic('pause', 'fill')} Pause`;
    pauseBtn.disabled = !enabled;
    el.classList.toggle('is-held', on);
  };
  const begin = () => {
    stopAudio();
    showPause(false, true);
    const userRate = rateSel ? +rateSel.value : 1;
    // Recorded MP3s already include the clip's speed; synthetic speech applies it live.
    const ctl = { el, cancelled: false, userRate, rate: userRate * (CLIPS[id].rate || 1) };
    ctl.onStop = () => { setStatus('Stopped.'); showPause(false, false); };
    activeCtl = ctl;
    return ctl;
  };
  const end = ctl => { el.classList.remove('is-playing', 'is-preview', 'is-pause'); showPause(false, false); if (activeCtl === ctl) activeCtl = null; };

  pauseBtn.addEventListener('click', () => {
    const ctl = activeCtl;
    if (!ctl || ctl.el !== el) return;
    if (!ctl.paused) {
      ctl.paused = true;
      ctl.statusBefore = status ? status.textContent : '';
      if (ctl.audio && !ctl.audio.ended) ctl.audio.pause();
      else { ctl.interrupted = true; Speech.cancel(); }
      showPause(true, true);
      setStatus('Paused. Press Resume to continue.');
    } else {
      ctl.paused = false;
      if (ctl.audio && !ctl.audio.ended) ctl.audio.play().catch(() => {});
      showPause(false, true);
      setStatus(ctl.statusBefore || 'Playing…');
    }
  });

  $('[data-act=play]', el).addEventListener('click', async () => {
    // Play while paused = Resume, so the clip doesn't start again.
    if (activeCtl && activeCtl.el === el && activeCtl.paused) { pauseBtn.click(); return; }
    const ctl = begin();
    el.classList.add('is-playing');
    setStatus(`Playing… (listening ${Math.min(plays + 1, 2)})`);
    await playClipOnce(id, ctl);
    if (ctl.cancelled) return;
    end(ctl);
    setPlays(Math.min(plays + 1, 2));
    setStatus(plays >= 2 ? 'Played twice. Time to decide!' : 'Played once. Listen again to check.');
  });

  const examBtn = $('[data-act=exam]', el);
  if (examBtn) examBtn.addEventListener('click', async () => {
    const ctl = begin();
    setPlays(0);
    el.classList.add('is-preview');
    setStatus(`Preview: read the question and options (${preview}s)`);
    if (!await ringCountdown(ring, preview, ctl)) return;
    for (let k = 1; k <= 2; k++) {
      el.classList.remove('is-preview', 'is-pause');
      el.classList.add('is-playing');
      setStatus(`Listening ${k} of 2`);
      await playClipOnce(id, ctl);
      if (ctl.cancelled) return;
      setPlays(k);
      if (k === 1) {
        el.classList.remove('is-playing');
        el.classList.add('is-pause');
        setStatus('Pause: choose your first answer');
        if (!await ringCountdown(ring, 5, ctl)) return;
      }
    }
    end(ctl);
    setStatus('Done. Lock in your final answer!');
  });

  $('[data-act=stop]', el).addEventListener('click', () => stopAudio());

  const lvl = $('[data-act=lvl]', el);
  if (lvl) lvl.addEventListener('click', () => showLevel(lvl, !lvl.classList.contains('lvl-shown')));
}

/* Covered level tag (player opts.hideLevel): click to show or hide it. */
function showLevel(tag, show) {
  tag.classList.toggle('lvl-shown', show);
  tag.innerHTML = show ? `${ic('eye-slash')} ${tag.dataset.level}` : `${ic('eye')} Level ?`;
}

function bindMcq(el) {
  const id = el.dataset.mcq;
  const answer = el.dataset.answer;
  const opts = $$('.opt', el);
  const verdict = $('.verdict', el);
  let sel = null;

  const mark = (choice, celebrate) => {
    el.classList.add('checked');
    el.classList.toggle('is-right', choice === answer);
    el.classList.toggle('is-wrong', choice !== answer);
    opts.forEach(o => {
      o.classList.toggle('correct', o.dataset.letter === answer);
      o.classList.toggle('wrong', o.dataset.letter === choice && choice !== answer);
    });
    verdict.textContent = choice === answer ? 'Correct! Here’s why:' : `Not quite. The answer is ${answer}.`;
    if (celebrate && choice === answer) confetti(28);
  };

  opts.forEach(o => o.addEventListener('click', () => {
    if (el.classList.contains('checked')) return;
    sel = o.dataset.letter;
    opts.forEach(x => x.classList.toggle('selected', x === o));
  }));
  $('[data-act=check]', el).addEventListener('click', () => {
    if (el.classList.contains('checked')) return;
    if (!sel) { shake(el); return; }
    Store.set('mcq:' + id, sel);
    mark(sel, true);
    if (el.dataset.group) updateScore(el.dataset.group, true);
  });
  $('[data-act=reset]', el).addEventListener('click', () => {
    sel = null;
    Store.set('mcq:' + id, null);
    el.classList.remove('checked', 'is-right', 'is-wrong');
    opts.forEach(o => o.classList.remove('selected', 'correct', 'wrong'));
    if (el.dataset.group) updateScore(el.dataset.group, false);
  });

  const saved = Store.get('mcq:' + id, null);
  if (saved) { sel = saved; opts.forEach(o => o.classList.toggle('selected', o.dataset.letter === saved)); mark(saved, false); }
}

function updateScore(group, celebrate) {
  const items = $$(`[data-mcq][data-group="${group}"]`);
  if (!items.length) return;
  let right = 0, answered = 0;
  items.forEach(m => {
    const v = Store.get('mcq:' + m.dataset.mcq, null);
    if (v) { answered++; if (v === m.dataset.answer) right++; }
  });
  $$(`[data-score="${group}"] b`).forEach(b => { b.textContent = `${right}/${items.length}`; });
  if (celebrate && answered === items.length && right === items.length) confetti(140);
}

function bindChoice(el) {
  const key = 'choice:' + el.dataset.choice;
  const answer = el.dataset.answer;
  const btns = $$('button', el);
  const mark = (letter, animate) => {
    el.classList.add('answered');
    el.classList.toggle('right', letter === answer);
    el.classList.toggle('wrong', letter !== answer);
    btns.forEach(b => b.classList.toggle('picked', b.dataset.letter === letter));
    if (!animate) el.classList.remove('wrong-anim');
  };
  btns.forEach(b => b.addEventListener('click', () => {
    Store.set(key, b.dataset.letter);
    mark(b.dataset.letter, true);
  }));
  const saved = Store.get(key, null);
  if (saved) mark(saved, false);
}

// Clears every answer of one choices() group, e.g. data-reset-choices="tf".
function bindResetChoices(btn) {
  const group = btn.dataset.resetChoices;
  btn.addEventListener('click', () => {
    $$(`[data-choice^="${group}-"]`).forEach(el => {
      Store.set('choice:' + el.dataset.choice, null);
      el.classList.remove('answered', 'right', 'wrong');
      $$('button', el).forEach(b => b.classList.remove('picked'));
    });
  });
}

function bindPoll(el) {
  const id = el.dataset.poll;
  const rows = $$('.prow', el);
  let counts = Store.get('poll:' + id, rows.map(() => 0));
  const draw = () => {
    const max = Math.max(1, ...counts);
    rows.forEach((r, i) => {
      $('.count', r).textContent = counts[i];
      $('.bar i', r).style.width = (counts[i] / max * 100) + '%';
      r.classList.toggle('top', counts[i] > 0 && counts[i] === max);
    });
    Store.set('poll:' + id, counts);
  };
  rows.forEach((r, i) => $$('.pm button', r).forEach(b => b.addEventListener('click', () => {
    counts[i] = Math.max(0, counts[i] + +b.dataset.d);
    draw();
  })));
  $('[data-act=clear]', el).addEventListener('click', () => { counts = rows.map(() => 0); draw(); });
  requestAnimationFrame(draw);
}

function bindChips(el) {
  const id = el.dataset.chips;
  const list = $('.chip-list', el);
  const input = $('input', el);
  let items = Store.get('chips:' + id, []);
  const draw = () => {
    list.innerHTML = items.map((t, i) => `<span class="chip">${esc(t)}<button data-i="${i}" aria-label="Remove">${ic('x')}</button></span>`).join('');
    Store.set('chips:' + id, items);
  };
  $('form', el).addEventListener('submit', e => {
    e.preventDefault();
    const v = input.value.trim();
    if (!v) { shake(input); return; }
    items.push(v);
    input.value = '';
    draw();
  });
  list.addEventListener('click', e => {
    const b = e.target.closest('button[data-i]');
    if (!b) return;
    items.splice(+b.dataset.i, 1);
    draw();
  });
  draw();
}

function bindReveal(btn) {
  const body = btn.nextElementSibling;
  const label = btn.dataset.label;
  btn.addEventListener('click', () => {
    body.hidden = !body.hidden;
    btn.innerHTML = body.hidden ? `${ic('eye')} ${esc(label)}` : `${ic('eye-slash')} Hide`;
  });
}

// Short two-note chime when a timer ends (no audio file needed).
function chime() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    [880, 1175].forEach((f, i) => {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, ctx.currentTime + i * .18);
      g.gain.exponentialRampToValueAtTime(0.25, ctx.currentTime + i * .18 + .02);
      g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + i * .18 + .5);
      o.connect(g).connect(ctx.destination);
      o.start(ctx.currentTime + i * .18);
      o.stop(ctx.currentTime + i * .18 + .55);
    });
  } catch (e) { /* no audio available */ }
}

function bindTimer(el) {
  const secs = +el.dataset.timer;
  const ring = $('.timer-ring', el);
  const btn = $('[data-act=start]', el);
  let ctl = null;
  btn.addEventListener('click', async () => {
    if (ctl) ctl.cancelled = true;
    const mine = ctl = { cancelled: false };
    el.classList.remove('done');
    el.classList.add('running');
    btn.innerHTML = `${ic('arrow-counter-clockwise')} Restart`;
    const ok = await ringCountdown(ring, secs, mine, fmtSecs);
    if (ok && ctl === mine) {
      el.classList.remove('running');
      el.classList.add('done');
      $('span', ring).innerHTML = ic('check');
      btn.innerHTML = `${ic('play', 'fill')} Start`;
      chime();
    }
  });
}

function bindGapfill(el) {
  const key = 'gap:' + el.dataset.gapfill;
  const rows = $$('.gf-list li', el);
  const score = $('.gf-score', el);
  const saved = Store.get(key, {});
  const buttons = el.classList.contains('gf-buttons');
  const clearMarks = () => { el.classList.remove('checked'); rows.forEach(r => r.classList.remove('right', 'wrong')); score.textContent = ''; };
  // Shows a value in row k (a dropdown or a blank + option buttons).
  const show = (k, v) => {
    const row = rows[k];
    if (buttons) {
      const blank = $('.gf-blank', row);
      blank.textContent = v || '';
      blank.classList.toggle('filled', !!v);
      $$('.gf-opts button', row).forEach(b => b.classList.toggle('on', b.dataset.v === v));
    } else {
      const sel = $('select', row);
      sel.value = v || '';
      sel.classList.toggle('filled', !!v);
    }
  };
  const choose = (k, v) => { saved[k] = v; Store.set(key, saved); show(k, v); clearMarks(); };
  rows.forEach((row, k) => {
    show(k, saved[k]);
    if (buttons) $$('.gf-opts button', row).forEach(b => b.addEventListener('click', () => choose(k, saved[k] === b.dataset.v ? '' : b.dataset.v)));
    else $('select', row).addEventListener('change', e => choose(k, e.target.value));
  });
  $('[data-act=check]', el).addEventListener('click', () => {
    let right = 0;
    rows.forEach((r, k) => {
      const ok = saved[k] === r.dataset.answer;
      if (ok) right++;
      r.classList.toggle('right', ok);
      r.classList.toggle('wrong', !ok);
    });
    el.classList.add('checked');
    score.innerHTML = `<span class="scoreboard">Score <b>${right}/${rows.length}</b></span>`;
    if (right === rows.length) confetti(100); else shake($('.gf-score', el));
  });
  $('[data-act=reset]', el).addEventListener('click', () => {
    Object.keys(saved).forEach(k => delete saved[k]);
    Store.set(key, {});
    rows.forEach((_, k) => show(k, ''));
    clearMarks();
  });
}

function bindOpengap(el) {
  const key = 'og:' + el.dataset.opengap;
  const gaps = $$('.og-gap', el);
  const score = $('.gf-score', el);
  const saved = Store.get(key, {});
  const norm = v => v.trim().toLowerCase().replace(/[’‘]/g, "'");
  const clearMarks = () => { el.classList.remove('checked'); gaps.forEach(g => g.classList.remove('right', 'wrong')); score.textContent = ''; };
  gaps.forEach(g => {
    const inp = $('input', g);
    inp.value = saved[g.dataset.k] || '';
    inp.addEventListener('input', () => { saved[g.dataset.k] = inp.value; Store.set(key, saved); clearMarks(); });
  });
  $('[data-act=check]', el).addEventListener('click', () => {
    let right = 0;
    gaps.forEach(g => {
      const ok = g.dataset.answer.split('|').map(norm).includes(norm($('input', g).value));
      if (ok) right++;
      g.classList.toggle('right', ok);
      g.classList.toggle('wrong', !ok);
    });
    el.classList.add('checked');
    score.innerHTML = `<span class="scoreboard">Score <b>${right}/${gaps.length}</b></span>`;
    if (right === gaps.length) confetti(100); else shake(score);
  });
  $('[data-act=reset]', el).addEventListener('click', () => {
    gaps.forEach(g => { $('input', g).value = ''; });
    Object.keys(saved).forEach(k => delete saved[k]);
    Store.set(key, {});
    clearMarks();
  });
}

function bindTimed(el) {
  const seconds = +el.dataset.timed;
  const text = $('.passage', el);
  const left = $('.timed-left', el);
  let token = 0;
  $('[data-act=show]', el).addEventListener('click', async () => {
    const mine = ++token;
    text.classList.remove('blurred');
    left.hidden = false;
    for (let s = seconds; s > 0; s--) {
      $('b', left).textContent = fmtSecs(s);
      await sleep(1000);
      if (mine !== token) return;
    }
    $('b', left).textContent = '0';
    text.classList.add('blurred');
    chime();
  });
  $('[data-act=open]', el).addEventListener('click', () => { token++; left.hidden = true; text.classList.remove('blurred'); });
}

function bindPicker(el) {
  const nameEl = $('.picker-name b', el);
  const topicEl = $('.picker-topic b', el);
  const left = $('.picker-left', el);
  const topics = el.dataset.topics ? JSON.parse(el.dataset.topics) : null;
  // Nobody is picked twice until everyone has had a turn; same for topics.
  let poolNames = [], poolTopics = [];
  const draw = (pool, all) => {
    if (!pool.length) pool.push(...all);
    return pool.splice(Math.floor(Math.random() * pool.length), 1)[0];
  };
  let spinning = false;
  $('[data-act=spin]', el).addEventListener('click', async () => {
    if (spinning) return;
    spinning = true;
    const names = typeof rosterNames === 'function' ? rosterNames() : ['S1', 'S2', 'S3', 'S4', 'S5'];
    const name = draw(poolNames, names);
    const topic = topics ? draw(poolTopics, topics) : null;
    el.classList.add('spinning');
    for (let k = 0; k < 14; k++) {
      nameEl.textContent = names[Math.floor(Math.random() * names.length)];
      if (topicEl) topicEl.textContent = topics[Math.floor(Math.random() * topics.length)];
      await sleep(50 + k * 12);
    }
    nameEl.textContent = name;
    if (topicEl) topicEl.textContent = topic;
    el.classList.remove('spinning');
    el.classList.remove('landed'); void el.offsetWidth; el.classList.add('landed');
    left.textContent = poolNames.length ? `${poolNames.length} still to go this round` : 'Everyone has had a turn!';
    spinning = false;
  });
}

function bindMatch(el) {
  const key = 'match:' + el.dataset.match;
  const total = +el.dataset.total;
  const watch = $('.stopwatch b', el);
  let done = Store.get(key, { pairs: [], ms: 0 });
  let sel = null, startedAt = 0, timer = null;
  const fmtMs = ms => `${Math.floor(ms / 60000)}:${String(Math.floor(ms / 1000) % 60).padStart(2, '0')}`;
  const cards = side => $$(`.mcard.${side}`, el);
  const draw = () => {
    $$('.mcard', el).forEach(c => {
      const k = +c.dataset.k;
      const n = done.pairs.indexOf(k);
      c.classList.toggle('matched', n >= 0);
      c.style.setProperty('--hue', n >= 0 ? (n * 47) % 360 : 0);
    });
    $('.scoreboard b', el).textContent = `${done.pairs.length}/${total}`;
    if (!timer) watch.textContent = fmtMs(done.ms);
  };
  const stop = () => { clearInterval(timer); timer = null; };
  const pick = c => {
    if (c.classList.contains('matched')) return;
    if (!timer && done.pairs.length < total) {
      startedAt = Date.now() - done.ms;
      timer = setInterval(() => { done.ms = Date.now() - startedAt; watch.textContent = fmtMs(done.ms); }, 250);
    }
    const side = c.classList.contains('left') ? 'left' : 'right';
    if (!sel || sel.side === side) {
      $$('.mcard.sel', el).forEach(x => x.classList.remove('sel'));
      c.classList.add('sel');
      sel = { side, c };
      return;
    }
    const a = sel.c;
    sel = null;
    a.classList.remove('sel');
    if (a.dataset.k === c.dataset.k) {
      done.pairs.push(+c.dataset.k);
      draw();
      if (done.pairs.length === total) { stop(); done.ms = Date.now() - startedAt; watch.textContent = fmtMs(done.ms); confetti(140); }
      Store.set(key, done);
    } else {
      [a, c].forEach(x => { x.classList.add('miss'); setTimeout(() => x.classList.remove('miss'), 450); });
    }
  };
  $$('.mcard', el).forEach(c => c.addEventListener('click', () => pick(c)));
  $('[data-act=reset]', el).addEventListener('click', () => {
    stop();
    done = { pairs: [], ms: 0 };
    sel = null;
    $$('.mcard.sel', el).forEach(x => x.classList.remove('sel'));
    Store.set(key, done);
    draw();
  });
  draw();
}

function bindChat(el) {
  const bubbles = $$('.bubble:not(.typing)', el);
  const typing = $('.bubble.typing', el);
  const log = $('.chat-log', el);
  const count = $('.chat-count', el);
  let shown = 0, busy = false;
  const update = () => {
    bubbles.forEach((b, i) => b.classList.toggle('shown', i < shown));
    count.textContent = `${shown}/${bubbles.length} messages`;
    $('[data-act=next]', el).disabled = shown >= bubbles.length;
    log.scrollTop = log.scrollHeight;
  };
  $('[data-act=next]', el).addEventListener('click', async () => {
    if (busy || shown >= bubbles.length) return;
    busy = true;
    const next = bubbles[shown];
    typing.classList.toggle('right', next.classList.contains('right'));
    typing.classList.toggle('left', next.classList.contains('left'));
    log.appendChild(typing);
    typing.classList.add('shown');
    log.scrollTop = log.scrollHeight;
    await sleep(700);
    typing.classList.remove('shown');
    shown++;
    update();
    busy = false;
  });
  $('[data-act=all]', el).addEventListener('click', () => { shown = bubbles.length; update(); });
  $('[data-act=restart]', el).addEventListener('click', () => { shown = 0; el.classList.remove('marks'); update(); });
  $('[data-act=marks]', el).addEventListener('click', () => el.classList.toggle('marks'));
  update();
}

function bindTracker(el) {
  const key = 'trk:' + el.dataset.tracker;
  const btns = $$('.trk', el);
  let on = Store.get(key, []);
  const draw = celebrate => {
    btns.forEach((b, i) => b.classList.toggle('on', on.includes(i)));
    $('.scoreboard b', el).textContent = `${on.length}/${btns.length}`;
    Store.set(key, on);
    if (celebrate && on.length === btns.length) confetti(140);
  };
  btns.forEach((b, i) => b.addEventListener('click', () => {
    on = on.includes(i) ? on.filter(x => x !== i) : [...on, i];
    draw(on.includes(i));
  }));
  $('[data-act=clear]', el).addEventListener('click', () => { on = []; draw(false); });
  draw(false);
}

/* ============================================================
   Full-screen class tools
   ============================================================ */
let flashToken = 0;
async function runFlash() {
  const el = $('#flash');
  const token = ++flashToken;
  stopAudio();
  el.hidden = false;
  const show = html => { if (token === flashToken) el.innerHTML = html + '<div class="hint">Click anywhere to close</div>'; };
  show('<div class="msg">Type your answer in the chat…<br><b>Don’t press Enter yet!</b></div>');
  await sleep(2200);
  for (const n of [3, 2, 1]) {
    if (token !== flashToken) return;
    show(`<div class="num">${n}</div>`);
    await sleep(900);
  }
  if (token !== flashToken) return;
  show(`<div><div class="go">${ic('paper-plane-tilt', 'fill')} SEND!</div></div>`);
  confetti(60);
  await sleep(2600);
  if (token === flashToken) el.hidden = true;
}
function closeFlash() { flashToken++; $('#flash').hidden = true; }
