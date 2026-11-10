'use strict';

/* ============================================================
   No audio in this class
   ============================================================ */
const CLIPS = {};

/* ============================================================
   Slides
   section: warm | pres | prac | prod
   start / dur in minutes from lesson start
   ============================================================ */
const SECTIONS = {
  warm: { name: 'Warm-up', color: '#CDB4DB', icon: 'fire' },
  pres: { name: 'Presentation', color: '#FFAFCC', icon: 'magnifying-glass' },
  prac: { name: 'Practice', color: '#A2D2FF', icon: 'pencil-simple-line' },
  prod: { name: 'Production', color: '#FFC8DD', icon: 'chats-teardrop' }
};

// Palette: Thistle #CDB4DB · Pastel Petal #FFC8DD · Baby Pink #FFAFCC · Icy Blue #BDE0FE · Sky Blue #A2D2FF
const THEME = {
  '--bg': '#FFFFFF',
  '--dots': '#E6F2FF',
  '--surface-2': '#F1F8FF',
  '--line': '#E4D8EE',
  '--line-strong': '#CDB4DB',
  '--muted': '#5E5873',
  '--ink': '#24163A',
  '--sun': '#FFC8DD',
  '--key-bg': '#BDE0FE',
  '--brand': '#CDB4DB',
  '--brand-dark': '#A98BC0',
  '--blob-2': '#A2D2FF',
  '--title-font': '"Fredoka", "Nunito", system-ui, sans-serif',
  '--title-weight': '600'
};

// The palette is pastel: dark text on every coloured surface, darker shades for outlines and text,
// a dark version of the logo, and colour-coded grammar boards (time word, verb, complement…).
(() => {
  const L = 'body.smart[data-lesson="intermediate_one_week_six"]';
  const dark = { warm: '#7A5A92', pres: '#A8416A', prac: '#2F6FA8', prod: '#A8416A' };
  const css = Object.entries(dark).map(([k, v]) => `${L}[data-section="${k}"] { --accent-dark: ${v}; }`).join('\n') + `
${L} .so-logo, ${L} .so-hero-logo { filter: brightness(0) opacity(.85); }
${L} .topbar, ${L} .brand-text, ${L} .counter, ${L} .so-hero, ${L} .so-hero h1, ${L} .so-hero h1 em, ${L} .so-hero .face-row .face { color: var(--ink); }
${L} .brand-text { border-left-color: rgba(36, 22, 58, .3); }
${L} .counter { color: rgba(36, 22, 58, .75); }
${L} .btn:not(.ghost):not(.line), ${L} .tool:not(.ghost), ${L} .nav-btn.primary, ${L} .kicker-chip,
${L} .notes-body .when, ${L} .prow.top .num, ${L} .steps li.done::before, ${L} .opt.selected .letter,
${L} .mcard.sel .tagnum, ${L} .gf-opts button.on, ${L} .conf button.on, ${L} .progress button.current > span,
${L} .so-tip .so-av, ${L} .so-class span.topic, ${L} .tile-head .tile-n, ${L} .mock-tab.on { color: var(--ink); text-shadow: none; }
${L} .so-hero { box-shadow: 0 8px 0 #B89BC9; }
${L} .so-class span { color: var(--ink); }
${L} .flip-front { background: #BDE0FE; border-color: #A2D2FF; border-bottom-color: #7FB6E8; }
${L} .flip-back, ${L} .flip-back.ok { background: #FFC8DD; border-color: #FFAFCC; border-bottom-color: #E889AE; }
${L} .flip-back b, ${L} .flip-back.ok b { color: var(--ink); }
/* Grammar boards */
${L} .gb { border-radius: 20px; overflow: hidden; border: 3px solid #CDB4DB; background: #fff; }
${L} .gb-h { background: #CDB4DB; text-align: center; font-weight: 900; letter-spacing: .1em; padding: 10px 14px; color: var(--ink); font-size: clamp(16px, 1.6vw, 22px); }
${L} .gb-sub { background: #24163A; color: #fff; text-align: center; font-weight: 700; padding: 8px 14px; font-size: clamp(13px, 1.2vw, 16px); }
${L} .gb-f { background: #BDE0FE; padding: 10px 16px; text-align: center; font-weight: 800; font-size: clamp(14px, 1.35vw, 18px); line-height: 1.6; }
${L} .gb-f + .gb-f { border-top: 2px solid #fff; }
${L} .gb-b { padding: 14px 20px; display: grid; gap: 4px; font-size: clamp(16px, 1.55vw, 21px); font-weight: 700; line-height: 1.55; }
${L} .gb-box { border: 3px solid #FFAFCC; border-radius: 12px; margin-top: 8px; padding: 8px 14px; display: grid; gap: 2px; }
${L} .gb-pics { display: flex; justify-content: space-around; gap: 8px; background: #A2D2FF; padding: 10px; font-size: clamp(26px, 3vw, 38px); }
${L} .gb-notes { display: grid; grid-template-columns: 1fr 1fr 2fr; gap: 2px; background: #fff; }
${L} .gb-notes > div { background: #24163A; color: #fff; padding: 10px 14px; text-align: center; font-weight: 700; font-size: clamp(13px, 1.2vw, 16px); }
${L} .gb-notes b { color: #A2D2FF; }
${L} .cc-t { color: #2F78C4; } ${L} .cc-s { color: #24163A; } ${L} .cc-v { color: #D6452F; } ${L} .cc-c { color: #7B4BB5; }
${L} .cc-f { color: #C77700; } ${L} .cc-i { color: #D6452F; } ${L} .cc-g { color: #2E8B57; } ${L} .cc-m { color: #B88A00; }
${L} .cc-p { color: #7B4BB5; } ${L} .cc-b { color: #3B8FD9; } ${L} .cc-vg { color: #2E8B57; } ${L} .cc-k { color: #D6452F; }
@media (max-width: 900px) { ${L} .gb-notes { grid-template-columns: 1fr; } }
`;
  const st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);
})();

// Top-bar rotation button (hidden in this lesson: the wheel of names picks students).
const EXPLAINER_LABEL = 'Student';
const EXPLAINER_ICON = 'student';

