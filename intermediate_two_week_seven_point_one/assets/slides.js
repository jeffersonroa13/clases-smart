'use strict';

/* No audio in this class: the interview is a chat on screen. */
const CLIPS = {};

/* "Ethics Café" interview (slide 3). [[key|…]] = today's language, highlighted on demand. */
const ETHICS_CAFE = [
  { s: 'Nora', t: 'Daniel, thanks for coming on Ethics Café. [[key|Could you tell me what happened]] that day?' },
  { s: 'Daniel', t: 'Sure. I was parking at the supermarket and I scratched a new red car. Nobody saw me.' },
  { s: 'Nora', t: "[[key|I'm curious to know how you felt]] at that moment." },
  { s: 'Daniel', t: 'Honestly? Torn. Part of me thought, “Just drive away. Nobody will ever know.”' },
  { s: 'Nora', t: '[[key|Do you mind me asking whether you considered driving away]]?' },
  { s: 'Daniel', t: "For about ten seconds, yes. I'm not proud of that." },
  { s: 'Nora', t: '[[key|I was wondering what made you change your mind]].' },
  { s: 'Daniel', t: 'There was a baby seat in the back. I imagined a tired parent finding the scratch. I felt guilty just thinking about leaving.' },
  { s: 'Nora', t: '[[key|Do you know if the owner ever found out who you were]]?' },
  { s: 'Daniel', t: 'Yes! I left a note with my phone number. She called me and thanked me. She was so relieved that someone was honest.' },
  { s: 'Nora', t: 'Last one. [[key|Would you mind telling me how you would have felt if you had driven away]]?' },
  { s: 'Daniel', t: 'Ashamed, I think. Probably for years.' }
];

/* ============================================================
   Slides
   section: warm | pres | prac | prod
   start / dur in minutes from lesson start
   ============================================================ */
const SECTIONS = {
  warm: { name: 'Warm-up', color: '#FB5607', icon: 'fire' },
  pres: { name: 'Presentation', color: '#3A86FF', icon: 'magnifying-glass' },
  prac: { name: 'Practice', color: '#8338EC', icon: 'pencil-simple-line' },
  prod: { name: 'Production', color: '#FF006E', icon: 'chats-teardrop' }
};

// Palette: Amber Gold #FFBE0B · Blaze Orange #FB5607 · Neon Pink #FF006E · Blue Violet #8338EC · Azure Blue #3A86FF
const THEME = {
  '--bg': '#FBF8FF',
  '--dots': '#ECE4FB',
  '--surface-2': '#F7F3FE',
  '--line': '#E7E0F3',
  '--line-strong': '#D5CAEA',
  '--muted': '#625B78',
  '--sun': '#FFBE0B'
};

// Top-bar rotation button: "Student: S1" (press E for the next student).
const EXPLAINER_LABEL = 'Student';
const EXPLAINER_ICON = 'student';

const hl = w => `<span class="mk mk-key">${w}</span>`;

const OBJECTIVE = 'Ask indirect questions to define feelings about a particular situation using simple and complex indirect questions.';

const resetBtn = (id, label = 'Reset answers') => `<div class="row"><button class="btn ghost" data-reset-choices="${id}">${ic('arrow-counter-clockwise')} ${label}</button></div>`;

/* Dilemma cards (slide 7) */
const DILEMMAS = [
  { icon: 'thermometer', c: '#3A86FF', name: 'The fake sick day', t: 'Your colleague asks you to tell the boss she is sick today. In fact, she is at the beach.' },
  { icon: 'heart-break', c: '#FB5607', name: 'The friend’s partner', t: 'You see your best friend’s partner on a romantic date with someone else.' },
  { icon: 'briefcase', c: '#FF006E', name: 'The boss’s mistake', t: 'Your boss blames a colleague for a mistake that you made. Nobody knows the truth.' }
];
const dilemmaCard = d => `
  <div class="card id-card" style="--c:${d.c}">
    <div class="id-av">${ic(d.icon, 'fill')}</div>
    <h4 style="justify-content:center">${d.name}</h4>
    <p>${d.t}</p>
  </div>`;
const cueRow = (cue, model) => `<div class="prompt"><span class="cue">${cue}</span>${reveal('Model', `<p class="model">${model}</p>`, 'btn ghost')}</div>`;

const PANEL_DILEMMAS = [
  'Your colleague takes office supplies home every week',
  'Your sister asks you to lie to your parents for her',
  'You can secretly read your partner’s messages',
  'You see a classmate cheating in the final exam',
  'A friend’s restaurant gave you food poisoning: do you post a bad review?',
  'You get a promotion, but your best friend at work doesn’t',
  'A shop charges you too little for a new phone',
  'Your neighbour’s dog barks all night, and the neighbour is very old and lonely'
];

