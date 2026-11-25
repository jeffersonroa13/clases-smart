'use strict';

/* ============================================================
   Audio: one short clip at the end of the presentation (synthetic voices;
   drop audio/JI.mp3 next to index.html to use a recording)
   ============================================================ */
const CLIPS = {
  JI: {
    title: 'A job interview', level: 'C1', length: '50 s', rate: .95,
    lines: [
      { s: 'Interviewer', v: 'f', t: 'Thanks for coming in, Daniel. Let’s start with this: how do you [[key|deal with]] pressure?' },
      { s: 'Daniel', v: 'm2', t: 'Honestly, I [[key|take on]] a lot, but I never [[key|put off]] difficult tasks. When a deadline is close, I [[key|sort it out]] step by step.' },
      { s: 'Interviewer', v: 'f', t: 'And how do you [[key|get on with]] your colleagues?' },
      { s: 'Daniel', v: 'm2', t: 'Very well. I [[key|look up to]] my current manager, and I never [[key|let down]] my team. I always [[key|hand in]] my work on time.' },
      { s: 'Interviewer', v: 'f', t: 'Why are you leaving your current job?' },
      { s: 'Daniel', v: 'm2', t: 'The company is [[key|laying off]] workers, and I don’t want to [[key|put up with]] the uncertainty. I’d like to [[key|take on]] bigger challenges.' },
      { s: 'Interviewer', v: 'f', t: 'In your opinion, why do so many people [[key|burn out]]?' },
      { s: 'Daniel', v: 'm2', t: 'In my opinion, they say yes to everything. If you want to [[key|keep up with]] the job, you have to learn to say no.' }
    ]
  }
};

/* ============================================================
   Slides
   section: warm | pres | prac | prod
   start / dur in minutes from lesson start
   ============================================================ */
const SECTIONS = {
  warm: { name: 'Warm-up', color: '#B60025', icon: 'fire' },
  pres: { name: 'Presentation', color: '#65006E', icon: 'magnifying-glass' },
  prac: { name: 'Practice', color: '#88004C', icon: 'pencil-simple-line' },
  prod: { name: 'Production', color: '#FF4643', icon: 'chats-teardrop' }
};

// Palette: Red #ff0000 · Coral #ff4643 · Crimson #b60025 · Plum #88004c · Purple #65006e · Violet #64009d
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
  '--blob-2': '#FF4643',
  '--title-font': '"Fredoka", "Nunito", system-ui, sans-serif',
  '--title-weight': '600'
};

// Dark colours keep white text. Light Coral (production) and Light Bronze need dark text.
// Darker shades of each section colour are used for outlines and text on white.
(() => {
  const L = 'body.smart[data-lesson="advanced_week_one_point_one"]';
  const dark = { warm: '#8A001B', pres: '#4E0055', prac: '#6A003B', prod: '#B60025' };
  const css = Object.entries(dark).map(([k, v]) => `${L}[data-section="${k}"] { --accent-dark: ${v}; }`).join('\n') + `
${L}[data-section="prod"] .btn:not(.ghost):not(.line), ${L}[data-section="prod"] .tool:not(.ghost), ${L}[data-section="prod"] .nav-btn.primary,
${L}[data-section="prod"] .kicker-chip, ${L}[data-section="prod"] .notes-body .when, ${L}[data-section="prod"] .prow.top .num,
${L}[data-section="prod"] .steps li.done::before, ${L}[data-section="prod"] .mcard.sel .tagnum, ${L}[data-section="prod"] .progress button.current > span,
${L}[data-section="prod"] .tile-head .tile-n { color: var(--ink); text-shadow: none; }
${L} .flip-front { background: #F9D9DF; border-color: #FF4643; border-bottom-color: #D93A38; }
${L} .flip-back, ${L} .flip-back.ok { background: #EBD9F0; border-color: #88004C; border-bottom-color: #6A003B; }
${L} .flip-back b, ${L} .flip-back.ok b { color: #65006E; }
${L} .riddles .flip, ${L} .riddles .flip-in { min-height: 150px; }
${L} .riddles .flip-front { font-size: clamp(14px, 1.15vw, 16px); font-weight: 700; }
${L} .pv { border-radius: 6px; transition: background .2s, color .2s; }
${L} .show-pv .pv { padding: 1px 5px; background: #F8C9D2; border-bottom: 3px solid #FF4643; cursor: pointer; font-weight: 800; }
${L} .show-pv .pv:hover { background: #FF4643; }
${L} .show-pv .pv.on { background: #65006E; color: #fff; border-bottom-color: #65006E; }
${L} .pv-pass { font-size: clamp(17px, 1.5vw, 20px); line-height: 2; }
${L} .pv-tag { display: inline-block; border-radius: 999px; padding: 2px 12px; font-size: 13px; font-weight: 800; margin-right: 6px; }
${L} .pv-tag.t { background: #EBD9F0; color: #6A003B; }
${L} .pv-tag.s { background: #F9D9DF; color: #8A001B; }
${L} .pv-tag.i { background: #EBD9F0; color: #4E0055; }
${L} .pv-tag.n { background: #F8C9D2; color: #8A001B; }
${L} .scoreboard b { color: #fff; }
${L}[data-section="prod"] .scoreboard b { color: var(--ink); }
${L} .srt-bank { display: flex; flex-wrap: wrap; gap: 10px; justify-content: center; min-height: 52px; }
${L} .srt-chip { border: 2px solid var(--line-strong); background: #F9D9DF; color: var(--ink); border-radius: 999px; padding: 8px 18px; font: inherit; font-weight: 800; font-size: 16px; cursor: pointer; box-shadow: 0 3px 0 #D93A38; transition: transform .15s; }
${L} .srt-chip:hover { transform: translateY(-2px); }
${L} .srt-chip.sel { background: #65006E; color: #fff; border-color: #65006E; box-shadow: 0 3px 0 #4E0055; transform: translateY(-2px); }
${L} .srt-chip.bad { background: #F8C9D2; border-color: #FF4643; }
${L} .srt-chip.ok { box-shadow: none; cursor: default; font-size: 15px; padding: 6px 14px; }
${L} .srt-zones { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; }
${L} .srt-zone { border: 2px dashed var(--line-strong); border-radius: 18px; padding: 14px; background: var(--surface-2); cursor: pointer; display: grid; gap: 4px; align-content: start; min-height: 190px; }
${L} .srt-zone:hover { border-color: var(--accent-dark); }
${L} .srt-zone h4 { margin: 0; color: var(--accent-dark); }
${L} .srt-drop { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 8px; }
@media (max-width: 1000px) { ${L} .srt-zones { grid-template-columns: 1fr; } }
`;
  const st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);
})();

