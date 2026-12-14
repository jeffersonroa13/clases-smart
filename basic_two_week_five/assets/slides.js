'use strict';

/* ============================================================
   Audio (synthetic voices; drop audio/<ID>.mp3 next to index.html to use a recording)
   ============================================================ */
const CLIPS = {
  HR: {
    title: 'Welcome home, Leo! The house rules', level: 'A2', length: '45 s', rate: .9,
    lines: [
      { s: 'Mia', v: 'f', t: 'Welcome home, Leo! Here are the house rules. [[key|Make your bed]] every morning, and [[key|don’t leave your clothes on the floor]].' },
      { s: 'Leo', v: 'm2', t: 'OK, no problem.' },
      { s: 'Mia', v: 'f', t: 'We have dinner at seven. [[key|Set the table]] on Mondays and Wednesdays, please. And [[key|try not to waste water]]: take short showers.' },
      { s: 'Leo', v: 'm2', t: 'Got it. I work on weekends. I want to [[key|make money]] for a trip.' },
      { s: 'Mia', v: 'f', t: 'Great! But [[key|take a break]] sometimes. And [[key|do your homework]] in the small room. It’s quiet. Oh, and [[key|don’t leave your charger plugged in]]!' },
      { s: 'Leo', v: 'm2', t: 'Sure. Any advice for my English class?' },
      { s: 'Mia', v: 'f', t: '[[key|Take notes]]! And tonight, come to my party. [[key|Have a good time]] with us!' }
    ]
  }
};

/* ============================================================
   Slides
   section: warm | pres | prac | prod
   start / dur in minutes from lesson start
   ============================================================ */
const SECTIONS = {
  warm: { name: 'Warm-up', color: '#38A3A5', icon: 'fire' },
  pres: { name: 'Presentation', color: '#57CC99', icon: 'magnifying-glass' },
  prac: { name: 'Practice', color: '#80ED99', icon: 'pencil-simple-line' },
  prod: { name: 'Production', color: '#57CC99', icon: 'chats-teardrop' }
};

// Palette: Baltic Blue #22577A · Tropical Teal #38A3A5 · Emerald #57CC99 · Light Green #80ED99 · Tea Green #C7F9CC
const THEME = {
  '--bg': '#FFFFFF',
  '--dots': '#DDF5E3',
  '--surface-2': '#F0FBF3',
  '--line': '#CDEBD6',
  '--line-strong': '#9FD9B8',
  '--muted': '#46606F',
  '--ink': '#12293A',
  '--sun': '#C7F9CC',
  '--key-bg': '#C7F9CC',
  '--brand': '#22577A',
  '--brand-dark': '#163D57',
  '--blob-2': '#80ED99',
  '--title-font': '"Fredoka", "Nunito", system-ui, sans-serif',
  '--title-weight': '600'
};

// Top-bar rotation button (hidden in this lesson: the wheel of names picks students).
const EXPLAINER_LABEL = 'Student';
const EXPLAINER_ICON = 'student';

const hl = w => `<span class="mk mk-key">${w}</span>`;

const OBJECTIVES = [
  ['list-checks', 'Give and receive instructions'],
  ['thumbs-up', 'Make recommendations to others'],
  ['puzzle-piece', 'Use collocations']
];

/* Row of cartoon faces. names = CAST keys; labels = show the names. */
const faceRow = (names, size = 84, labels = true) => `<div class="face-row pop" style="--size:${size}px">${names.map((n, k) => `<div class="face" style="--k:${k}">${face(n)}${labels ? CAST[n].label : ''}</div>`).join('')}</div>`;

const resetBtn = (id, label = 'Reset answers') => `<div class="row"><button class="btn ghost" data-reset-choices="${id}">${ic('arrow-counter-clockwise')} ${label}</button></div>`;
const cueRow = (cue, model) => `<div class="prompt"><span class="cue">${cue}</span>${reveal('Model', `<p class="model">${model}</p>`, 'btn ghost')}</div>`;

/* Slide 2: sticky notes on the fridge. Click a note to see who says it. */
const NOTES = [
  ['“Make your bed!”', 'Mom or Dad 🏠'],
  ['“Do your homework!”', 'A teacher or a parent 📚'],
  ['“Don’t run!”', 'A sign at the swimming pool 🏊'],
  ['“Take a break!”', 'A friend or a doctor ☕'],
  ['“Turn off your phone.”', 'A sign at the movie theater 🎬'],
  ['“Have a good time!”', 'A friend before a party 🎉'],
  ['“Don’t be late!”', 'Your boss ⏰'],
  ['“Try not to eat a lot of sugar.”', 'A doctor 🩺']
];
const fridgeNotes = () => `<div class="flip-grid">${NOTES.map(([t, who], i) => `
  <button class="flip" data-flip style="--k:${i}">
    <span class="flip-in">
      <span class="flip-front"><span class="flip-pin">📌</span>${t}</span>
      <span class="flip-back ok"><b>${who}</b></span>
    </span>
  </button>`).join('')}</div>`;