/* Cartoon scenes for slides 2, 8 and 9 (same style as the avatars). */
const INKS = 'stroke="#2E2433" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
// Slide 2: a plate of terrible food, with stink lines and a fly.
const badPlate = () => `<svg class="plate-svg" viewBox="0 0 220 150" role="img" aria-label="A plate of terrible food">
  <g class="stink" fill="none" stroke="#7DBA4A" stroke-width="4" stroke-linecap="round">
    <path d="M80 60 Q70 45 80 32 Q90 20 80 6"/><path d="M110 56 Q100 40 110 28 Q120 16 110 2"/><path d="M140 60 Q130 45 140 32 Q150 20 140 6"/>
  </g>
  <ellipse cx="110" cy="112" rx="100" ry="26" fill="#fff" ${INKS}/>
  <ellipse cx="110" cy="108" rx="70" ry="15" fill="#F2EEF7" stroke="#2E2433" stroke-width="2"/>
  <path d="M58 104 Q60 80 84 82 Q92 66 112 74 Q132 62 146 80 Q166 80 162 102 Q150 114 110 114 Q70 114 58 104 Z" fill="#8C7A3C" ${INKS}/>
  <circle cx="92" cy="92" r="6" fill="#B8C94A" ${INKS}/><circle cx="126" cy="86" r="5" fill="#B8C94A" ${INKS}/><circle cx="140" cy="100" r="4" fill="#5E4B22"/><circle cx="104" cy="104" r="4" fill="#5E4B22"/>
  <path d="M150 74 L160 56 M160 56 L156 54" ${INKS} fill="none"/>
  <g class="fly"><ellipse cx="176" cy="40" rx="8" ry="6" fill="#2E2433"/><ellipse cx="172" cy="31" rx="6" ry="4" fill="#E8F4FF" stroke="#2E2433" stroke-width="2"/><ellipse cx="182" cy="31" rx="6" ry="4" fill="#E8F4FF" stroke="#2E2433" stroke-width="2"/></g>
</svg>`;
const dinnerScene = () => `
  <figure class="wonder-card scene-card" style="--c:#FB5607">
    <div class="wonder-pic scene-row">
      <span class="wonder-place">${ic('map-pin', 'fill')} Dinner at Mia’s</span><span class="wonder-ic">${ic('cooking-pot', 'fill')}</span>
      <span class="scene-face">${face('mia')}<span class="chef-hat">${ic('chef-hat', 'fill')}</span></span>
      ${badPlate()}
      <span class="scene-face">${face('alex')}<span class="sweat">💧</span></span>
    </div>
    <figcaption>Mia: “I cooked it all by myself! Do you like it?” 😊</figcaption>
  </figure>`;
// Slide 8: a TV studio with a guest in the spotlight and the panel behind a desk.
const panelScene = () => `
  <figure class="wonder-card scene-card panel-scene" style="--c:#FF006E">
    <div class="wonder-pic">
      <span class="wonder-place on-air">${ic('record', 'fill')} ON AIR · Ethics Café</span>
      <span class="spotlight"></span>
      <span class="guest">${face('nora')}<b>Guest</b></span>
      <span class="q-bub b1">?</span><span class="q-bub b2">?</span><span class="q-bub b3">?</span>
      <span class="panel-row">${['kenji', 'mia', 'omar', 'laura'].map((n, i) => `<span class="panel-face" style="--k:${i}">${face(n)}</span>`).join('')}<span class="panel-desk"><span>${ic('microphone', 'fill')} THE PANEL</span></span></span>
    </div>
    <figcaption>“I was wondering how you would feel if…” 🎙️</figcaption>
  </figure>`;
// Slide 9: a balance with two dilemmas on each side; the beam tips from side to side.
const dilemmaScale = () => `
  <figure class="wonder-card scene-card scale-scene" style="--c:#8338EC">
    <div class="wonder-pic">
      <span class="wonder-place">${ic('scales', 'fill')} Which one is the hardest?</span>
      <span class="scene-face think-l">${face('daniel')}<span class="think">🤔</span></span>
      <span class="scale">
        <span class="scale-beam">
          <span class="pan l"><span>${ic('car-profile', 'fill')}</span><span>${ic('thermometer', 'fill')}</span></span>
          <span class="pan r"><span>${ic('heart-break', 'fill')}</span><span>${ic('briefcase', 'fill')}</span></span>
        </span>
        <span class="scale-post"></span><span class="scale-base"></span>
      </span>
      <span class="scene-face think-r">${face('ana')}<span class="think">🤔</span></span>
    </div>
    <figcaption>The scratched car · The fake sick day · The friend’s partner · The boss’s mistake</figcaption>
  </figure>`;

/* Slide 3 picture: the scratched red car in the supermarket car park, drawn in the same cartoon style as the avatars. */
const scratchedCar = () => {
  const s = 'stroke="#2E2433" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
  return `<svg class="car-svg" viewBox="0 0 340 180" role="img" aria-label="A red car with a long scratch on the door">
    <ellipse cx="170" cy="160" rx="150" ry="10" fill="rgba(0,0,0,.12)"/>
    <path d="M28 128 Q22 98 52 92 L92 88 L122 48 Q128 40 140 40 L226 40 Q238 40 246 50 L276 88 L300 92 Q320 96 318 122 L316 132 Q314 140 304 140 L40 140 Q30 140 28 128 Z" fill="#E63946" ${s}/>
    <path d="M132 52 L118 86 L180 86 L180 52 Z" fill="#CFE8FF" ${s}/>
    <path d="M190 52 L190 86 L262 86 L238 54 Q234 52 228 52 Z" fill="#CFE8FF" ${s}/>
    <g class="car-seat"><path d="M212 84 L212 66 Q212 60 218 60 L230 60 Q236 60 236 66 L236 84 Z" fill="#FF8FB1" ${s}/><circle cx="224" cy="56" r="7" fill="#FFD9B8" ${s}/></g>
    <path d="M150 98 L162 98 M228 98 L240 98" ${s} fill="none"/>
    <path d="M185 88 L185 136" ${s} fill="none" opacity=".5"/>
    <circle cx="300" cy="106" r="7" fill="#FFBE0B" ${s}/>
    <path d="M30 104 L42 104" ${s} fill="none"/>
    <path class="car-scratch" d="M120 116 L138 108 L152 118 L170 106 L188 118 L204 108 L222 116 L238 110" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    <g class="car-sparks" stroke="#FFBE0B" stroke-width="3" stroke-linecap="round"><path d="M244 100 L252 92"/><path d="M248 112 L258 112"/><path d="M244 122 L252 128"/></g>
    <g ${s} fill="#2E2433"><circle cx="88" cy="140" r="22"/><circle cx="256" cy="140" r="22"/></g>
    <g fill="#C9C3D3" ${s}><circle cx="88" cy="140" r="9"/><circle cx="256" cy="140" r="9"/></g>
  </svg>`;
};
const carScene = () => `
  <figure class="wonder-card car-scene" style="--c:#3A86FF">
    <div class="wonder-pic"><span class="wonder-place">${ic('map-pin', 'fill')} Supermarket car park</span><span class="wonder-ic">${ic('warning', 'fill')}</span>${scratchedCar()}<span class="car-daniel">${face('daniel')}</span></div>
    <figcaption>Oh no! Nobody saw me… What do I do now?</figcaption>
  </figure>`;