// Top-bar rotation button (hidden in this lesson: the wheel of names picks students).
const EXPLAINER_LABEL = 'Student';
const EXPLAINER_ICON = 'student';

const hl = w => `<span class="mk mk-key">${w}</span>`;


const OBJECTIVES = [
  ['chats-circle', 'Express your own opinions about work using phrasal verbs']
];

/* Row of cartoon faces. names = CAST keys; labels = show the names. */
const faceRow = (names, size = 84, labels = true) => `<div class="face-row pop" style="--size:${size}px">${names.map((n, k) => `<div class="face" style="--k:${k}">${face(n)}${labels ? CAST[n].label : ''}</div>`).join('')}</div>`;

const resetBtn = (id, label = 'Reset answers') => `<div class="row"><button class="btn ghost" data-reset-choices="${id}">${ic('arrow-counter-clockwise')} ${label}</button></div>`;
const cueRow = (cue, model) => `<div class="prompt"><span class="cue">${cue}</span>${reveal('Model', `<p class="model">${model}</p>`, 'btn ghost')}</div>`;


const bindFlips = root => $$('[data-flip]', root).forEach(b => b.addEventListener('click', () => b.classList.toggle('flipped')));


/* Slide 2: "What's the word?" Students read the definition and say the work word; click the card to check. */
const RIDDLES = [
  ['The amount of work you have to do.', 'workload'],
  ['The time or date by which you must finish something.', 'deadline'],
  ['A person you work with.', 'colleague'],
  ['A move to a better, higher position at work.', 'promotion'],
  ['Extreme tiredness from working too hard for too long.', 'burnout'],
  ['Extra benefits besides your salary: a gym, free lunch, a car…', 'perks'],
  ['A person who works for themselves, not for one company.', 'freelancer'],
  ['Time you work after your normal hours.', 'overtime'],
  ['A meeting where your manager evaluates how you work.', 'performance review'],
  ['An experienced person who guides a younger worker.', 'mentor'],
  ['Working from home, not from the office.', 'remote work'],
  ['A good balance between your job and your personal life.', 'work-life balance']
];
const riddleGame = () => `<div class="flip-grid riddles">${RIDDLES.map(([d, w], i) => `
  <button class="flip" data-flip style="--k:${i}">
    <span class="flip-in">
      <span class="flip-front">${d}</span>
      <span class="flip-back ok"><b>${w}</b></span>
    </span>
  </button>`).join('')}</div>`;

/* Slide 4: Laura's blog. Click a phrasal verb to see its meaning and type. */
const PV = {
  takeon: ['take on', 'to accept work or a responsibility', ['t', 'transitive'], ['s', 'separable'], 'She took on the project. / She took it on.'],
  dealwith: ['deal with', 'to handle a person, a problem or a task', ['t', 'transitive'], ['i', 'inseparable'], 'He deals with clients. / He deals with them.'],
  turndown: ['turn down', 'to refuse an offer or request', ['t', 'transitive'], ['s', 'separable'], 'I turned down the offer. / I turned it down.'],
  handin: ['hand in', 'to give a document or work to someone', ['t', 'transitive'], ['s', 'separable'], 'She handed in the report. / She handed it in.'],
  putoff: ['put off', 'to postpone: to do something later', ['t', 'transitive'], ['s', 'separable'], 'We put off the meeting. / We put it off.'],
  geton: ['get on with', 'to have a good relationship with someone', ['t', 'transitive'], ['i', 'inseparable · three-part'], 'I get on with my boss.'],
  lookup: ['look up to', 'to admire and respect someone', ['t', 'transitive'], ['i', 'inseparable · three-part'], 'We look up to our mentor.'],
  burnout: ['burn out', 'to become very tired after working too hard', ['n', 'intransitive'], ['n', 'no object'], 'He burned out last year.'],
  stepdown: ['step down', 'to leave an important job or position', ['n', 'intransitive'], ['n', 'no object'], 'The CEO stepped down.'],
  comeup: ['come up with', 'to think of an idea or a plan', ['t', 'transitive'], ['i', 'inseparable · three-part'], 'She came up with a great slogan.'],
  showup: ['show up', 'to arrive', ['n', 'intransitive'], ['n', 'no object'], 'He never shows up on time.']
};
const pv = (k, text) => `<span class="pv" data-pv="${k}">${text}</span>`;

/* Slide 5: has an object or not? */
/* Slide 8: sorting game. [verb, group] */
const SORT_ZONES = [
  ['s', 'Separable', 'Takes an object. A pronoun goes in the middle.', 'turn it down'],
  ['i', 'Inseparable', 'Takes an object. Never separate it.', 'deal with it'],
  ['n', 'No object (intransitive)', 'Nothing comes after it.', 'She burned out.']
];
const SORT_ITEMS = [
  ['hand in', 's'], ['put off', 's'], ['turn down', 's'], ['lay off', 's'],
  ['deal with', 'i'], ['look up to', 'i'], ['put up with', 'i'], ['run into', 'i'],
  ['burn out', 'n'], ['step down', 'n'], ['show up', 'n'], ['break down', 'n']
];

/* Slide 10: interview questions and jobs to spin. */
const JOBS = ['a marketing manager', 'a nurse', 'a software developer', 'a teacher', 'a chef', 'a pilot', 'a journalist', 'a project manager'];
const QUESTIONS = [
  'How do you deal with pressure?',
  'How do you get on with difficult colleagues?',
  'Is it better to take on more work or to turn it down? Why?',
  'Who do you look up to at work, and why?',
  'What can’t you put up with at work?',
  'In your opinion, why do people burn out?',
  'How do you keep up with changes in your field?',
  'What do you do when you run into a big problem?'
];