const bindFlips = root => $$('[data-flip]', root).forEach(b => b.addEventListener('click', () => b.classList.toggle('flipped')));

/* Slide 8: the rooms of our SMART house. */
const ROOMS = ['the kitchen', 'the bathroom', 'the bedroom', 'the living room', 'the study room', 'the dining room', 'the laundry room', 'the garden'];

/* Slide 9: "SMART says!" cards. Students act on camera only when the card starts with "SMART says". */
const COMMANDS = [
  ['make the bed', '🛏️'], ['set the table', '🍽️'], ['do your homework', '📚'], ['take notes', '📝'],
  ['take a break', '☕'], ['have a good time: dance!', '💃'], ['make money: count your money', '💵'],
  ['don’t move', '🧊'], ['don’t smile', '😐'], ['stand up', '⬆️'], ['touch your nose', '👃'],
  ['close your eyes', '🙈'], ['try not to laugh', '🤭'], ['wave goodbye', '👋'], ['don’t look at the camera', '👀']
];

/* Slide 10: vote on each objective. */
const VOTES = [['😟', 'Not yet'], ['🙂', 'Almost'], ['🤩', 'I’ve got it!']];

const SLIDES = [
  /* ---------------- 1 ---------------- */
  {
    section: 'warm', start: 0, dur: 3, title: 'Welcome to SMART ONLINE',
    body: () => `
      <div class="so-hero">
        <img class="so-hero-logo" src="../shared/img/smart-online-logo.png" alt="SMART ONLINE">
        <h1>Welcome to SMART ONLINE!</h1>
        <div class="so-class"><span>Basic 2 · Week 5</span><span class="topic">Do it now!</span></div>
        <div style="margin-top:18px">${faceRow(['mia', 'leo', 'ana', 'kenji', 'laura', 'omar'], 78, false)}</div>
      </div>
      <h3 style="margin:6px 0 0">${ic('target')} Today’s objectives</h3>
      <div class="grid-3">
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
      <p class="when">0:00–0:03 · 3 min</p>
      <ul>
        <li>Welcome students to SMART ONLINE with energy. Type the names in the roster, open the wheel (<kbd>R</kbd>) and click “Class list” to load them.</li>
        <li>Spin the wheel: three students read one objective each.</li>
        <li>Give the first instruction of the day with a smile: “Turn on your cameras, please!” “Open the chat!” Don’t explain the grammar: they will discover it.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Students follow the instructions: cameras on, “Hello!” in the chat.</li></ul>
      <h4>Materials</h4>
      <ul><li>None. Students only need the video call and the chat.</li></ul>`
  },

  /* ---------------- 2 ---------------- */
  {
    section: 'warm', start: 3, dur: 5, title: 'Who says it?',
    body: () => `
      <h1>Who says <em>it?</em></h1>
      <p class="lead big"><b>Read the notes on the fridge. Who says this?</b> Guess, then click the note.</p>
      ${fridgeNotes()}
      <div class="grid-2" style="align-items:start">
        <div class="card">
          <h4>${ic('chart-bar')} Who gives you the most instructions?</h4>
          ${poll('who', ['My mom or dad', 'My boss', 'My teacher', 'My partner or roommate'])}
        </div>
        <div class="card">
          <h4>${ic('broom')} Our chores wall: what do you do at home?</h4>
          ${chips('chores', 'e.g. wash the dishes, cook, clean my room')}
        </div>
      </div>`,
    mount: bindFlips,
    notes: `
      <p class="when">0:03–0:08 · 5 min · activate ideas, no grammar yet</p>
      <ul>
        <li><b>Notes:</b> spin the wheel; the student reads a note aloud with the right voice (angry mom, nice friend…) and guesses who says it. Click to check.</li>
        <li><b>Poll:</b> students show 1–4 fingers at the same time; click + for each vote. Ask one student: “What does your boss say?”</li>
        <li><b>Chores wall (chat waterfall <kbd>W</kbd>):</b> “What do you do at home?” Add 5–6 chores to the wall and read them aloud.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Any reasonable answer is OK on the notes. Chores: wash the dishes, cook, clean, wash the clothes, take out the trash, make the bed.</li></ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 3 ---------------- */
  {
    section: 'pres', start: 8, dur: 8, title: 'Listen: welcome home, Leo!',
    body: () => `
      <h1>Welcome home, <em>Leo!</em></h1>
      ${faceRow(['mia', 'leo'], 92)}
      <p class="lead big"><b>Leo is Mia’s new roommate. Listen to Mia’s house rules.</b> Then answer true or false.</p>
      ${player('HR')}
      ${choices('hr', [
        { t: 'Leo has to make his bed every morning.', a: 'A', fb: '“Make your bed every morning.”' },
        { t: 'They have dinner together at eight.', a: 'B', fb: 'At <b>seven</b>.' },
        { t: 'Leo sets the table on Mondays and Fridays.', a: 'B', fb: 'On Mondays and <b>Wednesdays</b>.' },
        { t: 'Mia says: take long showers.', a: 'B', fb: '“Take <b>short</b> showers.”' },
        { t: 'Leo works on weekends to make money for a trip.', a: 'A', fb: '“I want to make money for a trip.”' },
        { t: 'Mia says: don’t take breaks.', a: 'B', fb: '“Take a break sometimes.”' }
      ])}
      ${resetBtn('hr')}
      ${transcript('HR', 'Read the recording script')}`,
    notes: `
      <p class="when">0:08–0:16 · 8 min · listening for meaning</p>
      <ul>
        <li><b>Before:</b> “Leo is Mia’s new roommate. What rules do you think Mia has?” Two quick ideas.</li>
        <li><b>Listen 1:</b> play once. Students read the six sentences. Use <b>Pause</b> after each answer if the group needs time.</li>
        <li><b>Answer:</b> thumbs up = true, thumbs down = false, everyone at the same time; then click.</li>
        <li><b>Listen 2 + script:</b> open the recording script and play again. Click “Highlight” to show today’s language. Ask: “How does Mia give rules?” Don’t explain: slides 4 and 5 do it.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>T, F, F, F, T, F. Highlighted: make your bed, don’t leave your clothes on the floor, set the table, try not to waste water, make money, take a break, do your homework, don’t leave your charger plugged in, take notes, have a good time.</li></ul>
      <h4>Materials</h4>
      <ul><li>Audio with synthetic voices (no files needed). Pause and Resume continue from the same word.</li></ul>`
  },

  /* ---------------- 4 ---------------- */
  {
    section: 'pres', start: 16, dur: 7, title: 'Discover: collocations',
    body: () => `
      <h1>make, do, take, have or set? <em>Words that go together</em></h1>
      <div class="grid-2" style="align-items:start">
        <div class="card tint"><p>Mia: “${hl('Make')} your bed every morning.”<br>Mia: “${hl('Do')} your homework in the small room.”<br>Mia: “${hl('Take')} notes!”</p></div>
        <div class="card tint"><p>Leo: “I want to ${hl('make')} money.”<br>Mia: “${hl('Take')} a break sometimes.”<br>Mia: “${hl('Have')} a good time with us!”</p></div>
      </div>
      <p class="lead big"><b>Click the verb that goes with the words.</b> Look at the cards for help!</p>
      ${gapfill('col', [
        { t: '___ the bed', opts: ['make', 'do', 'take'], a: 'make' },
        { t: '___ the table', opts: ['set', 'have', 'do'], a: 'set' },
        { t: '___ your homework', opts: ['make', 'do', 'take'], a: 'do', fb: 'NOT make homework' },
        { t: '___ notes', opts: ['have', 'take', 'set'], a: 'take' },
        { t: '___ a good time', opts: ['have', 'make', 'do'], a: 'have' },
        { t: '___ money', opts: ['do', 'take', 'make'], a: 'make', fb: 'NOT do money' },
        { t: '___ a break', opts: ['take', 'set', 'do'], a: 'take' }
      ], { buttons: true })}
      ${reveal('Show what we discovered', `<div class="card tint discovery">
        <h4>${ic('lightbulb')} What we discovered: collocations</h4>
        <p>Some words always go together. We call them <b>collocations</b>. Learn them together!</p>
        <div class="table-wrap"><table>
          <tr><th>make</th><th>do</th><th>take</th><th>have</th><th>set</th></tr>
          <tr><td>make the bed<br>make money</td><td>do the homework<br>do your homework</td><td>take notes<br>take a break</td><td>have a good time</td><td>set the table</td></tr>
        </table></div>
        <p class="note">Careful: <b>do</b> your homework (NOT <s>make</s> your homework) · <b>make</b> money (NOT <s>do</s> money).</p>
      </div>`)}`,
    notes: `
      <p class="when">0:16–0:23 · 7 min · inductive: students find the verb + noun pairs</p>
      <ul>
        <li>Choral reading of the two cards. Ask: “Look at the blue verbs. What words come after them?”</li>
        <li><b>Click the verb:</b> spin the wheel; the student says the collocation aloud (“make the bed!”) and clicks. Ask the group: “Do you do this at home? Thumbs up!”</li>
        <li>Before revealing, ask: “Which verb has two? (make, take)”. Then reveal the table.</li>
        <li><b>Quick mime game:</b> mime a collocation (making the bed, taking notes); the class says it.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>make · set · do · take · have · make · take. Typical errors from Spanish: “make homework” (hacer la tarea), “do money”, “take a good time”.</li></ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 5 ---------------- */
  {
    section: 'pres', start: 23, dur: 7, title: 'Discover: instructions and recommendations',
    body: () => `
      <h1>Do it! Don’t do it! <em>Find the pattern!</em></h1>
      <div class="grid-3" style="align-items:start">
        <div class="card tint"><h4>${ic('check-circle')} Do it</h4><p>${hl('Make')} your bed.<br>${hl('Set')} the table, please.<br>${hl('Take')} a break.</p></div>
        <div class="card tint"><h4>${ic('prohibit')} Don’t do it</h4><p>${hl('Don’t leave')} your clothes on the floor.<br>${hl('Do not leave')} your charger plugged in.</p></div>
        <div class="card tint"><h4>${ic('thumbs-up')} Good advice</h4><p>${hl('Try to')} take short showers.<br>${hl('Try not to')} waste water.</p></div>
      </div>
      <h3>1 · Instruction (a rule) or recommendation (good advice)?</h3>
      ${choices('ir', [
        { t: 'Set the table on Mondays.', a: 'A', fb: 'A house rule: <b>instruction</b>.' },
        { t: 'Take a break sometimes.', a: 'B', fb: 'Good advice for Leo: <b>recommendation</b>.' },
        { t: 'Don’t leave your charger plugged in.', a: 'A', fb: 'A rule: <b>instruction</b>.' },
        { t: 'Try not to waste water.', a: 'B', fb: '<b>Try (not) to</b> = softer: a <b>recommendation</b>.' },
        { t: 'Make your bed every morning.', a: 'A', fb: '<b>Instruction</b>.' },
        { t: 'Take notes in class. It really helps!', a: 'B', fb: '“My advice…”: <b>recommendation</b>.' }
      ], ['Instruction', 'Recommendation'])}
      ${resetBtn('ir', 'Reset part 1')}
      <h3>2 · Correct or wrong? Look at the verb.</h3>
      ${choices('form', [
        { t: 'Don’t leave your clothes on the floor.', a: 'A', fb: 'Correct: <b>don’t + verb</b>.' },
        { t: 'No leave your charger plugged in.', a: 'B', fb: 'Wrong → <b>Don’t</b> leave your charger plugged in.' },
        { t: 'Try not waste water.', a: 'B', fb: 'Wrong → Try not <b>to</b> waste water.' },
        { t: 'Please set the table.', a: 'A', fb: 'Correct: <b>please</b> makes it polite.' },
        { t: 'Don’t to make noise.', a: 'B', fb: 'Wrong → Don’t <b>make</b> noise. (no <i>to</i>)' },
        { t: 'Do not leave your clothes on the floor.', a: 'A', fb: 'Correct: <b>do not</b> = stronger, common in signs and written rules.' }
      ], ['Correct', 'Wrong'])}
      ${resetBtn('form', 'Reset part 2')}
      ${reveal('Show what we discovered', `<div class="card tint discovery">
        <h4>${ic('lightbulb')} What we discovered: imperatives</h4>
        <div class="table-wrap"><table>
          <tr><th></th><th>Form</th><th>Example</th></tr>
          <tr><td><b>Instruction ✔</b></td><td>verb + …</td><td><i>Make your bed. Set the table, please.</i></td></tr>
          <tr><td><b>Instruction ✘</b></td><td><b>Don’t</b> + verb · <b>Do not</b> + verb (stronger)</td><td><i>Don’t leave your clothes on the floor.</i></td></tr>
          <tr><td><b>Recommendation</b></td><td><b>Try to</b> + verb · <b>Try not to</b> + verb</td><td><i>Try not to waste water. Take a break!</i></td></tr>
        </table></div>
        <p class="note">No subject: we don’t say <s>You make your bed</s>. Add <b>please</b> to be polite.</p>
        <h4 style="margin-top:12px">${ic('chat-circle-dots')} Receive instructions: answer</h4>
        <p>OK! · Sure! · No problem. · Got it. · Sorry, I forgot! · Don’t worry, I will.</p>
      </div>`)}`,
    notes: `
      <p class="when">0:23–0:30 · 7 min · inductive: form and meaning of imperatives</p>
      <ul>
        <li>Choral reading of the three cards. Ask: “Is there a subject? <i>You</i>? <i>I</i>?” (no!). “How do we say no?” (don’t / do not).</li>
        <li><b>Part 1:</b> chat waterfall: type I or R; then click. Ask: “Which is softer, <i>Don’t waste water</i> or <i>Try not to waste water</i>?”</li>
        <li><b>Part 2:</b> thumbs up / down at the same time. For the wrong ones, the group fixes the sentence aloud.</li>
        <li>Reveal, then <b>drill receiving instructions:</b> you give an instruction (“Make your bed!”), the class answers in chorus “OK! / Sorry, I forgot!”.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Part 1: I, R, I, R, I, R. Part 2: C, W, W, C, W, C. Typical errors: “No leave…”, “Don’t to…”, “Try not waste…”, adding <i>you</i>.</li></ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 6 ---------------- */
  {
    section: 'prac', start: 30, dur: 7, title: 'Controlled practice: Mia’s fridge rules',
    body: () => `
      <h1>Mia’s <em>fridge rules</em></h1>
      <p class="lead big"><b>Complete the house rules. Click the right option for each gap.</b></p>
      ${faceRow(['mia', 'leo'], 80)}
      ${gapfill('rules', [
        { t: '___ your bed every morning.', opts: ['Make', 'Do', 'Take'], a: 'Make' },
        { t: '___ leave your shoes in the living room.', opts: ['Don’t', 'Not', 'No'], a: 'Don’t' },
        { t: 'Please ___ the table for dinner.', opts: ['set', 'do', 'take'], a: 'set' },
        { t: 'Try not ___ water.', opts: ['to waste', 'waste', 'wasting'], a: 'to waste' },
        { t: '___ your homework before you watch TV.', opts: ['Do', 'Make', 'Have'], a: 'Do' },
        { t: 'Don’t ___ your charger plugged in.', opts: ['leave', 'leaving', 'to leave'], a: 'leave' },
        { t: 'You look tired. ___ a break!', opts: ['Take', 'Make', 'Do'], a: 'Take' },
        { t: '___ notes in class. It helps!', opts: ['Take', 'Have', 'Set'], a: 'Take' },
        { t: 'Enjoy the party and ___ a good time!', opts: ['have', 'take', 'make'], a: 'have' },
        { t: 'Do ___ leave your clothes on the floor.', opts: ['not', 'no', 'don’t'], a: 'not' }
      ], { buttons: true })}`,
    notes: `
      <p class="when">0:30–0:37 · 7 min · controlled: collocations + imperatives + recommendations</p>
      <ul>
        <li><b>Think (90 s):</b> everyone reads silently and chooses mentally. No answers yet.</li>
        <li><b>Student turns:</b> spin the wheel; the student says the full rule aloud and why (“<i>Take</i>, because we say take a break”). Click the option.</li>
        <li><b>Receive it:</b> after each rule, a second student (spin again) answers like Leo: “OK!”, “Sure!”, “Sorry, I forgot!”.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Make · Don’t · set · to waste · Do · leave · Take · Take · have · not. Common errors: “Do the bed”, “No leave”, “Try not waste”, “Make your homework”.</li></ul>
      <h4>Materials</h4>
      <ul><li>None: the answer buttons are visible when sharing the screen.</li></ul>`
  },

  /* ---------------- 7 ---------------- */
  {
    section: 'prac', start: 37, dur: 8, title: 'Semi-controlled practice: what do you say?',
    body: () => `
      <h1>What do <em>you say?</em></h1>
      <p class="lead big"><b>Give an instruction or a recommendation for each situation. Your partner answers.</b> Use a collocation!</p>
      <div class="grid-2 prompt-set" style="align-items:start">
        <div class="prompts">
          ${cueRow(`${ic('t-shirt')} Your roommate’s clothes are on the floor.`, 'A: Don’t leave your clothes on the floor, please! · B: Sorry, I forgot!')}
          ${cueRow(`${ic('bed')} Your little brother’s bed is a mess.`, 'A: Make your bed, please. · B: OK, Mom!')}
          ${cueRow(`${ic('fork-knife')} Dinner is ready, but the table is empty.`, 'A: Please set the table. · B: Sure, no problem.')}
          ${cueRow(`${ic('shower')} Your roommate takes 30-minute showers.`, 'A: Try not to waste water. Take short showers. · B: Got it.')}
        </div>
        <div class="prompts">
          ${cueRow(`${ic('coffee')} Your friend studies for 4 hours with no rest.`, 'A: Take a break! Don’t study all day. · B: You’re right. Thanks!')}
          ${cueRow(`${ic('notebook')} Your classmate forgets what the teacher says.`, 'A: Take notes in class. It really helps! · B: Good idea!')}
          ${cueRow(`${ic('piggy-bank')} Your friend wants to travel, but has no money.`, 'A: Get a weekend job and make money. Try not to spend a lot. · B: OK, I will.')}
          ${cueRow(`${ic('confetti')} Your friend is going to a party tonight.`, 'A: Have a good time! Don’t come home late. · B: Thanks!')}
        </div>
      </div>
      ${picker('semi', { label: 'Spin a situation', topics: ['clothes on the floor', 'the bed is a mess', 'the table is empty', 'long showers', 'no rest', 'forgets the class', 'no money', 'a party tonight', 'charger plugged in', 'homework not done'] })}`,
    notes: `
      <p class="when">0:37–0:45 · 8 min · semi-controlled: students build instructions, recommendations and answers</p>
      <ul>
        <li><b>Model prompt 1</b> with a confident student: you give the instruction, they answer (“Sorry, I forgot!”).</li>
        <li><b>Chat waterfall:</b> everyone writes the recommendation for the shower prompt; 3-2-1-send; compare and reveal the model.</li>
        <li><b>Spin:</b> the wheel picks a situation and a student, who gives the instruction to a classmate of their choice. The classmate answers, then gives the next one (chain).</li>
        <li>Push for two sentences: one instruction or recommendation + one more (“Take a break! Try not to study all night.”).</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>See the “Model” buttons. Accept any correct imperative. Watch: no subject (<s>You take a break</s>), <i>don’t</i> + verb, <i>try not to</i> + verb, and the collocations.</li></ul>
      <h4>Materials</h4>
      <ul><li>The prompts on screen.</li></ul>`
  },

  /* ---------------- 8 ---------------- */
  {
    section: 'prod', start: 45, dur: 7, title: 'Production: the SMART house rules',
    body: () => `
      <h1>The SMART <em>house rules</em></h1>
      <p class="lead big"><b>We all live in the SMART house! Give the rules for your room:</b> one “do”, one “don’t” and one recommendation. The class answers.</p>
      <div class="grid-2" style="align-items:start">
        <div style="display:grid;gap:14px">
          ${picker('rooms', { label: 'Spin a room', topics: ROOMS })}
          ${timerDemo(60, '1 minute per student', 'Do · Don’t · Try (not) to')}
          <div class="card">
            <h4>${ic('push-pin')} Our house rules</h4>
            <p class="small" style="margin-bottom:10px">Type the best rules here.</p>
            ${chips('houserules', 'e.g. Kitchen: Don’t leave dirty dishes in the sink.')}
          </div>
        </div>
        <div class="card">
          <h4>${ic('trophy')} Class challenge: collect them all!</h4>
          <p class="small" style="margin-bottom:12px">When you hear one, type it in the chat. The teacher ticks it.</p>
          ${tracker('house', ['make the bed', 'set the table', 'do the homework', 'take notes', 'have a good time', 'make money', 'take a break', 'Don’t + verb', 'Do not + verb', 'Try to / Try not to', 'please', 'OK! / Sure! / Got it.'])}
        </div>
      </div>`,
    notes: `
      <p class="when">0:45–0:52 · 7 min · freer speaking: giving and receiving instructions</p>
      <ul>
        <li><b>Model:</b> “The kitchen: Wash your dishes after dinner. Don’t leave food on the table. Try not to make noise at night.” A student answers: “OK, no problem!”</li>
        <li><b>Spin:</b> the wheel picks a student and a room. The student has 1 minute (timer) for three rules. Spin again: another student receives them and answers.</li>
        <li>Type the best rules on the board. Tick the tracker as expressions appear. Goal: all 12 before slide 9.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>“The bedroom: Make your bed every day. Don’t leave your clothes on the floor. Try to open the window in the morning.” Note errors quietly for slide 10.</li></ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 9 ---------------- */
  {
    section: 'prod', start: 52, dur: 5, title: 'Game: SMART says!',
    body: () => `
      <h1>Game: <em>SMART says!</em></h1>
      <p class="lead big"><b>Listen to the leader. Do it on camera only when you hear “SMART says”.</b> If you move without it, you’re out!</p>
      <div class="split">
        <div class="card tint center" data-cmd style="display:grid;gap:14px;align-content:center;min-height:300px">
          <div data-cmd-emoji style="font-size:clamp(56px,7vw,92px);line-height:1">🎲</div>
          <p data-cmd-text style="font-size:clamp(26px,3vw,40px);font-weight:900;color:var(--ink);margin:0">Ready?</p>
          <p class="small muted" data-cmd-tip>The leader draws a card.</p>
          <div class="row" style="justify-content:center">
            <button class="btn" data-act="draw">${ic('cards', 'fill')} Draw a card</button>
          </div>
        </div>
        <div style="display:grid;gap:14px;align-content:start">
          <div class="card">
            <h4>${ic('list-numbers')} How to play</h4>
            <ol class="small">
              <li>The wheel picks the <b>leader</b>.</li>
              <li>The leader draws a card and says the instruction <b>with or without</b> “SMART says”. The leader decides!</li>
              <li>Everyone listens and <b>does it</b> (or doesn’t!). The class answers “OK!”.</li>
              <li>Round 2: the leader invents the instructions!</li>
            </ol>
          </div>
          <div class="card">
            <h4>${ic('chat-circle-dots')} Useful language</h4>
            <div class="table-wrap"><table>
              <tr><th>The leader says</th><th>Example</th></tr>
              <tr><td><b>SMART says:</b> + verb…!</td><td><i>SMART says: make the bed!</i></td></tr>
              <tr><td><b>SMART says: Don’t</b> + verb…!</td><td><i>SMART says: don’t move!</i></td></tr>
              <tr><td><b>SMART says: Try not to</b> + verb…!</td><td><i>SMART says: try not to laugh!</i></td></tr>
              <tr><td>verb…! (no “SMART says”: a trap!)</td><td><i>Take a break!</i></td></tr>
            </table></div>
            <p class="small" style="margin-top:10px"><b>Collocations:</b> make the bed · set the table · do your homework · take notes · take a break · have a good time · make money</p>
            <p class="small"><b>The class answers:</b> OK! · Got it! · Oops! Sorry, I’m out!</p>
          </div>
          <div class="card tint"><h4>${ic('trophy')} The winner</h4><p class="small">The last student who doesn’t make a mistake is the champion and gives the next instructions!</p></div>
        </div>
      </div>`,
    mount: root => {
      const box = $('[data-cmd]', root);
      const emoji = $('[data-cmd-emoji]', box), text = $('[data-cmd-text]', box), tip = $('[data-cmd-tip]', box);
      let last = -1;
      $('[data-act=draw]', box).addEventListener('click', () => {
        let i; do { i = Math.floor(Math.random() * COMMANDS.length); } while (i === last);
        last = i;
        const [t, e] = COMMANDS[i];
        emoji.textContent = e;
        text.textContent = t[0].toUpperCase() + t.slice(1) + '!';
        tip.textContent = 'Leader: say it with “SMART says…” or without it. Class: listen carefully!';
        box.animate([{ transform: 'scale(.96)' }, { transform: 'scale(1)' }], { duration: 250 });
      });
    },
    notes: `
      <p class="when">0:52–0:57 · 5 min · a game: receive instructions and act (different from the speaking on slide 8)</p>
      <ul>
        <li><b>Cameras on!</b> Explain the rule like Simon says: only act when the leader says “SMART says…”. Do one round yourself as the leader.</li>
        <li><b>Round 1 (cards):</b> spin the wheel for the leader. Click <b>Draw a card</b>. The leader says the instruction with or without “SMART says”. Everyone acts it out on camera (mime making the bed, taking notes…) and says “OK!”, or doesn’t move. Change the leader every 3 cards.</li>
        <li>Students who move without “SMART says” are out (they can still say the instruction aloud). Last student in is the champion.</li>
        <li><b>Round 2 (free):</b> the champion invents three instructions, at least one with <i>don’t</i> and one with a collocation.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>“SMART says: make the bed!” (everyone mimes) · “Don’t smile!” (no SMART says → nobody moves). Listen for the collocations and the negative form.</li></ul>
      <h4>Materials</h4>
      <ul><li>Cameras on. The cards on screen.</li></ul>`
  },

  /* ---------------- 10 ---------------- */
  {
    section: 'prod', start: 57, dur: 3, title: 'Exit ticket & homework',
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
            <li><label><input type="checkbox" data-hw="a"><span><b>Practice online:</b> <a href="https://grammarbank.com/imperatives-exercise.html" target="_blank" rel="noopener">GrammarBank: Imperatives exercise</a>. Choose the right verb for each instruction and check your answers.</span></label></li>
            <li><label><input type="checkbox" data-hw="b"><span><b>Practice online:</b> <a href="https://www.perfect-english-grammar.com/make-or-do-exercise-1.html" target="_blank" rel="noopener">Perfect English Grammar: Make or do (exercise 1)</a>. Write <i>make</i> or <i>do</i> and check your answers.</span></label></li>
          </ul>
          <button class="btn" data-act="download">${ic('download-simple')} Download homework sheet</button>
        </div>
      </div>
      <div class="card tint" style="text-align:center;padding:44px 32px">
        <div style="margin-bottom:16px">${faceRow(['mia', 'leo', 'ana', 'kenji', 'laura', 'omar', 'sofia', 'luis', 'amira', 'alex'], 72, false)}</div>
        <p style="font-size:clamp(22px,2.6vw,30px);font-weight:800;color:var(--ink);margin-bottom:10px">Thank you for participating in this class!</p>
        <h4 style="justify-content:center;font-size:clamp(24px,3vw,36px);font-weight:900">Do your homework, take a break and have a good time! See you at SMART ONLINE! 🏠</h4>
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
      $('[data-act=download]', root).addEventListener('click', () => downloadText('Basic-2-Week-5-Homework.txt', HOMEWORK_TEXT));
    },
    notes: `
      <p class="when">0:57–1:00 · 3 min</p>
      <ul>
        <li><b>Vote:</b> spin the wheel; three students read one objective each. For each objective, students send 😟, 🙂 or 🤩 in the chat (or show 1, 2 or 3 fingers). Click the face once for each vote; the bars show the class result. If many say “Not yet”, give one more example before the homework.</li>
        <li>Share 2–3 errors you noted on slides 8–9 and let the class correct them.</li>
        <li>Show the two websites; send the downloaded sheet with the links after class.</li>
      </ul>
      <h4>Materials</h4>
      <ul><li>Homework sheet (download button) and the two websites.</li></ul>`
  }
];

const HOMEWORK_TEXT = `SMART ONLINE · BASIC 2 · WEEK 5 · DO IT NOW! · HOMEWORK

PRACTICE ONLINE (free)
   1) GrammarBank - Imperatives exercise
      https://grammarbank.com/imperatives-exercise.html
      Choose the right verb for each instruction and check your answers.
   2) Perfect English Grammar - Make or do (exercise 1)
      https://www.perfect-english-grammar.com/make-or-do-exercise-1.html
      Write "make" or "do" and check your answers.

Useful patterns
   Instruction:     verb + ...            Make your bed. Set the table, please.
   Don't do it:     Don't / Do not + verb  Don't leave your clothes on the floor.
   Recommendation:  Try to / Try not to + verb   Try not to waste water.
   Answer:          OK! · Sure! · No problem. · Got it. · Sorry, I forgot!

Collocations
   make the bed · make money
   do the homework / do your homework
   take notes · take a break
   have a good time
   set the table
`;

/* Palette (all Basic 2 classes): Baltic Blue #22577A · Tropical Teal #38A3A5 · Emerald #57CC99 · Light Green #80ED99 · Tea Green #C7F9CC */
(() => {
  const L = 'body.smart[data-lesson="basic_two_week_five"]';
  const dark = { warm: '#2A7F81', pres: '#3E9E74', prac: '#4DAE62', prod: '#3E9E74' };
  const css = Object.entries(dark).map(([k, v]) => `${L}[data-section="${k}"] { --accent-dark: ${v}; }`).join('\n') + `
${L} .btn:not(.ghost):not(.line), ${L} .tool:not(.ghost), ${L} .nav-btn.primary, ${L} .kicker-chip,
${L} .notes-body .when, ${L} .prow.top .num, ${L} .steps li.done::before, ${L} .opt.selected .letter,
${L} .mcard.sel .tagnum, ${L} .gf-opts button.on, ${L} .conf button.on, ${L} .progress button.current > span,
${L} .so-tip .so-av, ${L} .so-class span.topic, ${L} .tile-head .tile-n, ${L} .mock-tab.on, ${L} .icon-badge { color: var(--ink); text-shadow: none; }
${L} .scoreboard b { color: var(--ink); }
`;
  const st = document.createElement('style');
  st.id = 'palette-basic2';
  st.textContent = css;
  document.head.appendChild(st);
})();