/* "What are they thinking?" picture cards (slide 4): thoughts with I wonder + wh- / if + subject + verb. */
const WONDER = [
  { face: 'alex', icon: 'film-slate', c: '#3A86FF', place: 'At the cinema', direct: 'Why is he talking so loudly?', caption: `I wonder ${hl('why he is')} talking so loudly.` },
  { face: 'omar', icon: 'trash', c: '#FB5607', place: 'In the park', direct: 'Why do people leave their rubbish here?', caption: `I wonder ${hl('why people leave')} their rubbish here.` },
  { face: 'kate', icon: 'briefcase', c: '#8338EC', place: 'At the office', direct: 'Is she angry with me?', caption: `I wonder ${hl('if she is')} angry with me.` },
  { face: 'leo', icon: 'music-notes', c: '#FF006E', place: '3:00 a.m.', direct: 'How can they sleep with that noise?', caption: `I wonder ${hl('how they can')} sleep with that noise.` }
];
const wonderCard = (w, i) => `
  <figure class="wonder-card" style="--c:${w.c};--k:${i}">
    <div class="wonder-pic"><span class="wonder-place">${ic('map-pin', 'fill')} ${w.place}</span><span class="wonder-ic">${ic(w.icon, 'fill')}</span>${face(w.face)}</div>
    <figcaption>${w.caption}</figcaption>
  </figure>`;

