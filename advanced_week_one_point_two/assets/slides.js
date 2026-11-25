'use strict';

/* ============================================================
   Audio: one short clip at the end of the presentation (synthetic voices;
   drop audio/WS.mp3 next to index.html to use a recording)
   ============================================================ */
const CLIPS = {
  WS: {
    title: 'My worst day at work', level: 'C1', length: '55 s', rate: .95,
    lines: [
      { s: 'Clara', v: 'f3', t: 'So, Ben, what’s the worst day you’ve ever had at work?' },
      { s: 'Ben', v: 'm2', t: 'Easily the day of my first big presentation. [[key|Being nervous]] about it, I [[key|forgot to charge]] my laptop.' },
      { s: 'Clara', v: 'f3', t: 'Oh no! What did you do?' },
      { s: 'Ben', v: 'm2', t: '[[key|Having arrived]] early, I [[key|tried plugging in]] every charger in the office, but none of them worked.' },
      { s: 'Clara', v: 'f3', t: 'Did you cancel?' },
      { s: 'Ben', v: 'm2', t: 'I considered [[key|cancelling]], but my boss insisted on [[key|starting]] on time. So I [[key|stopped to take]] a deep breath and [[key|decided to present]] without slides.' },
      { s: 'Clara', v: 'f3', t: 'And?' },
      { s: 'Ben', v: 'm2', t: 'It went well! I was [[key|used to speaking]] in public. I don’t [[key|regret doing]] it, and now I always [[key|remember to bring]] a charger.' }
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
  const L = 'body.smart[data-lesson="advanced_week_one_point_two"]';
  const dark = { warm: '#8A001B', pres: '#4E0055', prac: '#6A003B', prod: '#B60025' };
  const css = Object.entries(dark).map(([k, v]) => `${L}[data-section="${k}"] { --accent-dark: ${v}; }`).join('\n') + `
${L}[data-section="prod"] .btn:not(.ghost):not(.line), ${L}[data-section="prod"] .tool:not(.ghost), ${L}[data-section="prod"] .nav-btn.primary,
${L}[data-section="prod"] .kicker-chip, ${L}[data-section="prod"] .notes-body .when, ${L}[data-section="prod"] .prow.top .num,
${L}[data-section="prod"] .steps li.done::before, ${L}[data-section="prod"] .mcard.sel .tagnum, ${L}[data-section="prod"] .progress button.current > span,
${L}[data-section="prod"] .tile-head .tile-n { color: var(--ink); text-shadow: none; }
${L} .flip-front { background: #F9D9DF; border-color: #FF4643; border-bottom-color: #D93A38; }
${L} .flip-back, ${L} .flip-back.ok { background: #EBD9F0; border-color: #88004C; border-bottom-color: #6A003B; }
${L} .flip-back b, ${L} .flip-back.ok b { color: #65006E; }
${L} .pv-tag { display: inline-block; border-radius: 999px; padding: 2px 12px; font-size: 13px; font-weight: 800; margin-right: 6px; }
${L} .pv-tag.t { background: #EBD9F0; color: #6A003B; }
${L} .pv-tag.s { background: #F9D9DF; color: #8A001B; }
${L} .pv-tag.i { background: #EBD9F0; color: #4E0055; }
${L} .pv-tag.n { background: #F8C9D2; color: #8A001B; }
${L} .scoreboard b { color: #fff; }
${L}[data-section="prod"] .scoreboard b { color: var(--ink); }
${L} .dk-wrap { display: grid; gap: 12px; }
${L} .dk-dots { display: flex; gap: 8px; justify-content: center; }
${L} .dk-dots i { width: 38px; height: 8px; border-radius: 8px; background: #EBD3DB; }
${L} .dk-dots i.done { background: #88004C; }
${L} .dk-dots i.cur { background: #FF4643; }
${L} .dk-card { background: #EBD9F0; border-color: #88004C; display: grid; gap: 14px; padding: 26px 30px; }
${L} .dk-sentence { font-family: var(--title-font); font-size: clamp(22px, 2.6vw, 32px); font-weight: 600; line-height: 1.35; margin: 0; }
${L} .dk-types { gap: 10px; }
${L} .dk-types .btn.ok { background: #65006E; color: #fff; border-color: #65006E; }
${L} .dk-types .btn.bad { background: #F8C9D2; border-color: #FF4643; }
${L} .dk-fb { background: #fff; border-radius: 14px; padding: 12px 16px; border: 2px solid var(--line-strong); }
${L} .dk-fb.good { border-color: #65006E; }
${L} .dk-fb.no { border-color: #FF4643; }
${L} .dk-model { font-size: 20px; margin: 8px 0 0; color: #65006E; }
${L} .sw-stage { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 6fr); gap: 22px; align-items: center; }
${L} .sw-wheel { position: relative; width: min(100%, 420px); margin: 0 auto; aspect-ratio: 1; }
${L} .sw-wheel canvas { width: 100%; height: 100%; border-radius: 50%; box-shadow: 0 8px 0 #D9AFC0; }
${L} .sw-pointer { position: absolute; top: -10px; left: 50%; width: 0; height: 0; transform: translateX(-50%); border-left: 16px solid transparent; border-right: 16px solid transparent; border-top: 30px solid #2A0F2E; z-index: 2; }
${L} .sw-hub { position: absolute; left: 50%; top: 50%; width: 92px; height: 92px; transform: translate(-50%, -50%); border-radius: 50%; border: 4px solid #fff; background: #FF4643; color: var(--ink); font: inherit; font-weight: 800; display: grid; place-items: center; align-content: center; cursor: pointer; box-shadow: 0 4px 0 #D93A38; z-index: 2; }
${L} .sw-hub:hover { transform: translate(-50%, -50%) scale(1.06); }
${L} .sw-right { display: grid; gap: 14px; }
${L} .sw-card { min-height: 250px; display: grid; gap: 10px; align-content: center; background: #F9D9DF; border-color: #FF4643; }
${L} .sw-pic { height: 190px; background: #fff; }
${L} .sw-pic .pic-fb { font-size: 88px; }
${L} .sw-title { margin: 0; font-size: clamp(20px, 2vw, 26px); color: #65006E; }
${L} .sw-empty { display: grid; gap: 8px; justify-items: center; text-align: center; font-size: 17px; }
${L} .sw-structs { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 10px; }
${L} .sw-st { border: 2px solid #D9AFC0; background: #fff; color: var(--ink); border-radius: 999px; padding: 6px 14px; font: inherit; font-weight: 700; font-size: 14px; cursor: pointer; }
${L} .sw-st.on { background: #65006E; color: #fff; border-color: #65006E; }
@media (max-width: 1000px) { ${L} .sw-stage { grid-template-columns: 1fr; } }
${L} .look-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; }
${L} .look-card { display: grid; gap: 10px; align-content: start; padding: 12px; }
${L} .pic-box { position: relative; height: 150px; border-radius: 14px; background: #F9D9DF; display: grid; place-items: center; overflow: hidden; }
${L} .pic-fb { font-size: 64px; line-height: 1; }
${L} .pic-box img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
${L} .look-q { font-size: 16px; }
${L} .st-bank { display: grid; gap: 8px; }
${L} .st-chip { text-align: left; border: 2px solid #88004C; background: #EBD9F0; color: var(--ink); border-radius: 14px; padding: 10px 14px; font: inherit; font-weight: 700; cursor: pointer; box-shadow: 0 3px 0 #6A003B; }
${L} .st-chip:hover { transform: translateY(-2px); }
${L} .st-list { margin: 0; padding-left: 26px; display: grid; gap: 8px; font-size: 17px; line-height: 1.5; }
${L} .gk { border-radius: 6px; }
${L} .show-gk .gk { background: #F8C9D2; border-bottom: 3px solid #FF4643; padding: 1px 4px; font-weight: 800; }
${L} .vchips { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 10px; }
${L} .vchip { border: 2px solid transparent; border-radius: 999px; padding: 5px 13px; font: inherit; font-weight: 800; font-size: 14px; cursor: pointer; color: var(--ink); }
${L} .vchip.g { background: #EBD9F0; border-color: #C9A0D4; }
${L} .vchip.i { background: #F9D9DF; border-color: #FF4643; }
${L} .vchip:hover { transform: translateY(-2px); }
${L} .vchip.on { background: #65006E; color: #fff; border-color: #65006E; }
${L} .ic-banner { background: #EBD9F0; color: #88004C; font-family: var(--title-font); font-weight: 800; font-size: clamp(34px, 4.6vw, 54px); padding: 22px 30px; border-radius: 22px; letter-spacing: .02em; }
${L} .ic-type { display: inline-block; margin: 14px 0 6px; padding: 4px 14px; border-radius: 6px; color: #fff; font-weight: 800; }
${L} .ic-type.t1 { background: #65006E; }
${L} .ic-type.t2 { background: #B60025; }
${L} .ic-type.t3 { background: #88004C; }
${L} .ic-type.t4 { background: #FF4643; color: var(--ink); }
${L} .ic-red { color: #B60025; font-weight: 800; }
${L} .ic-formula { display: inline-block; background: #65006E; color: #fff; padding: 3px 14px; border-radius: 6px; font-weight: 800; }
${L} .ic-boxes { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 8px; }
${L} .ic-boxes span { background: #65006E; color: #fff; border-radius: 6px; padding: 6px 12px; font-weight: 700; font-size: 14px; }
@media (max-width: 1000px) { ${L} .look-grid { grid-template-columns: 1fr; } }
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
  ['gear-six', 'Discuss ways of doing activities at work'],
  ['book-open-text', 'Tell stories about work']
];

/* Row of cartoon faces. names = CAST keys; labels = show the names. */
const faceRow = (names, size = 84, labels = true) => `<div class="face-row pop" style="--size:${size}px">${names.map((n, k) => `<div class="face" style="--k:${k}">${face(n)}${labels ? CAST[n].label : ''}</div>`).join('')}</div>`;

const resetBtn = (id, label = 'Reset answers') => `<div class="row"><button class="btn ghost" data-reset-choices="${id}">${ic('arrow-counter-clockwise')} ${label}</button></div>`;
const cueRow = (cue, model) => `<div class="prompt"><span class="cue">${cue}</span>${reveal('Model', `<p class="model">${model}</p>`, 'btn ghost')}</div>`;


const bindFlips = root => $$('[data-flip]', root).forEach(b => b.addEventListener('click', () => b.classList.toggle('flipped')));




/* Slide 2: "Look and tell". Put your own pictures in assets/img/p1.jpg … p6.jpg: they replace the emoji. */
const LOOK = [
  ['😴', 'What is he bored with?', 'He’s bored with sitting through long meetings.'],
  ['😟', 'What is she worried about?', 'She’s worried about missing the deadline.'],
  ['🎤', 'What is he good at?', 'He’s good at giving presentations.'],
  ['😠', 'What is she complaining about?', 'She’s complaining about the noise in the office.'],
  ['🙋', 'What are they taking part in?', 'They’re taking part in a training workshop.'],
  ['🌙', 'What is he used to?', 'He’s used to working night shifts.']
];
const lookGrid = () => `<div class="look-grid">${LOOK.map(([e, q, m], i) => `
  <div class="card look-card" style="--k:${i}">
    <div class="pic-box"><span class="pic-fb">${e}</span><img src="assets/img/p${i + 1}.jpg" alt="" onerror="this.remove()"></div>
    <p class="look-q"><b>${i + 1}.</b> ${q}</p>
    ${reveal('Model', `<p class="model">${m}</p>`, 'btn ghost')}
  </div>`).join('')}</div>`;

/* Slide 3: put the story in order. Grammar is marked with .gk and highlighted with the button. */
const STORY = [
  'Last year I was so <span class="gk">worried about losing</span> my biggest client that I could hardly sleep.',
  '<span class="gk">Working</span> late one night, I <span class="gk">forgot to send</span> her the final contract.',
  'The next morning she called, and I <span class="gk">apologized for being</span> careless.',
  'She was furious and <span class="gk">went on complaining</span> for ten minutes while I <span class="gk">tried to explain</span>.',
  'Then I <span class="gk">tried calling</span> her boss, and he <span class="gk">agreed to give</span> us another chance.',
  'I don’t <span class="gk">regret telling</span> her the truth, but I <span class="gk">regret not checking</span> my email first.',
  'Now I always <span class="gk">stop to double-check</span> every contract <span class="gk">before sending</span> it.'
];

/* Slide 4: same verb, different meaning. */
const MEANING_PAIRS = [
  ['She stopped to take a call.', 'She paused her work in order to take a call.'],
  ['She stopped taking calls after six.', 'She no longer takes calls after six.'],
  ['I remembered to lock the office.', 'I didn’t forget: I locked it.'],
  ['I remember locking the office.', 'I have a memory of locking it.'],
  ['He tried to fix the printer.', 'He made an effort, but it was difficult.'],
  ['He tried restarting the printer.', 'He did it as an experiment, to see if it works.'],
  ['She went on to become the CEO.', 'After that, she did something new: she became the CEO.'],
  ['She went on talking all day.', 'She continued the same action.']
];

/* Slide 5: 20 + 20 verbs related to work, with an example for each. */
const GER = [
  ['admit', 'He admitted making a mistake in the report.'], ['avoid', 'Try to avoid checking emails after 8 p.m.'],
  ['consider', 'We’re considering hiring two more developers.'], ['delay', 'The company delayed launching the product.'],
  ['deny', 'She denied leaking the information.'], ['discuss', 'We discussed changing the schedule.'],
  ['enjoy', 'I enjoy working with international teams.'], ['finish', 'Have you finished writing the proposal?'],
  ['imagine', 'Can you imagine working from a beach?'], ['involve', 'The job involves travelling a lot.'],
  ['keep', 'Keep updating the spreadsheet every day.'], ['mind', 'Do you mind covering my shift?'],
  ['miss', 'I miss seeing my colleagues every day.'], ['postpone', 'They postponed signing the deal.'],
  ['practise', 'Practise giving feedback before the review.'], ['quit', 'She quit working at the bank.'],
  ['recommend', 'I recommend taking a short break.'], ['resent', 'He resents working overtime.'],
  ['risk', 'Don’t risk losing your best client.'], ['suggest', 'She suggested starting earlier.']
];
const INF = [
  ['afford', 'We can’t afford to hire more staff.'], ['agree', 'They agreed to share the budget.'],
  ['aim', 'We aim to double sales this year.'], ['arrange', 'I’ll arrange to meet the client on Monday.'],
  ['choose', 'She chose to leave the company.'], ['decide', 'He decided to take the job.'],
  ['expect', 'I expect to finish by Friday.'], ['fail', 'The team failed to meet the deadline.'],
  ['hope', 'I hope to get promoted next year.'], ['intend', 'We intend to expand abroad.'],
  ['learn', 'She learned to manage stress at work.'], ['manage', 'He managed to close the deal.'],
  ['offer', 'They offered to pay overtime.'], ['plan', 'We plan to launch the app in May.'],
  ['promise', 'She promised to send the report today.'], ['refuse', 'He refused to sign the contract.'],
  ['seem', 'The manager seems to be happy with us.'], ['threaten', 'The workers threatened to go on strike.'],
  ['volunteer', 'I volunteered to lead the project.'], ['want', 'I want to work remotely.']
];
const vchips = (list, kind) => list.map(([v, ex], i) => `<button class="vchip ${kind}" data-kind="${kind}" data-ex="${ex.replace(/"/g, '&quot;')}" data-v="${v}">${v}</button>`).join('');

/* Slide 11: stories and topics to spin. */
const STORY_CARDS = [
  { e: '⏰', t: 'A time you forgot to do something important', h: 'I forgot to… · Being tired / nervous, I… · I apologized for… · I regret not…' },
  { e: '🧪', t: 'Something you tried doing for the first time at work', h: 'I tried… -ing · I tried to… · I was worried about… · Having…, I…' },
  { e: '😔', t: 'A decision you regret making', h: 'I regret… -ing · I should have… · I’m not used to… · I keep thinking about…' },
  { e: '🌟', t: 'Something you will never forget doing at work', h: 'I’ll never forget… -ing · I was so proud of… · Working with…, I…' },
  { e: '🤝', t: 'A time you stopped to help a colleague', h: 'I stopped to… · I offered to… · He was bad at… · I didn’t mind… -ing' },
  { e: '⛰️', t: 'A project you went on to finish after a problem', h: 'I went on to… · I went on… -ing · We managed to… · I succeeded in… -ing' },
  { e: '📢', t: 'Something you complained about at work', h: 'I complained about… -ing · I was tired of… · I refused to… · I wasted time… -ing' },
  { e: '🎉', t: 'The day you quit or changed something at work', h: 'I quit… -ing · I decided to… · I’m looking forward to… · I had a hard time… -ing' }
];
const STRUCTS = ['forget to / forget doing', 'remember to / doing', 'stop to / stop doing', 'try to / try doing', 'regret doing', 'go on to / doing', 'verb + -ing', 'verb + to', 'adj + prep + -ing', 'be used to + -ing', 'an -ing clause', 'have a hard time + -ing'];
/* Slide 12: vote on each objective. */
const VOTES = [['😟', 'Not yet'], ['🙂', 'Almost'], ['🤩', 'I’ve got it!']];

/* Slide 10: one card at a time. t = type of -ing clause. */
const DK_TYPES = [['t1', 'Same time'], ['t2', 'Different time (having…)'], ['t3', 'Reason (Being…)'], ['no', 'Problem! Can’t be reduced']];
const RW = [
  { s: 'Because she was tired, she made a mistake.', t: 't3', why: 'Reason: we replace <b>because</b> and the subject.', a: '<b>Being tired</b>, she made a mistake.' },
  { s: 'After he had finished the report, he sent it to the client.', t: 't2', why: 'One action happens <b>before</b> the other: <b>having + past participle</b>.', a: '<b>Having finished</b> the report, he sent it to the client.' },
  { s: 'While I was working late, I found the error.', t: 't1', why: 'Both actions happen at the <b>same time</b>.', a: '<b>Working late</b>, I found the error.' },
  { s: 'Because he didn’t know the answer, he asked a colleague.', t: 't3', why: 'Reason, with a negative: <b>Not</b> + -ing.', a: '<b>Not knowing</b> the answer, he asked a colleague.' },
  { s: 'As I walked into the office, I saw my boss.', t: 't1', why: 'Same time, same subject (<b>I</b> / <b>I</b>).', a: '<b>Walking</b> into the office, I saw my boss.' },
  { s: 'Walking into the office, the phone rang.', t: 'no', why: 'Different subjects: who was walking? <b>I</b>, not <b>the phone</b>.', a: 'Walking into the office, <b>I heard</b> the phone ring.' }
];

const SLIDES = [
  /* ---------------- 1 ---------------- */
  {
    section: 'warm', start: 0, dur: 2, title: 'Welcome to SMART ONLINE',
    body: () => `
      <div class="so-hero">
        <img class="so-hero-logo" src="../shared/img/smart-online-logo.png" alt="SMART ONLINE">
        <h1>Welcome to SMART ONLINE!</h1>
        <div class="so-class"><span>Advanced · Week 1.2</span><span class="topic">The world we work in</span></div>
        <div style="margin-top:18px">${faceRow(['laura', 'omar', 'sofia', 'luis', 'amira', 'alex'], 78, false)}</div>
      </div>
      <h3 style="margin:6px 0 0">${ic('target')} Today’s objectives</h3>
      <div class="grid-2">
        ${OBJECTIVES.map(([icon, t], i) => `<div class="card center objective-one"><div class="icon-badge" style="margin:0 auto 14px">${ic(icon)}</div><h4>${i + 1}</h4><p>${t}</p></div>`).join('')}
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
        <li>Spin the wheel: two students read one objective each.</li>
        <li>Link with week 1.1: “Last class we used phrasal verbs to give opinions about work. Today you will tell stories.” Hook: “What is the best way of dealing with a bad day at work?” Take two quick answers. Don’t explain the grammar.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Natural answers: “Talking to a colleague”, “Taking a walk”. Cameras on, “Hello!” in the chat.</li></ul>
      <h4>Materials</h4>
      <ul><li>None. Students only need the video call and the chat.</li></ul>`
  },

  /* ---------------- 2 ---------------- */
  {
    section: 'warm', start: 2, dur: 4, title: 'Look and tell: what’s going on at work?',
    body: () => `
      <h1>What’s going on <em>at work?</em></h1>
      <p class="lead big"><b>Look at the picture, say what is happening and answer the question.</b> Then click <b>Model</b> to check.</p>
      ${lookGrid()}
      ${picker('look', { label: 'Who answers?' })}`,
    notes: `
      <p class="when">0:02–0:06 · 4 min · warm-up: describe work situations (no grammar explanation)</p>
      <ul>
        <li>Spin the wheel: the student looks at a picture, tells a short story (“He’s in a meeting. He’s tired and bored…”) and answers the question in a full sentence.</li>
        <li>Don’t correct yet. Listen for the structure after the preposition: <i>bored with sitting</i>, <i>worried about missing</i>. You will come back to it on slide 6.</li>
        <li>Click <b>Model</b> to show a possible answer. Ask: “What kind of word comes after the preposition?”</li>
        <li>The pictures can be replaced: put your own images in <b>assets/img/p1.jpg … p6.jpg</b> and they will appear instead of the emoji.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>bored with sitting through long meetings · worried about missing the deadline · good at giving presentations · complaining about the noise · taking part in a workshop · used to working night shifts.</li></ul>
      <h4>Materials</h4>
      <ul><li>Optional: your own pictures (assets/img).</li></ul>`
  },

  /* ---------------- 3 ---------------- */
  {
    section: 'pres', start: 6, dur: 4, title: 'Put the story in order',
    body: () => `
      <h1>Put the <em>story</em> in order</h1>
      <p class="lead big"><b>This is a story about a bad day at work.</b> Click the sentences in the order you think they happened.</p>
      <div class="row"><span class="scoreboard">In order <b id="st-score">0/${STORY.length}</b></span><button class="btn ghost" id="st-reset">${ic('arrow-counter-clockwise')} Reset</button><button class="btn line" id="st-hl">${ic('highlighter-circle')} Highlight the structures</button></div>
      <div class="card"><div class="st-bank" id="st-bank"></div></div>
      <div class="card tint"><ol class="st-list" id="st-list"></ol></div>
      <div class="card"><h4>${ic('lightbulb')} Look at the highlighted words</h4><p class="small">What kind of word comes after <b>about</b>, <b>for</b> and <b>before</b>? What comes after <b>forgot</b>, <b>tried</b> and <b>regret</b>? Don’t answer yet: we will discover it next.</p></div>`,
    mount: root => {
      const bank = $('#st-bank', root), list = $('#st-list', root), score = $('#st-score', root);
      let next = 0;
      const build = () => {
        next = 0; list.innerHTML = ''; score.textContent = `0/${STORY.length}`;
        list.classList.remove('show-gk');
        bank.innerHTML = STORY.map((t, i) => [t, i]).sort(() => Math.random() - .5).map(([t, i]) => `<button class="st-chip" data-i="${i}">${t.replace(/<[^>]+>/g, '')}</button>`).join('');
        $$('.st-chip', bank).forEach(c => c.addEventListener('click', () => {
          if (+c.dataset.i === next) {
            const li = document.createElement('li'); li.innerHTML = STORY[next]; list.appendChild(li);
            c.remove(); next++; score.textContent = `${next}/${STORY.length}`;
            if (next === STORY.length) { confetti(40); list.classList.add('show-gk'); }
          } else {
            c.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-8px)' }, { transform: 'translateX(8px)' }, { transform: 'translateX(0)' }], { duration: 300 });
          }
        }));
      };
      $('#st-reset', root).addEventListener('click', build);
      $('#st-hl', root).addEventListener('click', () => list.classList.toggle('show-gk'));
      build();
    },
    notes: `
      <p class="when">0:06–0:10 · 4 min · presentation: structures in a story (no chat, no true/false)</p>
      <ul>
        <li><b>Predict:</b> “It’s a story about losing a client. What might happen first?” One quick idea.</li>
        <li><b>Order:</b> spin the wheel; a student chooses the next sentence, says why (“It’s the beginning because it gives the background”) and you click it. A wrong sentence shakes and stays in the bank.</li>
        <li><b>Read:</b> when the story is complete, read it aloud chorally. Click <b>Highlight the structures</b>.</li>
        <li>Ask: “What kind of word comes after <i>about</i>, <i>for</i>, <i>before</i>? (an -ing form) What comes after <i>forgot</i>, <i>agreed</i>? (to + infinitive) Why do we say <i>regret telling</i> and <i>regret not checking</i>?” Don’t explain: the next slides do.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Correct order is the order of the numbers on the page (1 worried about losing … 7 stop to double-check). Highlighted: worried about losing · Working late · forgot to send · apologized for being · went on complaining · tried to explain · tried calling · agreed to give · regret telling · regret not checking · stop to double-check · before sending.</li></ul>
      <h4>Materials</h4>
      <ul><li>None: the story is on screen.</li></ul>`
  },

  /* ---------------- 4 ---------------- */
  {
    section: 'pres', start: 10, dur: 5, title: 'Discover: same verb, different meaning',
    body: () => `
      <h1>Same verb, <em>different meaning</em></h1>
      <p class="lead big"><b>Match each sentence with its meaning.</b> What changes when the verb is followed by <b>to + infinitive</b> or <b>-ing</b>?</p>
      ${match('mean', MEANING_PAIRS, { left: 'Sentence', right: 'Meaning' })}
      ${reveal('Show what we discovered', `<div class="card tint discovery">
        <h4>${ic('lightbulb')} What we discovered: verbs that change meaning</h4>
        <div class="table-wrap"><table>
          <tr><th>Verb</th><th>+ to infinitive</th><th>+ -ing</th></tr>
          <tr><td><b>forget</b></td><td>not do what you should: <i>I forgot <b>to send</b> the contract.</i></td><td>lose the memory of a past event (mostly with <i>never</i>): <i>I’ll never forget <b>meeting</b> the CEO.</i></td></tr>
          <tr><td><b>remember</b></td><td>not forget to do it: <i>Remember <b>to lock</b> the office.</i></td><td>recall a past event: <i>I remember <b>locking</b> the office.</i></td></tr>
          <tr><td><b>stop</b></td><td>pause in order to do something else: <i>She stopped <b>to take</b> a call.</i></td><td>finish or quit an action: <i>She stopped <b>taking</b> calls.</i></td></tr>
          <tr><td><b>try</b></td><td>make an effort (it is difficult): <i>He tried <b>to fix</b> it.</i></td><td>do it as an experiment: <i>He tried <b>restarting</b> it.</i></td></tr>
          <tr><td><b>go on</b></td><td>do something new next: <i>She went on <b>to become</b> CEO.</i></td><td>continue the same action: <i>She went on <b>talking</b>.</i></td></tr>
          <tr><td><b>regret</b></td><td>formal, for bad news: <i>We regret <b>to inform</b> you…</i></td><td>be sorry about a past action: <i>I regret <b>signing</b> the contract.</i></td></tr>
          <tr><td><b>quit</b></td><td>(not used)</td><td>stop for good: <i>She quit <b>working</b> at the bank.</i></td></tr>
        </table></div>
        <p class="note">Quick rule: <b>to + infinitive</b> looks <b>forward</b> (the action comes next or is a goal). <b>-ing</b> looks <b>back</b> (a past event, an experiment or the action that continues).</p>
      </div>`)}`,
    notes: `
      <p class="when">0:10–0:15 · 5 min · inductive: verbs that change meaning</p>
      <ul>
        <li><b>Match:</b> spin the wheel; the student reads the sentence aloud, says what they think it means and clicks the pair. The stopwatch times the group.</li>
        <li>Before the reveal, ask: “What is different between <i>stopped to take</i> and <i>stopped taking</i>?” Elicit the idea of a pause vs. quitting; experiment vs. effort; memory vs. a task.</li>
        <li>Reveal the table. Drill with gestures: <i>to</i> = pointing forward, <i>-ing</i> = pointing back. Say a verb; students say both meanings.</li>
        <li><b>Quit</b> only takes -ing. <b>Regret to</b> is formal (“We regret to inform you…”).</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>The match shows the pairs. Typical errors from Spanish: “I stopped to smoke” meaning “I quit smoking”, “I remember to lock” for a memory, “try to restart” for an experiment.</li></ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 5 ---------------- */
  {
    section: 'pres', start: 15, dur: 4, title: 'Verbs followed by -ing or to + infinitive',
    body: () => `
      <h1>Which pattern <em>does it take?</em></h1>
      <p class="lead big"><b>Click a verb to see an example from the world of work.</b> Which list is longer to remember?</p>
      <div class="card tint" id="vx" style="min-height:92px"><p class="small muted">Click a verb below.</p></div>
      <div class="grid-2" style="align-items:start">
        <div class="card"><h4>${ic('text-aa')} verb + <i>-ing</i> (20 verbs)</h4><div class="vchips">${vchips(GER, 'g')}</div></div>
        <div class="card"><h4>${ic('arrow-right')} verb + <i>to</i> + infinitive (20 verbs)</h4><div class="vchips">${vchips(INF, 'i')}</div></div>
      </div>
      <div class="card"><p class="small"><b>Both patterns, little difference in meaning:</b> begin · start · continue · like · love · hate · prefer. <b>Tip:</b> verbs about <b>finishing, avoiding, delaying and suggesting</b> take -ing. Verbs about <b>plans, wishes and decisions</b> take to + infinitive.</p></div>`,
    mount: root => {
      const box = $('#vx', root);
      $$('.vchip', root).forEach(c => c.addEventListener('click', () => {
        $$('.vchip.on', root).forEach(x => x.classList.remove('on'));
        c.classList.add('on');
        const g = c.dataset.kind === 'g';
        box.innerHTML = `<h4>${c.dataset.v} <span class="pv-tag ${g ? 'i' : 's'}">${g ? '+ -ing' : '+ to infinitive'}</span></h4><p style="margin-top:6px"><i>${c.dataset.ex}</i></p>`;
      }));
    },
    notes: `
      <p class="when">0:15–0:19 · 4 min · reference: common work verbs followed by -ing or to + infinitive</p>
      <ul>
        <li>Don’t read the lists. Ask: “What do the -ing verbs have in common?” (finishing, avoiding, delaying, suggesting, enjoying). “What do the infinitive verbs have in common?” (plans, wishes, decisions, promises).</li>
        <li><b>Speed round:</b> spin the wheel; the student clicks a verb and says its pattern before the example appears. Then they make their own sentence about their job.</li>
        <li>Point out <i>quit</i> (in the -ing list) and <i>decide, plan</i> (in the infinitive list) from the story on slide 3.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Typical errors: “I enjoy to work”, “We decided hiring”, “She suggested to start”, “He avoids to answer”.</li></ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 6 ---------------- */
  {
    section: 'pres', start: 19, dur: 3, title: 'Be + adjective + preposition + -ing',
    body: () => `
      <h1>After a preposition, <em>always -ing</em></h1>
      <div class="grid-2" style="align-items:start">
        <div class="card tint"><h4>${ic('user')} be + adjective + preposition + <u>-ing</u></h4><p>He’s ${hl('bored with')} <b>doing</b> the same tasks.<br>She’s ${hl('worried about')} <b>losing</b> her job.<br>I’m ${hl('good at')} <b>negotiating</b>.<br>I’m ${hl('used to')} <b>working</b> under pressure.<br>She’s ${hl('convinced of')} <b>having made</b> the right decision.</p></div>
        <div class="card tint"><h4>${ic('chats-circle')} verb + preposition + <u>-ing</u></h4><p>He ${hl('apologized for')} <b>being</b> late.<br>They ${hl('complained about')} <b>waiting</b>.<br>We ${hl('took part in')} <b>organising</b> the event.<br>She ${hl('insisted on')} <b>starting</b> on time.<br>He ${hl('succeeded in')} <b>closing</b> the deal.</p></div>
      </div>
      <div class="card"><p class="small"><b>More:</b> be interested in · be responsible for · be tired of · be keen on · be afraid of · be capable of · believe in · rely on · object to · look forward to</p></div>
      <h3>Find the pattern. Is the sentence correct?</h3>
      ${choices('prep', [
        { t: 'I’m worried about to lose my job.', a: 'B', fb: 'Wrong → worried about <b>losing</b>. After a preposition: -ing.' },
        { t: 'She apologized for being late.', a: 'A', fb: 'Correct.' },
        { t: 'He’s good at negotiate.', a: 'B', fb: 'Wrong → good at <b>negotiating</b>.' },
        { t: 'We took part in organising the event.', a: 'A', fb: 'Correct.' },
        { t: 'I’m not used to work at night.', a: 'B', fb: 'Wrong → used to <b>working</b>. Here <i>to</i> is a preposition.' },
        { t: 'They complained about waiting so long.', a: 'A', fb: 'Correct.' }
      ], ['Correct', 'Wrong'])}
      ${resetBtn('prep', 'Reset')}
      ${reveal('Show what we discovered', `<div class="card tint discovery">
        <h4>${ic('lightbulb')} What we discovered</h4>
        <p>After <b>any preposition</b> we use <b>-ing</b>: <i>be bored with doing · apologize for being · complain about waiting · be good at negotiating</i>.</p>
        <p class="note">Careful with <b>to</b>: in <i>be used to</i>, <i>look forward to</i> and <i>object to</i>, <b>to</b> is a <b>preposition</b>, so we say <b>working</b>, not <s>to work</s>. Compare: <i>I used <b>to work</b> at night</i> (past habit) · <i>I’m used <b>to working</b> at night</i> (it’s normal for me). For something before the action: <i>having + past participle</i> (convinced of <b>having made</b>).</p>
      </div>`)}`,
    notes: `
      <p class="when">0:19–0:22 · 3 min · inductive: adjective / verb + preposition + -ing</p>
      <ul>
        <li>Link with slide 2: “What was he bored with? <i>Sitting</i> through meetings. What kind of word comes after the preposition?”</li>
        <li>Choral reading of both cards. Ask: “What do all the blue words have in common?” (they end in a preposition) “What comes after them?” (-ing).</li>
        <li><b>Find the pattern:</b> thumbs up / down at the same time; the group corrects the wrong sentences aloud.</li>
        <li>Reveal. Focus on <i>be used to + -ing</i> vs. <i>used to + infinitive</i>: ask for one sentence of each.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>W, C, W, C, W, C. Typical errors from Spanish: “worried about to lose”, “good at negotiate”, “used to work” for “used to working”.</li></ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 7 ---------------- */
  {
    section: 'pres', start: 22, dur: 5, title: 'Discover: -ing clauses',
    body: () => `
      <div class="ic-banner">-ING CLAUSES</div>
      <p class="lead big">Modifying phrases with <b>-ing</b> are <b>reduced adverb clauses</b>. They only work when the <b>subject is the same</b> in both clauses.</p>
      <div class="grid-2" style="align-items:start">
        <div class="card tint"><p>${hl('While I was walking')} into the office, <b>I</b> met my boss.<br>${hl('While walking')} into the office, <b>I</b> met my boss.</p></div>
        <div class="card tint"><p><b>NOTICE!</b> Can this one be reduced?<br>While I was walking into the office, <b>a car</b> crashed into a pole.</p></div>
      </div>
      <h3>Can the sentence be reduced?</h3>
      ${choices('red', [
        { t: 'While I was working late, I found the error.', a: 'A', fb: 'Yes: <b>I</b> / <b>I</b> → While working late, I found the error.' },
        { t: 'While I was working late, the printer broke down.', a: 'B', fb: 'No: <b>I</b> / <b>the printer</b>. Different subjects.' },
        { t: 'Because she was tired, she made a mistake.', a: 'A', fb: 'Yes: <b>she</b> / <b>she</b> → Being tired, she made a mistake.' },
        { t: 'After the meeting ended, we went for lunch.', a: 'B', fb: 'No: <b>the meeting</b> / <b>we</b>. Different subjects.' }
      ], ['Yes', 'No'])}
      ${resetBtn('red', 'Reset')}
      ${reveal('Show the three types', `<div class="card discovery">
        <div class="ic-type t1">Type 1 · Same time</div>
        <p>The two actions happen at the same time, or one happens during the other.</p>
        <p>My laptop crashed ${'<span class="ic-red">when it was opening</span>'} the file. → My laptop crashed <span class="ic-red">opening</span> the file.<br>I was trying to stay calm while I gave the presentation. → <span class="ic-red">Trying</span> to stay calm, I gave the presentation.</p>
        <div class="ic-type t2">Type 2 · Different time</div>
        <p>One action happens <b>before</b> another: <span class="ic-formula">having + past participle</span></p>
        <p>I finished the report, and I sent it. → <span class="ic-red">Having finished</span> the report, I sent it.<br>I saved money for months, and I was able to buy a car. → <span class="ic-red">Having saved</span> money for months, I was able to buy a car.</p>
        <div class="ic-type t3">Type 3 · Reason</div>
        <p>We replace <b>because</b> and the subject: <span class="ic-red">Being</span> / <span class="ic-red">Not knowing</span>…</p>
        <p>Because I was too embarrassed to call him at home, I went to work. → <span class="ic-red">Being</span> too embarrassed to call him at home, I went to work.<br>Because I didn’t know the answer, I asked a colleague. → <span class="ic-red">Not knowing</span> the answer, I asked a colleague.</p>
        <div class="ic-type t4">-ing after expressions</div>
        <div class="ic-boxes"><span>have a good / hard / easy time</span><span>have fun · have difficulty · have problems</span><span>spend time</span><span>waste time</span></div>
        <p>We <span class="ic-red">had a good time working</span> together. · She’ll <span class="ic-red">have a hard time catching up</span> with the work. · I <span class="ic-red">wasted time talking</span> to the provider.</p>
      </div>`)}`,
    notes: `
      <p class="when">0:22–0:27 · 5 min · inductive: -ing clauses (reduced adverb clauses)</p>
      <ul>
        <li>Show the first card and ask: “What did we remove from the first sentence?” (<i>While I was</i> → <i>While</i> + -ing). Then the NOTICE card: “Can we reduce it? Who is walking? Who crashed?” (different subjects: no).</li>
        <li><b>Can it be reduced?</b> thumbs up / down at the same time. For each, students name the two subjects.</li>
        <li><b>Reveal the three types:</b> Type 1 same time · Type 2 different time (<i>having + past participle</i>) · Type 3 reason (<i>Being…, Not knowing…</i>). Link with slide 3: “<i>Working late one night, I forgot to send…</i>” is Type 1 / 3.</li>
        <li>Finish with the expressions: <i>have a good time, have a hard time, have difficulty, spend time, waste time + -ing</i>. Ask for one sentence about their own job.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Yes, No, Yes, No. Typical errors: “Walking into the office, the phone rang” (different subjects), “Had finished the report, she sent it” (missing <i>having</i>), “Being not tired” (should be <i>Not being tired</i>).</li></ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 8 ---------------- */
  {
    section: 'pres', start: 27, dur: 4, title: 'Listen: my worst day at work',
    body: () => `
      <h1>My worst day <em>at work</em></h1>
      <p class="lead big"><b>Ben tells Clara about the worst day of his career.</b> Listen to his story and answer the questions.</p>
      ${player('WS')}
      ${mcq({ id: 'ws1', n: 1, q: 'Why couldn’t Ben use his laptop?', options: { A: 'He forgot to charge it.', B: 'He forgot to bring it.', C: 'It stopped working in the middle of the talk.' }, answer: 'A', key: 'I forgot to charge my laptop.', why: { A: 'He says: “I forgot <b>to charge</b> my laptop” (he did not do it).', B: 'He had his laptop; the problem was the battery.', C: 'The problem happened before the presentation.' } })}
      ${mcq({ id: 'ws2', n: 2, q: 'What did Ben try to do before the presentation?', options: { A: 'He tried to borrow a laptop.', B: 'He tried plugging in different chargers.', C: 'He tried to cancel the meeting.' }, answer: 'B', key: 'I tried plugging in every charger in the office.', why: { A: 'He never mentions borrowing a laptop.', B: '<b>Tried plugging in</b> = he did it as an experiment to see if one worked.', C: 'He only <b>considered</b> cancelling.' } })}
      ${mcq({ id: 'ws3', n: 3, q: 'What does Ben do now?', options: { A: 'He regrets doing the presentation.', B: 'He stopped giving presentations.', C: 'He always remembers to bring a charger.' }, answer: 'C', key: 'Now I always remember to bring a charger.', why: { A: '“I don’t <b>regret doing</b> it.”', B: 'He is used to speaking in public.', C: '<b>Remember to bring</b> = he doesn’t forget to do it.' } })}
      ${reveal('Show the script', `<div class="card tint"><p>${CLIPS.WS.lines.map(l => `<b>${l.s}:</b> ${l.t.replace(MARK_RE, '<span class="mk mk-key">$2</span>')}`).join('<br>')}</p></div>`, 'btn ghost')}`,
    notes: `
      <p class="when">0:27–0:31 · 4 min · listening: a work story with all the structures</p>
      <ul>
        <li><b>First listening:</b> gist. Ask: “What went wrong? How did Ben solve it?” (no charger → he presented without slides).</li>
        <li><b>Second listening:</b> students answer the three questions in the chat (A / B / C); click <b>Check answer</b> for each.</li>
        <li>Show the script and ask students to find: a verb + to infinitive, a verb + -ing, a preposition + -ing, and an -ing clause (<i>Being nervous…, Having arrived early…</i>).</li>
        <li>The clip is short (about 55 seconds). If the voice doesn’t play, read the script aloud. This is the model for the stories students will tell in the production.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>1-A, 2-B, 3-C. Structures: Being nervous · forgot to charge · Having arrived · tried plugging in · considered cancelling · insisted on starting · stopped to take · decided to present · used to speaking · regret doing · remember to bring.</li></ul>
      <h4>Materials</h4>
      <ul><li>Audio plays in the browser (synthetic voices). Use headphones or share the computer sound in the video call.</li></ul>`
  },

  /* ---------------- 9 ---------------- */
  {
    section: 'prac', start: 31, dur: 5, title: 'Controlled practice: choose the answer',
    body: () => `
      <h1>Work <em>stories</em></h1>
      <p class="lead big"><b>Complete the sentences. Click the right option for each gap.</b></p>
      ${gapfill('wk', [
        { t: 'I forgot ___ the client, so she was angry.', opts: ['to call', 'calling', 'call'], a: 'to call' },
        { t: 'I’ll never forget ___ my boss for the first time.', opts: ['meeting', 'to meet', 'meet'], a: 'meeting' },
        { t: 'I’m not used to ___ in an open-plan office.', opts: ['working', 'work', 'to work'], a: 'working' },
        { t: 'He stopped ___ a coffee on the way to work.', opts: ['to buy', 'buying', 'buy'], a: 'to buy' },
        { t: 'Our manager suggested ___ the deadline.', opts: ['postponing', 'to postpone', 'postpone'], a: 'postponing' },
        { t: 'She refused ___ overtime without extra pay.', opts: ['to work', 'working', 'work'], a: 'to work' },
        { t: 'We regret ___ you that the position has been filled.', opts: ['to tell', 'telling', 'tell'], a: 'to tell' },
        { t: 'He is worried about ___ his job.', opts: ['losing', 'to lose', 'lose'], a: 'losing' },
        { t: 'She apologized for ___ late to the meeting.', opts: ['being', 'to be', 'be'], a: 'being' },
        { t: '___ the report, he sent it to the client.', opts: ['Having finished', 'Finish', 'To finish'], a: 'Having finished' }
      ], { buttons: true })}`,
    notes: `
      <p class="when">0:31–0:36 · 5 min · controlled: gerund or infinitive, preposition + -ing, -ing clause</p>
      <ul>
        <li><b>Think (60 s):</b> everyone reads silently and chooses mentally. No answers yet.</li>
        <li><b>Student turns:</b> spin the wheel; the student says the full sentence and explains the choice (“<i>to call</i>, because forget + to = I didn’t do it”). Click the option.</li>
        <li>For each answer ask: “Which rule? meaning change, preposition + -ing, or -ing clause?”</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>to call · meeting · working · to buy · postponing · to work · to tell · losing · being · Having finished. Common errors: “I forgot calling”, “used to work”, “suggested to postpone”, “Finished the report, he…”.</li></ul>
      <h4>Materials</h4>
      <ul><li>None: the answer buttons are visible when sharing the screen.</li></ul>`
  },

  /* ---------------- 10 ---------------- */
  {
    section: 'prac', start: 36, dur: 3, title: 'Semi-controlled practice: name the type and rewrite',
    body: () => `
      <h1>Which <em>-ing clause?</em></h1>
      <p class="lead big"><b>Read the sentence, choose the type of -ing clause, then say the new sentence.</b> Careful: one sentence has a problem!</p>
      <div class="dk-wrap">
        <div class="dk-dots" id="dk-dots"></div>
        <div class="card dk-card" id="dk-card"></div>
      </div>
      ${picker('rew', { label: 'Spin a student' })}`,
    mount: root => {
      const card = $('#dk-card', root), dots = $('#dk-dots', root);
      let i = 0, right = 0;
      const paint = () => {
        dots.innerHTML = RW.map((_, k) => `<i class="${k < i ? 'done' : k === i ? 'cur' : ''}"></i>`).join('');
      };
      const ask = () => {
        paint();
        if (i >= RW.length) {
          card.innerHTML = `<h4>${ic('trophy')} Finished!</h4><p class="lead" style="margin:10px 0 14px">You named the right type in <b>${right}</b> of ${RW.length} sentences.</p><div class="row"><button class="btn ghost" id="dk-again">${ic('arrow-counter-clockwise')} Play again</button></div>`;
          $('#dk-again', card).addEventListener('click', () => { i = 0; right = 0; ask(); });
          if (right >= RW.length - 1) confetti(30);
          return;
        }
        const it = RW[i];
        card.innerHTML = `<div class="small muted">Sentence ${i + 1} of ${RW.length}</div>
          <p class="dk-sentence">${it.s}</p>
          <div class="row dk-types">${DK_TYPES.map(([k, l]) => `<button class="btn line" data-t="${k}">${l}</button>`).join('')}</div>
          <div id="dk-fb"></div>`;
        $$('[data-t]', card).forEach(b => b.addEventListener('click', () => {
          const ok = b.dataset.t === it.t;
          if (ok) right++;
          $$('[data-t]', card).forEach(x => { x.disabled = true; if (x.dataset.t === it.t) x.classList.add('ok'); else if (x === b) x.classList.add('bad'); });
          $('#dk-fb', card).innerHTML = `<div class="dk-fb ${ok ? 'good' : 'no'}"><b>${ok ? 'Yes!' : 'Not quite.'}</b> ${it.why}<p class="dk-model">${it.a}</p></div>
            <div class="row"><button class="btn" id="dk-next">${i === RW.length - 1 ? 'Finish' : 'Next sentence'} ${ic('arrow-right')}</button></div>`;
          $('#dk-next', card).addEventListener('click', () => { i++; ask(); });
        }));
      };
      ask();
    },
    notes: `
      <p class="when">0:36–0:39 · 3 min · semi-controlled: identify the type of -ing clause and rewrite (one card at a time)</p>
      <ul>
        <li>Spin the wheel for a student for each card. They read the sentence, choose the type (same time, different time, reason, or “problem”) and <b>say the new sentence aloud</b> before clicking.</li>
        <li>After the click the card shows if the type was right, why, and a model sentence. Ask the class: “Same subject?”</li>
        <li>The last card is a trap: the subjects are different, so the sentence must be fixed (“Walking into the office, <i>I heard</i> the phone ring”).</li>
        <li>Note errors quietly for the exit ticket. If there is time, click <b>Play again</b> and let different students answer.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>1 Reason: Being tired, she made a mistake · 2 Different time: Having finished the report, he sent it · 3 Same time: Working late, I found the error · 4 Reason: Not knowing the answer, he asked a colleague · 5 Same time: Walking into the office, I saw my boss · 6 Problem: different subjects. Typical errors: “Be tired”, “Had finished the report”, “Being not knowing”.</li></ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 11 ---------------- */
  {
    section: 'prod', start: 39, dur: 8, title: 'Production: spin the wheel and tell your story',
    body: () => `
      <h1>Spin and tell <em>your story</em></h1>
      <p class="lead big"><b>Spin the wheel to get your story picture.</b> Tell the class a short story about work. Use at least three structures from today.</p>
      <div class="sw-stage">
        <div class="sw-left">
          <div class="sw-wheel"><canvas id="sw-cv" width="640" height="640"></canvas><span class="sw-pointer"></span><button class="sw-hub" id="sw-spin">${ic('play', 'fill')}<span>Spin</span></button></div>
          <div class="row" style="justify-content:center;margin-top:12px"><button class="btn line" id="sw-names">${ic('users-three')} Wheel of names</button></div>
        </div>
        <div class="sw-right">
          <div class="card sw-card" id="sw-card"><div class="sw-empty">${ic('arrow-fat-line-left', 'fill')}<p>Choose a storyteller, then spin the wheel to get a picture and a story to tell.</p></div></div>
          ${timerDemo(90, '90 seconds per story', 'Tell the story · The class listens and asks one question')}
        </div>
      </div>
      <div class="card">
        <h4>${ic('star')} Structures I heard <span class="small muted" id="sw-count">0/${STRUCTS.length}</span></h4>
        <div class="sw-structs">${STRUCTS.map((t, i) => `<button class="sw-st" data-st="${i}">${t}</button>`).join('')}</div>
        <div class="row" style="margin-top:10px"><button class="btn ghost" id="sw-reset">${ic('arrow-counter-clockwise')} Reset</button></div>
      </div>
      <div class="card"><h4>${ic('push-pin')} Best sentences</h4>${chips('stories', 'e.g. Having missed the train, I tried calling my boss.')}</div>`,
    mount: root => {
      const cv = $('#sw-cv', root), ctx = cv.getContext('2d'), n = STORY_CARDS.length, seg = Math.PI * 2 / n;
      const cols = ['#B60025', '#65006E', '#88004C', '#FF4643'];
      let angle = 0, spinning = false;
      const draw = () => {
        const W = cv.width, R = W / 2;
        ctx.clearRect(0, 0, W, W);
        STORY_CARDS.forEach((c, i) => {
          const a0 = angle + i * seg - Math.PI / 2;
          ctx.beginPath(); ctx.moveTo(R, R); ctx.arc(R, R, R - 6, a0, a0 + seg); ctx.closePath();
          ctx.fillStyle = cols[i % cols.length]; ctx.fill();
          ctx.strokeStyle = '#fff'; ctx.lineWidth = 4; ctx.stroke();
          ctx.save(); ctx.translate(R, R); ctx.rotate(a0 + seg / 2); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.font = '64px "Apple Color Emoji","Segoe UI Emoji",sans-serif'; ctx.fillText(c.e, R * .66, 0);
          ctx.restore();
        });
      };
      const show = i => {
        const c = STORY_CARDS[i];
        $('#sw-card', root).innerHTML = `<div class="pic-box sw-pic"><span class="pic-fb">${c.e}</span><img src="assets/img/s${i + 1}.jpg" alt="" onerror="this.remove()"></div>
          <h3 class="sw-title">${c.t}</h3>
          <p class="small"><b>Useful:</b> ${c.h}</p>`;
      };
      $('#sw-spin', root).addEventListener('click', () => {
        if (spinning) return;
        spinning = true;
        const from = angle, total = Math.PI * 2 * (5 + Math.random() * 3) + Math.random() * Math.PI * 2, t0 = performance.now(), dur = 4200;
        const step = now => {
          const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3);
          angle = from + total * e; draw();
          if (k < 1) return requestAnimationFrame(step);
          spinning = false;
          const a = ((-angle) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2);
          show(Math.floor(a / seg) % n); confetti(20);
        };
        requestAnimationFrame(step);
      });
      $('#sw-names', root).addEventListener('click', () => { if (typeof Wheel !== 'undefined') Wheel.open(); });
      const count = () => { $('#sw-count', root).textContent = `${$$('.sw-st.on', root).length}/${STRUCTS.length}`; };
      $$('.sw-st', root).forEach(b => b.addEventListener('click', () => { b.classList.toggle('on'); count(); }));
      $('#sw-reset', root).addEventListener('click', () => { $$('.sw-st.on', root).forEach(b => b.classList.toggle('on', false)); count(); });
      draw();
    },
    notes: `
      <p class="when">0:39–0:47 · 8 min · production: tell stories about work (individual, with a story wheel)</p>
      <ul>
        <li><b>Model (1 min):</b> spin the story wheel yourself and tell a 30-second story with the picture: “I’ll never forget the day I forgot to… Being nervous, I tried calling… I don’t regret telling…”. Point out the structures.</li>
        <li><b>Stories (6 min):</b> click <b>Wheel of names</b> to choose the storyteller, then <b>Spin</b> the story wheel: the picture and the story prompt appear with useful phrases. Start the 90-second timer. The student tells the story <b>alone</b> (real or invented) with at least three structures. The class listens and taps the structures they hear. One classmate asks a follow-up question (“What did you do next? Do you regret…?”). Aim for 4–5 students.</li>
        <li><b>Feedback (1 min):</b> correct only the key structures (gerund vs. infinitive, -ing after prepositions, subjects of -ing clauses). Add the best sentences to the wall.</li>
        <li><b>Pictures:</b> put your own images in <b>assets/img/s1.jpg … s8.jpg</b>; they replace the emoji on the story card (the wheel keeps the emoji).</li>
        <li><b>Short on time:</b> everyone writes their story in the chat at the same time (waterfall <kbd>W</kbd>) and two students read theirs aloud.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>“I’ll never forget the day I forgot to save my file. Being nervous, I tried restarting the computer, but I lost everything. I regret not making a backup.”</li></ul>
      <h4>Materials</h4>
      <ul><li>Optional: your own pictures (assets/img/s1–s8.jpg).</li></ul>`
  },

  /* ---------------- 12 ---------------- */
  {
    section: 'prod', start: 47, dur: 3, title: 'Exit ticket & homework',
    body: () => `
      <h1>Exit ticket & <em>homework</em></h1>
      <div class="grid-2">
        <div class="card" style="display:grid;gap:14px">
          <h4>${ic('target')} Today’s objectives: can you do it? Vote!</h4>
          ${OBJECTIVES.map(([icon, t], i) => `<div class="obj-vote" data-objvote="${i}">
            <p><span class="icon-badge">${ic(icon)}</span><span>${t}</span></p>
            <div class="obj-vote-btns">${VOTES.map(([e, label], k) => `<button data-v="${k}" title="Add a vote"><span>${e}</span><small>${label}</small><b>0</b><i class="obj-vote-bar"></i></button>`).join('')}</div>
          </div>`).join('')}
          <div class="row"><button class="btn ghost" data-act="votes-reset">${ic('arrow-counter-clockwise')} Reset votes</button><span class="small muted">Click a face to add one vote.</span></div>
        </div>
        <div class="card" style="display:grid;gap:12px;align-content:start">
          <h4>${ic('house-line')} Homework</h4>
          <ul class="check-list">
            <li><label><input type="checkbox" data-hw="a"><span><b>Practice online:</b> <a href="https://learnenglish.britishcouncil.org/grammar/b1-b2-grammar/verbs-followed-ing-or-infinitive-change-meaning" target="_blank" rel="noopener">British Council: Verbs followed by ‘-ing’ or infinitive to change meaning</a>. Read the explanation and do the two grammar tests.</span></label></li>
            <li><label><input type="checkbox" data-hw="b"><span><b>Practice online:</b> <a href="https://www.learnenglishfeelgood.com/gerund-or-infinitive-exercises.html" target="_blank" rel="noopener">Learn English Feel Good: Gerund or infinitive exercises</a>. Do Exercise 3 (verbs that change meaning). Then write a 5-sentence story about a day at work.</span></label></li>
          </ul>
          <button class="btn" data-act="download">${ic('download-simple')} Download homework sheet</button>
        </div>
      </div>
      <div class="card tint" style="text-align:center;padding:44px 32px">
        <div style="margin-bottom:16px">${faceRow(['laura', 'omar', 'sofia', 'luis', 'amira', 'alex', 'mia', 'leo', 'ana', 'kenji'], 72, false)}</div>
        <p style="font-size:clamp(22px,2.6vw,30px);font-weight:800;color:var(--ink);margin-bottom:10px">Thank you for participating in this class!</p>
        <h4 style="justify-content:center;font-size:clamp(24px,3vw,36px);font-weight:900">Remember to tell your story, don’t regret trying! See you at SMART ONLINE! 📖</h4>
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
      $('[data-act=download]', root).addEventListener('click', () => downloadText('Advanced-Week-1-2-Homework.txt', HOMEWORK_TEXT));
    },
    notes: `
      <p class="when">0:47–0:50 · 3 min</p>
      <ul>
        <li><b>Vote:</b> spin the wheel; two students read one objective each. Students send 😟, 🙂 or 🤩 in the chat (or show 1, 2 or 3 fingers). Click the face once for each vote; the bars show the class result. If many say “Not yet”, give one more example.</li>
        <li>Share 2–3 errors you noted on slides 9–11 (to + infinitive vs. -ing, -ing after prepositions, subjects of -ing clauses) and let the class correct them.</li>
        <li>Show the two websites (levels B1–B2: good review before the next class); send the downloaded sheet with the links after class.</li>
      </ul>
      <h4>Materials</h4>
      <ul><li>Homework sheet (download button) and the two websites.</li></ul>`
  }
];

const HOMEWORK_TEXT = `SMART ONLINE · ADVANCED · WEEK 1.2 · THE WORLD WE WORK IN · HOMEWORK

PRACTICE ONLINE (free)
   1) British Council - Verbs followed by '-ing' or infinitive to change meaning
      https://learnenglish.britishcouncil.org/grammar/b1-b2-grammar/verbs-followed-ing-or-infinitive-change-meaning
      Read the explanation and do the two grammar tests.
   2) Learn English Feel Good - Gerund or infinitive exercises
      https://www.learnenglishfeelgood.com/gerund-or-infinitive-exercises.html
      Do Exercise 3 (verbs that change meaning).
   Then write a 5-sentence story about a day at work.

Useful patterns
   Verbs that change meaning:
      forget / remember to do   (you do it / don't forget)      forget / remember doing   (a memory)
      stop to do   (pause to do something else)                 stop doing   (quit the action)
      try to do    (make an effort)                             try doing    (experiment)
      go on to do  (do something new next)                      go on doing  (continue)
      regret to say (formal bad news)                           regret doing (be sorry about the past)
      quit + -ing only
   After a preposition, use -ing: be bored with doing, be worried about losing, be good at negotiating,
      be used to working, be convinced of having made, apologize for being, complain about waiting, take part in organising.
   -ing clauses (same subject): Being tired, she made a mistake. / Having finished the report, I sent it. / Not knowing the answer, he asked.
   Expressions + -ing: have a good / hard time, have difficulty, have fun, have problems, spend time, waste time.
`;
