'use strict';

/* No audio in this class: the dialogue is a chat on screen. */
const CLIPS = {};

/* First day in the SMART ONLINE group chat (slide 3). [[key|…]] = today's language, highlighted on demand. */
const FIRST_DAY = [
  { s: 'Kate', t: 'Hi everyone! [[key|I am]] Kate. [[key|I am]] your teacher. 😊 [[key|What is]] your name?' },
  { s: 'Leo', t: 'Hello! My name [[key|is]] Leo. [[key|I am]] from Brazil.' },
  { s: 'Kate', t: 'Nice to meet you, Leo! [[key|How old are you]]?' },
  { s: 'Leo', t: "[[key|I'm]] 24. [[key|I'm]] a student." },
  { s: 'Mia', t: "Hi! [[key|I'm]] Mia. [[key|I'm not]] from Brazil. [[key|I'm]] from Mexico. 🇲🇽" },
  { s: 'Kate', t: '[[key|Are you]] a student too, Mia?' },
  { s: 'Mia', t: "No, [[key|I'm not]]. [[key|I'm]] a nurse." },
  { s: 'Leo', t: '[[key|Where are you]] from in Mexico?' },
  { s: 'Mia', t: "[[key|I'm]] from Monterrey. [[key|It's]] a big city." },
  { s: 'Leo', t: '[[key|Who is]] the girl in your photo?' },
  { s: 'Mia', t: "[[key|She's]] my sister, Sofía. [[key|She's]] 19. [[key|We are]] best friends!" },
  { s: 'Kate', t: "Welcome, Mia and Leo! [[key|You are]] a great group. [[key|We are]] a team! 🎉" }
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
  '--sun': '#FFBE0B',
  '--title-font': '"Fredoka", "Nunito", system-ui, sans-serif',
  '--title-weight': '600'
};

// Top-bar rotation button: "Student: S1" (press E for the next student).
const EXPLAINER_LABEL = 'Student';
const EXPLAINER_ICON = 'student';

const hl = w => `<span class="mk mk-key">${w}</span>`;

const OBJECTIVES = [
  ['user-list', 'Apply subject pronouns in order to refer to people’s personal information.'],
  ['equals', 'Use the verb to be in affirmative, negative and yes/no questions.'],
  ['question', 'Make and answer questions with wh.']
];

/* Row of cartoon faces (shared/avatars.js). names = CAST keys; labels = show the names. */
const faceRow = (names, size = 84, labels = true) => `<div class="face-row pop" style="--size:${size}px">${names.map((n, k) => `<div class="face" style="--k:${k}">${face(n)}${labels ? CAST[n].label : ''}</div>`).join('')}</div>`;

const resetBtn = (id, label = 'Reset answers') => `<div class="row"><button class="btn ghost" data-reset-choices="${id}">${ic('arrow-counter-clockwise')} ${label}</button></div>`;

/* Student ID cards used in practice (slide 8). */
const PEOPLE = [
  { faces: ['kenji'], c: '#3A86FF', name: 'Kenji', rows: [['Age', '28'], ['From', 'Tokyo, Japan'], ['Job', 'chef'], ['Phone', '555 0193']] },
  { faces: ['ana', 'luis'], c: '#FB5607', name: 'Ana & Luis', rows: [['Age', '35 and 37'], ['From', 'Lima, Peru'], ['Job', 'teachers'], ['Email', 'analuis@mail.com']] },
  { faces: ['amira'], c: '#FF006E', name: 'Amira', rows: [['Age', '21'], ['From', 'Cairo, Egypt'], ['Job', 'student'], ['Birthday', 'May 9']] }
];
const idCard = p => `
  <div class="card id-card" style="--c:${p.c}">
    <div class="id-av pic${p.faces.length > 1 ? ' duo' : ''}">${p.faces.map(n => face(n)).join('')}</div>
    <h4 style="justify-content:center">${p.name}</h4>
    <dl>${p.rows.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl>
  </div>`;
const cueRow = (cue, model) => `<div class="prompt"><span class="cue">${cue}</span>${reveal('Model', `<p class="model">${model}</p>`, 'btn ghost')}</div>`;

