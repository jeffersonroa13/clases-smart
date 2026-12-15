'use strict';

/* ============================================================
   Linguaskill Reading · B2–C1 · 120 min
   No audio in this class: every text is on screen.
   ============================================================ */
const CLIPS = {};

/* ============================================================
   Slides
   section: warm | pres | prac | wrap
   start / dur in minutes from lesson start
   ============================================================ */
const SECTIONS = {
  warm: { name: 'Warm-up', color: '#B60025', icon: 'fire' },
  pres: { name: 'Presentation', color: '#65006E', icon: 'presentation-chart' },
  prac: { name: 'Practice', color: '#88004C', icon: 'book-open-text' },
  wrap: { name: 'Wrap-up & homework', color: '#64009D', icon: 'flag-checkered' }
};

// "Paleta smart": #FF0000 · #FF4643 · #B60025 · #88004C · #65006E · #64009D (light mode).
const THEME = {
  '--bg': '#FFFFFF',
  '--dots': '#F7E4EA',
  '--surface-2': '#FCF3F6',
  '--line': '#EBD3DB',
  '--line-strong': '#D9AFC0',
  '--muted': '#5B4A5E',
  '--ink': '#2A0F2E',
  '--sun': '#F9D9DF',
  '--key-bg': '#F8C9D2',
  '--brand': '#65006E',
  '--brand-dark': '#4E0055',
  '--blob-2': '#FF4643'
};

/* Link for the class feedback form. */
const FEEDBACK_URL = 'https://docs.google.com/forms/d/e/1FAIpQLScuz0ovf_TUslSzZCjXWaKK6EDWyrTCGSREfmb0o3rgUoAasA/viewform';

/* Task types for slide 5 (one color each, from the class palette). */
const TASK_TYPES = [
  { name: 'Read and select', c: '#B60025', opts: '3 options', desc: 'A notice, label, memo or message. Choose the sentence that means the same.', tests: 'Understanding the message of a short real-life text' },
  { name: 'Gapped sentences', c: '#FF4643', opts: '4 options', desc: 'One sentence, one gap. Choose the right word.', tests: 'Choosing the correct word in a single sentence' },
  { name: 'Multiple-choice gap-fill', c: '#88004C', opts: '4 options', desc: 'A short text with gaps. Choose the right word or phrase for each.', tests: 'Choosing words that fit a whole text: collocation, meaning, grammar' },
  { name: 'Open gap-fill', c: '#65006E', opts: 'you write', desc: 'A short text with gaps. <b>Write</b> one word in each gap.', tests: 'Producing grammar words yourself: articles, prepositions, pronouns' },
  { name: 'Extended reading', c: '#64009D', opts: 'several Qs', desc: 'A longer text with several multiple-choice questions.', tests: 'Detail, opinion, reference and inference in a long text' }
];
const TT_ORDER = [3, 0, 4, 2, 1]; // fixed shuffled order for the matching game

const hl = w => `<span class="mk mk-key">${w}</span>`;

const OBJECTIVES = [
  ['exam', 'Know the five Reading tasks and what B2 and C1 readers can do'],
  ['eye', 'Use predicting, skimming and scanning to read faster and smarter'],
  ['puzzle-piece', 'Use parts of speech and other clues to fill gaps']
];

const resetBtn = (id, label = 'Reset answers') => `<button class="btn ghost" data-reset-choices="${id}">${ic('arrow-counter-clockwise')} ${label}</button>`;

/* One-screen view: for screen sharing, a button opens a full-screen overlay with read-only copies of the texts and
   questions of the slide, flowed into columns and shrunk until everything fits. Esc or Close returns to the slide. */
const oneScreen = (label, sel, cols = 3) => `<div class="row"><button class="btn" data-onescreen data-os-label="${label}" data-os-sel="${sel}" data-os-cols="${cols}">${ic('corners-out')} Show everything on one screen</button><span class="small muted">Sharing your screen? Open this view to see everything, the timer and the answer choices. Esc closes it.</span></div>`;
function openOneScreen(btn) {
  const root = btn.closest('#stage') || document;
  const timerSrc = $('[data-timer]', root); // the slide's own timer, mirrored in the top bar
  const wall = document.createElement('div');
  wall.className = 'os-wall';
  wall.innerHTML = `<div class="os-top"><b>${btn.dataset.osLabel}</b>${timerSrc ? `<span class="os-timer">${ic('timer')} <b class="os-time">0:00</b> <button class="btn" data-os-start></button></span>` : ''}<button class="btn ghost" data-os-close>${ic('x')} Close</button></div><div class="os-body"></div>`;
  const body = $('.os-body', wall);
  body.style.setProperty('--os-cols', btn.dataset.osCols || 3);
  const blurTargets = []; // copies of timed texts: the Blur button hides them again
  const pairs = new Map(); // copy → the real element on the slide, so a tap in the copy answers on the slide
  $$(btn.dataset.osSel, root).forEach(src => {
    if (src.closest('.os-wall')) return;
    const c = src.cloneNode(true);
    const srcAll = [src, ...$$('*', src)], cAll = [c, ...$$('*', c)];
    cAll.forEach((n, i) => pairs.set(n, srcAll[i]));
    $$('.mcq-actions, .explain, .fb, .timed-bar, .og-key, .gf-fb, .gf-score, .row, .reveal, .scoreboard, .picker, button[data-act]', c).forEach(n => n.remove());
    cAll.forEach(n => {
      [...n.attributes].filter(a => a.name.startsWith('data-')).forEach(a => n.removeAttribute(a.name));
      n.classList.remove('blurred', 'good', 'bad', 'sel', 'answered', 'right', 'wrong', 'checked', 'is-right', 'is-wrong', 'correct');
    });
    if (src.matches('.passage') && src.closest('.timed')) blurTargets.push(c);
    body.appendChild(c);
  });
  if (blurTargets.length) {
    const bb = document.createElement('button');
    bb.className = 'btn';
    bb.dataset.osBlur = '';
    bb.innerHTML = `${ic('eye-slash')} Blur the text`;
    bb.addEventListener('click', () => {
      const on = !blurTargets[0].classList.contains('blurred');
      blurTargets.forEach(t => t.classList.toggle('blurred', on));
      bb.innerHTML = on ? `${ic('eye')} Unblur the text` : `${ic('eye-slash')} Blur the text`;
    });
    $('.os-top', wall).insertBefore(bb, $('[data-os-close]', wall));
  }
  document.body.appendChild(wall);
  // show the answers already chosen on the slide
  const sync = () => pairs.forEach((src, n) => {
    if (!n.isConnected) return;
    if (n.matches('.opt')) n.classList.toggle('selected', src.classList.contains('selected'));
    else if (n.matches('.choice-btns button')) n.classList.toggle('picked', src.classList.contains('picked'));
    else if (n.matches('.gf-opts button')) n.classList.toggle('on', src.classList.contains('on'));
    else if (n.matches('.gf-blank')) { n.textContent = src.textContent; n.classList.toggle('filled', src.classList.contains('filled')); }
  });
  sync();
  let fs = 26;
  body.style.fontSize = fs + 'px';
  while (body.scrollWidth > body.clientWidth + 4 && fs > 9) { fs -= 0.5; body.style.fontSize = fs + 'px'; }
  body.addEventListener('click', e => {
    const t = e.target.closest('.opt, .choice-btns button, .gf-opts button');
    const src = t && pairs.get(t);
    if (src) { src.click(); sync(); }
  });
  const tick = () => {
    if (!btn.isConnected) { close(); return; } // the slide changed while the view was open
    if (timerSrc) {
      const txt = $('.timer-ring span', timerSrc).textContent;
      const [m, sec] = txt.split(':').map(Number);
      const el = $('.os-time', wall);
      el.textContent = txt;
      el.parentElement.classList.toggle('low', m * 60 + sec <= 10);
      $('[data-os-start]', wall).innerHTML = $('[data-act=start]', timerSrc).innerHTML;
    }
  };
  if (timerSrc) $('[data-os-start]', wall).addEventListener('click', () => $('[data-act=start]', timerSrc).click());
  const esc = e => { if (e.key === 'Escape') { e.stopPropagation(); close(); } };
  const watch = setInterval(tick, 250);
  function close() { wall.remove(); document.removeEventListener('keydown', esc, true); clearInterval(watch); }
  document.addEventListener('keydown', esc, true);
  tick();
  $('[data-os-close]', wall).addEventListener('click', close);
}
document.addEventListener('click', e => { const b = e.target.closest('[data-onescreen]'); if (b) openOneScreen(b); });
(() => {
  const css = `
.os-wall { position: fixed; inset: 0; z-index: 45; background: var(--bg); display: grid; grid-template-rows: auto minmax(0, 1fr); gap: 10px; padding: 12px 20px 16px; }
.os-top { display: flex; justify-content: space-between; align-items: center; gap: 16px; font-size: 20px; }
.os-body { column-count: var(--os-cols, 3); column-gap: 18px; column-fill: auto; height: 100%; overflow: hidden; line-height: 1.3; }
.os-body > * { break-inside: avoid; margin: 0 0 10px !important; width: auto !important; max-width: none !important; }
.os-body > .passage { break-inside: auto; }
.os-body .card, .os-body .notice, .os-body .passage { padding: .5em .8em !important; box-shadow: none; }
.os-body h3 { margin: 0 0 .2em !important; font-size: 1.05em; }
.os-body * { transition: none !important; font-size: inherit !important; line-height: 1.3 !important; }
.os-body .letter, .os-body .mcq-n, .os-body .pn { font-size: .8em !important; width: 1.7em !important; height: 1.7em !important; min-width: 0 !important; flex: none; }
.os-body .opt { min-height: 0 !important; padding: .15em .5em !important; gap: .5em !important; display: flex !important; align-items: center; }
.os-body p { margin: 0 0 .5em !important; }
.os-body .mcq-q { font-weight: 800; }
.os-body .opts { display: grid; gap: .3em; margin-top: .4em; }
.os-body button, .os-body .opt, .os-body .choice-btns button { padding: .15em .6em; box-shadow: none; cursor: pointer; }
.os-body .opt:hover, .os-body .choice-btns button:hover, .os-body .gf-opts button:hover { border-color: var(--accent); }
.os-body .opt.selected, .os-body .choice-btns button.picked, .os-body .gf-opts button.on { background: var(--brand, #65006E) !important; border-color: var(--brand, #65006E) !important; color: #fff !important; }
.os-body .opt.selected .letter { background: #fff !important; color: var(--brand, #65006E) !important; }
.os-timer { display: inline-flex; align-items: center; gap: 10px; font-size: 30px; font-weight: 800; padding: 2px 8px 2px 16px; border-radius: 99px; background: var(--accent-soft); }
.os-timer .btn { font-size: 15px; }
.os-timer.low { background: #FF0000; color: #fff; }
.os-body .choice, .os-body li { display: block; }
.os-body .choice-btns, .os-body .gf-opts { display: flex; flex-wrap: wrap; gap: .3em; margin-top: .25em; }
`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
})();