const SLIDES = [
  /* ---------------- 1 ---------------- */
  {
    section: 'warm', start: 0, dur: 3, title: 'Welcome to SMART ONLINE',
    body: () => `
      <div class="so-hero">
        <img class="so-hero-logo" src="../shared/img/smart-online-logo.png" alt="SMART ONLINE">
        <h1>Welcome to SMART ONLINE!</h1>
        <div class="so-class"><span>Intermediate 2 · Week 7.1</span><span class="topic">Moral Dilemmas</span></div>
      </div>
      <h3 style="margin:6px 0 0">${ic('target')} Today’s objective</h3>
      <div class="card center" style="max-width:920px;margin:0 auto;width:100%">
        <div class="icon-badge" style="margin:0 auto 14px">${ic('scales')}</div>
        <p style="color:var(--ink);font-weight:800;font-size:clamp(19px,2vw,24px)">${OBJECTIVE}</p>
      </div>
      <div class="grid-3">
        <button class="routine" data-tool="waterfall"><div class="icon-badge">${ic('chats-circle')}</div><h4>Chat waterfall</h4><p class="muted">Type your answer. Wait. Everyone sends together on 3-2-1.</p><span class="try">Try it ${ic('arrow-right')}</span></button>
        <div class="routine"><div class="icon-badge">${ic('shuffle')}</div><h4>Who’s next?</h4><p class="muted">The wheel picks who speaks, sometimes two people together.</p></div>
        <div class="routine"><div class="icon-badge">${ic('microphone')}</div><h4>Say it together</h4><p class="muted">Unmute and repeat new phrases all at once.</p></div>
      </div>
      <div class="card">
        <h4>${ic('users-three')} Our class today</h4>
        <p style="margin-bottom:12px">Type the names; the wheel and the student button use them.</p>
        <div class="roster">${Array.from({ length: 10 }, (_, i) => `<label>S${i + 1}<input data-roster="${i}" placeholder="Name"></label>`).join('')}</div>
      </div>`,
    mount: root => {
      $$('[data-tool]', root).forEach(b => b.addEventListener('click', () => runFlash(b.dataset.tool)));
      $$('[data-roster]', root).forEach(inp => {
        inp.value = App.roster[+inp.dataset.roster] || '';
        inp.addEventListener('input', () => { App.roster[+inp.dataset.roster] = inp.value.trim(); App.saveRoster(); });
      });
    },
    notes: `
      <p class="when">0:00–0:03 · 3 min</p>
      <ul>
        <li>Welcome students to SMART ONLINE. Greet each student by name and type the names in the roster.</li>
        <li>Rehearse the chat waterfall: “Type one word: how do you feel today? Don’t send… 3-2-1!” (<kbd>W</kbd>).</li>
        <li>A student reads the objective aloud. Ask: “What’s a <i>dilemma</i>?” Elicit: a difficult choice between two options, often both bad or both good. No grammar yet.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>“A dilemma is when you don’t know what to do”, “a hard decision”.</li></ul>
      <h4>Materials</h4>
      <ul><li>None. Students only need the video call and the chat.</li></ul>`
  },

  /* ---------------- 2 ---------------- */
  {
    section: 'warm', start: 3, dur: 5, title: 'What would you do?',
    body: () => `
      <h1>What would <em>you</em> do?</h1>
      <div class="grid-2" style="align-items:center">
        ${dinnerScene()}
        <div class="so-tip" style="justify-content:center">
          <span class="so-say" style="font-size:clamp(20px,2vw,26px)">Your best friend cooks dinner for you for the first time. The food is <b>terrible</b>. She smiles and asks: “Do you like it?”</span>
        </div>
      </div>
      <div class="grid-2" style="align-items:start">
        <div class="card">
          <h4>${ic('chart-bar')} I would…</h4>
          ${poll('dinner', ['tell the truth, kindly', 'say “It’s delicious!”', 'eat it and change the topic', 'it depends on the friend'])}
        </div>
        <div class="card">
          <h4>${ic('heart')} Match the feelings</h4>
          ${match('feel', [
            ['torn', 'unable to choose between two options'],
            ['guilty', 'you know you did something wrong'],
            ['relieved', 'happy because a worry is over'],
            ['ashamed', 'embarrassed about your own behaviour'],
            ['uneasy', 'slightly worried: something feels wrong'],
            ['resentful', 'angry because you were treated unfairly']
          ], { left: 'Feeling', right: 'Meaning' })}
        </div>
      </div>`,
    notes: `
      <p class="when">0:03–0:08 · 5 min</p>
      <ul>
        <li>Read the situation with drama (pretend to taste the food). <b>Poll:</b> everyone shows 1–4 fingers at the same time; click + for each vote.</li>
        <li>Ask the minority group: “Why?” One sentence each.</li>
        <li><b>Match:</b> students call out pairs (“1 is D!”). Then quick chat waterfall: “How would you feel if you lied to your friend? One word.”</li>
        <li>Ask a student a <i>direct</i> question (“How would you feel?”), then the same question indirectly (“I’m curious to know how you would feel.”). Ask: “Which one sounds softer?” Don’t explain yet.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>“I would tell her the truth because…”, “I’d feel guilty / uneasy / torn.” Students may confuse <i>ashamed</i> and <i>embarrassed</i>: ashamed = about your morals.</li></ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 3 ---------------- */
  {
    section: 'pres', start: 8, dur: 6, title: 'Read: Ethics Café',
    body: () => `
      <h1>Ethics Café: <em>the scratched car</em></h1>
      <p class="lead">Nora hosts a podcast about real dilemmas. Today she interviews Daniel. Read: what did he do, and how did he feel?</p>
      <div class="split">
        ${chat('cafe', ETHICS_CAFE, { right: 'Nora', avatars: { Nora: 'microphone-stage', Daniel: 'user' }, title: 'Ethics Café · Episode 12' })}
        <div style="display:grid;gap:14px">
          ${carScene()}
          ${mcq({ id: 'ec1', group: 'EC', n: 1, q: 'How did Daniel feel just after he scratched the car?', options: { A: 'relieved', B: 'torn', C: 'resentful' }, answer: 'B', why: { A: 'The owner felt relieved, not Daniel.', B: '“Honestly? Torn.”', C: 'Nobody treated him unfairly.' } })}
          ${mcq({ id: 'ec2', group: 'EC', n: 2, q: 'Why did he change his mind?', options: { A: 'The owner called him.', B: 'He saw a baby seat in the car.', C: 'Someone was watching.' }, answer: 'B', why: { A: 'She called after he left the note.', B: '“There was a baby seat in the back.”', C: '“Nobody saw me.”' } })}
          <div class="card tint"><h4>${ic('magnifying-glass')} Look at Nora’s questions</h4><p>Click “Highlight today’s words”. Are they normal questions? Do they all end with “?”</p></div>
        </div>
      </div>`,
    notes: `
      <p class="when">0:08–0:14 · 6 min</p>
      <ul>
        <li><b>Picture first:</b> show the scratched car. Ask: “What happened? What would you do?” Two quick answers, then read.</li>
        <li><b>Role reading:</b> press <kbd>E</kbd> twice to choose Nora and Daniel. Click “Next message”; they read with feeling. Everyone else reads silently.</li>
        <li><b>Questions 1–2:</b> waterfall A/B/C, then check. Ask: “How do you know?”</li>
        <li>Highlight Nora’s questions. Ask: “Why doesn’t Nora say <i>What happened? How did you feel?</i>” Elicit: it’s a sensitive topic, so she sounds polite and gentle.</li>
        <li><b>Think-pair-share:</b> pick two students: “Would you leave a note? How would you feel?” They answer each other; others react 👍 / 👎.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>1 B · 2 B. “Not all of them end with a question mark: <i>I’m curious to know…</i> and <i>I was wondering…</i> end with a full stop.”</li></ul>
      <h4>Materials</h4>
      <ul><li>The chat on screen (no audio).</li></ul>`
  },

  /* ---------------- 4 ---------------- */
  {
    section: 'pres', start: 14, dur: 8, title: 'Discover: simple indirect questions',
    body: () => `
      <h1>Direct or indirect: <em>what changes?</em></h1>
      <h3>1 · What are they thinking? Read the thoughts.</h3>
      <div class="wonder-grid">${WONDER.map(wonderCard).join('')}</div>
      ${choices('wonder1', [
        { t: 'In the yellow thoughts, <b>is / can</b> come <b>after</b> the person: <i>he is, she is, they can</i>.', a: 'A', fb: 'True: Why <b>is he</b>…? → I wonder why <b>he is</b>…' },
        { t: '“Why <b>do</b> people leave…?” → “I wonder why people leave…”: <b>do</b> disappears.', a: 'A', fb: 'True: no <b>do / does / did</b> after <i>I wonder</i>.' },
        { t: 'For a yes/no question (<i>Is she angry?</i>) we add <b>if</b>.', a: 'A', fb: 'True: I wonder <b>if</b> she is angry.' },
        { t: 'The thoughts end with a question mark.', a: 'B', fb: 'False: <i>I wonder…</i> is a statement (a question in your head) → full stop.' }
      ])}
      ${resetBtn('wonder1', 'Reset part 1')}
      ${reveal('Show the direct questions', `<div class="card tint"><div class="table-wrap"><table>
        <tr><th>The question in their head</th><th>What they say</th></tr>
        ${WONDER.map(w => `<tr><td>${w.direct}</td><td>${w.caption}</td></tr>`).join('')}
      </table></div></div>`)}
      <h3>2 · Now look at Nora’s questions</h3>
      <div class="table-wrap"><table>
        <tr><th>Direct question</th><th>Nora’s indirect question</th></tr>
        <tr><td>What happened?</td><td>Could you tell me ${hl('what happened')}?</td></tr>
        <tr><td>How <b>did</b> you <b>feel</b>?</td><td>I’m curious to know ${hl('how you felt')}.</td></tr>
        <tr><td><b>Did</b> you <b>consider</b> driving away?</td><td>Do you mind me asking ${hl('whether you considered')} driving away?</td></tr>
        <tr><td>What <b>made</b> you change your mind?</td><td>I was wondering ${hl('what made you')} change your mind.</td></tr>
        <tr><td><b>Did</b> the owner <b>find</b> out?</td><td>Do you know ${hl('if the owner found')} out?</td></tr>
      </table></div>
      <h3>3 · True or false? Look at the table.</h3>
      ${choices('simple1', [
        { t: 'In indirect questions, <b>do / does / did</b> disappear.', a: 'A', fb: 'True: how <b>did</b> you feel → how you <b>felt</b>.' },
        { t: 'After the opener, the word order is like a statement: <b>subject + verb</b>.', a: 'A', fb: 'True: how <b>you felt</b>, what <b>made you</b>…' },
        { t: 'For yes/no questions, we add <b>if</b> or <b>whether</b>.', a: 'A', fb: 'True: whether you considered / if the owner found out.' },
        { t: 'Every indirect question ends with a question mark.', a: 'B', fb: 'False: “I was wondering… / I’m curious to know…” are statements → full stop.' }
      ])}
      ${resetBtn('simple1', 'Reset part 3')}
      <h3>4 · Correct or wrong?</h3>
      ${choices('simple2', [
        { t: 'Could you tell me why <b>did you lie</b>?', a: 'B', fb: 'Wrong → why <b>you lied</b>.' },
        { t: 'Do you know <b>whether she told</b> the truth?', a: 'A', fb: 'Correct.' },
        { t: 'I wonder <b>if he feels</b> guilty.', a: 'A', fb: 'Correct (and no “?”).' },
        { t: 'Can you tell me <b>where is</b> the car?', a: 'B', fb: 'Wrong → where the car <b>is</b>.' },
        { t: 'I’d like to know <b>do you regret</b> it.', a: 'B', fb: 'Wrong → <b>if / whether you regret</b> it.' },
        { t: 'Do you have any idea <b>who scratched</b> the car?', a: 'A', fb: 'Correct: <i>who</i> is the subject, so the order doesn’t change.' }
      ], ['Correct', 'Wrong'])}
      ${resetBtn('simple2', 'Reset part 4')}
      ${reveal('Show what we discovered', `<div class="card tint discovery">
        <h4>${ic('lightbulb')} What we discovered</h4>
        <p><b>Opener + wh-word / if / whether + subject + verb</b></p>
        <div class="forms"><span>Could you tell me…?</span><span>Do you know…?</span><span>Do you have any idea…?</span><span>Do you mind me asking…?</span><span>I’m curious to know… .</span><span>I wonder… .</span><span>I was wondering… .</span></div>
        <p class="note">No <b>do / does / did</b>: how you <b>felt</b> · <b>be / can</b> go after the subject: why <b>he is</b>, how <b>they can</b> · Yes/no → <b>if / whether</b> · Opener is a question → “?” · Opener is a statement → “.”</p>
      </div>`)}`,
    notes: `
      <p class="when">0:14–0:22 · 8 min · inductive: students find the rules</p>
      <ul>
        <li><b>Part 1 · Pictures:</b> four students read one thought each (<kbd>E</kbd>). Ask: “Is this a question? Do they say it to someone?” (No: it’s a question in their head.) Ask: “What’s the normal question?” Students say it; then reveal the direct questions to compare. True/false: thumbs up / down, all at once.</li>
        <li>Quick transform (waterfall): “Why are you so tired?” → “I wonder why you are so tired.”</li>
        <li><b>Part 2:</b> two students read Nora’s table: one the direct column, one the indirect column. Ask: “What disappeared? What moved?”</li>
        <li><b>Part 3:</b> thumbs up = true, thumbs down = false, all at once. Click and let a student explain using the table.</li>
        <li><b>Part 4:</b> chat waterfall C or W. For wrong ones, the group fixes the sentence aloud.</li>
        <li>Choral drill of the six openers with soft, polite intonation. Before revealing, ask the group to complete the formula aloud.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Part 1: T, T, T, F. Part 3: T, T, T, F. Part 4: W, C, C, W, W, C. Common errors: “I wonder why <b>is he</b>…”, keeping <i>did</i>, “where is the car” after an opener, missing <i>if/whether</i>, adding “?” after <i>I wonder</i>.</li></ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 5 ---------------- */
  {
    section: 'pres', start: 22, dur: 6, title: 'Discover: complex indirect questions',
    body: () => `
      <h1>Go deeper: <em>complex</em> indirect questions</h1>
      <p class="lead">Nora’s last question was longer: “Would you mind telling me ${hl('how you would have felt')} ${hl('if you had driven')} away?” Look at more examples.</p>
      <div class="grid-2" style="align-items:start">
        <div class="card">
          <h4>${ic('circle')} Simple</h4>
          <p>Do you know ${hl('why she lied')}?<br>Can you tell me ${hl('if you regret')} it?<br>I wonder ${hl('how he felt')}.</p>
        </div>
        <div class="card tint">
          <h4>${ic('stack')} Complex</h4>
          <p>I was wondering ${hl('whether you would feel')} guilty ${hl('if you drove')} away.<br>Would you mind telling me ${hl('how you would have reacted')} ${hl('if your boss had asked')} you to lie?<br>I’d be interested to know ${hl('what you think')} the right thing ${hl('would be')}.<br>I’d love to know ${hl('whether or not')} you’d tell your friend.</p>
        </div>
      </div>
      <h3>1 · Simple or complex?</h3>
      ${choices('cx1', [
        { t: 'Do you know where the supermarket is?', a: 'A', fb: 'Simple: one clause after the opener.' },
        { t: 'I’m curious to know how you would feel if your best friend lied to you.', a: 'B', fb: 'Complex: would + if-clause.' },
        { t: 'Could you tell me what you think she should do?', a: 'B', fb: 'Complex: a second “inside” question (what you think + she should do).' },
        { t: 'Do you have any idea who called?', a: 'A', fb: 'Simple.' },
        { t: 'I was wondering whether or not you’d have told the truth if nobody had asked.', a: 'B', fb: 'Complex: whether or not + 3rd conditional.' },
        { t: 'Can I ask why you felt so uneasy?', a: 'A', fb: 'Simple.' }
      ], ['Simple', 'Complex'])}
      ${resetBtn('cx1', 'Reset part 1')}
      <h3>2 · Correct or wrong?</h3>
      ${choices('cx2', [
        { t: 'Would you mind telling me how <b>would you feel</b> if he lied?', a: 'B', fb: 'Wrong → how <b>you would feel</b>.' },
        { t: 'I was wondering <b>whether you’d feel</b> guilty if you lied to her.', a: 'A', fb: 'Correct.' },
        { t: 'I’d love to know <b>if or not</b> you’d tell the truth.', a: 'B', fb: 'Wrong → <b>whether or not</b> (or “whether you’d tell the truth or not”).' },
        { t: 'Do you have any idea what <b>you’d do</b> if you saw a friend stealing?', a: 'A', fb: 'Correct.' },
        { t: 'Could you tell me what <b>do you think</b> the right thing is?', a: 'B', fb: 'Wrong → what <b>you think</b> the right thing is.' },
        { t: 'I’d be interested to know how you <b>would have reacted</b> if you <b>had been</b> there.', a: 'A', fb: 'Correct: 3rd conditional inside an indirect question.' }
      ], ['Correct', 'Wrong'])}
      ${resetBtn('cx2', 'Reset part 2')}
      ${reveal('Show what we discovered', `<div class="card tint discovery">
        <h4>${ic('lightbulb')} What we discovered</h4>
        <p><b>Complex</b> = longer opener + embedded clause with <b>would / could / should</b> + often an <b>if-clause</b> or a second “inside” question.</p>
        <div class="forms"><span>…whether you <b>would</b> feel… <b>if</b> you kept…</span><span>…how you <b>would have</b> reacted <b>if</b> … <b>had</b>…</span><span>…what <b>you think</b> she <b>should</b> do</span><span><b>whether or not</b> (never “if or not”)</span></div>
        <p class="note">The order stays <b>subject + verb</b> everywhere: how <b>you would</b> feel, what <b>you think</b>.</p>
      </div>`)}`,
    notes: `
      <p class="when">0:22–0:28 · 6 min · inductive</p>
      <ul>
        <li>Choral reading of the complex column. Ask: “What makes these longer? What extra pieces do you see?” (would, if-clauses, <i>what you think</i>, <i>whether or not</i>).</li>
        <li><b>Part 1:</b> chat waterfall S or C, then click. Ask a student to say why.</li>
        <li><b>Part 2:</b> thumbs up/down, all at once. The group corrects the wrong ones.</li>
        <li>Quick challenge: turn “Would you forgive him?” into a complex indirect question with an if-clause. Two students try; the class votes the most natural one.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Part 1: S, C, C, S, C, S. Part 2: W, C, W, C, W, C. “I was wondering whether you would forgive him if he apologised.”</li></ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 6 ---------------- */
  {
    section: 'prac', start: 28, dur: 7, title: 'Controlled practice: the interviewer',
    body: () => `
      <h1>Be the <em>interviewer</em></h1>
      <p class="lead">You interview people about their dilemmas. Choose the best option for each gap.</p>
      ${gapfill('ctrl', [
        { t: '“Where did you scratch the car?” → Could you tell me where ___ the car?', opts: ['you scratched', 'did you scratch', 'you did scratch'], a: 'you scratched' },
        { t: '“Do you feel guilty?” → I’d like to know ___ you feel guilty.', opts: ['whether', 'that', 'do'], a: 'whether' },
        { t: '“Why did she lie to her friend?” → Do you have any idea why ___ to her friend?', opts: ['she lied', 'did she lie', 'she did lie'], a: 'she lied' },
        { t: '“What would you do in my situation?” → I was wondering what you ___ in my situation.', opts: ['would do', 'would you do', 'do would'], a: 'would do' },
        { t: 'Would you mind telling me how you ___ if your partner read your messages?', opts: ['would feel', 'would you feel', 'will feel'], a: 'would feel' },
        { t: 'I’m curious to know whether you felt ___ after you left the note: was the worry over?', opts: ['relieved', 'resentful', 'torn'], a: 'relieved' },
        { t: 'I’d love to know whether ___ you would tell your boss.', opts: ['or not', 'if not', 'not'], a: 'or not' },
        { t: 'Could you tell me what ___ the right thing to do is?', opts: ['you think', 'do you think', 'think you'], a: 'you think' },
        { t: 'I’d be interested to know how you would have reacted if you ___ the truth.', opts: ['had known', 'knew', 'would know'], a: 'had known' },
        { t: 'I was wondering why you felt so torn ___', opts: ['.', '?'], a: '.' }
      ], { buttons: true })}`,
    notes: `
      <p class="when">0:28–0:35 · 7 min · controlled: simple and complex indirect questions + feelings</p>
      <ul>
        <li><b>Think (90 s):</b> everyone reads silently and chooses mentally.</li>
        <li><b>Student turns:</b> press <kbd>E</kbd>; the student gives the answer and the reason (“no <i>did</i> in indirect questions”). Click the option so everyone sees it.</li>
        <li>For doubtful items, do a chat waterfall before clicking.</li>
        <li>After checking, say “simple or complex?” for items 4, 5, 8 and 9: the class answers chorally.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>you scratched · whether · she lied · would do · would feel · relieved · or not · you think · had known · “.”</li></ul>
      <h4>Materials</h4>
      <ul><li>None: the options are buttons, visible when sharing the screen.</li></ul>`
  },

  /* ---------------- 7 ---------------- */
  {
    section: 'prac', start: 35, dur: 7, title: 'Semi-controlled practice: dilemma cards',
    body: () => `
      <h1>Ask about <em>feelings</em></h1>
      <p class="lead">Build an indirect question from each cue. Then a classmate answers with a feeling: <b>torn, guilty, relieved, ashamed, uneasy, resentful</b>.</p>
      <div class="grid-3">${DILEMMAS.map(dilemmaCard).join('')}</div>
      <div class="grid-2 prompt-set" style="align-items:start">
        <div class="prompts">
          ${cueRow('Could you tell me / what / do / first? (sick day)', 'Could you tell me what you would do first?')}
          ${cueRow('I’m curious to know / whether / feel guilty / if / lie to the boss (sick day)', 'I’m curious to know whether you would feel guilty if you lied to the boss.')}
          ${cueRow('Do you have any idea / how / your friend / react? (partner)', 'Do you have any idea how your friend would react?')}
          ${cueRow('Would you mind telling me / whether or not / tell your friend (partner)', 'Would you mind telling me whether or not you would tell your friend?')}
        </div>
        <div class="prompts">
          ${cueRow('I was wondering / why / people / feel so torn / in situations like this', 'I was wondering why people feel so torn in situations like this.')}
          ${cueRow('Can I ask / how / feel / if / your colleague / lose their job? (boss)', 'Can I ask how you would feel if your colleague lost their job?')}
          ${cueRow('I’d be interested to know / what / you think / the right thing / be (boss)', 'I’d be interested to know what you think the right thing would be.')}
          ${cueRow('Your turn: a complex question about any card!', 'Free: e.g. “I was wondering whether you would have told your boss if you had been sure nobody would find out.”')}
        </div>
      </div>
      ${picker('semi', { label: 'Spin who asks', topics: DILEMMAS.map(d => d.name) })}`,
    notes: `
      <p class="when">0:35–0:42 · 7 min · semi-controlled: students build the questions, answers are free</p>
      <ul>
        <li>Three students read the dilemma cards aloud (<kbd>E</kbd>).</li>
        <li><b>Model cue 1</b> with a confident student: you ask, they answer with a feeling word and a reason.</li>
        <li><b>Chat waterfall:</b> everyone writes the question for cue 2; 3-2-1-send; compare, then reveal the model.</li>
        <li><b>Spin:</b> the student picked asks about the card on the wheel, using any cue (or their own question), and chooses a classmate to answer. Chain: the person who answers asks next.</li>
        <li>Push for complex questions in the second half (cues 5–8).</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>See the “Model” buttons. Answers: “Honestly, I’d feel torn because…”, “I think I’d feel uneasy if I didn’t tell her.”</li></ul>
      <h4>Materials</h4>
      <ul><li>The dilemma cards on screen.</li></ul>`
  },

  /* ---------------- 8 ---------------- */
  {
    section: 'prod', start: 42, dur: 8, title: 'The ethics panel',
    body: () => `
      <h1>The ethics <em>panel</em></h1>
      <p class="lead">Spin a guest and a dilemma. The panel (everyone else) interviews the guest with indirect questions about their feelings and choices.</p>
      ${panelScene()}
      <div class="split">
        <div style="display:grid;gap:14px">
          ${picker('panel', { label: 'Spin guest & dilemma', topics: PANEL_DILEMMAS })}
          ${timerDemo(60, '1 minute: prepare', 'Panel: write 2 questions, at least one complex.')}
          ${timerDemo(120, '2 minutes: interview', 'Ask gently. The guest answers with feelings.')}
        </div>
        <div style="display:grid;gap:14px">
          <div class="card">
            <h4>${ic('chat-circle-dots')} Openers</h4>
            <p class="small">Could you tell me…? · Do you know if…? · Do you have any idea…? · Would you mind telling me…? · Do you mind me asking…? · I was wondering… · I’m curious to know… · I’d be interested to know…</p>
          </div>
          <div class="card">
            <h4>${ic('trophy')} Class challenge: collect them all!</h4>
            <p class="small" style="margin-bottom:12px">When you hear one, type it in the chat. The teacher ticks it.</p>
            ${tracker('panel', ['Could you tell me…?', 'Do you know if…?', 'Would you mind telling me…?', 'I was wondering whether…', 'I’m curious to know…', 'whether or not', '…would … if …', '…would have … if … had …', 'what you think…', 'torn / guilty / relieved', 'ashamed / uneasy / resentful'])}
          </div>
        </div>
      </div>`,
    notes: `
      <p class="when">0:42–0:50 · 8 min · 3 rounds of about 2–3 minutes</p>
      <ul>
        <li><b>Round 1, you model:</b> you are the first guest. Answer with feeling words and reasons.</li>
        <li>Then spin a guest and a dilemma. Start the <b>1-minute timer</b>: the whole panel writes 2 questions at the same time.</li>
        <li>Start the <b>2-minute timer</b>. Panel members ask in turn (<kbd>E</kbd> to choose who asks next). The guest answers with at least one feeling word per answer.</li>
        <li>Listeners type any structure they hear in the chat; tick the tracker. Goal: all 11 by the end.</li>
        <li>Note errors (word order, <i>if or not</i>) for the feedback moment on slide 10.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>“I was wondering whether you would tell your parents if your sister asked you to lie.” · “Honestly, I’d feel torn, because…”</li></ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 9 ---------------- */
  {
    section: 'prod', start: 50, dur: 6, title: 'The toughest dilemma',
    body: () => `
      <h1>The <em>toughest</em> dilemma</h1>
      ${dilemmaScale()}
      <div class="grid-2" style="align-items:start">
        <div class="card">
          <h4>${ic('chart-bar')} Vote: which dilemma is the hardest?</h4>
          ${poll('toughest', ['The scratched car', 'The fake sick day', 'The friend’s partner', 'The boss’s mistake'])}
        </div>
        <div class="card">
          <h4>${ic('users-three')} Think · pair · share</h4>
          <ol class="small" style="margin:0;padding-left:20px;display:grid;gap:6px">
            <li><b>Think (30 s):</b> write one complex indirect question about the winning dilemma.</li>
            <li><b>Pair:</b> the wheel picks two students. A asks; B answers with a feeling and a reason. Swap.</li>
            <li><b>Share:</b> everyone posts their question below. Vote for the best one!</li>
          </ol>
          ${picker('pair', { label: 'Spin a pair' })}
        </div>
      </div>
      <div class="card">
        <h4>${ic('star')} Best question of the day</h4>
        ${chips('bestq', 'e.g. I was wondering whether you’d forgive your friend if…')}
      </div>`,
    notes: `
      <p class="when">0:50–0:56 · 6 min</p>
      <ul>
        <li><b>Vote:</b> everyone shows 1–4 fingers at the same time; click the votes.</li>
        <li><b>Think-pair-share:</b> 30 seconds to write. Spin twice for a pair (or spin once and the student chooses a partner). Do 2 pairs.</li>
        <li><b>Share:</b> chat waterfall with all the questions. Add 5–6 to the wall. The class votes the best one with reactions; celebrate the winner.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>“I’d be interested to know how you would have felt if your boss had found out the truth.”</li></ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 10 ---------------- */
  {
    section: 'prod', start: 56, dur: 4, title: 'Exit ticket & homework',
    body: () => `
      <h1>Exit ticket & <em>homework</em></h1>
      <div class="grid-2">
        <div class="card" style="display:grid;gap:14px">
          <h4>${ic('target')} 1 · Today’s objective</h4>
          <ul class="check-list">
            <li><label><span>${ic('scales')}</span><span>${OBJECTIVE}</span></label></li>
          </ul>
          <h4>${ic('smiley')} 2 · How confident do you feel now?</h4>
          <div class="conf emoji">${[[1, '😟', 'Not yet'], [2, '🙂', 'Almost'], [3, '🤩', 'I’ve got it!']].map(([n, e, t]) => `<button data-conf="${n}" title="${t}"><span>${e}</span><small>${t}</small></button>`).join('')}</div>
        </div>
        <div class="card" style="display:grid;gap:12px;align-content:start">
          <h4>${ic('house-line')} Homework</h4>
          <ul class="check-list">
            <li><label><input type="checkbox" data-hw="a"><span><b>The Ethics Café interview:</b> Interview a friend or family member about a moral dilemma (yours or one from class). Write 8 questions (4 simple and 4 complex indirect questions) and their answers. Each answer includes a feeling word (torn, guilty, relieved, ashamed, uneasy, resentful).</span></label></li>
            <li><label><input type="checkbox" data-hw="b"><span><b>Practise online:</b> <a href="https://test-english.com/grammar-points/b1-b2/indirect-questions/" target="_blank" rel="noopener">Test-English: Indirect questions (B1+)</a>. Read the explanation and do the exercises; the website checks your answers.</span></label></li>
          </ul>
          <button class="btn" data-act="download">${ic('download-simple')} Download homework sheet</button>
        </div>
      </div>
      <div class="card tint" style="text-align:center;padding:44px 32px">
        <div class="icon-badge" style="margin:0 auto 18px;width:84px;height:84px;font-size:44px;border-radius:24px">${ic('hand-waving')}</div>
        <p style="font-size:clamp(22px,2.6vw,30px);font-weight:800;color:var(--ink);margin-bottom:10px">Thank you for participating in this class!</p>
        <h4 style="justify-content:center;font-size:clamp(24px,3vw,36px);font-weight:900">I was wondering whether you know how great you were today. You were amazing!</h4>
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
      $$('[data-hw]', root).forEach(c => {
        c.checked = Store.get('hw:' + c.dataset.hw, false);
        c.addEventListener('change', () => Store.set('hw:' + c.dataset.hw, c.checked));
      });
      $('[data-act=download]', root).addEventListener('click', () => downloadText('Intermediate-2-Week-7.1-Homework.txt', HOMEWORK_TEXT));
    },
    notes: `
      <p class="when">0:56–1:00 · 4 min</p>
      <ul>
        <li><b>1 · Objective:</b> a student reads it aloud. “Can we do this now?”</li>
        <li><b>2 · Confidence:</b> students send 😟, 🙂 or 🤩 in the chat; click the most common one. Ask one 😟 student: “Simple or complex: which is harder?”</li>
        <li>Explain the homework in 60 seconds; send the downloaded sheet and the website link after class.</li>
      </ul>
      <h4>Materials</h4>
      <ul><li>Homework sheet (download button) and the practice website.</li></ul>`
  }
];

const HOMEWORK_TEXT = `SMART ONLINE · INTERMEDIATE 2 · WEEK 7.1 · MORAL DILEMMAS · HOMEWORK

THE ETHICS CAFÉ INTERVIEW

Interview a friend or a family member about a moral dilemma (a real one, or one from class:
the scratched car, the fake sick day, the friend's partner, the boss's mistake).

Write 8 questions and their answers:
  - 4 SIMPLE indirect questions
      e.g. Could you tell me what happened? / Do you know if anyone saw you?
  - 4 COMPLEX indirect questions
      e.g. I was wondering whether you would feel guilty if you drove away after scratching a car.
           Would you mind telling me how you would have reacted if your boss had asked you to lie?

Every answer includes a feeling word:
  torn · guilty · relieved · ashamed · uneasy · resentful

PRACTISE ONLINE (free)
  Test-English - Indirect questions (B1+)
  https://test-english.com/grammar-points/b1-b2/indirect-questions/
  Read the explanation and do the exercises. The website checks your answers.

Useful patterns
  Opener + wh-word / if / whether + SUBJECT + VERB
  No do / does / did:      How did you feel? -> I'm curious to know how you felt.
  Yes/no questions:        if / whether (whether or not, never "if or not")
  Complex:                 ...whether you WOULD feel ... IF you kept ...
                           ...how you WOULD HAVE reacted IF ... HAD ...
                           ...what YOU THINK she should do
  Question opener -> "?"   (Could you tell me...?)
  Statement opener -> "."  (I was wondering... / I'm curious to know...)
`;