const hl = w => `<span class="mk mk-key">${w}</span>`;
/* Colour-coded words: {t|Before} {s|I} {v|sent} {c|the file}. See the .cc-* classes above. */
const CL = str => str.replace(/\{(\w+)\|([^}]+)\}/g, (m, k, t) => `<span class="cc-${k}">${t}</span>`);
const CLL = str => `<div>${CL(str)}</div>`;

const OBJECTIVES = [
  ['confetti', 'Describe major life events that represent changes'],
  ['rewind', 'Express regrets and turns of events if things had been different'],
  ['target', 'Express purpose and the qualities needed for success'],
  ['medal', 'Give reasons and describe qualities']
];

/* Row of cartoon faces. names = CAST keys; labels = show the names. */
const faceRow = (names, size = 84, labels = true) => `<div class="face-row pop" style="--size:${size}px">${names.map((n, k) => `<div class="face" style="--k:${k}">${face(n)}${labels ? CAST[n].label : ''}</div>`).join('')}</div>`;

const resetBtn = (id, label = 'Reset answers') => `<div class="row"><button class="btn ghost" data-reset-choices="${id}">${ic('arrow-counter-clockwise')} ${label}</button></div>`;
const cueRow = (cue, model) => `<div class="prompt"><span class="cue">${cue}</span>${reveal('Model', `<p class="model">${model}</p>`, 'btn ghost')}</div>`;

const bindFlips = root => $$('[data-flip]', root).forEach(b => b.addEventListener('click', () => b.classList.toggle('flipped')));

/* Slide 2: "Life changes" game. Students see the picture and say the life event; click to check. */
const PICS = [
  ['🎓🎉', 'She graduated from college.'],
  ['💍💒', 'They got married.'],
  ['👶🍼', 'They had a baby.'],
  ['🏠🔑', 'He bought his first house.'],
  ['✈️🌍', 'She moved abroad.'],
  ['💼📈', 'He got promoted.'],
  ['🚗💥', 'He had a car accident.'],
  ['🎰🏆', 'She won the lottery.'],
  ['🏋️‍♀️💪', 'He joined a gym.'],
  ['🌴👴', 'She retired.'],
  ['🚀💡', 'They started a business.'],
  ['📚🏫', 'He started university.']
];
const picGame = () => `<div class="flip-grid">${PICS.map(([e, w], i) => `
  <button class="flip" data-flip style="--k:${i}">
    <span class="flip-in">
      <span class="flip-front"><span style="font-size:clamp(40px,4.6vw,60px);line-height:1">${e}</span></span>
      <span class="flip-back ok"><b>${w}</b></span>
    </span>
  </button>`).join('')}</div>`;

/* Slide 3: vocabulary wall. Click a card to see the meaning. */
const WORDS = [
  ['graduate (from college)', 'To finish your studies and get a degree 🎓'],
  ['move abroad', 'To go and live in another country ✈️'],
  ['get promoted', 'To get a better position at work 📈'],
  ['retire', 'To stop working because of your age 🌴'],
  ['a turn of events', 'A change in how things happen 🔄'],
  ['regret', 'To feel sad about something you did or didn’t do 😔'],
  ['hard-working', 'Someone who works a lot and with effort 💪'],
  ['determined', 'Someone who never gives up 🔥'],
  ['ambitious', 'Someone who wants to be successful 🚀'],
  ['reliable', 'Someone you can trust to do things ✅'],
  ['creative', 'Someone who has new, original ideas 💡'],
  ['patient', 'Someone who can wait without getting angry ⏳']
];
const wordWall = () => `<div class="flip-grid">${WORDS.map(([w, m], i) => `
  <button class="flip" data-flip style="--k:${i}">
    <span class="flip-in">
      <span class="flip-front">${w}</span>
      <span class="flip-back ok"><b>${m}</b></span>
    </span>
  </button>`).join('')}</div>`;

/* Slide 4: Sam and Nora's chat. Read it message by message. */
const STORY_CHAT = [
  { s: 'Nora', t: 'Sam! Long time no see! What have you been doing since college? 😄' },
  { s: 'Sam', t: 'A lot! [[key|By the time I graduated]], I [[key|had already started]] a small business. [[key|After I moved abroad]], my whole life changed. ✈️' },
  { s: 'Nora', t: 'Wow! Was it easy?' },
  { s: 'Sam', t: 'Not at all! [[key|Until I met my partner, Lia]], nobody [[key|had believed]] in my idea. [[key|The moment we met]], I knew she was [[key|reliable and hard-working]]. 💪' },
  { s: 'Sam', t: 'But I made a big mistake. [[key|If I had read the contract]], [[key|I wouldn’t have signed]] a terrible deal. [[key|Due to]] that mistake, we lost a lot of money. 😬' },
  { s: 'Nora', t: 'Oh no! How did you recover?' },
  { s: 'Sam', t: '[[key|In order to]] survive, we had to be [[key|creative and determined]]. [[key|Since]] Lia is very ambitious, we worked day and night. [[key|The reason why]] we never gave up [[key|is to]] show everyone that we could do it.' },
  { s: 'Nora', t: 'Amazing! You must be proud.' },
  { s: 'Sam', t: 'Yes! We are famous [[key|for]] our customer service now. [[key|As soon as]] we signed our first good contract, I promised myself: never again! 💡' }
];

/* Slide 5: the emoji row under the board. */
const TIME_PICS = ['🎓', '💍', '👶', '🏠', '✈️', '💼', '🏆'];

/* Slide 11: role-play situations. */
const SITUATIONS = [
  'graduating', 'moving to a new city', 'changing jobs', 'getting married',
  'having a baby', 'starting a business', 'retiring', 'learning a new language'
];

/* Slide 12: vote on each objective. */
const VOTES = [['😟', 'Not yet'], ['🙂', 'Almost'], ['🤩', 'I’ve got it!']];