/* Extended reading text (slide 17). */
const BOREDOM = `
  <h4>In defense of boredom</h4>
  <p><span class="pn">1</span>When was the last time you were truly bored? For most of us, the honest answer is “I can’t remember”. The moment a line slows down or a train is delayed, we reach for our phones. Boredom, it seems, has become something to be eliminated at all costs.</p>
  <p><span class="pn">2</span>Yet psychologist Dr. Helen Marsh believes we may be losing more than we realize. In one of her studies, volunteers spent fifteen minutes copying numbers from a list, a deliberately dull task, before being set a creative challenge: thinking of as many uses as possible for a plastic cup. Those who had been bored first came up with significantly more ideas than a group who went straight to the challenge.</p>
  <p><span class="pn">3</span>The explanation, Marsh suggests, is that a bored mind starts to wander, and mind-wandering is where unexpected connections are made. “Boredom is uncomfortable, and that discomfort is useful,” she says. “It pushes us to look for something more interesting, and if there’s nothing outside, we start looking inside our own heads.”</p>
  <p><span class="pn">4</span>Not all boredom is beneficial, however. Marsh is quick to point out that the chronic boredom experienced by people stuck in repetitive jobs, or by teenagers with nothing to do, is linked to stress and risky behavior. The kind she recommends is short, chosen and occasional: ten minutes staring out of a window rather than ten years in the wrong career.</p>
  <p><span class="pn">5</span>So should we all put our phones away? Marsh is realistic. “I’m not asking people to give up technology,” she says. “I’m asking them to notice the moments when they automatically fill a gap, and to leave one or two of those gaps empty.” It may feel strange at first. But if her research is right, those empty minutes could turn out to be the most productive part of the day.</p>`;