const SLIDES = [
  /* ---------------- 1 ---------------- */
  {
    section: 'warm', start: 0, dur: 3, title: 'Welcome to SMART ONLINE',
    body: () => `
      <div class="so-hero">
        <img class="so-hero-logo" src="../shared/img/smart-online-logo.png" alt="SMART ONLINE">
        <h1>Welcome to SMART ONLINE!</h1>
        <div class="so-class"><span>Basic 1 · Week 2</span><span class="topic">Ask and Tell</span></div>
        <div style="margin-top:18px">${faceRow(['kate', 'leo', 'mia', 'kenji', 'amira', 'omar', 'sofia'], 78, false)}</div>
      </div>
      <h3 style="margin:6px 0 0">${ic('target')} Today’s objectives</h3>
      <div class="grid-3">
        ${OBJECTIVES.map(([icon, t], i) => `<div class="card center"><div class="icon-badge" style="margin:0 auto 14px">${ic(icon)}</div><h4>${i + 1}</h4><p style="color:var(--ink);font-weight:700;font-size:18px">${t}</p></div>`).join('')}
      </div>
      <div class="grid-2">
        <button class="routine" data-tool="waterfall"><div class="icon-badge">${ic('chats-circle')}</div><h4>Chat waterfall</h4><p class="muted">Type your answer. Wait. Everyone sends together on 3-2-1.</p><span class="try">Try it ${ic('arrow-right')}</span></button>
        <div class="routine"><div class="icon-badge">${ic('shuffle')}</div><h4>Who’s next?</h4><p class="muted">The wheel picks who speaks, sometimes two people together.</p></div>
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
        <li>Welcome students to SMART ONLINE with energy. Greet each student by name and type the names in the roster.</li>
        <li>Rehearse the chat waterfall: “Type your name… don’t send… 3-2-1!” (<kbd>W</kbd>).</li>
        <li>Ask three students to read one objective each. Keep it light: no grammar explanations today, we discover it together.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Names in the chat; simple greetings: “Hi!”, “Hello, teacher!”</li></ul>
      <h4>Materials</h4>
      <ul><li>None. Students only need the video call and the chat.</li></ul>`
  },

  /* ---------------- 2 ---------------- */
  {
    section: 'warm', start: 3, dur: 5, title: 'Guess who!',
    body: () => `
      <h1>Hello! <em>Guess who?</em></h1>
      <div class="so-tip" style="justify-content:center">
        <span class="so-av pic">${face('kate')}</span>
        <span class="so-say">“Hi! My name is ___. I’m from ___.” Type it in the chat. Wait for 3-2-1!</span>
      </div>
      <div class="card">
        <h4>${ic('chats-circle')} Our class wall</h4>
        ${chips('hello', 'e.g. My name is Laura. I’m from Cali.')}
      </div>
      <h3>Read the clues. Who is it?</h3>
      <div class="grid-3">
        <div class="card riddle"><div class="mystery">${mystery('#FFE1D0')}</div><h4>${ic('microphone-stage')} Clue card 1</h4><p>She is a singer.<br>She is from Barranquilla, Colombia.<br>She isn’t an actress.</p>${reveal('Who is she?', '<p class="who">Shakira</p>', 'btn line')}</div>
        <div class="card riddle"><div class="mystery">${mystery('#FFE1D0')}</div><h4>${ic('soccer-ball')} Clue card 2</h4><p>He is a football player.<br>He is from Argentina.<br>He isn’t tall.</p>${reveal('Who is he?', '<p class="who">Lionel Messi</p>', 'btn line')}</div>
        <div class="card riddle"><div class="icon-badge" style="margin:0 auto 4px;width:92px;height:92px;font-size:48px;border-radius:50%">${ic('buildings', 'fill')}</div><h4>${ic('map-pin')} Clue card 3</h4><p>It is a big city.<br>It is in France.<br>It is famous for a tower.</p>${reveal('What is it?', '<p class="who">Paris</p>', 'btn line')}</div>
      </div>`,
    notes: `
      <p class="when">0:03–0:08 · 5 min</p>
      <ul>
        <li><b>Model first:</b> “Hi! My name is [your name]. I’m from [city].” Choral repeat: everyone unmutes and says <i>“Hi! My name is…”</i> at the same time.</li>
        <li><b>Chat waterfall:</b> everyone types their sentence, 3-2-1-send. Add 5–6 to the wall and read them aloud: “Laura is from Cali!”. Don’t explain <i>is</i>; just use it.</li>
        <li><b>Clue cards:</b> read card 1 aloud with drama. Students write the answer in the chat (waterfall), then reveal. For cards 2 and 3, ask a student (<kbd>E</kbd>) to read the clues.</li>
        <li>Ask: “Card 1: <i>she</i>. Card 2: <i>he</i>. Card 3: <i>it</i>. Why?” Just collect ideas; we come back to this on slide 4.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>“My name is… I’m from…”, “Shakira!”, “Messi!”, “Paris!”. Possible errors: “I from Bogotá”: recast (“Oh, you <b>are</b> from Bogotá!”) without correcting explicitly.</li></ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 3 ---------------- */
  {
    section: 'pres', start: 8, dur: 6, title: 'Read: first day at SMART ONLINE',
    body: () => `
      <h1>First day at <em>SMART ONLINE</em></h1>
      <p class="lead">Kate is the teacher. Leo and Mia are new students. Read their messages: who are they?</p>
      <div class="split">
        ${chat('firstday', FIRST_DAY, { right: 'Kate', avatars: { Kate: face('kate'), Leo: face('leo'), Mia: face('mia') }, title: 'SMART ONLINE · Basic 1' })}
        <div style="display:grid;gap:14px">
          ${mcq({ id: 'fd1', group: 'FD', n: 1, q: 'Where is Leo from?', options: { A: 'Mexico', B: 'Brazil', C: 'Peru' }, answer: 'B', why: { A: 'Mia is from Mexico.', B: '“I am from Brazil.”', C: 'Nobody is from Peru.' } })}
          ${mcq({ id: 'fd2', group: 'FD', n: 2, q: 'Is Mia a student?', options: { A: 'Yes, she is.', B: 'No, she isn’t. She’s a nurse.', C: 'No, she isn’t. She’s a teacher.' }, answer: 'B', why: { A: '“No, I’m not.”', B: '“I’m a nurse.”', C: 'Kate is the teacher.' } })}
          ${mcq({ id: 'fd3', group: 'FD', n: 3, q: 'Who is Sofía?', options: { A: 'Mia’s sister', B: 'the teacher', C: 'Leo’s friend' }, answer: 'A', why: { A: '“She’s my sister, Sofía.”' } })}
        </div>
      </div>`,
    notes: `
      <p class="when">0:08–0:14 · 6 min</p>
      <ul>
        <li><b>Role reading:</b> you are Kate. Press <kbd>E</kbd> to choose Leo and Mia. Click “Next message”; each student reads their line aloud. Everyone else reads silently.</li>
        <li><b>Questions 1–3:</b> waterfall A/B/C in the chat, then check. Ask “How do you know?” and let a student read the line.</li>
        <li>Click “Highlight today’s words”. Ask: “What words do you see many times?” (<i>I’m, is, are, she’s, what, where, who</i>). Don’t explain; slides 4–6 are for discovering.</li>
        <li><b>Think-pair-share:</b> pick two students: “Are you like Leo or like Mia?” They answer each other in one sentence: “I’m a student, like Leo.”</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>1 B · 2 B · 3 A. Highlighted words: I am / I’m, is, are, I’m not, are you, she’s, what, where, who, how old.</li></ul>
      <h4>Materials</h4>
      <ul><li>The chat on screen (no audio).</li></ul>`
  },

  /* ---------------- 4 ---------------- */
  {
    section: 'pres', start: 14, dur: 5, title: 'Discover: I, you, he, she…',
    body: () => `
      <h1>Who is <em>who?</em></h1>
      ${faceRow(['mia', 'sofia', 'leo', 'kate'], 96)}
      <div class="card tint center">
        <p style="font-size:20px">Mia: “${hl('I’m')} from Mexico. Sofía? ${hl('She’s')} my sister. ${hl('We are')} best friends!” &nbsp;·&nbsp; Leo: “${hl('I’m')} 24.”<br>Kate: “${hl('You are')} a great group.” &nbsp;·&nbsp; Mia: “Monterrey? ${hl('It’s')} a big city.”</p>
      </div>
      <h3>1 · Talk about them: which word?</h3>
      ${choices('pron1', [
        { t: '<b>Leo</b> is from Brazil. → ___ is from Brazil.', a: 'A', fb: 'Leo = a man/boy → <b>he</b>' },
        { t: '<b>Mia</b> is a nurse. → ___ is a nurse.', a: 'B', fb: 'Mia = a woman/girl → <b>she</b>' },
        { t: '<b>Monterrey</b> is big. → ___ is big.', a: 'C', fb: 'a city, a thing, an animal → <b>it</b>' },
        { t: '<b>Mia and Sofía</b> are sisters. → ___ are sisters.', a: 'D', fb: 'two or more people → <b>they</b>' },
        { t: '<b>My phone number</b> is 555 0193. → ___ is 555 0193.', a: 'C', fb: 'a thing → <b>it</b>' },
        { t: '<b>Leo and Kate</b> are online. → ___ are online.', a: 'D', fb: '<b>they</b>' }
      ], ['he', 'she', 'it', 'they'])}
      ${resetBtn('pron1', 'Reset part 1')}
      <h3>2 · Talk about you and me</h3>
      ${choices('pron2', [
        { t: 'Mia talks about Mia: “___ am a nurse.”', a: 'A', fb: 'me → <b>I</b> (always a capital letter!)' },
        { t: 'Kate talks to Leo: “___ are a student.”', a: 'B', fb: 'the person I talk to → <b>you</b>' },
        { t: 'Mia talks about Mia + Sofía: “___ are best friends.”', a: 'C', fb: 'me + other people → <b>we</b>' },
        { t: 'Kate talks to the class: “___ are a great group.”', a: 'B', fb: '<b>you</b> = one person or many people' }
      ], ['I', 'you', 'we'])}
      ${resetBtn('pron2', 'Reset part 2')}
      ${reveal('Show what we discovered', `<div class="card tint discovery">
        <h4>${ic('lightbulb')} What we discovered</h4>
        <div class="table-wrap"><table>
          <tr><th>one</th><th>more than one</th></tr>
          <tr><td><b>I</b> = me</td><td><b>we</b> = me + others</td></tr>
          <tr><td><b>you</b> = the person I talk to</td><td><b>you</b> = the people I talk to</td></tr>
          <tr><td><b>he</b> = Leo · <b>she</b> = Mia · <b>it</b> = Monterrey, my phone</td><td><b>they</b> = Mia and Sofía</td></tr>
        </table></div>
      </div>`)}`,
    notes: `
      <p class="when">0:14–0:19 · 5 min · inductive: students find the pattern</p>
      <ul>
        <li>Choral reading of the quotes. Point to yourself (“I”), to the camera (“you”), to a photo of a man/woman (“he / she”).</li>
        <li><b>Part 1:</b> students show the answer with fingers: 1 = he, 2 = she, 3 = it, 4 = they. Everyone at the same time; then click. Ask “Why <i>it</i>?” for Monterrey and the phone number.</li>
        <li><b>Part 2:</b> chat waterfall for each sentence. Then quick game: say a name in the class; students say <i>he</i> or <i>she</i>. Say “Laura and me”: <i>we</i>.</li>
        <li>Before revealing, ask the group to complete the table aloud.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Part 1: he, she, it, they, it, they. Part 2: I, you, we, you. Common confusion: <i>it</i> for people, or <i>he</i> for things: ask “Is Monterrey a person?”</li></ul>
      <h4>Materials</h4>
      <ul><li>Optional: photos of a man, a woman and a city to show on camera.</li></ul>`
  },

  /* ---------------- 5 ---------------- */
  {
    section: 'pres', start: 19, dur: 6, title: 'Discover: am, is, are',
    body: () => `
      <h1>am, is, are: <em>what’s the pattern?</em></h1>
      <div class="grid-2" style="align-items:start">
        <div class="card tint">
          <h4>${ic('plus-circle')} Affirmative</h4>
          <p>${hl('I am')} Kate. / ${hl('I’m')} 24.<br>${hl('She is')} my sister. / ${hl('She’s')} 19.<br>${hl('We are')} a team. / ${hl('You are')} a great group.</p>
        </div>
        <div class="card tint">
          <h4>${ic('minus-circle')} Negative</h4>
          <p>${hl('I’m not')} from Brazil.<br>Mia ${hl('isn’t')} a student. (is not)<br>Leo and Mia ${hl('aren’t')} teachers. (are not)</p>
        </div>
      </div>
      <h3>1 · Which form? Look at the word before it.</h3>
      ${choices('be1', [
        { t: 'I ___ from Mexico.', a: 'A', fb: '<b>I am</b> → I’m' },
        { t: 'He ___ 24.', a: 'B', fb: '<b>he / she / it is</b> → he’s' },
        { t: 'They ___ sisters.', a: 'C', fb: '<b>we / you / they are</b> → they’re' },
        { t: 'It ___ a big city.', a: 'B', fb: '<b>it is</b> → it’s' },
        { t: 'We ___ online.', a: 'C', fb: '<b>we are</b> → we’re' },
        { t: 'You ___ my teacher.', a: 'C', fb: '<b>you are</b> → you’re' }
      ], ['am', 'is', 'are'])}
      ${resetBtn('be1', 'Reset part 1')}
      <h3>2 · Questions: what moves?</h3>
      <div class="table-wrap"><table>
        <tr><th>Sentence</th><th>Question</th><th>Short answers</th></tr>
        <tr><td>You ${hl('are')} a student.</td><td>${hl('Are')} you a student?</td><td>Yes, I am. / No, I’m not.</td></tr>
        <tr><td>She ${hl('is')} from Peru.</td><td>${hl('Is')} she from Peru?</td><td>Yes, she is. / No, she isn’t.</td></tr>
        <tr><td>They ${hl('are')} online.</td><td>${hl('Are')} they online?</td><td>Yes, they are. / No, they aren’t.</td></tr>
      </table></div>
      ${choices('be2', [
        { t: '<b>Are you</b> from Colombia?', a: 'A', fb: 'Correct: <b>Are</b> + you…?' },
        { t: '<b>You are</b> a nurse?', a: 'B', fb: 'Wrong → <b>Are you</b> a nurse?' },
        { t: 'Is Leo a student? <b>Yes, he is.</b>', a: 'A', fb: 'Correct.' },
        { t: 'Is Mia a teacher? <b>Yes, she’s.</b>', a: 'B', fb: 'Wrong → Yes, she <b>is</b>. (no ’s at the end)' },
        { t: 'Are they from Japan? <b>No, they aren’t.</b>', a: 'A', fb: 'Correct.' },
        { t: '<b>I amn’t</b> a teacher.', a: 'B', fb: 'Wrong → <b>I’m not</b> a teacher.' }
      ], ['Correct', 'Wrong'])}
      ${resetBtn('be2', 'Reset part 2')}
      ${reveal('Show what we discovered', `<div class="card tint discovery">
        <h4>${ic('lightbulb')} What we discovered</h4>
        <div class="table-wrap"><table>
          <tr><th></th><th>➕</th><th>➖</th><th>❓</th></tr>
          <tr><td><b>I</b></td><td>am · I’m</td><td>I’m not</td><td>Am I…?</td></tr>
          <tr><td><b>he · she · it</b></td><td>is · ’s</td><td>isn’t</td><td>Is she…?</td></tr>
          <tr><td><b>we · you · they</b></td><td>are · ’re</td><td>aren’t</td><td>Are you…?</td></tr>
        </table></div>
        <p class="note">Question: <b>am / is / are</b> goes first. Short answer: “Yes, I <b>am</b>.” / “No, she <b>isn’t</b>.”</p>
      </div>`)}`,
    notes: `
      <p class="when">0:19–0:25 · 6 min · inductive</p>
      <ul>
        <li>Choral reading of the affirmative and negative cards. Ask: “After <i>I</i>? After <i>she</i>? After <i>we</i>?” Let students say <i>am, is, are</i> before you do.</li>
        <li><b>Part 1:</b> chat waterfall for each sentence (type am/is/are), then click. Choral drill with contractions: I’m, he’s, she’s, it’s, we’re, you’re, they’re.</li>
        <li><b>Questions table:</b> read one sentence and its question. “What moved?” (am/is/are goes first). Then ask a real question to a student: “Are you a student?”; elicit the short answer.</li>
        <li><b>Part 2:</b> thumbs up = correct, thumbs down = wrong, everyone at the same time. For wrong ones, the group fixes the sentence aloud.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Part 1: am, is, are, is, are, are. Part 2: C, W, C, W, C, W. Typical errors: “I is”, “You are a nurse?” (rising intonation only), “Yes, she’s.”</li></ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 6 ---------------- */
  {
    section: 'pres', start: 25, dur: 5, title: 'Discover: wh- questions',
    body: () => `
      <h1>What? Where? Who? <em>Ask and tell!</em></h1>
      <p class="lead">Match each question with its answer. Call out the pairs: “1 is C!”</p>
      ${match('wh', [
        ['What’s your name?', 'My name is Leo.'],
        ['Where are you from?', 'I’m from Mexico.'],
        ['How old are you?', 'I’m 24.'],
        ['Who is she?', 'She’s my sister, Sofía.'],
        ['What’s your phone number?', 'It’s 555 0193.'],
        ['What’s your email?', 'It’s leo.silva@mail.com.'],
        ['When is your birthday?', 'It’s on May 9.']
      ], { left: 'Questions', right: 'Answers' })}
      <h3>Which question word?</h3>
      ${choices('whw', [
        { t: '___ is your teacher? Kate!', a: 'C', fb: 'a person → <b>Who</b>' },
        { t: '___ is Monterrey? In Mexico.', a: 'B', fb: 'a place → <b>Where</b>' },
        { t: '___ is your job? I’m a nurse.', a: 'A', fb: 'a thing / information → <b>What</b>' },
        { t: '___ old is Sofía? She’s 19.', a: 'D', fb: 'age → <b>How</b> old' }
      ], ['What', 'Where', 'Who', 'How'])}
      ${resetBtn('whw')}
      ${reveal('Show what we discovered', `<div class="card tint discovery">
        <h4>${ic('lightbulb')} What we discovered</h4>
        <div class="forms"><span><b>What</b> → name, job, number, email</span><span><b>Where</b> → place</span><span><b>Who</b> → person</span><span><b>How old</b> → age</span><span><b>When</b> → date, time</span></div>
        <p class="note"><b>Wh- word + am / is / are + subject?</b><br>Where <b>are you</b> from? · Who <b>is she</b>? · What’s = What <b>is</b></p>
      </div>`)}`,
    notes: `
      <p class="when">0:25–0:30 · 5 min · inductive</p>
      <ul>
        <li><b>Match:</b> students call out pairs (“1 is C!”). Click the pairs; the stopwatch makes it a group race.</li>
        <li>Choral drill of the seven questions with falling intonation. Then ask two or three real questions to students (“Laura, what’s your email?”).</li>
        <li><b>Question words:</b> chat waterfall for each item, then click.</li>
        <li>Before revealing, ask: “Where does <i>are</i> go? Before or after <i>you</i>?”</li>
        <li><b>Pair moment:</b> pick two students. A asks B two questions from the match; B answers; swap.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Who, Where, What, How. Errors to listen for: “Where you are from?”, “How many years you have?” (Spanish transfer: recast to “How old are you?”).</li></ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 7 ---------------- */
  {
    section: 'prac', start: 30, dur: 7, title: 'Controlled practice: Leo’s profile',
    body: () => `
      <h1>Complete the <em>conversation</em></h1>
      <p class="lead">Leo meets a new classmate, Amira. Click the right option for each gap.</p>
      ${faceRow(['leo', 'amira', 'omar'], 96)}
      ${gapfill('ctrl', [
        { t: 'Leo: Hi! ___ name is Leo. What’s your name?', opts: ['My', 'I', 'He'], a: 'My' },
        { t: 'Amira: Hello, Leo! ___ Amira.', opts: ['I’m', 'I’s', 'I are'], a: 'I’m' },
        { t: 'Leo: ___ are you from, Amira?', opts: ['Where', 'Who', 'How old'], a: 'Where' },
        { t: 'Amira: I’m from Cairo. ___ is a big city in Egypt.', opts: ['It', 'She', 'They'], a: 'It' },
        { t: 'Leo: ___ you a teacher?', opts: ['Are', 'Is', 'Am'], a: 'Are' },
        { t: 'Amira: No, I’m ___. I’m a student.', opts: ['not', 'isn’t', 'aren’t'], a: 'not' },
        { t: 'Leo: ___ is the man in your photo?', opts: ['Who', 'What', 'Where'], a: 'Who' },
        { t: 'Amira: That’s my brother, Omar. ___ is 26.', opts: ['He', 'She', 'It'], a: 'He' },
        { t: 'Leo: Is Omar a student too? · Amira: No, he ___. He’s a doctor.', opts: ['isn’t', 'aren’t', 'not'], a: 'isn’t' },
        { t: 'Amira: Omar and I ___ very close. We talk every day!', opts: ['are', 'is', 'am'], a: 'are' }
      ], { buttons: true })}`,
    notes: `
      <p class="when">0:30–0:37 · 7 min · controlled: every topic (pronouns, be + / − / ?, wh- questions)</p>
      <ul>
        <li><b>Think (90 s):</b> everyone reads silently and chooses mentally. No answers yet.</li>
        <li><b>Student turns:</b> press <kbd>E</kbd>; the student says the answer and why (“<i>It</i>, because Cairo is a city”). Click the option on screen so everybody sees it.</li>
        <li>For doubtful items, do a quick waterfall before clicking.</li>
        <li>Check answers, then <b>role-play:</b> two students read the full conversation as Leo and Amira. Swap with another pair.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>My · I’m · Where · It · Are · not · Who · He · isn’t · are. Common errors: “I’s”, “she” for Cairo, “aren’t” after <i>he</i>.</li></ul>
      <h4>Materials</h4>
      <ul><li>None: everything is on screen. The answer buttons are visible when sharing the screen.</li></ul>`
  },

  /* ---------------- 8 ---------------- */
  {
    section: 'prac', start: 37, dur: 7, title: 'Semi-controlled practice: ID cards',
    body: () => `
      <h1>Ask and tell: <em>ID cards</em></h1>
      <p class="lead">Use the cards. Make the question and answer it with <b>he, she, it, they</b>.</p>
      <div class="grid-3">${PEOPLE.map(idCard).join('')}</div>
      <div class="grid-2 prompt-set" style="align-items:start">
        <div class="prompts">
          ${cueRow('Kenji / from Mexico?', 'Is he from Mexico? No, he isn’t. He’s from Japan.')}
          ${cueRow('How old / Amira?', 'How old is she? She’s 21.')}
          ${cueRow('Ana and Luis / teachers?', 'Are they teachers? Yes, they are.')}
          ${cueRow('Where / Ana and Luis / from?', 'Where are they from? They’re from Lima, Peru.')}
        </div>
        <div class="prompts">
          ${cueRow('What / Kenji’s job?', 'What’s his job? He’s a chef.')}
          ${cueRow('Amira / a teacher?', 'Is she a teacher? No, she isn’t. She’s a student.')}
          ${cueRow('When / Amira’s birthday?', 'When is her birthday? It’s on May 9.')}
          ${cueRow('Your turn: a question for a classmate!', 'Free: e.g. “Are you from Bogotá?” · “What’s your job?”')}
        </div>
      </div>
      ${picker('semi', { label: 'Spin who asks', topics: ['Kenji', 'Amira', 'Ana & Luis', 'a classmate'] })}`,
    notes: `
      <p class="when">0:37–0:44 · 7 min · semi-controlled: students build the questions and answers</p>
      <ul>
        <li><b>Model prompt 1</b> with a confident student: you ask, they answer from the card.</li>
        <li><b>Chat waterfall:</b> everyone writes the question for prompt 2; 3-2-1-send; compare, reveal the model.</li>
        <li><b>Spin:</b> the student picked asks a question about the person on the wheel (any prompt, or a new question). They choose a classmate to answer. Continue chain-style: the person who answers asks next.</li>
        <li>Last prompt: free questions to real classmates. Encourage negative answers: “No, I’m not. I’m from…”.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>See the “Model” buttons. Accept contractions or full forms. Watch for <i>his/her</i>: if students say “What is he job?”, recast “What’s <b>his</b> job?” without a lesson on possessives.</li></ul>
      <h4>Materials</h4>
      <ul><li>The ID cards on screen.</li></ul>`
  },

  /* ---------------- 9 ---------------- */
  {
    section: 'prod', start: 44, dur: 7, title: 'Meet my classmate',
    body: () => `
      <h1>Meet my <em>classmate</em></h1>
      <p class="lead">Spin for a pair. Interview your classmate, then tell the class about them with <b>he</b> or <b>she</b>.</p>
      <div class="split">
        <div style="display:grid;gap:14px">
          ${picker('meet', { label: 'Spin the interviewer' })}
          ${timerDemo(60, '1 minute: prepare', 'Everyone writes 4 questions.')}
          ${timerDemo(90, '90 seconds: interview', 'Ask and answer. Go!')}
          <div class="card">
            <h4>${ic('chat-circle-dots')} Question bank</h4>
            <p class="small">What’s your name? · Where are you from? · How old are you? · What’s your job? · When is your birthday? · Who is your best friend? · Are you a student? · Is your city big?</p>
          </div>
        </div>
        <div style="display:grid;gap:14px">
          <div class="card tint">
            <h4>${ic('megaphone')} Tell the class</h4>
            <div class="so-tip"><span class="so-av pic">${face('laura')}</span><span class="so-say">Hi! I’m Laura.</span></div>
            <p style="margin-top:10px">“This is <b>Laura</b>. <b>She’s</b> from Cali. <b>She’s</b> 30. <b>She isn’t</b> a student; <b>she’s</b> an engineer. Her best friend is Ana. <b>They are</b> neighbours.”</p>
          </div>
          <div class="card">
            <h4>${ic('trophy')} Class challenge: collect them all!</h4>
            <p class="small" style="margin-bottom:12px">When you hear one, type it in the chat. The teacher ticks it.</p>
            ${tracker('meet', ['I’m / I’m not', 'he’s / she’s', 'isn’t / aren’t', 'they are', 'Are you…?', 'Yes, I am / No, I’m not', 'What…?', 'Where…?', 'Who…?', 'How old…?'])}
          </div>
        </div>
      </div>`,
    notes: `
      <p class="when">0:44–0:51 · 7 min · 2–3 pairs interview, everyone reports</p>
      <ul>
        <li>Start the <b>1-minute timer</b>: everyone writes 4 questions at the same time.</li>
        <li><b>Spin:</b> the interviewer chooses a partner. Start the <b>90-second timer</b>; they interview in front of the group. The rest listen and note one fact.</li>
        <li>The interviewer reports to the class with <i>he/she</i>. Then the listeners add one fact in the chat (waterfall): “She’s 30!”.</li>
        <li>Tick the tracker as structures appear. Goal: all 10 before slide 10.</li>
        <li>With many students, keep interviews to 60 seconds so 3 pairs can speak.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Real personal information with he/she/they and am/is/are. Note errors quietly for the feedback moment on slide 11.</li></ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 10 ---------------- */
  {
    section: 'prod', start: 51, dur: 5, title: 'Hot seat: famous people',
    body: () => `
      <h1>Hot seat: <em>who am I?</em></h1>
      <div class="hot-face">${mystery()}</div>
      <p class="lead">One student is a famous person (secret!). The class asks <b>yes/no</b> and <b>wh-</b> questions. Guess in 10 questions!</p>
      <div class="grid-2" style="align-items:start">
        <div style="display:grid;gap:14px">
          ${picker('hot', { label: 'Spin the hot seat' })}
          ${timerDemo(120, '2 minutes per round', 'Ask fast! Max 10 questions.')}
        </div>
        <div style="display:grid;gap:14px">
          <div class="card">
            <h4>${ic('question')} Ask</h4>
            <p class="small">Are you a man / a woman? · Are you a singer / an actor / a player? · Are you from the USA? · Where are you from? · Are you young? · Are you alive?</p>
          </div>
          <div class="card">
            <h4>${ic('chat-teardrop-text')} Answer</h4>
            <p class="small">Yes, I am. · No, I’m not. · I’m from… · I’m a…</p>
          </div>
          <div class="card tint">
            <h4>${ic('users-three')} Talk about the guess</h4>
            <p class="small">“Is <b>he</b> Bad Bunny?” · “I think <b>she</b> is Taylor Swift!”</p>
          </div>
        </div>
      </div>`,
    notes: `
      <p class="when">0:51–0:56 · 5 min · 2 rounds</p>
      <ul>
        <li><b>Secret identity:</b> send a famous name privately in the chat to the student in the hot seat (or let them choose one).</li>
        <li>Start the timer. The class asks questions in turns (unmute or chat). The hot-seat student answers only with short answers or wh- answers.</li>
        <li>Before a guess, students discuss with he/she: “Is he a singer? I think he is Maluma.”</li>
        <li>Round 2: the student who guessed goes to the hot seat.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>“Are you a woman?” “No, I’m not.” “Where are you from?” “I’m from Puerto Rico.” “Is he Bad Bunny?”</li></ul>
      <h4>Materials</h4>
      <ul><li>A short list of famous people the class knows (singers, footballers, actors) to send privately.</li></ul>`
  },

  /* ---------------- 11 ---------------- */
  {
    section: 'prod', start: 56, dur: 4, title: 'Exit ticket & homework',
    body: () => `
      <h1>Exit ticket & <em>homework</em></h1>
      <div class="grid-2">
        <div class="card" style="display:grid;gap:14px">
          <h4>${ic('target')} 1 · Today’s objectives</h4>
          <ul class="check-list">
            ${OBJECTIVES.map(([icon, t]) => `<li><label><span>${ic(icon)}</span><span>${t}</span></label></li>`).join('')}
          </ul>
          <h4>${ic('smiley')} 2 · How confident do you feel now?</h4>
          <div class="conf emoji">${[[1, '😟', 'Not yet'], [2, '🙂', 'Almost'], [3, '🤩', 'I’ve got it!']].map(([n, e, t]) => `<button data-conf="${n}" title="${t}"><span>${e}</span><small>${t}</small></button>`).join('')}</div>
        </div>
        <div class="card" style="display:grid;gap:12px;align-content:start">
          <h4>${ic('house-line')} Homework</h4>
          <ul class="check-list">
            <li><label><input type="checkbox" data-hw="a"><span><b>My ID card and my person:</b> Make your own ID card (name, age, city, job, birthday). Then write 6 sentences about a family member or friend with <i>he/she</i>: 4 affirmative and 2 negative. Finish with 3 wh- questions you can ask them, with their answers.</span></label></li>
          </ul>
          <button class="btn" data-act="download">${ic('download-simple')} Download homework sheet</button>
        </div>
      </div>
      <div class="card tint" style="text-align:center;padding:44px 32px">
        <div style="margin-bottom:16px">${faceRow(['kate', 'leo', 'mia', 'sofia', 'kenji', 'ana', 'luis', 'amira', 'omar', 'laura'], 72, false)}</div>
        <p style="font-size:clamp(22px,2.6vw,30px);font-weight:800;color:var(--ink);margin-bottom:10px">Thank you for participating in this class!</p>
        <h4 style="justify-content:center;font-size:clamp(24px,3vw,36px);font-weight:900">You are amazing. We are a team! See you next class at SMART ONLINE.</h4>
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
      $('[data-act=download]', root).addEventListener('click', () => downloadText('Basic-1-Week-2-Homework.txt', HOMEWORK_TEXT));
    },
    notes: `
      <p class="when">0:56–1:00 · 4 min</p>
      <ul>
        <li><b>1 · Objectives:</b> three students read one objective each. “Did we do this today?”</li>
        <li><b>2 · Confidence:</b> students send 😟, 🙂 or 🤩 in the chat (or as a reaction); click the most common one. Ask one 😟 student: “Which objective is difficult?”</li>
        <li>Explain the homework in 60 seconds; send the downloaded sheet after class.</li>
      </ul>
      <h4>Materials</h4>
      <ul><li>Homework sheet (download button).</li></ul>`
  }
];

const HOMEWORK_TEXT = `SMART ONLINE · BASIC 1 · WEEK 2 · ASK AND TELL · HOMEWORK

MY ID CARD AND MY PERSON

1. Make your ID card:
   Name: ______   Age: ______   City / country: ______
   Job: ______    Birthday: ______

2. Choose a family member or a friend. Write 6 sentences with HE or SHE:
   - 4 affirmative  (She is my sister. She's 19. She's from Monterrey...)
   - 2 negative     (She isn't a teacher. She isn't from Bogotá.)

3. Write 3 wh- questions you can ask this person, and their answers:
   e.g. Where are you from? - I'm from Monterrey.

Useful patterns
   I am (I'm) · I'm not
   he / she / it is ('s) · isn't
   we / you / they are ('re) · aren't
   Are you a student? Yes, I am. / No, I'm not.
   What's your name? · Where are you from? · How old are you?
   Who is she? · When is your birthday?
`;