/* Slide 11: vote on the objective. */
const VOTES = [['😟', 'Not yet'], ['🙂', 'Almost'], ['🤩', 'I’ve got it!']];

const SLIDES = [
  /* ---------------- 1 ---------------- */
  {
    section: 'warm', start: 0, dur: 2, title: 'Welcome to SMART ONLINE',
    body: () => `
      <div class="so-hero">
        <img class="so-hero-logo" src="../shared/img/smart-online-logo.png" alt="SMART ONLINE">
        <h1>Welcome to SMART ONLINE!</h1>
        <div class="so-class"><span>Advanced · Week 1.1</span><span class="topic">The world we work in</span></div>
        <div style="margin-top:18px">${faceRow(['laura', 'omar', 'sofia', 'luis', 'amira', 'alex'], 78, false)}</div>
      </div>
      <h3 style="margin:6px 0 0">${ic('target')} Today’s objective</h3>
      <div style="max-width:560px;width:100%;margin:0 auto">
        ${OBJECTIVES.map(([icon, t]) => `<div class="card center objective-one"><div class="icon-badge" style="margin:0 auto 14px">${ic(icon)}</div><p>${t}</p></div>`).join('')}
      </div>
      <div class="card">
        <h4>${ic('users-three')} Our class today</h4>
        <p style="margin-bottom:12px">Type the names. The wheel of names (top bar) and the spinners use them.</p>
        <div class="roster">${Array.from({ length: 10 }, (_, i) => `<label>S${i + 1}<input data-roster="${i}" placeholder="Name"></label>`).join('')}</div>
      </div>`,
    mount: root => {
      $$('[data-roster]', root).forEach(inp => {
        inp.value = App.roster[+inp.dataset.roster] || '';
        inp.addEventListener('input', () => { App.roster[+inp.dataset.roster] = inp.value.trim(); App.saveRoster(); });
      });
    },
    notes: `
      <p class="when">0:00–0:02 · 2 min</p>
      <ul>
        <li>Welcome students to SMART ONLINE. Type the names in the roster, open the wheel (<kbd>R</kbd>) and click “Class list” to load them.</li>
        <li>Spin the wheel: one student reads today’s objective aloud.</li>
        <li>Hook: “Name one thing you can’t put up with at work.” Take two quick answers. Don’t explain the grammar: they will discover it.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Quick, natural answers: noise, long meetings, a rude boss, working overtime. Cameras on, “Hello!” in the chat.</li></ul>
      <h4>Materials</h4>
      <ul><li>None. Students only need the video call and the chat.</li></ul>`
  },

  /* ---------------- 2 ---------------- */
  {
    section: 'warm', start: 2, dur: 4, title: 'What’s the word? Work vocabulary',
    body: () => `
      <h1>What’s the <em>word?</em></h1>
      <p class="lead big"><b>Read the definition and say the work word.</b> Then click the card to check.</p>
      ${riddleGame()}
      <div class="grid-2" style="align-items:start">
        ${picker('riddles', { label: 'Who guesses?' })}
        <div class="card">
          <h4>${ic('trophy')} How many did you know?</h4>
          <p class="small" style="margin-bottom:10px">Type any new words you learned in the chat, then add them here.</p>
          ${chips('newwords', 'e.g. workload, perks')}
        </div>
      </div>`,
    mount: bindFlips,
    notes: `
      <p class="when">0:02–0:06 · 4 min · warm-up: work vocabulary, no grammar</p>
      <ul>
        <li>Spin the wheel: the student reads the definition aloud and says the word. The class helps if needed. Click the card to check.</li>
        <li>Make it a race: read a definition and the first student to type the word in the chat wins a point.</li>
        <li>After each word, ask one quick question: “Is your <i>workload</i> heavy? Do you have a <i>deadline</i> this week?” Listen for phrasal verbs students already use: you will use them on slide 3.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>workload · deadline · colleague · promotion · burnout · perks · freelancer · overtime · performance review (appraisal) · mentor · remote work · work-life balance.</li></ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 3 ---------------- */
  {
    section: 'warm', start: 6, dur: 3, title: 'What matters most at work?',
    body: () => `
      <h1>What matters <em>most</em> at work?</h1>
      <p class="lead big"><b>Vote for the most important thing in a job.</b> Then give your opinion.</p>
      <div class="grid-2" style="align-items:start">
        <div class="card">
          <h4>${ic('chart-bar')} The most important thing is…</h4>
          ${poll('matters', ['A high salary 💰', 'Flexibility and remote work 🏠', 'Great colleagues 🤝', 'A career with promotion 📈', 'A job with purpose 🌍'])}
        </div>
        <div class="card">
          <h4>${ic('chat-circle-dots')} In my opinion…</h4>
          <p class="small" style="margin-bottom:10px">Type your opinion in the chat first, then add the best ones here.</p>
          ${chips('opinions', 'e.g. In my opinion, flexibility matters more than salary.')}
        </div>
      </div>
      <p class="lead">${ic('lightbulb')} Listen to your classmates. Which verbs do they use with <b>on, up, out, off, down</b>?</p>`,
    notes: `
      <p class="when">0:06–0:09 · 3 min · activate opinions about work</p>
      <ul>
        <li><b>Poll:</b> students show 1–5 fingers at the same time; click + for each vote. Ask: “Why did you choose that?”</li>
        <li><b>Chat waterfall (<kbd>W</kbd>):</b> everyone types “In my opinion, … matters most because…” and sends together.</li>
        <li>Write on a side list any phrasal verbs you hear (“I put up with…”, “I get on with…”, “I take on too much”). You will come back to them on slide 5.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Any reasoned opinion: “In my opinion, great colleagues matter most because you spend 8 hours a day with them.”</li></ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 4 ---------------- */
  {
    section: 'pres', start: 9, dur: 5, title: 'Read: Laura’s first year at work',
    body: () => `
      <h1>Laura’s <em>first year</em></h1>
      <p class="lead big"><b>Read Laura’s blog post and find the phrasal verbs.</b> Then click the button to highlight them and click each one to see what it means.</p>
      <div class="grid-2" style="align-items:start">
        <div class="card">
          <div style="display:flex;gap:12px;align-items:center;margin-bottom:12px"><div style="width:56px">${face('laura')}</div><h4 style="margin:0">My first year in marketing · by Laura</h4></div>
          <div class="row" style="margin-bottom:10px"><button class="btn line" id="pv-toggle">${ic('highlighter-circle')} Highlight phrasal verbs</button></div>
          <div id="pv-text"><p class="pv-pass">When I joined the marketing team a year ago, I ${pv('takeon', 'took on')} far too much. My manager asked me to ${pv('dealwith', 'deal with')} our biggest clients, and I never ${pv('turndown', 'turned anything down')}. I ${pv('handin', 'handed in')} every report on time, but I ${pv('putoff', 'put off')} my own training again and again.</p>
          <p class="pv-pass">Luckily, I ${pv('geton', 'get on with')} my colleagues, and I really ${pv('lookup', 'look up to')} my team leader, Omar. When I almost ${pv('burnout', 'burned out')} in March, he said: “Don’t take on more than you can handle.” Last week, Omar ${pv('stepdown', 'stepped down')} to start his own company, and now I have to ${pv('comeup', 'come up with')} the new ideas. At least nobody ${pv('showup', 'shows up')} late any more… I’ve learned to say no!</p></div>
        </div>
        <div style="display:grid;gap:14px">
          <div class="card tint" id="pv-box"><h4>${ic('hand-pointing')} Click a phrasal verb</h4><p class="small">Its meaning, its type and an example will appear here.</p></div>
          <div class="card">
            <h4>${ic('chat-circle-dots')} Your opinion</h4>
            <p class="small" style="margin-bottom:10px">Do you <b>take on</b> too much at work or study? Do you agree with Omar’s advice? Type your answer, then add the best ones.</p>
            ${chips('laura', 'e.g. I agree. I took on too much last year.')}
          </div>
        </div>
      </div>`,
    mount: root => {
      const box = $('#pv-box', root), text = $('#pv-text', root), tog = $('#pv-toggle', root);
      tog.addEventListener('click', () => {
        const on = text.classList.toggle('show-pv');
        tog.innerHTML = `${ic(on ? 'eye-slash' : 'highlighter-circle')} ${on ? 'Hide' : 'Highlight'} phrasal verbs`;
      });
      $$('[data-pv]', root).forEach(el => el.addEventListener('click', () => {
        if (!text.classList.contains('show-pv')) return;
        const [verb, meaning, t1, t2, ex] = PV[el.dataset.pv];
        $$('.pv.on', root).forEach(x => x.classList.remove('on'));
        el.classList.add('on');
        box.innerHTML = `<h4>${ic('lightbulb')} ${verb}</h4>
          <p style="margin:6px 0 10px"><b>${meaning}</b></p>
          <p><span class="pv-tag ${t1[0]}">${t1[1]}</span><span class="pv-tag ${t2[0]}">${t2[1]}</span></p>
          <p class="small" style="margin-top:10px"><i>${ex}</i></p>`;
      }));
    },
    notes: `
      <p class="when">0:09–0:14 · 5 min · reading for meaning (no audio)</p>
      <ul>
        <li><b>Before:</b> “Is it good to say yes to everything at work?” Two quick opinions.</li>
        <li><b>Read:</b> spin the wheel; a student reads each paragraph aloud. Others follow along.</li>
        <li><b>Find:</b> first, students read and say which phrasal verbs they can find. Then click <b>Highlight phrasal verbs</b> to check.</li>
        <li><b>Explore:</b> students say what they think each highlighted verb means <i>before</i> you click it. Click to check: the card shows the meaning, a type tag and an example. Don’t explain the tags yet: slides 5 and 6 do it.</li>
        <li><b>Opinion:</b> “Do you take on too much? Do you agree with Omar?” Students answer in the chat and read their best sentence aloud.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Meanings: take on = accept · deal with = handle · turn down = refuse · hand in = submit · put off = postpone · get on with = have a good relationship · look up to = admire · burn out = become exhausted · step down = leave a position · come up with = think of · show up = arrive.</li></ul>
      <h4>Materials</h4>
      <ul><li>None: the blog post is on screen.</li></ul>`
  },

  /* ---------------- 5 ---------------- */
  {
    section: 'pres', start: 14, dur: 5, title: 'Discover: transitive or intransitive?',
    body: () => `
      <h1>Does it need an <em>object?</em></h1>
      <div class="grid-2" style="align-items:start">
        <div class="card tint"><h4>${ic('target')} With an object</h4><p>Laura ${hl('took on')} <b>too much</b>.<br>She ${hl('handed in')} <b>the report</b>.<br>He ${hl('turned down')} <b>the offer</b>.<br>I ${hl('deal with')} <b>clients</b>.</p></div>
        <div class="card tint"><h4>${ic('prohibit')} Without an object</h4><p>Laura almost ${hl('burned out')}.<br>Omar ${hl('stepped down')}.<br>Nobody ${hl('shows up')} late.<br>The machine ${hl('broke down')}.</p></div>
      </div>
      <h3>Find the pattern. Does the phrasal verb take an object?</h3>
      ${choices('ti', [
        { t: 'The team <b>took on</b> a new project.', a: 'A', fb: 'The object is <b>a new project</b>: transitive.' },
        { t: 'Our sales <b>took off</b> in March.', a: 'B', fb: 'No object: <b>intransitive</b> (sales started to grow quickly).' },
        { t: 'She <b>handed in</b> her resignation.', a: 'A', fb: 'The object is <b>her resignation</b>: transitive.' },
        { t: 'The CEO <b>stepped down</b> yesterday.', a: 'B', fb: 'No object: intransitive.' },
        { t: 'We <b>called off</b> the meeting.', a: 'A', fb: 'The object is <b>the meeting</b>: transitive.' },
        { t: 'My laptop <b>broke down</b> before the deadline.', a: 'B', fb: 'No object: intransitive.' },
        { t: 'They <b>laid off</b> fifty workers.', a: 'A', fb: 'The object is <b>fifty workers</b>: transitive.' },
        { t: 'Our manager never <b>shows up</b> on time.', a: 'B', fb: 'No object: intransitive.' }
      ], ['Takes an object', 'No object'])}
      ${resetBtn('ti', 'Reset')}
      ${reveal('Show what we discovered', `<div class="card tint discovery">
        <h4>${ic('lightbulb')} What we discovered: transitive and intransitive</h4>
        <div class="table-wrap"><table>
          <tr><th>Type</th><th>Rule</th><th>Examples</th></tr>
          <tr><td><b>Transitive</b></td><td>Takes an <b>object</b> (a person or thing that receives the action).</td><td><i>take on <b>a project</b> · hand in <b>a report</b> · deal with <b>a client</b></i></td></tr>
          <tr><td><b>Intransitive</b></td><td>Has <b>no object</b>. The sentence is complete without one.</td><td><i>burn out · step down · show up · take off · break down</i></td></tr>
        </table></div>
        <p class="note">An intransitive phrasal verb is <b>never</b> followed by an object: <s>She burned out her team</s> (= wrong). Some verbs can be both: <i>The plane took off</i> (intransitive) · <i>She took off her coat</i> (transitive).</p>
      </div>`)}`,
    notes: `
      <p class="when">0:14–0:19 · 5 min · inductive: transitive and intransitive phrasal verbs</p>
      <ul>
        <li>Choral reading of both cards. Ask: “What do the bold words have in common? (they receive the action) What is different in the second card?” (nothing after the verb).</li>
        <li><b>Find the pattern:</b> spin the wheel; the student says the sentence, finds the object or says “no object”, then clicks. Use the phrasal verbs you wrote down on slide 3 as extra examples.</li>
        <li>Before the reveal, ask: “Can you say <i>Omar stepped down the company</i>? Why not?”</li>
        <li>Reveal the table. Drill: say a phrasal verb and students answer “transitive” or “intransitive”.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Object, no object, object, no object, object, no object, object, no object. Typical errors from Spanish: “She burned out her team”, “He stepped down his job”.</li></ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 6 ---------------- */
  {
    section: 'pres', start: 19, dur: 6, title: 'Discover: separable or inseparable?',
    body: () => `
      <h1>Where does the <em>object</em> go?</h1>
      <div class="grid-2" style="align-items:start">
        <div class="card tint"><h4>${ic('arrows-split')} Can move</h4><p>She ${hl('turned down')} the offer.<br>She ${hl('turned')} the offer ${hl('down')}.<br>She ${hl('turned')} it ${hl('down')}.<br><s>She turned down it.</s></p></div>
        <div class="card tint"><h4>${ic('lock-simple')} Can’t move</h4><p>I ${hl('deal with')} clients.<br>I ${hl('deal with')} them.<br><s>I deal clients with.</s><br><s>I deal them with.</s></p></div>
      </div>
      <h3>Find the pattern. Is the sentence correct?</h3>
      ${choices('sep', [
        { t: 'She turned the offer down.', a: 'A', fb: 'Correct: a <b>noun</b> can go in the middle or after.' },
        { t: 'She turned down it.', a: 'B', fb: 'Wrong → She turned <b>it</b> down. A <b>pronoun</b> must go in the middle.' },
        { t: 'I deal with them every day.', a: 'A', fb: 'Correct: <b>deal with</b> never separates.' },
        { t: 'I deal them with every day.', a: 'B', fb: 'Wrong → I deal <b>with them</b>. Inseparable.' },
        { t: 'He handed it in yesterday.', a: 'A', fb: 'Correct: pronoun in the middle.' },
        { t: 'They put off it until Monday.', a: 'B', fb: 'Wrong → They put <b>it</b> off.' },
        { t: 'We ran the problem into last week.', a: 'B', fb: 'Wrong → We <b>ran into</b> the problem. Inseparable.' },
        { t: 'She looks up to him.', a: 'A', fb: 'Correct: three-part verbs are inseparable.' }
      ], ['Correct', 'Wrong'])}
      ${resetBtn('sep', 'Reset')}
      ${reveal('Show what we discovered', `<div class="card tint discovery">
        <h4>${ic('lightbulb')} What we discovered: separable and inseparable</h4>
        <div class="table-wrap"><table>
          <tr><th>Type</th><th>Rule</th><th>Examples</th></tr>
          <tr><td><b>Separable</b> (transitive)</td><td>A <b>noun</b> can go in the middle or after. A <b>pronoun</b> must go in the middle.</td><td><i>take on a project · take a project on · take <b>it</b> on<br>hand in · put off · turn down · lay off · call off</i></td></tr>
          <tr><td><b>Inseparable</b> (transitive)</td><td>The verb and particle <b>never</b> separate. The object always goes after.</td><td><i>deal with it · look after them · run into a problem · go over the figures</i></td></tr>
          <tr><td><b>Three-part verbs</b></td><td>Verb + adverb + preposition: almost always <b>inseparable</b>.</td><td><i>look up to · put up with · get on with · come up with · keep up with</i></td></tr>
          <tr><td><b>Intransitive</b></td><td>No object, so nothing to separate.</td><td><i>burn out · step down · show up</i></td></tr>
        </table></div>
        <p class="note">Tip: a good dictionary shows them: <b>turn sth down</b> (separable) · <b>deal with sth</b> (inseparable). When in doubt with a pronoun: <b>separable → in the middle</b>.</p>
      </div>`)}`,
    notes: `
      <p class="when">0:19–0:25 · 6 min · inductive: separable and inseparable phrasal verbs</p>
      <ul>
        <li>Choral reading of both cards. Ask: “In the first card, what moves? What happens with <i>it</i>? In the second card, can anything move?”</li>
        <li><b>Find the pattern:</b> thumbs up / down at the same time. For wrong ones, the group fixes the sentence aloud.</li>
        <li>Before the reveal, ask: “Why is <i>turned down it</i> wrong but <i>turned the offer down</i> right?” (pronoun vs noun).</li>
        <li>Reveal the table. Drill: say “put off the meeting”; students say “put it off”. Then “deal with the problem”; students say “deal with it”.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>C, W, C, W, C, W, W, C. Typical errors from Spanish: “turned down it”, “put off it”, “deal them with”, “look up him to”.</li></ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 7 ---------------- */
  {
    section: 'pres', start: 25, dur: 4, title: 'Listen: a job interview',
    body: () => `
      <h1>The job <em>interview</em></h1>
      <p class="lead big"><b>Daniel is at a job interview.</b> Listen and complete the sentences with the phrasal verbs you hear.</p>
      ${player('JI')}
      ${gapfill('ji', [
        { t: 'The interviewer asks: “How do you ___ pressure?”', opts: ['deal with', 'put up with', 'show up'], a: 'deal with' },
        { t: 'Daniel says: “I never ___ difficult tasks.”', opts: ['put off', 'turn down', 'lay off'], a: 'put off' },
        { t: 'When a deadline is close, he ___ step by step.', opts: ['sorts it out', 'sorts out it', 'sorts on it'], a: 'sorts it out' },
        { t: 'The company is ___ workers.', opts: ['laying off', 'burning out', 'stepping down'], a: 'laying off' },
        { t: 'He doesn’t want to ___ the uncertainty.', opts: ['put up with', 'come up with', 'look up to'], a: 'put up with' }
      ], { buttons: true })}
      ${reveal('Show the script', `<div class="card tint"><p>${CLIPS.JI.lines.map(l => `<b>${l.s}:</b> ${l.t.replace(MARK_RE, '<span class="mk mk-key">$2</span>')}`).join('<br>')}</p></div>`, 'btn ghost')}`,
    notes: `
      <p class="when">0:25–0:29 · 4 min · listening: phrasal verbs in a job interview (model for the production)</p>
      <ul>
        <li><b>First listening:</b> gist. Ask: “Where is Daniel? What does the interviewer ask?” (a job interview; pressure, colleagues, why he is leaving, burnout).</li>
        <li><b>Second listening:</b> students complete the five sentences; spin the wheel for each answer and click the option.</li>
        <li>Show the script and ask: “Which are separable? Which are inseparable? Where did Daniel use a pronoun?” (sorts <i>it</i> out). Tell students: “Next, you will be the interviewer and the candidate.”</li>
        <li>The clip is short (about 50 seconds). If the voice doesn’t play, read the script aloud.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>deal with · put off · sorts it out · laying off · put up with. Gist: pressure, colleagues, leaving his job, burnout.</li></ul>
      <h4>Materials</h4>
      <ul><li>Audio plays in the browser (synthetic voices). Use headphones or share the computer sound in the video call.</li></ul>`
  },

  /* ---------------- 8 ---------------- */
  {
    section: 'prac', start: 29, dur: 5, title: 'Controlled practice: sort the phrasal verbs',
    body: () => `
      <h1>Sort the <em>phrasal verbs</em></h1>
      <p class="lead big"><b>Click a phrasal verb, then click the group where it belongs.</b> Is it separable, inseparable or does it have no object?</p>
      <div class="row"><span class="scoreboard">Sorted <b id="srt-score">0/${SORT_ITEMS.length}</b></span><button class="btn ghost" id="srt-reset">${ic('arrow-counter-clockwise')} Reset</button></div>
      <div class="card"><div class="srt-bank" id="srt-bank"></div></div>
      <div class="srt-zones">
        ${SORT_ZONES.map(([k, title, hint, eg]) => `<div class="srt-zone ${k}" data-zone="${k}">
          <h4>${title}</h4><p class="small">${hint}</p><p class="small"><i>${eg}</i></p>
          <div class="srt-drop" id="srt-${k}"></div>
        </div>`).join('')}
      </div>
      <div class="grid-2" style="align-items:start">
        ${picker('sort', { label: 'Who says a sentence?' })}
        <div class="card"><h4>${ic('chat-circle-dots')} Say it!</h4><p class="small">After you place a verb, say a sentence about work with it. If it takes an object, try it with a <b>noun</b> and with a <b>pronoun</b>: “She turned down the offer. She turned it down.”</p></div>
      </div>`,
    mount: root => {
      const bank = $('#srt-bank', root), score = $('#srt-score', root);
      let sel = null, done = 0;
      const build = () => {
        done = 0; sel = null; score.textContent = `0/${SORT_ITEMS.length}`;
        SORT_ZONES.forEach(([k]) => { $(`#srt-${k}`, root).innerHTML = ''; });
        bank.innerHTML = SORT_ITEMS.map((it, i) => [it, i]).sort(() => Math.random() - .5)
          .map(([it, i]) => `<button class="srt-chip" data-i="${i}">${it[0]}</button>`).join('');
        $$('.srt-chip', bank).forEach(c => c.addEventListener('click', () => {
          $$('.srt-chip.sel', bank).forEach(x => x.classList.remove('sel'));
          sel = sel === c ? null : c;
          if (sel) c.classList.add('sel');
        }));
      };
      $$('[data-zone]', root).forEach(z => z.addEventListener('click', () => {
        if (!sel) return;
        const item = SORT_ITEMS[+sel.dataset.i];
        if (item[1] === z.dataset.zone) {
          const chip = sel; sel = null;
          chip.classList.remove('sel');
          chip.disabled = true; chip.classList.add('ok', 'pv-tag', item[1]);
          $(`#srt-${z.dataset.zone}`, root).appendChild(chip);
          score.textContent = `${++done}/${SORT_ITEMS.length}`;
          if (done === SORT_ITEMS.length) confetti(40);
        } else {
          z.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-8px)' }, { transform: 'translateX(8px)' }, { transform: 'translateX(0)' }], { duration: 300 });
          sel.classList.add('bad'); const c = sel; setTimeout(() => c.classList.remove('bad'), 600);
        }
      }));
      $('#srt-reset', root).addEventListener('click', build);
      build();
    },
    notes: `
      <p class="when">0:29–0:34 · 5 min · controlled: classify phrasal verbs by type (sorting game)</p>
      <ul>
        <li><b>Model:</b> do one together: “<i>hand in</i>: does it take an object? Yes (a report). Can I say <i>hand it in</i>? Yes. So: separable.”</li>
        <li><b>Student turns:</b> spin the wheel; the student chooses a verb, says what type it is and why, then clicks the verb and the group. A wrong group shakes and the verb stays in the bank.</li>
        <li>After each correct answer, the student says a work sentence with the verb, using a noun and then a pronoun if it is transitive and separable.</li>
        <li>If there is time, click <b>Reset</b> and race: two teams, one minute.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Separable: hand in, put off, turn down, lay off. Inseparable: deal with, look up to, put up with, run into. No object: burn out, step down, show up, break down. Typical errors: “look up to” as separable, “burn out” with an object.</li></ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 9 ---------------- */
  {
    section: 'prac', start: 34, dur: 4, title: 'Semi-controlled practice: replace with a pronoun',
    body: () => `
      <h1>Say it with a <em>pronoun</em></h1>
      <p class="lead big"><b>Replace the object with a pronoun.</b> Be careful with the position! Click to see a model answer.</p>
      ${cueRow('She handed in the report.', 'She handed <b>it</b> in.')}
      ${cueRow('We put off the meeting.', 'We put <b>it</b> off.')}
      ${cueRow('He turned down the job offer.', 'He turned <b>it</b> down.')}
      ${cueRow('They laid off the new employees.', 'They laid <b>them</b> off.')}
      ${cueRow('I deal with difficult clients.', 'I deal with <b>them</b>.')}
      ${cueRow('She looks up to her mentor.', 'She looks up to <b>her</b>.')}
      ${cueRow('We came up with a great plan.', 'We came up with <b>it</b>.')}
      ${picker('cue', { label: 'Spin a student' })}`,
    notes: `
      <p class="when">0:34–0:38 · 4 min · semi-controlled: pronoun position</p>
      <ul>
        <li>Spin the wheel for a student for each sentence. They say the new sentence before you click the model.</li>
        <li>After each answer ask: “Separable or inseparable? Where does the pronoun go?”</li>
        <li>Speed round: say a phrasal verb with a noun; students answer with a pronoun in chorus.</li>
        <li>Note errors quietly for the exit ticket.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>The model answers on screen. Typical errors: “handed in it”, “put off it”, “laid off them” (correct is <i>laid them off</i>), “deal them with”.</li></ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 10 ---------------- */
  {
    section: 'prod', start: 38, dur: 9, title: 'Production: job interview role-play',
    body: () => `
      <h1>The job <em>interview</em></h1>
      <p class="lead big"><b>One student at a time is the candidate.</b> The teacher is the interviewer. Answer on your own, give your own opinion and use at least <b>two phrasal verbs</b>. Everyone else listens and ticks the challenge.</p>
      <div class="grid-2" style="align-items:start">
        <div style="display:grid;gap:14px">
          <div class="card">
            <h4>${ic('number-circle-one')} Choose the candidate, the job and the question</h4>
            <div class="grid-2" style="align-items:start">
              ${picker('job', { label: 'Spin a job', topics: JOBS })}
              ${picker('question', { label: 'Spin a candidate & question', topics: QUESTIONS })}
            </div>
          </div>
          ${timerDemo(90, '90 seconds per candidate', 'Question · Your answer · One follow-up from the class')}
          <div class="card">
            <h4>${ic('chat-circle-dots')} Useful language: your opinion</h4>
            <p class="small"><b>Giving an opinion:</b> In my opinion… · As far as I’m concerned… · I strongly believe that… · I’d argue that…<br><b>Agreeing / disagreeing:</b> I couldn’t agree more. · I see your point, but… · I’m not so sure.<br><b>Reasons:</b> The reason is that… · That’s why… · Otherwise…</p>
          </div>
          <div class="card">
            <h4>${ic('push-pin')} Best answers</h4>
            <p class="small" style="margin-bottom:10px">Add the best sentence you heard with a phrasal verb.</p>
            ${chips('interview', 'e.g. In my opinion, you should never take on more than you can handle.')}
          </div>
        </div>
        <div style="display:grid;gap:14px">
          <div class="card">
            <h4>${ic('briefcase')} Phrasal verb bank</h4>
            <p class="small" style="margin-bottom:10px"><span class="pv-tag s">separable</span> <span class="pv-tag i">inseparable</span> <span class="pv-tag n">no object</span></p>
            <p style="line-height:2.1">
              <span class="pv-tag s">take on</span> <span class="pv-tag s">put off</span> <span class="pv-tag s">turn down</span> <span class="pv-tag s">hand in</span> <span class="pv-tag s">lay off</span> <span class="pv-tag s">call off</span> <span class="pv-tag s">sort out</span> <span class="pv-tag s">set up</span> <span class="pv-tag s">let down</span><br>
              <span class="pv-tag i">deal with</span> <span class="pv-tag i">get on with</span> <span class="pv-tag i">look up to</span> <span class="pv-tag i">put up with</span> <span class="pv-tag i">come up with</span> <span class="pv-tag i">keep up with</span> <span class="pv-tag i">run into</span> <span class="pv-tag i">look after</span><br>
              <span class="pv-tag n">burn out</span> <span class="pv-tag n">step down</span> <span class="pv-tag n">show up</span> <span class="pv-tag n">take off</span> <span class="pv-tag n">break down</span> <span class="pv-tag n">carry on</span>
            </p>
          </div>
          <div class="card">
            <h4>${ic('trophy')} Class challenge: tick when you hear it</h4>
            ${tracker('interview', ['take on', 'put off', 'turn down', 'hand in', 'deal with', 'get on with', 'look up to', 'put up with', 'come up with', 'keep up with', 'burn out', 'step down', 'a pronoun in the middle (“take it on”)', 'an opinion phrase (“In my opinion…”)'])}
          </div>
        </div>
      </div>`,
    notes: `
      <p class="when">0:38–0:47 · 9 min · production: individual job interview with opinions and phrasal verbs</p>
      <ul>
        <li><b>Model (1 min):</b> you are the interviewer and answer one question yourself. “Who do you look up to at work? In my opinion, a good boss is someone who never puts you down…” Highlight the phrasal verbs and the opinion phrase.</li>
        <li><b>Interviews (6 min):</b> spin the wheel for a candidate, then <b>Spin a job</b> and <b>Spin a candidate &amp; question</b>. Start the 90-second timer. The candidate answers <b>alone</b>, giving an opinion with at least two phrasal verbs. You ask one follow-up (“Why do you think so?”). Everyone else listens, ticks the tracker and writes down the phrasal verbs they hear. Aim for 4–5 candidates; every student answers at least once.</li>
        <li><b>Class feedback (2 min):</b> after each answer, two students say which phrasal verbs they heard and whether they were separable or inseparable. Add the best sentence to the “Best answers” wall. If a candidate used a pronoun, praise it (“take it on”).</li>
        <li>Correct only the key language (position of pronouns, objects after intransitive verbs). Note errors quietly.</li>
        <li><b>Big groups or little time:</b> candidates can answer in the chat at the same time (waterfall <kbd>W</kbd>) with a different question each, then read one aloud.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>“In my opinion, I deal with pressure by making a list. I never put off difficult tasks, and if I run into a problem, I sort it out immediately.” “As far as I’m concerned, burning out happens when you take on too much.” Note errors quietly for slide 11.</li></ul>
      <h4>Materials</h4>
      <ul><li>None. Breakout rooms are optional.</li></ul>`
  },

  /* ---------------- 11 ---------------- */
  {
    section: 'prod', start: 47, dur: 3, title: 'Exit ticket & homework',
    body: () => `
      <h1>Exit ticket & <em>homework</em></h1>
      <div class="grid-2">
        <div class="card" style="display:grid;gap:14px">
          <h4>${ic('target')} Today’s objective: can you do it? Vote!</h4>
          ${OBJECTIVES.map(([icon, t], i) => `<div class="obj-vote" data-objvote="${i}">
            <p><span class="icon-badge">${ic(icon)}</span><span>${t}</span></p>
            <div class="obj-vote-btns">${VOTES.map(([e, label], k) => `<button data-v="${k}" title="Add a vote"><span>${e}</span><small>${label}</small><b>0</b><i class="obj-vote-bar"></i></button>`).join('')}</div>
          </div>`).join('')}
          <div class="row"><button class="btn ghost" data-act="votes-reset">${ic('arrow-counter-clockwise')} Reset votes</button><span class="small muted">Click a face to add one vote.</span></div>
        </div>
        <div class="card" style="display:grid;gap:12px;align-content:start">
          <h4>${ic('house-line')} Homework</h4>
          <ul class="check-list">
            <li><label><input type="checkbox" data-hw="a"><span><b>Practice online:</b> <a href="https://www.learnenglishfeelgood.com/phrasalverbs-separable1.html" target="_blank" rel="noopener">Learn English Feel Good: Separable or Inseparable Phrasal Verbs? Exercise 1</a>. Do the 10 questions and check your answers. Then write 3 sentences about your work using phrasal verbs from today.</span></label></li>
          </ul>
          <button class="btn" data-act="download">${ic('download-simple')} Download homework sheet</button>
        </div>
      </div>
      <div class="card tint" style="text-align:center;padding:44px 32px">
        <div style="margin-bottom:16px">${faceRow(['laura', 'omar', 'sofia', 'luis', 'amira', 'alex', 'mia', 'leo', 'ana', 'kenji'], 72, false)}</div>
        <p style="font-size:clamp(22px,2.6vw,30px);font-weight:800;color:var(--ink);margin-bottom:10px">Thank you for participating in this class!</p>
        <h4 style="justify-content:center;font-size:clamp(24px,3vw,36px);font-weight:900">Take it on, don’t put it off, and keep up the good work! See you at SMART ONLINE! 💼</h4>
      </div>`,
    mount: root => {
      // One vote row per objective: counts saved per lesson; the bars show the share of each answer.
      const votes = Store.get('objvotes', OBJECTIVES.map(() => [0, 0, 0]));
      const paint = () => $$('[data-objvote]', root).forEach(row => {
        const v = votes[+row.dataset.objvote], total = v.reduce((a, b) => a + b, 0);
        $$('[data-v]', row).forEach(b => {
          const n = v[+b.dataset.v];
          $('b', b).textContent = n;
          $('.obj-vote-bar', b).style.width = total ? `${Math.round(n / total * 100)}%` : '0';
        });
      });
      $$('[data-objvote]', root).forEach(row => $$('[data-v]', row).forEach(b => b.addEventListener('click', () => {
        votes[+row.dataset.objvote][+b.dataset.v]++;
        Store.set('objvotes', votes); paint();
        b.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.1)' }, { transform: 'scale(1)' }], { duration: 250 });
        if (+b.dataset.v === 2) confetti(25);
      })));
      $('[data-act=votes-reset]', root).addEventListener('click', () => { votes.forEach(v => v.fill(0)); Store.set('objvotes', votes); paint(); });
      paint();
      $$('[data-hw]', root).forEach(c => {
        c.checked = Store.get('hw:' + c.dataset.hw, false);
        c.addEventListener('change', () => Store.set('hw:' + c.dataset.hw, c.checked));
      });
      $('[data-act=download]', root).addEventListener('click', () => downloadText('Advanced-Week-1-1-Homework.txt', HOMEWORK_TEXT));
    },
    notes: `
      <p class="when">0:47–0:50 · 3 min</p>
      <ul>
        <li><b>Vote:</b> spin the wheel; a student reads the objective. Students send 😟, 🙂 or 🤩 in the chat (or show 1, 2 or 3 fingers). Click the face once for each vote; the bars show the class result. If many say “Not yet”, give one more example.</li>
        <li>Share 2–3 errors you noted on slides 8–10 (position of pronouns, objects after intransitive verbs) and let the class correct them.</li>
        <li>Show the website; send the downloaded sheet with the link after class.</li>
      </ul>
      <h4>Materials</h4>
      <ul><li>Homework sheet (download button) and the website.</li></ul>`
  }
];

const HOMEWORK_TEXT = `SMART ONLINE · ADVANCED · WEEK 1.1 · THE WORLD WE WORK IN · HOMEWORK

PRACTICE ONLINE (free)
   Learn English Feel Good - Separable or Inseparable Phrasal Verbs? Exercise 1
   https://www.learnenglishfeelgood.com/phrasalverbs-separable1.html
   Do the 10 questions and check your answers.
   Then write 3 sentences about your work using phrasal verbs from today.

Useful patterns
   Transitive:   takes an object            She took on a project. / He handed in the report.
   Intransitive: no object                  Omar stepped down. / Laura burned out.
   Separable:    noun in the middle or after; pronoun in the middle
                 She turned down the offer. / She turned the offer down. / She turned it down.
   Inseparable:  never separate             I deal with clients. / I deal with them.
   Three-part verbs (look up to, put up with, get on with, come up with, keep up with): inseparable.
   Opinions:     In my opinion... / As far as I'm concerned... / I strongly believe that... / I couldn't agree more.
`;