const SLIDES = [
  /* ---------------- 1 ---------------- */
  {
    section: 'warm', start: 0, dur: 4, title: 'Welcome & how we’ll work',
    body: () => `
      <h1>Read smarter. <em>Score higher.</em></h1>
      <p style="font-size:22px;margin:-6px 0 2px"><b>Linguaskill Reading Workshop</b></p>
      <p style="font-size:17px;margin:0 0 6px" class="muted">B2–C1 · 120 minutes</p>
      <h3 style="margin:0">${ic('target')} Today’s objectives</h3>
      <div class="grid-3">
        ${OBJECTIVES.map(([icon, t], i) => `<div class="card"><div class="icon-badge">${ic(icon)}</div><h4>${i + 1} · ${t}</h4></div>`).join('')}
      </div>
      <h3>How we answer today</h3>
      <div class="grid-2">
        <button class="routine" data-tool="waterfall"><div class="icon-badge">${ic('chats-circle')}</div><h4>Chat waterfall</h4><p class="muted">Type your answer (a letter or a word). Wait. Everyone sends together on 3-2-1.</p><span class="try">Try it ${ic('arrow-right')}</span></button>
        <div class="routine"><div class="icon-badge">${ic('thumbs-up')}</div><h4>Confidence check</h4><p class="muted">Show a thumbs up (“I’m sure”) or a thumbs down (“I’m not sure”).</p></div>
      </div>`,
    mount: root => {
      $$('[data-tool]', root).forEach(b => b.addEventListener('click', () => runFlash(b.dataset.tool)));
    },
    notes: `
      <p class="when">0:00–0:04 · 4 min</p>
      <ul>
        <li>Greet each student by name.</li>
        <li>Rehearse the waterfall: “Type the last thing you read in English… don’t send… 3-2-1!” (<kbd>W</kbd>). Read the answers aloud: they lead into slide 2.</li>
        <li>Rehearse thumbs: “Do you feel ready for the Reading test? Thumbs up or down?”</li>
        <li>Ask three students to read one objective each.</li>
      </ul>
      <h4>Materials</h4>
      <ul><li>None. Students only need the video call and the chat. Ask them to keep the chat open all class.</li></ul>`
  },

  /* ---------------- 2 ---------------- */
  {
    section: 'warm', start: 4, dur: 4, title: 'What kind of reader are you?',
    body: () => `
      <h1>What kind of <em>reader</em> are you?</h1>
      <div class="grid-2">
        <div class="card">
          <h4>${ic('chart-bar')} What do you read most in English?</h4>
          ${poll('read', ['emails & work messages', 'news & articles', 'social media', 'books & stories', 'instructions & websites', 'almost nothing!'])}
        </div>
        <div class="card">
          <h4>${ic('question')} What makes reading in an <u>exam</u> difficult?</h4>
          ${chips('hard', 'e.g. Unknown words, time pressure…')}
          ${reveal('Common answers', `<p class="small">Unknown vocabulary · not enough time · long texts · options that all look correct · losing concentration · reading every word</p>`, 'btn ghost')}
        </div>
      </div>`,
    notes: `
      <p class="when">0:04–0:08 · 4 min</p>
      <ul>
        <li>Poll: students react or type a number; click + for each vote. Ask the top answer: “Do you read it carefully or quickly? Why?”</li>
        <li>Exam difficulties: everyone types one, 3-2-1-send. Add each one as a chip.</li>
        <li>Link to the plan: “Time pressure and reading every word: we fix those with strategies today. Options that all look correct: we fix that with clues.”</li>
      </ul>
      <h4>Expect</h4>
      <ul><li>“I read every word / I translate”: perfect starting point. Don’t correct yet; slide 3 shows them they don’t need to.</li></ul>`
  },

  /* ---------------- 3 ---------------- */
  {
    section: 'warm', start: 8, dur: 5, title: '10-second challenge',
    body: () => `
      <h1>The <em>10-second</em> challenge</h1>
      <p class="lead">You have 10 seconds. You can’t read every word, so don’t try. Then answer three questions.</p>
      ${oneScreen('The 10-second challenge: text and questions', '.timed .passage, .grid-3 > .card h4', 1)}
      ${timedText('notice', 10, `<div class="notice"><span class="notice-type">Notice</span><b>ATTENTION ALL STAFF</b><br>From Monday, November 3, the third-floor kitchen will be closed for renovation until further notice. Please use the facilities on the ground floor. Fridges must be emptied by Friday at 5 pm; anything left after that will be thrown away. Questions? Contact Facilities on ext. 214.</div>`, 'Show the text')}
      <div class="grid-3">
        <div class="card"><h4>1 · What kind of text is it?</h4>${chips('n1', 'e.g. an advert…')}</div>
        <div class="card"><h4>2 · Who is it for?</h4>${chips('n2', 'e.g. customers…')}</div>
        <div class="card"><h4>3 · What do you have to do, and by when?</h4>${chips('n3', 'e.g. …')}</div>
      </div>
      ${reveal('How did you do it?', `<div class="card tint discovery">
        <h4>${ic('lightbulb')} You just used two strategies</h4>
        <div class="forms"><span><b>Skimming</b>: “What kind of text? Who for?”, the general idea</span><span><b>Scanning</b>: “Friday at 5 pm”, one specific detail</span></div>
        <p class="note">You didn’t read every word, and you still understood. That’s the reading the exam rewards.</p>
      </div>`)}`,
    notes: `
      <p class="when">0:08–0:13 · 5 min</p>
      <ul>
        <li>Say: “Ten seconds. Don’t take notes, just look.” Click <b>Show the text</b>; it blurs again at 0.</li>
        <li>Sharing your screen? <b>Show everything on one screen</b> has a <b>Blur the text</b> button: blur it, then unblur it when you want students to read.</li>
        <li>All three questions in one waterfall: “Type 3 short answers in one message.” 3-2-1-send. Add answers as chips.</li>
        <li>Click <b>Unblur</b> to check. Ask: “Where did your eyes go first?” (title, bold, numbers, days)</li>
        <li>Reveal: name the two strategies. “Today you learn to do this on purpose.”</li>
      </ul>
      <h4>Answers</h4>
      <ul><li>1 · a notice / staff announcement · 2 · office staff · 3 · empty the fridge by Friday at 5 pm.</li></ul>`
  },

  /* ---------------- 4 ---------------- */
  {
    section: 'pres', start: 13, dur: 5, title: 'Linguaskill Reading at a glance',
    body: () => `
      <h1>Linguaskill Reading <em>at a glance</em></h1>
      <div class="grid-3">
        <div class="card"><div class="icon-badge">${ic('desktop')}</div><h4>On a computer</h4><p>Reading and Listening are one module, done online.</p></div>
        <div class="card"><div class="icon-badge">${ic('chart-line-up')}</div><h4>Adaptive</h4><p>Each answer changes the next question: harder when you’re right, easier when you’re wrong.</p></div>
        <div class="card"><div class="icon-badge">${ic('certificate')}</div><h4>A score, not a pass</h4><p>You get a number on the Cambridge English Scale and a CEFR level.</p></div>
      </div>
      <h3>True or false?</h3>
      ${choices('tf', [
        { t: 'Everybody answers the same number of reading questions.', a: 'B', fb: '<b>False.</b> The test is adaptive, so the number of questions can be different for each person.' },
        { t: 'If the questions feel harder, you’re probably doing well.', a: 'A', fb: '<b>True.</b> Harder questions mean the test has moved you up. Don’t panic!' },
        { t: 'You can go back at the end and change earlier answers.', a: 'B', fb: '<b>False.</b> Once you move on, you can’t go back. Decide, then move on.' },
        { t: 'In the open gap-fill, you choose from options.', a: 'B', fb: '<b>False.</b> You write one word yourself, and spelling counts.' },
        { t: 'You need to understand every word to get a high score.', a: 'B', fb: '<b>False.</b> Strategies and context matter more than knowing every word.' }
      ])}
      <div class="row">${resetBtn('tf')}</div>`,
    notes: `
      <p class="when">0:13–0:18 · 5 min</p>
      <ul>
        <li>Read each statement. Students type T or F, 3-2-1-send, then click the majority answer.</li>
        <li>After each, the explainer (<kbd>E</kbd>) says why it matters for strategy, e.g. “Can’t go back → don’t leave a question to finish later.”</li>
      </ul>
      <h4>If…</h4>
      <ul>
        <li>“How long is it?” → Reading and Listening together take about 60–85 minutes. There’s no time limit per question, but don’t get stuck.</li>
        <li>“Can I skip?” → Never leave a blank: a guess still has a chance.</li>
      </ul>`
  },

  /* ---------------- 5 ---------------- */
  {
    section: 'pres', start: 18, dur: 7, title: 'The five task types',
    body: () => `
      <style>
        .tt-wrap { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; align-items: start; }
        .tt-rows { display: grid; gap: 8px; }
        .tt-row { border-radius: 16px; color: #fff; background: var(--c); overflow: hidden; box-shadow: 0 4px 0 color-mix(in srgb, var(--c) 70%, #000); }
        .tt-row > button { all: unset; box-sizing: border-box; width: 100%; display: flex; align-items: center; gap: 14px; padding: 12px 16px; cursor: pointer; font-weight: 800; font-size: 20px; }
        .tt-row > button:focus-visible { outline: 3px solid #fff; outline-offset: -5px; }
        .tt-n { display: grid; place-items: center; width: 38px; height: 38px; border-radius: 50%; background: rgba(255,255,255,.22); font-size: 20px; flex: none; }
        .tt-opts { margin-left: auto; font-size: 14px; font-weight: 700; background: rgba(255,255,255,.2); padding: 3px 10px; border-radius: 99px; }
        .tt-detail { display: none; padding: 0 16px 14px 68px; font-size: 17px; line-height: 1.4; }
        .tt-row.open .tt-detail { display: block; }
        .tt-fam { display: flex; gap: 10px; flex-wrap: wrap; margin-top: 4px; }
        .tt-fam span { padding: 6px 14px; border-radius: 99px; font-weight: 800; font-size: 15px; color: #fff; }
        .tt-game { display: grid; gap: 10px; }
        .tt-chips { display: flex; flex-wrap: wrap; gap: 8px; }
        .tt-chip { all: unset; cursor: pointer; padding: 8px 14px; border-radius: 99px; font-weight: 800; font-size: 16px; color: #fff; background: var(--c); border: 3px solid transparent; box-shadow: 0 3px 0 color-mix(in srgb, var(--c) 70%, #000); }
        .tt-chip.sel { border-color: var(--ink, #2A0F2E); transform: translateY(-2px); }
        .tt-chip.done { opacity: .35; pointer-events: none; }
        .tt-slots { display: grid; gap: 8px; }
        .tt-slot { all: unset; box-sizing: border-box; cursor: pointer; display: flex; align-items: center; gap: 10px; padding: 12px 14px; border-radius: 14px; border: 3px dashed var(--line-strong); font-size: 17px; font-weight: 600; background: var(--surface-2); }
        .tt-slot .tt-n { background: var(--line); color: var(--ink, #2A0F2E); width: 32px; height: 32px; font-size: 16px; }
        .tt-slot.ok { border: 3px solid var(--c); background: var(--c); color: #fff; cursor: default; }
        .tt-slot.ok .tt-n { background: rgba(255,255,255,.25); color: #fff; }
        .tt-slot.no { animation: ttshake .35s; border-color: #FF0000; }
        @keyframes ttshake { 25% { transform: translateX(-6px); } 75% { transform: translateX(6px); } }
        @media (max-width: 900px) { .tt-wrap { grid-template-columns: 1fr; } }
      </style>
      <h1>Five task types, <em>one module</em></h1>
      <div class="tt-wrap">
        <div>
          <h3 style="margin-top:0">Tap a task to open it</h3>
          <div class="tt-rows" id="tt-rows">
            ${TASK_TYPES.map((t, i) => `<div class="tt-row" style="--c:${t.c}"><button aria-expanded="false"><span class="tt-n">${i + 1}</span>${t.name}<span class="tt-opts">${t.opts}</span></button><div class="tt-detail">${t.desc}</div></div>`).join('')}
          </div>
          <div class="tt-fam">
            <span style="background:#65006E">1 + 5 test meaning</span>
            <span style="background:#FF4643">2 · 3 · 4 test language</span>
          </div>
        </div>
        <div class="tt-game card" id="tt-game">
          <h3 style="margin:0">Match the task with what it really tests</h3>
          <p class="small muted" style="margin:0">1 · Pick a task color. 2 · Tap what it tests.</p>
          <div class="tt-chips">
            ${TASK_TYPES.map((t, i) => `<button class="tt-chip" data-k="${i}" style="--c:${t.c}">${i + 1} · ${t.name}</button>`).join('')}
          </div>
          <div class="tt-slots">
            ${TT_ORDER.map(k => `<button class="tt-slot" data-k="${k}" style="--c:${TASK_TYPES[k].c}"><span class="tt-n">?</span><span>${TASK_TYPES[k].tests}</span></button>`).join('')}
          </div>
          <div class="row"><span class="scoreboard">Matched <b id="tt-score">0/5</b></span><button class="btn ghost" id="tt-reset">${ic('arrow-counter-clockwise')} Reset</button></div>
        </div>
      </div>`,
    mount: root => {
      $$('.tt-row > button', root).forEach(b => b.addEventListener('click', () => {
        const row = b.parentElement, open = !row.classList.contains('open');
        row.classList.toggle('open', open); b.setAttribute('aria-expanded', open);
      }));
      const game = $('#tt-game', root);
      let sel = null, done = 0;
      const score = () => { $('#tt-score', game).textContent = done + '/5'; if (done === 5) confetti(); };
      $$('.tt-chip', game).forEach(c => c.addEventListener('click', () => {
        $$('.tt-chip', game).forEach(x => x.classList.remove('sel')); c.classList.add('sel'); sel = c.dataset.k;
      }));
      $$('.tt-slot', game).forEach(sl => sl.addEventListener('click', () => {
        if (sel === null || sl.classList.contains('ok')) return;
        if (sl.dataset.k === sel) {
          sl.classList.add('ok'); $('.tt-n', sl).textContent = +sel + 1;
          const ch = $(`.tt-chip[data-k="${sel}"]`, game); ch.classList.remove('sel'); ch.classList.add('done');
          sel = null; done++; score();
        } else { sl.classList.remove('no'); void sl.offsetWidth; sl.classList.add('no'); }
      }));
      $('#tt-reset', game).addEventListener('click', () => {
        done = 0; sel = null; score();
        $$('.tt-slot', game).forEach(x => { x.classList.remove('ok', 'no'); $('.tt-n', x).textContent = '?'; });
        $$('.tt-chip', game).forEach(x => x.classList.remove('sel', 'done'));
      });
    },
    notes: `
      <p class="when">0:18–0:25 · 7 min</p>
      <ul>
        <li>Take turns: each student opens one task, reads the description aloud and says: “Have you seen a task like this before?”</li>
        <li>Match game: pick a task color, then tap what it tests. A wrong tap shakes. Students call out “Task 1 is C!” before you click. Beat the clock as a team.</li>
        <li>Ask: “Which family is harder for you, meaning or language?” Fingers: 1 = meaning, 2 = language.</li>
      </ul>
      <h4>Materials</h4>
      <ul><li>Colors come from the class palette. Optional handout after class: the five task cards.</li></ul>`
  },

  /* ---------------- 6 ---------------- */
  {
    section: 'pres', start: 25, dur: 6, title: 'Scores: B2 vs C1',
    body: () => `
      <h1>Your score: <em>160</em> opens B2, <em>180</em> opens C1</h1>
      <div class="card scale">
        <div class="scale-bar" style="grid-template-columns:1fr 1fr 1fr">
          <div class="b1">B1<small>140–159</small></div>
          <div class="b2">B2<small>160–179</small></div>
          <div class="c1">C1 or above<small>180+</small></div>
        </div>
        <input type="range" min="140" max="200" value="170" aria-label="Score">
        <div class="scale-readout">Score <b data-out>170</b> → <span data-lvl>B2</span></div>
      </div>
      <div class="table-wrap"><table>
        <tr><th></th><th>B2 reader</th><th>C1 reader</th></tr>
        <tr><td><b>Texts</b></td><td>Articles and reports on familiar and some unfamiliar topics</td><td>Long, complex texts, even outside their own field</td></tr>
        <tr><td><b>Meaning</b></td><td>Main ideas and details stated clearly; the writer’s point of view</td><td>Implied opinions and attitudes; fine differences in meaning</td></tr>
        <tr><td><b>Vocabulary</b></td><td>A broad vocabulary; some difficulty with rare idioms</td><td>A wide range, including idioms, collocations and formal style</td></tr>
        <tr><td><b>Grammar in gaps</b></td><td>Common word forms, prepositions and linkers</td><td>Inversion, fixed phrases and less common structures</td></tr>
        <tr><td><b>Speed</b></td><td>Changes reading speed for different purposes</td><td>Reads quickly and flexibly with little effort</td></tr>
      </table></div>
      <h3>Game: which level?</h3>
      ${choices('lvl', [
        { t: '“I understood the main argument of a newspaper article about work.”', a: 'A', fb: 'B2: main ideas on a familiar topic.' },
        { t: '“I realized the writer was being ironic, although she never said so.”', a: 'B', fb: 'C1: implied attitude.' },
        { t: '“I chose ‘due to’ and not ‘because’ before a noun.”', a: 'A', fb: 'B2: common grammar in a gap.' },
        { t: '“I completed ‘Little ___ they know’ with ‘do’.”', a: 'B', fb: 'C1: inversion.' },
        { t: '“I followed a long academic text on a topic I knew nothing about.”', a: 'B', fb: 'C1: complex text outside your field.' }
      ], ['B2', 'C1'])}
      <div class="row">${resetBtn('lvl')}</div>
      <p class="small muted">Descriptors adapted from the CEFR reading scales. Every item is right or wrong; harder items carry you up the scale.</p>`,
    mount: root => {
      const range = $('input[type=range]', root);
      const out = $('[data-out]', root), lvl = $('[data-lvl]', root);
      const bands = $$('.scale-bar div', root);
      const draw = () => {
        const v = +range.value;
        const i = v >= 180 ? 2 : v >= 160 ? 1 : 0;
        out.textContent = v >= 200 ? '200+' : v;
        lvl.textContent = ['B1', 'B2', 'C1 or above'][i];
        bands.forEach((b, k) => b.classList.toggle('dim', k !== i));
      };
      range.addEventListener('input', draw);
      draw();
    },
    notes: `
      <p class="when">0:25–0:31 · 6 min</p>
      <ul>
        <li>Drag the slider: “What’s your target score?” Each student calls out a number.</li>
        <li>Round-robin through the table: S1 reads row 1 (B2 and C1), S2 row 2… Ask: “What’s the difference in one word?” (stated vs implied, familiar vs any topic…)</li>
        <li>Game: students type B2 or C1, 3-2-1-send, then click.</li>
      </ul>
      <h4>If…</h4>
      <ul><li>“Is there a pass mark?” → No pass or fail. 160 is the B2 door, 180 the C1 door.</li></ul>`
  },

  /* ---------------- 7 ---------------- */
  {
    section: 'pres', start: 31, dur: 4, title: 'Skills the test checks',
    body: () => `
      <h1>Nine skills the test <em>checks</em></h1>
      <p class="lead">Type “strongest / weakest” in the chat (e.g. 2 / 7). Click a card once = strong, twice = weak.</p>
      <div class="skills">
        ${[
          ['Main idea (gist)', 'What is the text mostly about?'],
          ['Specific information', 'Names, numbers, dates, rules'],
          ['Paraphrase', 'Same idea, different words'],
          ['Writer’s purpose', 'To warn, persuade, inform, complain…'],
          ['Opinion & attitude', 'What does the writer think?'],
          ['Inference', 'What is meant but not said?'],
          ['Reference & cohesion', 'What do it, this, those refer to?'],
          ['Word form', 'Noun, verb, adjective or adverb?'],
          ['Collocations & grammar', 'Make a decision, depend on, despite…']
        ].map(([t, d], i) => `<button class="skill" data-skill="${i}"><span class="n">${i + 1}</span><b>${t}</b><span class="small muted">${d}</span><span class="state"></span></button>`).join('')}
      </div>`,
    mount: root => {
      const st = Store.get('skills', {});
      $$('.skill', root).forEach(b => {
        const k = b.dataset.skill;
        const apply = () => {
          b.classList.toggle('strong', st[k] === 1);
          b.classList.toggle('weak', st[k] === 2);
          $('.state', b).textContent = st[k] === 1 ? 'Strong' : st[k] === 2 ? 'Weak' : '';
        };
        b.addEventListener('click', () => { st[k] = ((st[k] || 0) + 1) % 3; Store.set('skills', st); apply(); });
        apply();
      });
    },
    notes: `
      <p class="when">0:31–0:35 · 4 min</p>
      <ul>
        <li>Waterfall: “strongest / weakest”, 3-2-1-send.</li>
        <li>Mark the group pattern on the cards. Note each student’s weakest skill and call on them first when it comes up today.</li>
        <li>Say which slides practice what: 1–3 → strategies; 8–9 → gap slides; 5–7 → extended reading.</li>
      </ul>`
  },

  /* ---------------- 8 ---------------- */
  {
    section: 'pres', start: 35, dur: 6, title: 'Strategy 1: Predicting',
    body: () => `
      <h1>Strategy 1: <em>Predicting</em></h1>
      <div class="split">
        ${steps([
          ['Read the title and any headings', 'They tell you the topic and often the writer’s angle.'],
          ['Read the questions before the text', 'Now you know what to look for.'],
          ['Activate what you know', 'What do you already know or think about this topic?'],
          ['Predict words and ideas', 'Which words, synonyms and opinions will probably appear?'],
          ['Read and check', 'Confirm or change your predictions as you read.']
        ])}
        <div class="card" style="display:grid;gap:14px">
          <span class="tag">Try it</span>
          <div class="notice"><span class="notice-type">Headline</span><b style="font-size:20px">The quiet return of the paper notebook</b><br><span class="muted">Why more students are closing their laptops in lectures</span></div>
          <h4>Predict 3 ideas or words you’ll find in the article</h4>
          ${chips('predict', 'e.g. distraction, memory, handwriting…')}
          ${reveal('Show the first paragraph', `<div class="passage"><p>Walk into a university lecture hall ten years ago and you would have seen a sea of glowing screens. Today, in a growing number of classrooms, the laptops are closed and students are writing by hand. What has changed?</p></div>`, 'btn ghost')}
        </div>
      </div>`,
    notes: `
      <p class="when">0:35–0:41 · 6 min</p>
      <ul>
        <li>Click each step as you explain it (2 min). Ask: “Which step do you usually skip?” (most skip step 2)</li>
        <li>Headline: everyone types 3 predictions, 3-2-1-send. Add them as chips.</li>
        <li>Ask two students: “Do you think the writer is for or against laptops? Which word tells you?” (<i>quiet return</i> = positive about paper)</li>
        <li>Reveal the first paragraph. “Which of our predictions appear? We’ll read the rest on the next slide.”</li>
      </ul>
      <h4>Expect</h4>
      <ul><li>distraction, memory, concentration, technology, social media, notes, studies/research: all appear on slide 9.</li></ul>`
  },

  /* ---------------- 9 ---------------- */
  {
    section: 'pres', start: 41, dur: 6, title: 'Strategy 2: Skimming',
    body: () => `
      <h1>Strategy 2: <em>Skimming</em> for the main idea</h1>
      ${oneScreen('Skimming: the article and the questions', '.timed .passage, [data-mcq], [data-choice]', 3)}
      <div class="split">
        ${steps([
          ['Set a time limit', '30–60 seconds. Skimming is not reading slowly.'],
          ['Read the title and the first paragraph', 'They introduce the topic.'],
          ['Read the first sentence of each paragraph', 'The topic sentence carries the main idea.'],
          ['Let your eyes jump', 'Stop only at key nouns, numbers and linkers: however, but, therefore.'],
          ['Read the last paragraph', 'It often has the conclusion or the writer’s view.'],
          ['Summarise in one sentence', 'Who or what, and why?']
        ])}
        ${timedText('skim', 45, `
          <h4>The quiet return of the paper notebook</h4>
          <p><span class="pn">1</span>Walk into a university lecture hall ten years ago and you would have seen a sea of glowing screens. Today, in a growing number of classrooms, the laptops are closed and students are writing by hand. What has changed?</p>
          <p><span class="pn">2</span>Part of the answer lies in research. Several studies have suggested that students who take notes by hand remember more than those who type. Because writing is slower, they cannot copy every word, so they are forced to summarize, and summarizing means thinking.</p>
          <p><span class="pn">3</span>Distraction is another factor. A laptop offers endless temptations, from messages to online shopping, and many students admit that they spend part of every lecture doing something else. Some universities have responded by banning devices altogether, although this has proved controversial.</p>
          <p><span class="pn">4</span>Not everyone is convinced, however. Students with learning difficulties often rely on technology, and critics argue that complete bans are unfair. Typed notes are also easier to search and share. The most likely future, experts say, is not a choice between paper and screen, but knowing when to use each.</p>`, 'Skim the article')}
      </div>
      <div class="grid-2" style="align-items:start">
        ${mcq({ id: 'skim1', n: 1, q: 'What is the main purpose of the article?', options: { A: 'To argue that universities should ban laptops', B: 'To explain why some students are returning to handwriting, and the debate around it', C: 'To compare the cost of notebooks and laptops' }, answer: 'B', why: { A: 'Too narrow and too strong: bans are mentioned, but paragraph 4 gives the other side.', B: 'Covers all four paragraphs: the change, the reasons, the debate.', C: 'Cost is never mentioned.' } })}
        <div class="card">
          <h4>2 · Choose a heading for each paragraph</h4>
          ${choices('heads', [
            { t: 'Paragraph 1', a: 'A', fb: 'A changing picture' },
            { t: 'Paragraph 2', a: 'B', fb: 'Why handwriting helps' },
            { t: 'Paragraph 3', a: 'C', fb: 'The pull of the screen' },
            { t: 'Paragraph 4', a: 'D', fb: 'The other side' }
          ], ['A changing picture', 'Why handwriting helps', 'The pull of the screen', 'The other side'])}
          <div class="row" style="margin-top:12px">${resetBtn('heads')}</div>
        </div>
      </div>`,
    notes: `
      <p class="when">0:41–0:47 · 6 min</p>
      <p class="small"><b>Sharing your screen (Google Meet):</b> the whole task does not fit on a shared screen. Click <b>Show everything on one screen</b> to put the text and all the questions in one full-screen view (Esc closes it), choose the answers there (the timer is shown too), then close it and click <b>Check answer</b> on the slide.</p>
      <ul>
        <li>Steps: one per student, read aloud (1 min).</li>
        <li>Click <b>Skim the article</b>: everyone skims together for 45 seconds, following the steps. The text blurs at 0.</li>
        <li>Question 1: waterfall A/B/C. Question 2: waterfall four letters (“A B C D”), then click.</li>
        <li>Ask: “Which sentences did you actually read?” (first sentences, the <i>however</i> in paragraph 4)</li>
      </ul>
      <h4>If…</h4>
      <ul><li>Someone says “I didn’t finish”: “Good! Skimming isn’t finishing. Did you get the main idea anyway?”</li></ul>`
  },

  /* ---------------- 10 ---------------- */
  {
    section: 'pres', start: 47, dur: 6, title: 'Strategy 3: Scanning',
    body: () => `
      <h1>Strategy 3: <em>Scanning</em> for details</h1>
      ${oneScreen('Scanning: the program and the questions', '.notice, ol:not(.steps)', 2)}
      <div class="split">
        <div style="display:grid;gap:14px;align-content:start">
          ${steps([
            ['Decide exactly what you need', 'A name, a price, a day, a rule?'],
            ['Predict its form', 'A capital letter? A $? A number? A day?'],
            ['Think of synonyms', 'The question says “free”; the text may say “no charge”.'],
            ['Move your eyes fast', 'Don’t read: zigzag down the text looking for your target.'],
            ['Stop and read around it', 'Read the whole sentence to check it really answers the question.']
          ])}
          ${timerDemo(60, '60 seconds: scanning race', 'Find all five answers. Type them in one message.')}
        </div>
        <div class="card" style="display:grid;gap:10px">
          <span class="tag">City Library · Fall program</span>
          <div class="notice"><b>Book Club</b> · Tuesdays, 6:30–8 pm, Room 2. Free. This month: a classic novel. No booking needed.</div>
          <div class="notice"><b>Coding for Beginners</b> · Saturdays, 10 am–12 pm, IT Suite. $15 per session or $50 for all four. Bring your own laptop if possible. Ages 16+.</div>
          <div class="notice"><b>Family History Workshop</b> · Thursday, November 14, 2–4 pm. Free, but places are limited to 12: book at the front desk.</div>
          <div class="notice"><b>English Conversation Café</b> · Wednesdays, 11 am–12:30 pm, Café area. Free. All levels welcome; coffee and cookies provided.</div>
          <div class="notice"><b>Author Talk: Maya Clarke</b> · Friday, November 22, 7 pm, Main Hall. Tickets $5 (members $3).</div>
        </div>
      </div>
      <div class="card">
        <h4>${ic('magnifying-glass')} Scanning race</h4>
        <ol style="margin:0;padding-left:22px;line-height:1.9">
          <li>Which event costs nothing but needs you to reserve a place?</li>
          <li>How much do library members pay to hear the writer?</li>
          <li>Which event is not open to younger teenagers?</li>
          <li>Where can you practice speaking and get free refreshments?</li>
          <li>How much do you save by paying for all the coding sessions at once?</li>
        </ol>
        ${reveal('Show answers & paraphrases', `<div class="table-wrap"><table>
          <tr><th>#</th><th>Answer</th><th>Question says → text says</th></tr>
          <tr><td>1</td><td>Family History Workshop</td><td>costs nothing → free · reserve → book</td></tr>
          <tr><td>2</td><td>$3</td><td>the writer → Author · members → members</td></tr>
          <tr><td>3</td><td>Coding for Beginners</td><td>not open to younger teenagers → Ages 16+</td></tr>
          <tr><td>4</td><td>English Conversation Café</td><td>practice speaking → conversation · refreshments → coffee and cookies</td></tr>
          <tr><td>5</td><td>$10</td><td>4 × $15 = $60 vs $50 for all four</td></tr>
        </table></div>`)}
      </div>`,
    notes: `
      <p class="when">0:47–0:53 · 6 min</p>
      <p class="small"><b>Sharing your screen (Google Meet):</b> the whole task does not fit on a shared screen. Click <b>Show everything on one screen</b> to put the text and all the questions in one full-screen view (Esc closes it), choose the answers there (the timer is shown too), then close it and click <b>Check answer</b> on the slide.</p>
      <ul>
        <li>Steps (1 min). Stress step 3: “The exam almost never uses the same words as the text.”</li>
        <li>Start the 60-second timer. Everyone scans and types five short answers in <b>one</b> message; send on 3-2-1 when it chimes.</li>
        <li>Reveal. For each answer, the explainer gives the paraphrase: “The question said ___, the text said ___.”</li>
      </ul>
      <h4>Expect</h4>
      <ul><li>Q5 catches people: $15 is the trap; you need a quick calculation (4 × $15 = $60, so you save $10).</li></ul>`
  },

  /* ---------------- 11 ---------------- */
  {
    section: 'pres', start: 53, dur: 7, title: 'Discover: parts of speech',
    body: () => `
      <h1>Noun, verb, adjective or <em>adverb?</em></h1>
      ${oneScreen('Parts of speech: all the sentences', 'h3, [data-choice]', 3)}
      <h3 style="margin-top:0">1 · What is the highlighted word?</h3>
      ${choices('pos', [
        { t: `The company made a quick ${hl('decision')}.`, a: 'A', fb: 'noun: a thing. Ending <b>-sion</b>.' },
        { t: `Prices have ${hl('risen')} sharply.`, a: 'B', fb: 'verb: an action.' },
        { t: `Prices have risen ${hl('sharply')}.`, a: 'D', fb: 'adverb: how they rose. Ending <b>-ly</b>.' },
        { t: `It was a ${hl('reliable')} source.`, a: 'C', fb: 'adjective: describes “source”. Ending <b>-able</b>.' },
        { t: `Her ${hl('ability')} to adapt impressed everyone.`, a: 'A', fb: 'noun. Ending <b>-ity</b>.' },
        { t: `We need to ${hl('strengthen')} our team.`, a: 'B', fb: 'verb. Ending <b>-en</b>.' },
        { t: `It was an ${hl('effective')} strategy.`, a: 'C', fb: 'adjective. Ending <b>-ive</b>.' }
      ], ['noun', 'verb', 'adjective', 'adverb'])}
      <h3>2 · Now there’s no word. What <u>must</u> go in the gap?</h3>
      ${choices('slot', [
        { t: 'The ___ of the new policy was announced yesterday.', a: 'A', fb: '<b>the ___ of</b> → noun (introduction)' },
        { t: 'She ___ agreed to help us.', a: 'D', fb: '<b>subject ___ verb</b> → adverb (immediately)' },
        { t: 'It’s a ___ idea.', a: 'C', fb: '<b>a ___ noun</b> → adjective (brilliant)' },
        { t: 'We hope to ___ costs next year.', a: 'B', fb: '<b>to ___ + object</b> → verb (reduce)' },
        { t: 'The movie was extremely ___.', a: 'C', fb: '<b>be + very/extremely ___</b> → adjective (disappointing)' },
        { t: 'He drove ___ through the storm.', a: 'D', fb: '<b>verb ___</b> → adverb (carefully)' }
      ], ['noun', 'verb', 'adjective', 'adverb'])}
      <div class="row">${resetBtn('pos', 'Reset part 1')}${resetBtn('slot', 'Reset part 2')}</div>
      ${reveal('Show what we discovered', `<div class="card tint discovery">
        <h4>${ic('lightbulb')} What we discovered: two clues for word form</h4>
        <div class="table-wrap"><table>
          <tr><th></th><th>Typical endings</th><th>Typical position</th></tr>
          <tr><td><b>Noun</b></td><td>-tion, -sion, -ment, -ness, -ity, -ance, -ence, -er, -ship</td><td>after a / the / my, before <i>of</i>, as subject or object</td></tr>
          <tr><td><b>Verb</b></td><td>-ize / -ise, -en, -ify, -ate</td><td>after <i>to</i>, a modal (can, should), or a subject</td></tr>
          <tr><td><b>Adjective</b></td><td>-able, -ible, -ful, -less, -ive, -ous, -al, -ic</td><td>before a noun, after <i>be / seem / become</i>, after <i>very</i></td></tr>
          <tr><td><b>Adverb</b></td><td>-ly</td><td>next to a verb, before an adjective (surprisingly good)</td></tr>
        </table></div>
        <p class="note">Careful: <b>friendly, lonely, lovely, likely</b> end in -ly but are adjectives. In <b>gapped sentences</b>, the four options are often one word family (consider, considerate, considerable, considerably): the position tells you which one fits.</p>
      </div>`)}`,
    notes: `
      <p class="when">0:53–1:00 · 7 min · inductive: students find the rule</p>
      <p class="small"><b>Sharing your screen (Google Meet):</b> the whole task does not fit on a shared screen. Click <b>Show everything on one screen</b> to put the text and all the questions in one full-screen view (Esc closes it), choose the answers there (the timer is shown too), then close it and click <b>Check answer</b> on the slide.</p>
      <ul>
        <li>Part 1: waterfall “noun / verb / adj / adv”, then click. Ask: “How did you know?” Collect clues on the board: endings!</li>
        <li>Part 2 removes the word: “So endings can’t help. What can?” Students notice the words <i>around</i> the gap. Ask for a word that fits each gap.</li>
        <li>Ask the group to build the rule <i>before</i> revealing: “When do we need an adjective?”</li>
      </ul>
      <h4>Expect</h4>
      <ul><li>“She ___ agreed”: some say adjective. Ask: “Does it describe <i>she</i> or <i>how she agreed</i>?”</li></ul>`
  },

  /* ---------------- 12 ---------------- */
  {
    section: 'pres', start: 60, dur: 6, title: 'Discover: four clues for any gap',
    body: () => `
      <h1>Four clues for <em>any gap</em></h1>
      <p class="lead">All four options are real words. So how do you choose?</p>
      ${oneScreen('Four clues: all the sentences', '.gf-list > li, h3, [data-choice]', 3)}
      ${gapfill('clues', [
        { t: 'She has a ___ influence on her team.', opts: ['strong', 'hard', 'heavy', 'tough'], a: 'strong', fb: 'strong influence: a fixed word partner' },
        { t: 'The success of the project depends ___ teamwork.', opts: ['of', 'on', 'from', 'in'], a: 'on', fb: 'depend on' },
        { t: '___ the rain, the game went ahead.', opts: ['Although', 'Despite', 'However', 'Even'], a: 'Despite', fb: 'despite + noun; although + clause' },
        { t: 'The ___ of the app took two years.', opts: ['develop', 'developed', 'development', 'developing'], a: 'development', fb: 'the ___ of → noun' },
        { t: 'They ___ a lot of progress last month.', opts: ['did', 'made', 'had', 'got'], a: 'made', fb: 'make progress' },
        { t: 'She apologized ___ being late.', opts: ['about', 'of', 'for', 'to'], a: 'for', fb: 'apologize for' }
      ], { buttons: true })}
      <h3>What told you the answer?</h3>
      ${choices('cluetype', [
        { t: 'a <b>strong</b> influence', a: 'B', fb: 'Collocation: words that go together.' },
        { t: 'depends <b>on</b>', a: 'C', fb: 'Dependent preposition.' },
        { t: '<b>Despite</b> the rain', a: 'D', fb: 'Grammar: despite + noun, although + subject + verb.' },
        { t: 'the <b>development</b> of', a: 'A', fb: 'Part of speech: the ___ of needs a noun.' },
        { t: '<b>made</b> progress', a: 'B', fb: 'Collocation: make progress, do homework.' },
        { t: 'apologized <b>for</b>', a: 'C', fb: 'Dependent preposition.' }
      ], ['part of speech', 'collocation', 'preposition', 'grammar / linker'])}
      <div class="row">${resetBtn('cluetype')}</div>
      ${reveal('Show what we discovered', `<div class="card tint discovery">
        <h4>${ic('lightbulb')} What we discovered: check the gap four ways</h4>
        <div class="forms">
          <span><b>1 · Part of speech</b>: what kind of word fits here?</span>
          <span><b>2 · Collocation</b>: which word is the natural partner? make a decision, strong influence</span>
          <span><b>3 · Preposition</b>: depend on, interested in, apologize for</span>
          <span><b>4 · Grammar & linkers</b>: despite + noun, although + clause, to + verb</span>
        </div>
        <p class="note">Always read the <b>whole sentence</b>, and in a text, the sentence <b>after</b> the gap too. The clue is often on the other side.</p>
      </div>`)}`,
    notes: `
      <p class="when">1:00–1:06 · 6 min · inductive</p>
      <p class="small"><b>Sharing your screen (Google Meet):</b> the whole task does not fit on a shared screen. Click <b>Show everything on one screen</b> to put the text and all the questions in one full-screen view (Esc closes it), choose the answers there (the timer is shown too), then close it and click <b>Check answer</b> on the slide.</p>
      <ul>
        <li>Gap-fill: students waterfall their answers (six words in one message), then check.</li>
        <li>“What told you?” round: waterfall the clue type, then click. Ask the explainer to prove it: “Why not <i>hard</i> influence?” (not wrong grammar, just not a natural partner)</li>
        <li>Ask the group to name the four clues before revealing.</li>
      </ul>
      <h4>Expect</h4>
      <ul><li>Although / Despite is the classic split. Ask: “What comes after the gap, a noun or a full sentence?”</li></ul>`
  },

  /* ---------------- 13 ---------------- */
  {
    section: 'prac', start: 66, dur: 7, title: 'Read and select',
    body: () => `
      <div class="row"><span class="tag b2">B2</span><span class="tag c1">C1</span><span class="tag">Task 1 · Read and select</span></div>
      <h1>What does the text <em>say?</em></h1>
      <p class="lead">Choose the sentence that matches the meaning. Watch out for words copied from the text.</p>
      ${oneScreen('Read and select: all three texts', '.notice, [data-mcq]', 3)}
      ${timerDemo(180, '3 minutes: three texts', 'One minute per question: read the text, then pick the sentence with the same meaning.')}
      <div class="grid-3">
        <div style="display:grid;gap:12px;align-content:start">
          <div class="notice"><span class="notice-type">Sign at a gym</span>Lockers are for use during your visit only. Any locker still locked at closing time will be emptied and the contents kept at reception for 7 days.</div>
          ${mcq({ id: 'rs1', group: 'RS', n: 1, q: 'What does the notice say?', options: { A: 'You can keep your things in a locker overnight if you pay at reception.', B: 'Items left in lockers after closing will be removed.', C: 'Reception staff will open your locker if you lose your key.' }, answer: 'B', key: 'will be emptied', why: { A: 'Not stated: nothing about paying, and overnight is exactly what’s not allowed.', B: '“Emptied” = items removed; paraphrase.', C: 'Word match: “reception” appears, but keys are never mentioned.' } })}
        </div>
        <div style="display:grid;gap:12px;align-content:start">
          <div class="notice"><span class="notice-type">Message</span>Hi Tom, the client has moved Thursday’s call to Friday morning, which clashes with your dentist appointment. Could you send me your notes beforehand so I can cover for you? Anita</div>
          ${mcq({ id: 'rs2', group: 'RS', n: 2, q: 'What does Anita want Tom to do?', options: { A: 'Change his dentist appointment.', B: 'Join the call on Friday.', C: 'Share information before the call.' }, answer: 'C', key: 'send me your notes beforehand', why: { A: 'Logical, but she never asks for it.', B: 'Opposite: she will cover for him, so he won’t join.', C: 'notes = information; beforehand = before the call.' } })}
        </div>
        <div style="display:grid;gap:12px;align-content:start">
          <div class="notice"><span class="notice-type">Product label</span>For best results, allow the paint to dry fully between coats. Applying a second coat too soon may result in an uneven finish, even if the surface feels dry to the touch.</div>
          ${mcq({ id: 'rs3', group: 'RS', n: 3, q: 'What does the label say?', options: { A: 'This paint dries more quickly than most products.', B: 'A surface that feels dry may not be ready for another coat.', C: 'You need two coats to get an even finish.' }, answer: 'B', key: 'even if the surface feels dry to the touch', why: { A: 'Not stated: no comparison with other products.', B: '“Even if it feels dry” → it may not be ready. C1-style paraphrase.', C: 'Too strong: it says how to apply a second coat, not that you need one.' } })}
        </div>
      </div>
      <div class="scoreboard" data-score="RS">Score <b>0/3</b></div>`,
    notes: `
      <p class="when">1:06–1:13 · 7 min · about 2 min per text</p>
      <p class="small"><b>Timer:</b> 3 minutes, one minute per question. Start it as soon as the texts are visible. Stop at the chime, then check together.</p>
      <p class="small"><b>Sharing your screen (Google Meet):</b> the whole task does not fit on a shared screen. Click <b>Show everything on one screen</b> to put the text and all the questions in one full-screen view (Esc closes it), choose the answers there (the timer is shown too), then close it and click <b>Check answer</b> on the slide.</p>
      <ul>
        <li>For each text: 45 seconds of silent reading together (everyone reads the same text at the same time).</li>
        <li>Waterfall A/B/C + confidence thumbs (up = sure, down = not sure). If everyone agrees, check quickly. If split, the explainer argues, others may challenge, then check.</li>
        <li>After each, ask: “Which wrong option copied words from the text?” Name the trap types: <b>word match</b>, <b>not stated</b>, <b>opposite</b>, <b>too strong</b>.</li>
      </ul>
      <h4>Routine to repeat</h4>
      <ul><li>Read the question → read the text for the purpose → eliminate two options with proof → choose.</li></ul>`
  },

  /* ---------------- 14 ---------------- */
  {
    section: 'prac', start: 73, dur: 7, title: 'Gapped sentences',
    body: () => `
      <div class="row"><span class="tag b2">B2</span><span class="tag c1">C1</span><span class="tag">Task 2 · Gapped sentences</span><span class="scoreboard" data-score="GS">Score <b>0/7</b></span></div>
      <h1>One sentence, <em>one gap</em></h1>
      <p class="lead">Before you look at the options, decide: what kind of word goes here?</p>
      ${oneScreen('Gapped sentences: all seven', '[data-mcq]', 3)}
      ${timerDemo(210, '3 min 30 s: seven sentences', '30 seconds per sentence. Decide the word type first.')}
      <div class="grid-2">
        ${[
          { q: 'The new manager has made a number of changes that have ___ improved staff morale.', o: { A: 'considerate', B: 'considerably', C: 'consideration', D: 'considerable' }, a: 'B', w: { B: 'Adverb: it describes the verb <i>improved</i> (have ___ improved).', D: 'Adjective: it needs a noun (a considerable change).' } },
          { q: 'I’d like to ___ a complaint about the delivery service.', o: { A: 'do', B: 'make', C: 'give', D: 'take' }, a: 'B', w: { B: 'Collocation: make a complaint.', A: 'We do a task, but make a complaint.' } },
          { q: 'Applicants should have at least three years’ experience ___ customer service.', o: { A: 'at', B: 'on', C: 'in', D: 'with' }, a: 'C', w: { C: 'Dependent preposition: experience in a field.', D: 'experience <i>with</i> a tool or a person, not a field.' } },
          { q: 'The meeting was postponed ___ the director’s illness.', o: { A: 'because', B: 'due to', C: 'although', D: 'since' }, a: 'B', w: { B: 'due to + noun (the director’s illness).', A: '“because” needs a clause; “because of” would work.', D: '“since” needs a clause too.' } },
          { q: 'Remote working has had a significant ___ on the way offices are designed.', o: { A: 'affect', B: 'impact', C: 'result', D: 'cause' }, a: 'B', w: { B: 'have an impact on: noun + preposition.', A: '“affect” is a verb. The noun is “effect”.', C: 'a result <i>of</i>, not <i>on</i>.' } },
          { q: 'The report highlights the need to ___ a balance between growth and sustainability.', o: { A: 'hit', B: 'strike', C: 'beat', D: 'catch' }, a: 'B', w: { B: 'C1 collocation: strike a balance.', A: 'hit a target, not a balance.' } },
          { q: 'Little ___ they realize how much the project would cost.', o: { A: 'do', B: 'had', C: 'did', D: 'were' }, a: 'C', w: { C: 'C1 inversion: Little did they realize… (past, because “would cost”).', A: 'Inversion is right, but the tense is past.' } }
        ].map((x, i) => mcq({ id: 'gs' + (i + 1), group: 'GS', n: i + 1, q: x.q, options: x.o, answer: x.a, why: x.w })).join('')}
      </div>`,
    notes: `
      <p class="when">1:13–1:20 · 7 min · about 1 min per sentence</p>
      <p class="small"><b>Timer:</b> 3 min 30 s, 30 seconds per sentence. Stop at the chime, then check together.</p>
      <p class="small"><b>Sharing your screen (Google Meet):</b> the whole task does not fit on a shared screen. Click <b>Show everything on one screen</b> to put the text and all the questions in one full-screen view (Esc closes it), choose the answers there (the timer is shown too), then close it and click <b>Check answer</b> on the slide.</p>
      <ul>
        <li>Read the sentence aloud <b>without</b> the options first. Waterfall the word type (“adverb!”), then show options and waterfall the letter.</li>
        <li>The explainer names the clue: part of speech, collocation, preposition or grammar (slide 12).</li>
        <li>Items 6–7 are C1. Ask C1 candidates to explain them.</li>
      </ul>
      <h4>Expect</h4>
      <ul>
        <li>Item 1: B/D split. “What does the gap describe, a noun or the verb <i>improved</i>?”</li>
        <li>Item 7: “Little do” is common. Point to “would cost”: the story is in the past.</li>
      </ul>`
  },

  /* ---------------- 15 ---------------- */
  {
    section: 'prac', start: 80, dur: 8, title: 'Multiple-choice gap-fill',
    body: () => `
      <div class="row"><span class="tag b2">B2</span><span class="tag c1">C1</span><span class="tag">Task 3 · Multiple-choice gap-fill</span><span class="scoreboard" data-score="MC">Score <b>0/6</b></span></div>
      <h1>The rise of the <em>quiet vacation</em></h1>
      ${oneScreen('The rise of the quiet vacation: text and options', '.passage, [data-mcq]', 3)}
      ${timerDemo(240, '4 minutes: text and six gaps', '40 seconds per answer. Read the whole text first, then choose each word.')}
      <div class="card passage">
        <p>More and more travelers are turning their backs on busy resorts and <span class="gapno">1</span> for destinations where the main attraction is silence. Tour operators report that bookings for remote cabins and “digital detox” retreats have risen <span class="gapno">2</span> over the past three years. For many, the appeal <span class="gapno">3</span> in the chance to escape constant notifications. “People aren’t looking for things to do,” says travel writer Elena Ruiz. “They’re looking for things to stop doing.”</p>
        <p>However, <span class="gapno">4</span> everyone is convinced. Critics point out that such vacations are often expensive, and that the peace they offer can be hard to <span class="gapno">5</span> once travelers return home. Still, the trend shows no <span class="gapno">6</span> of slowing down.</p>
      </div>
      <div class="grid-3">
        ${[
          { o: { A: 'choosing', B: 'opting', C: 'deciding', D: 'selecting' }, a: 'B', w: { B: 'opt <b>for</b>: the preposition after the gap decides.', A: 'choose a destination (no “for”).', C: 'decide <b>on</b>.' } },
          { o: { A: 'steadily', B: 'firmly', C: 'solidly', D: 'heavily' }, a: 'A', w: { A: 'Collocation: rise steadily.', B: 'firmly believe, firmly closed; not “rise firmly”.' } },
          { o: { A: 'lies', B: 'stays', C: 'sits', D: 'rests' }, a: 'A', w: { A: 'Fixed phrase: the appeal / the answer lies in…', D: 'rests <b>on</b>, not in.' } },
          { o: { A: 'no', B: 'not', C: 'none', D: 'neither' }, a: 'B', w: { B: '<b>not everyone</b> = some people aren’t.', A: '“no everyone” is impossible; “no one” would change the meaning.' } },
          { o: { A: 'sustain', B: 'last', C: 'remain', D: 'stay' }, a: 'A', w: { A: 'Needs a verb with an object (the peace): sustain the peace.', B: 'last, remain, stay don’t take an object here.' } },
          { o: { A: 'sign', B: 'mark', C: 'signal', D: 'hint' }, a: 'A', w: { A: 'Fixed phrase: show no sign of + -ing.', D: 'C1 trap: similar meaning, wrong phrase.' } }
        ].map((x, i) => mcq({ id: 'mc' + (i + 1), group: 'MC', n: i + 1, q: `Gap ${i + 1}`, options: x.o, answer: x.a, why: x.w })).join('')}
      </div>`,
    notes: `
      <p class="when">1:20–1:28 · 8 min</p>
      <p class="small"><b>Timer:</b> 4 minutes, 40 seconds per answer. Read the whole text first, then choose. Stop at the chime, then check together.</p>
      <p class="small"><b>Sharing your screen (Google Meet):</b> the whole task does not fit on a shared screen. Click <b>Show everything on one screen</b> to put the text and all the questions in one full-screen view (Esc closes it), choose the answers there (the timer is shown too), then close it and click <b>Check answer</b> on the slide.</p>
      <ul>
        <li>1 min: everyone skims the whole text first (“What’s it about? Is the writer positive?”).</li>
        <li>2 min: everyone chooses all six; waterfall six letters in one message (“B A A B A A”).</li>
        <li>Go gap by gap. Where the group splits, ask: “Which of the four clues helps here?” Then check.</li>
      </ul>
      <h4>Expect</h4>
      <ul>
        <li>Gap 1: “choosing” is tempting by meaning. Point to <b>for</b>.</li>
        <li>Gap 5: “last” feels natural. Ask: “What does the peace do? Who does what to the peace?” → transitive verb.</li>
      </ul>`
  },

  /* ---------------- 16 ---------------- */
  {
    section: 'prac', start: 88, dur: 7, title: 'Open gap-fill',
    body: () => `
      <div class="row"><span class="tag b2">B2</span><span class="tag c1">C1</span><span class="tag">Task 4 · Open gap-fill</span></div>
      <h1>Write <em>one word</em> in each gap</h1>
      ${timerDemo(360, '6 minutes: write one word per gap', 'Read the whole text, then write exactly one word in each gap.')}
      <div class="split">
        ${opengap('og', `<h4>Learning a language later in life</h4>
          <p>Many people believe that it is too late to learn a language once you are an adult, ___ research suggests otherwise. While children may find ___ easier to copy accents, adults have advantages of ___ own: they are better at understanding rules and can use strategies they have developed over ___ years. What matters most is not age ___ motivation. Learners who practice a little every day tend to make ___ progress than those who study for hours once a week. In ___ words, little and often beats long and rare.</p>`, [
          { a: ['but', 'yet', 'although', 'though'], fb: 'linker: contrast between two clauses' },
          { a: ['it'], fb: 'find <b>it</b> easier to…: “it” stands for “to copy accents”' },
          { a: ['their'], fb: 'possessive: advantages of their own' },
          { a: ['the', 'many'], fb: 'over the years / over many years' },
          { a: ['but'], fb: 'fixed pattern: not X but Y' },
          { a: ['more', 'faster', 'better', 'greater', 'quicker'], fb: 'comparative, because of “than”' },
          { a: ['other'], fb: 'fixed phrase: in other words' }
        ])}
        <div class="card" style="display:grid;gap:12px;align-content:start">
          <h4>${ic('lightbulb')} The gaps are almost always grammar words</h4>
          <ul style="margin:0;padding-left:20px;line-height:1.9">${['<b>articles</b>: a, an, the', '<b>prepositions</b>: in, of, for…', '<b>pronouns & possessives</b>: it, their, which', '<b>auxiliaries</b>: do, have, been', '<b>linkers</b>: but, although, unless', '<b>comparatives & quantifiers</b>: more, few, much'].map(t => `<li>${t}</li>`).join('')}</ul>
          <p class="small"><b>Exactly one word.</b> Spelling counts. Read the whole sentence, then read it again with your word in it.</p>
        </div>
      </div>`,
    notes: `
      <p class="when">1:28–1:35 · 7 min</p>
      <p class="small"><b>Timer:</b> one word per gap; spelling counts. Stop at the chime, then check together.</p>
      <ul>
        <li>Everyone reads the text once for meaning (1 min). Then 2 min: students write their seven words in one chat message, numbered. 3-2-1-send.</li>
        <li>Type the most common answer in each gap here, then check. The answer key appears under the text.</li>
        <li>For each gap, the explainer says what <i>kind</i> of word it is (linker, pronoun, article…), using the tip list.</li>
      </ul>
      <h4>Expect</h4>
      <ul>
        <li>Gap 2 empty or “that”: “Find <i>what</i> easier? We need a word for the idea that comes later: <b>it</b>.”</li>
        <li>Gap 5: “and” is common. Show the pattern: <b>not</b> age <b>but</b> motivation.</li>
        <li>Other acceptable answers: accept them and note them in the key out loud.</li>
      </ul>`
  },

  /* ---------------- 17 ---------------- */
  {
    section: 'prac', start: 95, dur: 13, title: 'Extended reading',
    body: () => `
      <div class="row"><span class="tag b2">B2</span><span class="tag c1">C1</span><span class="tag">Task 5 · Extended reading · 6 questions</span><span class="scoreboard" data-score="ER">Score <b>0/6</b></span></div>
      <h1>In defense of <em>boredom</em></h1>
      ${oneScreen('In defense of boredom: article and questions', '.passage, [data-mcq]', 3)}
      <div class="split">
        <div style="display:grid;gap:14px;align-content:start">
          ${timerDemo(300, '5 minutes: read & choose', 'Questions first, skim, then scan for each answer.')}
          <div class="card passage">${BOREDOM}</div>
        </div>
        <div style="display:grid;gap:12px;align-content:start">
          ${[
            { q: 'What does the writer suggest in paragraph 1?', o: { A: 'People get bored more easily than in the past.', B: 'Most people rarely let themselves feel bored.', C: 'Waiting in lines has become more frustrating.', D: 'Phones were designed to stop people feeling bored.' }, a: 'B', k: 'we reach for our phones… eliminated at all costs', w: { A: 'Not stated: the past is never compared.', B: 'We fill every pause, so we’re hardly ever bored.', C: 'Word match: “line” appears, but frustration isn’t the point.', D: 'Not stated: nothing about design.' } },
            { q: 'In the study, the volunteers who copied numbers first…', o: { A: 'found the creative task harder.', B: 'had more ideas than the other group.', C: 'were chosen because they were creative.', D: 'enjoyed the dull task more than expected.' }, a: 'B', k: 'came up with significantly more ideas', w: { A: 'Opposite.', B: '“came up with” = had; paraphrase.', C: 'Not stated.', D: 'Not stated: the task was “deliberately dull”.' } },
            { q: 'According to Marsh, boredom helps creativity because…', o: { A: 'it helps people feel relaxed.', B: 'it pushes the mind to look for stimulation inside itself.', C: 'it gives people time to finish practical tasks.', D: 'it makes difficult problems less uncomfortable.' }, a: 'B', k: 'we start looking inside our own heads', w: { A: 'Opposite: she says boredom is uncomfortable.', B: 'Paraphrase of “looking inside our own heads”.', D: 'Word match: “uncomfortable”, but the meaning is twisted.' } },
            { q: 'What is the main point of paragraph 4?', o: { A: 'Teenagers are more often bored than adults.', B: 'Only certain kinds of boredom are good for us.', C: 'Repetitive jobs often lead to creative ideas.', D: 'People who are bored at work should change careers.' }, a: 'B', k: 'Not all boredom is beneficial… short, chosen and occasional', w: { A: 'Too narrow: teenagers are one example.', B: 'The topic sentence + the conclusion of the paragraph.', C: 'Opposite: repetitive jobs are linked to stress.', D: 'Too strong: the “wrong career” is an image, not advice.' } },
            { q: 'What is Marsh’s attitude to technology?', o: { A: 'People should stop using phones in public.', B: 'Its effect on creativity is exaggerated.', C: 'She accepts it but wants people to use it more consciously.', D: 'She isn’t sure whether it’s harmful.' }, a: 'C', k: 'I’m not asking people to give up technology… notice the moments', w: { A: 'Opposite: she isn’t asking them to give it up.', C: '“Notice the moments” = use it consciously. C1: attitude.', D: 'She is “realistic”, not unsure.' } },
            { q: 'In paragraph 5, “those empty minutes” refers to…', o: { A: 'time spent using technology.', B: 'moments people choose not to fill.', C: 'time spent in boring jobs.', D: 'breaks during a study.' }, a: 'B', k: 'leave one or two of those gaps empty', w: { B: 'Reference: the gaps people leave empty.', C: 'Paragraph 4: too far back, and that boredom is the bad kind.' } }
          ].map((x, i) => mcq({ id: 'er' + (i + 1), group: 'ER', n: i + 1, q: x.q, options: x.o, answer: x.a, key: x.k, why: x.w })).join('')}
        </div>
      </div>
      <div class="card tint">
        <h4>${ic('warning')} The four traps in wrong options</h4>
        <div class="forms" style="display:flex;flex-wrap:wrap;gap:10px;margin-top:10px"><span class="tag">Word match: same words, different meaning</span><span class="tag">Not stated: sounds logical, isn’t in the text</span><span class="tag">Opposite: the text says the reverse</span><span class="tag">Too narrow / too strong: only part of the idea</span></div>
      </div>`,
    notes: `
      <p class="when">1:35–1:48 · 13 min</p>
      <p class="small"><b>Sharing your screen (Google Meet):</b> the whole task does not fit on a shared screen. Click <b>Show everything on one screen</b> to put the text and all the questions in one full-screen view (Esc closes it), choose the answers there (the timer is shown too), then close it and click <b>Check answer</b> on the slide.</p>
      <ul>
        <li><b>1:35–1:37</b> Questions first: question owners S1 → Q1–2, S2 → Q3, S3 → Q4, S4 → Q5, S5 → Q6. Each predicts aloud: “Where in the text? What kind of question: detail, main idea, attitude, reference?”</li>
        <li><b>1:37–1:42</b> Start the 5-minute timer. Everyone reads and answers all six (skim first, then scan for each answer). Questions follow the text order.</li>
        <li><b>1:42</b> Waterfall all six letters in one message (“B B B B C B”) + confidence thumbs.</li>
        <li><b>1:42–1:48</b> Question owners explain first, with the key sentence; anyone may challenge; then click Check. For each wrong option, name the trap.</li>
      </ul>
      <h4>Expect</h4>
      <ul>
        <li>Q1 splits A/B: “Does the text mention the past?”</li>
        <li>Q4 splits B/D: “Is the writer giving career advice, or using an image?”</li>
      </ul>
      <p class="small">Q1, Q2, Q3 = B2 detail and paraphrase. Q4 = main idea. Q5, Q6 = C1 attitude and reference.</p>`
  },

  /* ---------------- 18 ---------------- */
  {
    section: 'wrap', start: 108, dur: 5, title: 'Tips for B2 and C1',
    body: () => `
      <h1>Tips to reach <em>your</em> level</h1>
      <p class="lead">Star the ONE tip you’ll use in your next practice test. Copy it into the chat.</p>
      <div class="grid-2">
        <div>
          <h3 style="margin-top:0"><span class="tag b2">B2 · 160+</span> Secure your B2</h3>
          <div class="tips">${[
            'Read the question before the text, every time',
            'Skim first, then scan: never start by reading every word',
            'Before looking at options, decide what kind of word fits the gap',
            'Learn words in families: decide, decision, decisive, decisively',
            'Never choose an option just because it copies words from the text',
            'Never leave a question blank, and don’t get stuck: you can’t go back'
          ].map((t, i) => `<button class="tip" data-tip="b${i}">${ic('star')}${ic('star', 'fill')}<span>${t}</span></button>`).join('')}</div>
        </div>
        <div>
          <h3 style="margin-top:0"><span class="tag c1">C1 · 180+</span> Reach C1</h3>
          <div class="tips">${[
            'Read for attitude: hedges, irony, “not entirely”, “to some extent”',
            'Track reference words: this, those, which, such',
            'Collect collocations and fixed phrases: strike a balance, show no sign of',
            'Revise advanced grammar: inversion, conditionals, participle clauses',
            'Treat hard questions as good news: the test is moving you up',
            'Read long, unfamiliar texts every week: science, economics, opinion columns'
          ].map((t, i) => `<button class="tip" data-tip="c${i}">${ic('star')}${ic('star', 'fill')}<span>${t}</span></button>`).join('')}</div>
        </div>
      </div>`,
    mount: root => {
      const picked = Store.get('tips', {});
      $$('.tip', root).forEach(t => {
        t.classList.toggle('picked', !!picked[t.dataset.tip]);
        t.addEventListener('click', () => {
          picked[t.dataset.tip] = !picked[t.dataset.tip];
          Store.set('tips', picked);
          t.classList.toggle('picked', picked[t.dataset.tip]);
        });
      });
    },
    notes: `
      <p class="when">1:48–1:53 · 5 min</p>
      <ul>
        <li>Waterfall: “Copy the ONE tip you will use.” Read all 5 aloud and star them.</li>
        <li>Link to the weakest skills from slide 7: “S2, you chose word form. Which tip helps you most?”</li>
      </ul>`
  },

  /* ---------------- 19 ---------------- */
  {
    section: 'wrap', start: 113, dur: 7, title: 'Exit ticket & homework',
    body: () => `
      <h1>Exit ticket & <em>homework</em></h1>
      <div class="grid-2">
        <div class="card" style="display:grid;gap:14px">
          <h4>${ic('target')} 1 · Today’s objectives</h4>
          <ul class="check-list">${OBJECTIVES.map(([icon, t]) => `<li><label><span>${ic(icon)}</span><span>${t}</span></label></li>`).join('')}</ul>
          <h4>${ic('smiley')} 2 · How confident do you feel now?</h4>
          <div class="conf emoji">${[[1, '😟', 'Not yet'], [2, '🙂', 'Almost'], [3, '🤩', 'I’ve got it!']].map(([n, e, t]) => `<button data-conf="${n}" title="${t}"><span>${e}</span><small>${t}</small></button>`).join('')}</div>
          <div class="row"><button class="btn ghost" data-conf-reset>${ic('arrow-counter-clockwise')} Reset</button></div>
        </div>
        <div class="card" style="display:grid;gap:12px;align-content:start">
          <h4>${ic('house-line')} Homework: two free reading tasks</h4>
          <p>Use today’s routine on a real text: predict from the title, skim for 60 seconds, scan for each answer and name the trap in every wrong option (word match, not stated, opposite or too narrow).</p>
          <ul class="check-list">
            <li><label><input type="checkbox" data-hw="a"><span><b>Practice online:</b> <a href="https://learnenglish.britishcouncil.org/free-resources/reading" target="_blank" rel="noopener">British Council LearnEnglish: Reading</a>. Choose B2 or C1 and do one lesson with its two tasks.</span></label></li>
            <li><label><input type="checkbox" data-hw="b"><span><b>Practice online:</b> <a href="https://www.cambridgeenglish.org/learning-english/activities-for-learners/" target="_blank" rel="noopener">Cambridge English: Activities for learners</a>. Choose a reading activity at B2 or C1 level.</span></label></li>
          </ul>
        </div>
      </div>
      <div class="card" style="border:3px dashed var(--accent);text-align:center;display:grid;gap:10px;justify-items:center;padding:26px 24px">
        <h4 style="justify-content:center;font-size:clamp(20px,2.4vw,28px)">${ic('chat-teardrop-text')} Class feedback</h4>
        <p style="margin:0;font-size:17px">Your opinion helps us improve. It takes one minute!</p>
        <a class="btn" href="${FEEDBACK_URL}" target="_blank" rel="noopener">${ic('arrow-square-out')} Give your feedback</a>
      </div>
      <div class="card tint" style="text-align:center;padding:44px 32px">
        <div class="icon-badge" style="margin:0 auto 18px;width:84px;height:84px;font-size:44px;border-radius:24px">${ic('book-open-text')}</div>
        <p style="font-size:clamp(22px,2.6vw,30px);font-weight:700;color:var(--ink);margin-bottom:10px">Thank you for participating in this class!</p>
        <h4 style="justify-content:center;font-size:clamp(24px,3vw,36px);font-weight:800">Great reading today. See you at 180!</h4>
      </div>`,
    mount: root => {
      const conf = Store.get('conf', 0);
      $$('[data-conf]', root).forEach(b => {
        b.classList.toggle('on', +b.dataset.conf === conf);
        b.addEventListener('click', () => {
          Store.set('conf', +b.dataset.conf);
          $$('[data-conf]', root).forEach(x => x.classList.toggle('on', x === b));
          if (+b.dataset.conf === 3) confetti(60);
        });
      });
      const confReset = $('[data-conf-reset]', root);
      if (confReset) confReset.addEventListener('click', () => {
        Store.set('conf', 0);
        $$('[data-conf]', root).forEach(x => x.classList.remove('on'));
      });
      $$('[data-hw]', root).forEach(c => {
        c.checked = Store.get('hw:' + c.dataset.hw, false);
        c.addEventListener('change', () => Store.set('hw:' + c.dataset.hw, c.checked));
      });
    },
    notes: `
      <p class="when">1:53–2:00 · 7 min</p>
      <ul>
        <li><b>1 · Objectives:</b> three students read one each. “Did we do this today?”</li>
        <li><b>2 · Confidence:</b> students send 😟, 🙂 or 🤩 in the chat; click the most common. Ask one 😟 student: “Which task still feels difficult?”</li>
        <li><b>Class feedback:</b> share the feedback link (the button opens the form) and give students one minute to answer.</li>
        <li>Explain the homework in 60 seconds and send the two links in the chat. Next class: start by sharing one trap each student found.</li>
      </ul>
      <h4>Materials</h4>
      <ul><li>The two homework websites and the class feedback link.</li></ul>`
  }
];