const SLIDES = [
  /* ---------------- 1 ---------------- */
  {
    section: 'warm', start: 0, dur: 2, title: 'Welcome to SMART ONLINE',
    body: () => `
      <div class="so-hero">
        <img class="so-hero-logo" src="../shared/img/smart-online-logo.png" alt="SMART ONLINE">
        <h1>Welcome to SMART ONLINE!</h1>
        <div class="so-class"><span>Intermediate 1 · Week 6</span><span class="topic">Don’t make the same mistakes</span></div>
        <div style="margin-top:18px">${faceRow(['sam', 'nora', 'ana', 'kenji', 'laura', 'omar'], 78, false)}</div>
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
        <li>Welcome students to SMART ONLINE with energy. Type the names in the roster, open the wheel (<kbd>R</kbd>) and click “Class list” to load them.</li>
        <li>Spin the wheel: four students read one objective each.</li>
        <li>Hook: “Raise your hand if you have changed city, job or school in the last five years!” Don’t explain the grammar: they will discover it.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Students raise their hands and share one change. Cameras on, “Hello!” in the chat.</li></ul>
      <h4>Materials</h4>
      <ul><li>None. Students only need the video call and the chat.</li></ul>`
  },

  /* ---------------- 2 ---------------- */
  {
    section: 'warm', start: 2, dur: 4, title: 'What changed their lives?',
    body: () => `
      <h1>What changed <em>their lives?</em></h1>
      <p class="lead big"><b>Look at the picture and say the life event.</b> Then click the card to check.</p>
      ${picGame()}
      <div class="grid-2" style="align-items:start">
        ${picker('pics', { label: 'Who guesses?' })}
        <div class="card">
          <h4>${ic('trophy')} Your own big changes</h4>
          <p class="small" style="margin-bottom:10px">Type a major event in your life, then add it here.</p>
          ${chips('events', 'e.g. I moved abroad in 2022')}
        </div>
      </div>`,
    mount: bindFlips,
    notes: `
      <p class="when">0:02–0:06 · 4 min · warm-up: major life events with pictures, no grammar</p>
      <ul>
        <li>Spin the wheel: the student looks at the picture and says the life event (“She graduated from college!”). The class helps if needed. Click the card to check.</li>
        <li>Make it a race: show the picture for 5 seconds and the first student to type the sentence in the chat wins.</li>
        <li>After each card, ask: “How does life change after this?” (“You have less free time.”) Collect natural answers for slide 3. Don’t correct the grammar yet.</li>
        <li>Add real events from students to the wall.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>graduate from college · get married · have a baby · buy a house · move abroad · get promoted · have an accident · win the lottery · join a gym · retire · start a business · start university. Accept any correct past sentence.</li></ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 3 ---------------- */
  {
    section: 'warm', start: 6, dur: 3, title: 'Life changes and qualities',
    body: () => `
      <h1>Life changes and <em>qualities</em></h1>
      <p class="lead big"><b>Click a card to see the meaning.</b> Then vote.</p>
      ${wordWall()}
      <div class="card">
        <h4>${ic('chart-bar')} Which quality is the most important for success?</h4>
        ${poll('quality', ['Hard-working', 'Determined', 'Creative', 'Patient'])}
      </div>`,
    mount: bindFlips,
    notes: `
      <p class="when">0:06–0:09 · 3 min · vocabulary activation</p>
      <ul>
        <li>Spin the wheel: a student reads a word, the class guesses the meaning, then flip to check. Quick choral drill.</li>
        <li><b>Poll:</b> students show 1–4 fingers at the same time; click + for each vote. Ask one student: “Why is it important? Who do you know with this quality?”</li>
        <li>Listen for time words, <i>if</i>, <i>because</i> and <i>to</i>: write the examples you hear on a side list for later.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Any reasonable answer. Typical errors from Spanish: “do a mistake”, “I am agree”, “determinated”, “ambicious”.</li></ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 4 ---------------- */
  {
    section: 'pres', start: 9, dur: 5, title: 'Read: Sam’s big changes',
    body: () => `
      <h1>Sam’s big <em>changes</em></h1>
      ${faceRow(['sam', 'nora'], 88)}
      <p class="lead big"><b>Sam and Nora are old friends. Sam tells Nora about his life since college.</b> Read the chat message by message, then answer true or false.</p>
      ${chat('story', STORY_CHAT, { right: 'Sam', avatars: { Sam: face('sam'), Nora: face('nora') }, title: 'Sam and Nora · Chat' })}
      ${choices('story', [
        { t: 'Sam had started a business before he graduated.', a: 'A', fb: '“By the time I graduated, I <b>had already started</b> a small business.”' },
        { t: 'Everybody believed in Sam’s idea from the beginning.', a: 'B', fb: '“<b>Until</b> I met Lia, nobody had believed in my idea.”' },
        { t: 'Sam says Lia is reliable and hard-working.', a: 'A', fb: '“I knew she was <b>reliable and hard-working</b>.”' },
        { t: 'If Sam had read the contract, he wouldn’t have signed the deal.', a: 'A', fb: 'Third conditional: <b>If I had read… I wouldn’t have signed</b>.' },
        { t: 'They lost money due to Sam’s mistake.', a: 'A', fb: '“<b>Due to</b> that mistake, we lost a lot of money.”' },
        { t: 'The company is famous for its low prices.', a: 'B', fb: 'It is famous <b>for</b> its <b>customer service</b>.' }
      ])}
      ${resetBtn('story')}`,
    notes: `
      <p class="when">0:09–0:14 · 5 min · reading for meaning (no audio)</p>
      <ul>
        <li><b>Before:</b> “Sam started a business and moved abroad. What problems can he have?” Two quick ideas.</li>
        <li><b>Read:</b> click <b>Next message</b> to reveal the chat one message at a time. Spin the wheel: a student reads each message aloud (Sam is excited, Nora is curious).</li>
        <li><b>Answer:</b> thumbs up = true, thumbs down = false, everyone at the same time; then click.</li>
        <li><b>Highlight:</b> click “Highlight today’s words”. Ask: “Which happened first, graduating or starting the business?” “What qualities does Lia have?” Don’t explain: slides 5 to 8 do it.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>T, F, T, T, T, F. Highlighted: by the time, had already started, after, until, had believed, the moment, reliable and hard-working, if I had read, I wouldn’t have signed, due to, in order to, creative and determined, since, the reason why… is to, famous for, as soon as.</li></ul>
      <h4>Materials</h4>
      <ul><li>None: the chat is on screen. No audio.</li></ul>`
  },

  /* ---------------- 5 ---------------- */
  {
    section: 'pres', start: 14, dur: 5, title: 'Discover: time clauses',
    body: () => `
      <h1>What happened <em>first?</em></h1>
      <div class="grid-2" style="align-items:start">
        <div class="card tint"><p>Sam: “${hl('After')} I moved abroad, my whole life changed.”<br>Sam: “${hl('The moment')} we met, I knew she was reliable.”<br>Sam: “${hl('As soon as')} we signed our first good contract, I promised myself: never again!”</p></div>
        <div class="card tint"><p>Sam: “${hl('By the time')} I graduated, I had already started a small business.”<br>Sam: “${hl('Until')} I met Lia, nobody had believed in my idea.”</p></div>
      </div>
      <h3>Which part happened first? Click A or B.</h3>
      ${choices('first', [
        { t: 'After he graduated, he found a job.', a: 'A', fb: 'First: he <b>graduated</b>. <b>After</b> + the first event.' },
        { t: 'Before she moved abroad, she studied English.', a: 'B', fb: 'First: she <b>studied</b> English. <b>Before</b> + the second event.' },
        { t: 'Once they got married, they bought a house.', a: 'A', fb: '<b>Once</b> = soon after: the first part happened first.' },
        { t: 'As soon as she got the job, she moved to Madrid.', a: 'A', fb: '<b>As soon as</b> = soon after.' },
        { t: 'By the time she turned thirty, she had already changed careers twice.', a: 'B', fb: 'She changed careers <b>first</b> (past perfect = the earlier event).' },
        { t: 'Until I moved abroad, I had never lived alone.', a: 'B', fb: 'I had never lived alone <b>first</b> (past perfect), then I moved.' }
      ], ['First part', 'Second part'])}
      ${resetBtn('first')}
      ${reveal('Show what we discovered', `<div class="gb">
        <div class="gb-h">TIME CLAUSES</div>
        <div class="gb-f">${CL('{t|Time word} + {s|subject} + {v|verb} + {c|complement} + , + {s|subject} + {v|verb} + {c|complement}')}</div>
        <div class="gb-f">${CL('{s|Subject} + {v|verb} + {c|complement} + {t|time word} + {s|subject} + {v|verb} + {c|complement} <small>(no comma)</small>')}</div>
        <div class="gb-b">
          ${CLL('{t|Before} {s|I} {v|moved} {c|abroad}, {s|I} {v|studied} {c|English for a year}.')}
          ${CLL('{t|After} {s|he} {v|graduated}, {s|he} {v|found} {c|a job}.')}
          ${CLL('{s|They} {v|bought} {c|a house} {t|once} {s|they} {v|got} {c|married}.')}
          ${CLL('{s|She} {v|moved} {c|to Madrid} {t|as soon as} {s|she} {v|got} {c|the job}.')}
          ${CLL('{s|I} {v|called} {c|my mom} {t|the moment} {s|I} {v|got} {c|the news}.')}
          <div class="gb-box">
            ${CLL('{t|Until} {s|I} {v|moved} {c|abroad}, {s|I} {v|had never lived} {c|alone}.')}
            ${CLL('{s|She} {v|had already changed} {c|careers twice} {t|by the time} {s|she} {v|turned} {c|thirty}.')}
          </div>
        </div>
        <div class="gb-pics">${TIME_PICS.map(e => `<span>${e}</span>`).join('')}</div>
        <div class="gb-notes">
          <div><b>Once, as soon as</b><br>=<br>soon after</div>
          <div><b>The moment</b><br>=<br>at that exact moment</div>
          <div>Use the <b>simple past</b> and the <b>past perfect</b> with <b>until</b>.<br>Use the <b>simple past</b> and the <b>past perfect</b> with <b>by the time</b>.</div>
        </div>
      </div>
      <p class="note" style="margin-top:10px">Time word first: use a comma. Time word second: no comma.</p>`)}`,
    notes: `
      <p class="when">0:14–0:19 · 5 min · inductive: students find the order of events and the tenses</p>
      <ul>
        <li>Choral reading of the two cards. Ask: “Which words show time? What tense follows?” (simple past; the past perfect appears with <i>by the time</i> and <i>until</i>).</li>
        <li><b>Click A or B:</b> spin the wheel; the student says which part happened first and why. Thumbs up / down for the group.</li>
        <li>Before revealing, ask: “Is there a comma when the time word is first? And when it is second?” Then reveal the board.</li>
        <li>Point out the colour code: blue = time word, black = subject, red = verb, purple = complement. Drill: you say the first part (“Once they got married…”), students finish it with their own life event.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>A, B, A, A, B, B. Typical errors from Spanish: “Before I moved, I will study”, “until I moved abroad, I never lived alone” (past perfect is needed for the earlier event).</li></ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 6 ---------------- */
  {
    section: 'pres', start: 19, dur: 4, title: 'Discover: regrets and the third conditional',
    body: () => `
      <h1>If only I had <em>known!</em></h1>
      <div class="grid-2" style="align-items:start">
        <div class="card tint"><p>Sam: “${hl('If I had read')} the contract, ${hl('I wouldn’t have signed')} a terrible deal.”</p></div>
        <div class="card tint"><p>${hl('If they hadn’t moved')} abroad, ${hl('they wouldn’t have met')}.</p></div>
      </div>
      <p class="lead big"><b>Match each past decision with its imagined result.</b> Look at the verbs!</p>
      ${match('cond', [
        ['If I had saved money,', 'I could have bought a house.'],
        ['If he had taken the job abroad,', 'his life would have been different.'],
        ['If they hadn’t moved,', 'they wouldn’t have met.'],
        ['If she had listened to her parents,', 'she wouldn’t have quit university.'],
        ['If I had read the contract,', 'I wouldn’t have signed the deal.'],
        ['If we had started earlier,', 'we would have finished on time.']
      ], { left: 'If… (the past)', right: 'Result (the past)' })}
      <h3>Correct or wrong?</h3>
      ${choices('cond2', [
        { t: 'If I had known, I would have studied abroad.', a: 'A', fb: 'Correct: <b>had + past participle</b>, <b>would have + past participle</b>.' },
        { t: 'If I would have known, I would have studied abroad.', a: 'B', fb: 'Wrong → no <i>would</i> in the <i>if</i> part: If I <b>had known</b>…' },
        { t: 'If she had studied harder, she would pass the exam.', a: 'B', fb: 'Wrong → she would <b>have passed</b>.' },
        { t: 'If they hadn’t changed jobs, they could have stayed in the city.', a: 'A', fb: 'Correct: <b>could have</b> works too.' }
      ], ['Correct', 'Wrong'])}
      ${resetBtn('cond2')}
      ${reveal('Show what we discovered', `<div class="card tint discovery">
        <h4>${ic('lightbulb')} What we discovered: the third conditional</h4>
        <p>We use it to talk about an <b>imagined past</b>: what did NOT happen, and how things would have been different (a <b>turn of events</b>). We often feel regret.</p>
        <div class="table-wrap"><table>
          <tr><th>If part</th><th>Result part</th></tr>
          <tr><td><b>If</b> + subject + <b>past perfect</b> (had + past participle)</td><td>subject + <b>would (not) have</b> + past participle</td></tr>
          <tr><td><i>If I had read the contract,</i></td><td><i>I wouldn’t have signed the deal.</i></td></tr>
          <tr><td><i>If they hadn’t moved abroad,</i></td><td><i>they wouldn’t have met.</i></td></tr>
        </table></div>
        <p class="note">Reality: I didn’t read the contract and I signed a bad deal. Order can change: <i>I wouldn’t have signed the deal <b>if</b> I had read the contract.</i> (no comma). You can also use <b>could have</b> or <b>might have</b>.</p>
      </div>`)}`,
    notes: `
      <p class="when">0:19–0:23 · 4 min · inductive: past perfect + would have</p>
      <ul>
        <li>Choral reading of the two cards. Ask: “Did Sam read the contract? Did he sign a bad deal?” (no, yes). “Is it real or imagined?” (imagined).</li>
        <li><b>Match game:</b> spin the wheel; the student reads the pair aloud and clicks. The stopwatch times the group.</li>
        <li><b>Correct or wrong:</b> thumbs up / down at the same time. For wrong sentences, the group fixes them aloud.</li>
        <li>Reveal the table. Ask: “What tense is in the <i>if</i> part?” (past perfect). “And in the result?” (would have + past participle). Then: “What is a life decision you regret? If you had…”.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Match: the page marks it. Correct/wrong: C, W, W, C. Typical errors: “If I would have known”, “would passed”, “If I had known, I will study”.</li></ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 7 ---------------- */
  {
    section: 'pres', start: 23, dur: 4, title: 'Discover: purpose and qualities for success',
    body: () => `
      <h1>What do you need <em>to succeed?</em></h1>
      <div class="grid-2" style="align-items:start">
        <div class="card tint"><p>Sam: “${hl('In order to')} survive, we had to be creative and determined.”</p></div>
        <div class="card tint"><p>${hl('In order for')} a business ${hl('to grow')}, it needs to be reliable.</p></div>
      </div>
      <h3>Correct or wrong? Look at the first words.</h3>
      ${choices('purpose', [
        { t: 'To succeed, you should be determined.', a: 'A', fb: 'Correct: <b>to + infinitive</b>.' },
        { t: 'For succeed in a new country, you need patience.', a: 'B', fb: 'Wrong → <b>(In order) to succeed</b>…' },
        { t: 'In order to grow, a business must be creative.', a: 'A', fb: 'Correct: <b>in order to</b> is a bit more formal than <b>to</b>.' },
        { t: 'In order for a team to succeed, it needs to be reliable.', a: 'A', fb: 'Correct: <b>for + subject + to + infinitive</b> (a different subject).' },
        { t: 'In order for succeed, a team needs to work hard.', a: 'B', fb: 'Wrong → <b>In order for a team to succeed</b>… (add the subject and <i>to</i>).' },
        { t: 'To make friends abroad, you should be friendly.', a: 'A', fb: 'Correct: the same subject (<b>you</b>) makes friends and should be friendly.' }
      ], ['Correct', 'Wrong'])}
      ${resetBtn('purpose')}
      ${reveal('Show what we discovered', `<div class="gb">
        <div class="gb-h">DESCRIBING PURPOSE</div>
        <div class="gb-sub">Use infinitive clauses to say how somebody or something can reach a goal.</div>
        <div class="gb-f">${CL('(In order) {i|to} + {i|infinitive} + {g|complement} + , + {s|subject} + {m|modal} + {p|verb} + {g|complement}')}</div>
        <div class="gb-b">
          ${CLL('(In order) {i|to attract} {g|customers}, {s|a company} {m|needs to} {p|offer} {g|great service}.')}
          ${CLL('(In order) {i|to succeed} {g|abroad}, {s|you} {m|should} {p|be} {g|patient and determined}.')}
          ${CLL('(In order) {i|to grow}, {s|a business} {m|must} {p|be} {g|creative}.')}
        </div>
        <div class="gb-sub">Infinitive clauses with <b>for</b> (a different subject)</div>
        <div class="gb-f">${CL('(In order) {f|for} + {s|subject} + {i|to} + {i|infinitive} + {g|complement} + , + {s|subject} + {m|modal} + {p|verb} + {g|complement}')}</div>
        <div class="gb-b">
          ${CLL('(In order) {f|for} {s|a team} {i|to succeed}, {s|it} {m|needs to} {p|be} {g|reliable}.')}
          ${CLL('(In order) {f|for} {s|people} {i|to trust} {g|you}, {s|you} {m|should} {p|be} {g|honest}.')}
          <div class="gb-box">${CLL('(In order) {f|for} {s|students} {i|to improve}, {s|it’s} {g|important} {i|to} {p|be} {g|hard-working}.')}</div>
        </div>
      </div>`)}`,
    notes: `
      <p class="when">0:23–0:27 · 4 min · inductive: (in order) to, (in order) for…to and qualities</p>
      <ul>
        <li>Choral reading of the two cards. Ask: “What qualities do Sam and Lia need to survive?” (creative, determined). “What comes after <i>in order to</i>?” (the verb).</li>
        <li><b>Correct or wrong:</b> thumbs up / down at the same time. For wrong sentences, the group fixes them aloud. Ask: “Same subject or different subject?”</li>
        <li>Reveal the board and point out the colour code: blue = in order, orange = for, red = infinitive, green = complement, yellow = modal, purple = verb.</li>
        <li>Drill: you give a goal (“find a good job”), students say a quality needed: “To find a good job, you should be…”.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>C, W, C, C, W, C. Typical errors from Spanish: “for succeed” (para tener éxito), “for to grow”, forgetting the subject after <i>for</i>.</li></ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 8 ---------------- */
  {
    section: 'pres', start: 27, dur: 4, title: 'Discover: giving reasons',
    body: () => `
      <h1>Why did it <em>happen?</em></h1>
      <div class="grid-3" style="align-items:start">
        <div class="card tint"><p>Sam: “${hl('Since')} Lia is very ambitious, we worked day and night.”<br>Sam moved abroad ${hl('because')} he wanted a new start.</p></div>
        <div class="card tint"><p>“${hl('Due to')} that mistake, we lost a lot of money.”<br>She got the job ${hl('because of')} her experience.</p></div>
        <div class="card tint"><p>“We are famous ${hl('for')} our customer service.”<br>${hl('The reason why')} we never gave up ${hl('is to')} show everyone.</p></div>
      </div>
      <h3>Correct or wrong? Look at what follows the linking word.</h3>
      ${choices('reason', [
        { t: 'Sam moved abroad because he wanted a new start.', a: 'A', fb: 'Correct: <b>because</b> + subject + verb.' },
        { t: 'Sam moved abroad because of he wanted a new start.', a: 'B', fb: 'Wrong → <b>because of</b> + noun: because of <b>his dream</b> / <b>because</b> he wanted…' },
        { t: 'Due to her experience, she got the job.', a: 'A', fb: 'Correct: <b>due to</b> + noun phrase.' },
        { t: 'Since she is very ambitious, she works day and night.', a: 'A', fb: 'Correct: <b>since</b> = because, at the beginning.' },
        { t: 'The reason why I study English is to find a good job.', a: 'A', fb: 'Correct: <b>The reason (why) + subject + verb + is to + infinitive</b>.' },
        { t: 'The reason why I study English is find a good job.', a: 'B', fb: 'Wrong → is <b>to</b> find a good job.' }
      ], ['Correct', 'Wrong'])}
      ${resetBtn('reason')}
      ${reveal('Show what we discovered', `<div class="gb">
        <div class="gb-h">GIVING REASONS</div>
        <div class="gb-sub">BECAUSE / SINCE: they mean the same. <b>Since</b> is more formal and is usually at the beginning.</div>
        <div class="gb-f">${CL('{b|SUBJECT} + {vg|VERB} + {c|COMPLEMENT} + {k|BECAUSE / SINCE} + {b|SUBJECT} + {vg|VERB} + {c|COMPLEMENT}')}</div>
        <div class="gb-b">
          ${CLL('{b|Sam} {vg|moved} {c|abroad} {k|because} {b|he} {vg|wanted} {c|a new start}.')}
          <div class="gb-box">${CLL('{k|Since} {b|Lia} {vg|is} {c|very ambitious}, {b|we} {vg|worked} {c|day and night}.')}</div>
        </div>
        <div class="gb-sub">BECAUSE OF / DUE TO: they mean the same and go before a <b>noun or noun phrase</b>. <b>Due to</b> often sounds negative.</div>
        <div class="gb-f">${CL('{b|SUBJECT} + {vg|VERB} + {c|COMPLEMENT} + {k|BECAUSE OF / DUE TO} + NOUN OR NOUN PHRASE')}</div>
        <div class="gb-b">
          ${CLL('{b|She} {vg|got} {c|the job} {k|because of} her experience.')}
          <div class="gb-box">${CLL('{k|Due to} that mistake, {b|we} {vg|lost} {c|a lot of money}.')}</div>
        </div>
        <div class="gb-sub">FOR: often after these verbs or adjectives: <b>well-known, known, famous, admired, like, love</b></div>
        <div class="gb-f">${CL('{b|SUBJECT} + {vg|VERB} + {c|COMPLEMENT} + {k|FOR} + NOUN OR NOUN PHRASE')}</div>
        <div class="gb-b">
          ${CLL('{b|They} {vg|are} {c|famous} {k|for} their customer service.')}
          ${CLL('{b|People} {vg|admire} {c|Lia} {k|for} her determination.')}
        </div>
        <div class="gb-sub">THE REASON (WHY / THAT): often followed by a subject + a verb + complement + <b>be</b> + infinitive.</div>
        <div class="gb-f">${CL('{k|THE REASON (THAT / WHY)} + {b|SUBJECT} + {vg|VERB} + {c|COMPLEMENT} + IS + {i|INFINITIVE} + {c|COMPLEMENT}')}</div>
        <div class="gb-b">
          ${CLL('{k|The reason (why)} {b|people} {vg|move} {c|abroad} is {i|to find} {c|better jobs}.')}
          ${CLL('{k|The reason (that)} {b|I} {vg|study} {c|English} is {i|to find} {c|a good job}.')}
        </div>
      </div>`)}`,
    notes: `
      <p class="when">0:27–0:31 · 4 min · inductive: because / since / because of / due to / for / the reason</p>
      <ul>
        <li>Choral reading of the three cards. Ask: “What comes after <i>because</i>?” (a clause: subject + verb). “And after <i>because of</i> / <i>due to</i>?” (a noun). “And after <i>for</i>?” (a noun, after <i>famous</i>, <i>admire</i>…). “What comes after <i>is</i> in <i>the reason why… is</i>?” (to + verb).</li>
        <li><b>Correct or wrong:</b> thumbs up / down at the same time. For wrong sentences, the group fixes them aloud.</li>
        <li>Reveal the board; point out the colour code. Stress: <b>since</b> is more formal and usually first; <b>due to</b> often has a negative meaning.</li>
        <li>Drill with qualities: “Why is she successful?” → “Because she is determined / because of her determination / The reason why she is successful is to…”. She is admired <b>for</b> her…</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>C, W, C, C, C, W. Typical errors: “because of I…”, “due to we…”, “for” + clause, “the reason is find…” (missing <i>to</i>).</li></ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 9 ---------------- */
  {
    section: 'prac', start: 31, dur: 5, title: 'Controlled practice: choose the answer',
    body: () => `
      <h1>Don’t make the <em>same mistakes</em></h1>
      <p class="lead big"><b>Complete the sentences. Click the right option for each gap.</b></p>
      ${faceRow(['sam', 'nora'], 80)}
      ${gapfill('mix', [
        { t: '___ she got the job, she moved to Madrid.', opts: ['As soon as', 'Until', 'By the time'], a: 'As soon as' },
        { t: '___ I turned thirty, I had already changed careers twice.', opts: ['By the time', 'As soon as', 'Before'], a: 'By the time' },
        { t: 'I had never lived alone ___ I moved abroad.', opts: ['until', 'before', 'as soon as'], a: 'until' },
        { t: 'If I ___ the contract, I wouldn’t have signed the deal.', opts: ['had read', 'read', 'would read'], a: 'had read' },
        { t: 'If they hadn’t moved, they ___ met.', opts: ['wouldn’t have', 'wouldn’t', 'hadn’t'], a: 'wouldn’t have' },
        { t: 'We would have finished on time if we ___ earlier.', opts: ['had started', 'started', 'would have started'], a: 'had started' },
        { t: '___ succeed, a business has to be creative.', opts: ['In order to', 'For', 'Because'], a: 'In order to' },
        { t: '___ a business to grow, it needs good people.', opts: ['In order for', 'In order to', 'Because of'], a: 'In order for' },
        { t: 'We lost the client ___ my mistake.', opts: ['because of', 'because', 'since'], a: 'because of' },
        { t: '___ she is very ambitious, she works day and night.', opts: ['Since', 'In order to', 'Until'], a: 'Since' }
      ], { buttons: true })}`,
    notes: `
      <p class="when">0:31–0:36 · 5 min · controlled: time clauses, third conditional, purpose and reasons</p>
      <ul>
        <li><b>Think (60 s):</b> everyone reads silently and chooses mentally. No answers yet.</li>
        <li><b>Student turns:</b> spin the wheel; the student says the full sentence aloud and why (“<i>by the time</i>, because changing careers happened first”). Click the option.</li>
        <li>For each answer, ask: “Which grammar point is this? Time, conditional, purpose or reason?”</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>As soon as · By the time · until · had read · wouldn’t have · had started · In order to · In order for · because of · Since. Common errors: “would have read” in the if part, “because” + noun, “for succeed”.</li></ul>
      <h4>Materials</h4>
      <ul><li>None: the answer buttons are visible when sharing the screen.</li></ul>`
  },

  /* ---------------- 10 ---------------- */
  {
    section: 'prac', start: 36, dur: 3, title: 'Semi-controlled practice: what would have happened?',
    body: () => `
      <h1>What would have <em>happened?</em></h1>
      <p class="lead big"><b>Say what would have happened if things had been different.</b> Add a reason or a quality.</p>
      <div class="grid-2 prompt-set" style="align-items:start">
        <div class="prompts">
          ${cueRow(`${ic('airplane-tilt')} You didn’t move abroad when you were young.`, 'If I had moved abroad, I would have learned another language.')}
          ${cueRow(`${ic('piggy-bank')} She didn’t save money.`, 'If she had saved money, she could have bought a house.')}
          ${cueRow(`${ic('file-text')} He signed a contract without reading it.`, 'If he had read the contract, he wouldn’t have lost money. / Due to his mistake, he lost a lot.')}
          ${cueRow(`${ic('graduation-cap')} She quit university.`, 'If she hadn’t quit university, she would have graduated. / She regrets it because she was impatient.')}
        </div>
        <div class="prompts">
          ${cueRow(`${ic('briefcase')} They didn’t apply for the promotion.`, 'If they had applied, they might have got promoted. / In order to get promoted, you should be ambitious.')}
          ${cueRow(`${ic('rocket-launch')} He started his business with no plan.`, 'If he had made a plan, the business wouldn’t have failed. / In order for it to succeed, he needed to be reliable.')}
          ${cueRow(`${ic('users')} They didn’t listen to their partner.`, 'If they had listened, they wouldn’t have argued. / Since they were stubborn, they didn’t listen.')}
          ${cueRow(`${ic('heart')} She didn’t go to the wedding.`, 'If she had gone to the wedding, she would have met her old friends.')}
        </div>
      </div>
      ${picker('semi', { label: 'Spin a situation' })}`,
    notes: `
      <p class="when">0:36–0:39 · 3 min · semi-controlled: students build the sentences</p>
      <ul>
        <li><b>Model prompt 1</b> with a confident student: “If I had moved abroad, I would have…”.</li>
        <li><b>Spin:</b> the wheel picks a student, who chooses a prompt and says the sentence. A classmate adds a reason with <i>because</i>, <i>since</i> or <i>due to</i>, or a quality.</li>
        <li>Push for two sentences: the third conditional plus a purpose or a reason.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>See the “Model” buttons. Accept any correct third conditional. Watch: <i>had</i> + past participle in the <i>if</i> part, <i>would have</i> + past participle in the result.</li></ul>
      <h4>Materials</h4>
      <ul><li>The prompts on screen.</li></ul>`
  },

  /* ---------------- 11 ---------------- */
  {
    section: 'prod', start: 39, dur: 8, title: 'Production: my life changes',
    body: () => `
      <h1>My life <em>changes</em></h1>
      <p class="lead big"><b>Work in pairs.</b> Tell your partner about a major change in your life (real or invented): what happened, a regret, the qualities that helped you, and why.</p>
      <div class="grid-2" style="align-items:start">
        <div style="display:grid;gap:14px">
          ${picker('mistake', { label: 'Spin a topic', topics: SITUATIONS })}
          ${timerDemo(120, '2 minutes per student', 'The event · A regret · Qualities · Why')}
          <div class="card">
            <h4>${ic('chat-circle-dots')} Useful language</h4>
            <p class="small"><b>Order:</b> Before… · After… · Once… · As soon as… · The moment… · By the time… · Until…<br><b>Regret:</b> If I had… I wouldn’t have… · I wouldn’t have… if I had…<br><b>Reasons:</b> because · since · due to · because of · famous / admired for · The reason why… is to…<br><b>Purpose and qualities:</b> (In order) to… · (In order) for… to… · determined · reliable · creative</p>
          </div>
          <div class="card">
            <h4>${ic('push-pin')} Lessons learned</h4>
            <p class="small" style="margin-bottom:10px">Type the best lesson your partner learned.</p>
            ${chips('lessons', 'e.g. In order to succeed abroad, you should be patient.')}
          </div>
        </div>
        <div class="card">
          <h4>${ic('trophy')} Class challenge: collect them all!</h4>
          <p class="small" style="margin-bottom:12px">When you hear one, type it in the chat. The teacher ticks it.</p>
          ${tracker('mistake', ['Before / After', 'Once / As soon as', 'The moment', 'Until + past perfect', 'By the time + past perfect', 'If + had + past participle', 'would have + past participle', '(In order) to + verb', '(In order) for … to', 'because / since', 'because of / due to', 'famous / admired for', 'The reason why … is to', 'A quality (determined, reliable…)'])}
        </div>
      </div>`,
    notes: `
      <p class="when">0:39–0:47 · 8 min · freer speaking: telling a story of a life change</p>
      <ul>
        <li><b>Model:</b> “By the time I turned thirty, I had changed jobs twice. If I had stayed in my first job, I wouldn’t have met my husband. The reason why I moved is to learn new skills. In order to succeed, I had to be patient.”</li>
        <li><b>Pairs (breakout rooms or turns):</b> spin the wheel for a topic and start the timer. A tells the story (2 minutes); B asks “Why?” and “What would have happened if…?”. Switch roles with a new topic.</li>
        <li>Back in the main room: each student shares one lesson learned. Add the best ones to the wall and tick the tracker as expressions appear.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>“By the time I graduated, I had already got a job. If I had studied abroad, I would have learned German. I am admired for my patience.” Note errors quietly for slide 12.</li></ul>
      <h4>Materials</h4>
      <ul><li>None. Breakout rooms are optional.</li></ul>`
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
            <li><label><input type="checkbox" data-hw="a"><span><b>Practice online:</b> <a href="https://english-grammar.app/exercises/clauses/time-clauses" target="_blank" rel="noopener">English Grammar App: Time clauses</a>. Do at least one set (before, after, until, by the time).</span></label></li>
            <li><label><input type="checkbox" data-hw="b"><span><b>Practice online:</b> <a href="https://english-grammar.app/exercises/conditionals/third-conditional" target="_blank" rel="noopener">English Grammar App: Third conditional</a>. Do at least one set and check your answers.</span></label></li>
            <li><label><input type="checkbox" data-hw="c"><span><b>Practice online:</b> <a href="https://test-english.com/grammar-points/b1/clauses-contrast-purpose-reason/" target="_blank" rel="noopener">Test-English: Clauses of contrast, purpose and reason (B1)</a>. Focus on purpose and reason.</span></label></li>
          </ul>
          <button class="btn" data-act="download">${ic('download-simple')} Download homework sheet</button>
        </div>
      </div>
      <div class="card tint" style="text-align:center;padding:44px 32px">
        <div style="margin-bottom:16px">${faceRow(['sam', 'nora', 'ana', 'kenji', 'laura', 'omar', 'sofia', 'luis', 'amira', 'alex'], 72, false)}</div>
        <p style="font-size:clamp(22px,2.6vw,30px);font-weight:800;color:var(--ink);margin-bottom:10px">Thank you for participating in this class!</p>
        <h4 style="justify-content:center;font-size:clamp(24px,3vw,36px);font-weight:900">Mistakes are lessons: don’t make the same ones twice! See you at SMART ONLINE! 💡</h4>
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
      $('[data-act=download]', root).addEventListener('click', () => downloadText('Intermediate-1-Week-6-Homework.txt', HOMEWORK_TEXT));
    },
    notes: `
      <p class="when">0:47–0:50 · 3 min</p>
      <ul>
        <li><b>Vote:</b> spin the wheel; four students read one objective each. For each objective, students send 😟, 🙂 or 🤩 in the chat (or show 1, 2 or 3 fingers). Click the face once for each vote; the bars show the class result. If many say “Not yet”, give one more example.</li>
        <li>Share 2–3 errors you noted on slides 10–11 and let the class correct them.</li>
        <li>Show the three websites; send the downloaded sheet with the links after class.</li>
      </ul>
      <h4>Materials</h4>
      <ul><li>Homework sheet (download button) and the three websites.</li></ul>`
  }
];

const HOMEWORK_TEXT = `SMART ONLINE · INTERMEDIATE 1 · WEEK 6 · DON'T MAKE THE SAME MISTAKES · HOMEWORK

PRACTICE ONLINE (free)
   1) English Grammar App - Time clauses
      https://english-grammar.app/exercises/clauses/time-clauses
      Do at least one set (before, after, until, by the time).
   2) English Grammar App - Third conditional
      https://english-grammar.app/exercises/conditionals/third-conditional
      Do at least one set and check your answers.
   3) Test-English - Clauses of contrast, purpose and reason (B1)
      https://test-english.com/grammar-points/b1/clauses-contrast-purpose-reason/
      Focus on purpose and reason.

Useful patterns
   Time clauses:      Before / After / Once / As soon as / The moment + simple past, simple past
                      Until / By the time + simple past, past perfect
   Third conditional: If + past perfect, would (not) have + past participle
   Purpose:           (In order) to + verb, subject + modal + verb
                      (In order) for + subject + to + verb, subject + modal + verb
   Reasons:           because / since + subject + verb
                      because of / due to + noun
                      famous / admired for + noun
                      The reason (why / that) + subject + verb + is to + verb
`;
