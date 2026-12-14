'use strict';

/* No audio in this class: the dialogue is a chat on screen. */
const CLIPS = {};

/* Monday morning in the office group chat (slide 3). [[key|…]] = today's language, highlighted on demand. */
const OFFICE_CHAT = [
  { s: 'Luis', t: 'Good morning, team! ☀️ Daniel, [[key|would you send]] me the sales report today, please?' },
  { s: 'Daniel', t: '[[key|Sure!]] I’ll send it at 11.' },
  { s: 'Nora', t: 'Kenji, [[key|could you help]] me with the printer? It isn’t working. 🖨️' },
  { s: 'Kenji', t: '[[key|No problem.]] I’m coming!' },
  { s: 'Mia', t: 'Daniel, [[key|can you buy]] coffee for the meeting? ☕' },
  { s: 'Daniel', t: '[[key|Sorry, I can’t.]] I’m busy with the report.' },
  { s: 'Ana', t: 'I can buy it, Mia! 🙋‍♀️' },
  { s: 'Mia', t: 'Thanks, Ana! You’re the best!' },
  { s: 'Luis', t: 'Nora, [[key|would you mind calling]] the client at 3:00?' },
  { s: 'Nora', t: '[[key|No, not at all.]] I’ll call him at 3.' },
  { s: 'Luis', t: 'And Kenji, [[key|would you mind opening]] the window? It’s very hot in here! 🥵' },
  { s: 'Kenji', t: '[[key|Of course not.]] 😎' }
];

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

// Top-bar rotation button: "Student: S1" (press E for the next student).
const EXPLAINER_LABEL = 'Student';
const EXPLAINER_ICON = 'student';

const hl = w => `<span class="mk mk-key">${w}</span>`;

const OBJECTIVES = [
  ['chats-circle', 'Discuss common requests.'],
  ['handshake', 'Ask for and agree to do a favor.']
];

/* The office team (shared/avatars.js). */
const TEAM = [
  ['luis', 'Luis', 'the manager'],
  ['nora', 'Nora', 'the receptionist'],
  ['kenji', 'Kenji', 'IT'],
  ['daniel', 'Daniel', 'new employee'],
  ['mia', 'Mia', 'sales'],
  ['ana', 'Ana', 'sales']
];

/* Row of cartoon faces. names = CAST keys; labels = show the names. */
const faceRow = (names, size = 84, labels = true) => `<div class="face-row pop" style="--size:${size}px">${names.map((n, k) => `<div class="face" style="--k:${k}">${face(n)}${labels ? CAST[n].label : ''}</div>`).join('')}</div>`;

const resetBtn = (id, label = 'Reset answers') => `<div class="row"><button class="btn ghost" data-reset-choices="${id}">${ic('arrow-counter-clockwise')} ${label}</button></div>`;
const cueRow = (cue, model) => `<div class="prompt"><span class="cue">${cue}</span>${reveal('Model', `<p class="model">${model}</p>`, 'btn ghost')}</div>`;

/* Slide 2: Daniel's busy Monday. Each bubble opens on click to show the favor. */
const FAVORS = [
  ['printer', 'The printer isn’t working!', 'Could you fix the printer?'],
  ['coffee', 'No coffee for the meeting!', 'Can you buy some coffee?'],
  ['phone-call', 'The client is calling!', 'Would you answer the phone?'],
  ['files', 'So many papers!', 'Would you mind helping me?']
];
const favorScene = () => `
  <div class="favor-scene">
    <div class="favor-hero">${face('daniel')}<span>Daniel · Monday 9:00</span></div>
    ${FAVORS.map(([icon, need, ask], i) => `
      <div class="favor-pos p${i}" style="--d:${300 + i * 250}ms">
        <button class="favor-bub" data-bub style="--f:${i}">
          <span class="favor-ic">${ic(icon, 'fill')}</span>
          <b>${need}</b>
          <span class="favor-ask">${ask}</span>
        </button>
      </div>`).join('')}
  </div>`;

/* Slide 4: how polite is it? The steps grow from left to right. */
const ladder = () => `
  <div class="ladder">
    ${[
      ['Can you…?', 'friends, colleagues you know well', 1],
      ['Could you…?', 'colleagues, your boss', 2],
      ['Would you…?', 'your boss, clients', 3],
      ['Would you mind + -ing…?', 'very polite: clients, a big favor', 4]
    ].map(([t, who, n]) => `<div class="ladder-step" style="--n:${n}"><span class="ladder-bar"><b>${t}</b></span><small>${who}</small></div>`).join('')}
  </div>
  <p class="ladder-axis">${ic('arrow-right')} more polite</p>`;

/* Slide 8: role cards for the office role-play (10 students). */
const ROLES = [
  ['luis', 'Manager', 'sign documents · meetings · reports'],
  ['nora', 'Receptionist', 'phone · visitors · emails'],
  ['kenji', 'IT person', 'computers · printer · passwords'],
  ['daniel', 'New employee', 'questions · learning · reports'],
  ['mia', 'Sales assistant', 'clients · calls · coffee for meetings']
];
const TASKS = ['send an email', 'fix the printer', 'answer the phone', 'buy coffee', 'help with a report', 'open the window', 'close the door', 'call a client', 'lend me a pen', 'work late today', 'explain the new program', 'move the meeting to 4:00'];

const SLIDES = [
  /* ---------------- 1 ---------------- */
  {
    section: 'warm', start: 0, dur: 3, title: 'Welcome to SMART ONLINE',
    body: () => `
      <div class="so-hero">
        <img class="so-hero-logo" src="../shared/img/smart-online-logo.png" alt="SMART ONLINE">
        <h1>Welcome to SMART ONLINE!</h1>
        <div class="so-class"><span>Basic 2 · Week 4.1</span><span class="topic">Would you mind…?</span></div>
        <div style="margin-top:18px">${faceRow(['luis', 'nora', 'kenji', 'daniel', 'mia', 'ana'], 78, false)}</div>
      </div>
      <h3 style="margin:6px 0 0">${ic('target')} Today’s objectives</h3>
      <div class="grid-2">
        ${OBJECTIVES.map(([icon, t], i) => `<div class="card center objective-one"><div class="icon-badge" style="margin:0 auto 14px">${ic(icon)}</div><h4>${i + 1}</h4><p>${t}</p></div>`).join('')}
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
        <li>Welcome students to SMART ONLINE with energy. Greet each student by name and type the 10 names in the roster.</li>
        <li>Rehearse the chat waterfall: “Type <i>Good morning!</i>… don’t send… 3-2-1!” (<kbd>W</kbd>).</li>
        <li>Two students read one objective each. Ask: “What is a <i>favor</i>?” Mime it (you need help, a colleague helps). No grammar yet: we discover it together.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>“Good morning!” in the chat. For <i>favor</i>: “help”, “ayuda”, “a colleague helps me”.</li></ul>
      <h4>Materials</h4>
      <ul><li>None. Students only need the video call and the chat.</li></ul>`
  },

  /* ---------------- 2 ---------------- */
  {
    section: 'warm', start: 3, dur: 5, title: 'Help! It’s Monday!',
    body: () => `
      <h1>Help! <em>It’s Monday!</em></h1>
      <p class="lead big"><b>Daniel has a crazy morning at work. What does he need?</b> Guess, then click a bubble.</p>
      ${favorScene()}
      <div class="grid-2" style="align-items:start">
        <div class="card">
          <h4>${ic('chart-bar')} How many favors do you ask for in a day?</h4>
          ${poll('howmany', ['0: I do everything alone!', '1–3', '4 or more'])}
        </div>
        <div class="card">
          <h4>${ic('chats-circle')} Our favor wall: what do people ask you to do at work or school?</h4>
          ${chips('wall', 'e.g. help with the computer, buy lunch, send an email')}
        </div>
      </div>`,
    mount: root => {
      $$('[data-bub]', root).forEach(b => b.addEventListener('click', () => b.classList.toggle('open')));
    },
    notes: `
      <p class="when">0:03–0:08 · 5 min · activate ideas, no grammar yet</p>
      <ul>
        <li><b>Guess (chat waterfall):</b> “Look at Daniel. What does he need?” Students type one idea, 3-2-1-send.</li>
        <li><b>Bubbles:</b> click each bubble; a student reads the request aloud (<kbd>E</kbd>). Don’t explain <i>could / would / would you mind</i>: just say “Interesting! Different words for the same thing…”.</li>
        <li><b>Poll:</b> students show 1, 2 or 3 fingers at the same time; click the numbers.</li>
        <li><b>Favor wall:</b> waterfall: “What do people ask you to do at work or school?” Add 5–6 to the wall and read them aloud.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>“Help!”, “coffee”, “fix the printer”, “answer the phone”. Wall: help with the computer, send an email, buy lunch, open the door, explain homework.</li></ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 3 ---------------- */
  {
    section: 'pres', start: 8, dur: 6, title: 'Read: the office chat',
    body: () => `
      <h1>Monday at <em>the office</em></h1>
      ${faceRow(TEAM.map(t => t[0]), 82)}
      <p class="lead big"><b>Read the team chat. Who asks for a favor? Who says yes?</b></p>
      <div class="split">
        ${chat('office', OFFICE_CHAT, { right: 'Luis', avatars: Object.fromEntries(TEAM.map(([k, n]) => [n, face(k)])), title: 'SunnyDay Travel · Team chat' })}
        <div style="display:grid;gap:14px">
          ${mcq({ id: 'oc1', group: 'OC', n: 1, q: 'Who helps Nora with the printer?', options: { A: 'Daniel', B: 'Kenji', C: 'Luis' }, answer: 'B', why: { A: 'Daniel is busy with the report.', B: '“No problem. I’m coming!”', C: 'Luis is the manager; he asks for favors.' } })}
          ${mcq({ id: 'oc2', group: 'OC', n: 2, q: 'Who buys the coffee?', options: { A: 'Daniel', B: 'Mia', C: 'Ana' }, answer: 'C', why: { A: '“Sorry, I can’t. I’m busy.”', B: 'Mia asks for the coffee.', C: '“I can buy it, Mia!”' } })}
          ${mcq({ id: 'oc3', group: 'OC', n: 3, q: 'Luis: “Would you mind calling the client?” Nora: “No, not at all.” Does Nora call the client?', options: { A: 'Yes, she does!', B: 'No, she doesn’t.' }, answer: 'A', why: { A: '“No, not at all” = “It’s no problem for me”: she will call him at 3.', B: 'Careful! Read her next sentence: “I’ll call him at 3.”' } })}
        </div>
      </div>`,
    notes: `
      <p class="when">0:08–0:14 · 6 min · reading for meaning</p>
      <ul>
        <li><b>Role reading:</b> you are Luis. Press <kbd>E</kbd> to give the roles of Daniel, Nora, Kenji, Mia and Ana to five students. Click “Next message”; each student reads their line aloud with emotion.</li>
        <li><b>Questions 1–3:</b> chat waterfall A/B/C, then check. Ask “How do you know?”.</li>
        <li>Question 3 is the surprise: let students argue for a moment before checking. “<i>No</i>… but she says yes? Why?” Collect ideas; slide 5 answers it.</li>
        <li>Click “Highlight today’s words”. Ask: “How many ways to ask for a favor?” (can you, could you, would you, would you mind).</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>1 B · 2 C · 3 A. Highlighted: would you send, could you help, can you buy, would you mind calling / opening; Sure, No problem, Sorry I can’t, No not at all, Of course not.</li></ul>
      <h4>Materials</h4>
      <ul><li>The chat on screen (no audio).</li></ul>`
  },

  /* ---------------- 4 ---------------- */
  {
    section: 'pres', start: 14, dur: 6, title: 'Discover: how polite is it?',
    body: () => `
      <h1>Friend or boss? <em>How polite is it?</em></h1>
      <div class="grid-2 talk-pair">
        <div class="card tint center"><div class="talk-faces">${face('mia')}${face('ana')}</div><p>Mia → Ana (friends):<br>“${hl('Can you')} pass me the stapler?”</p></div>
        <div class="card tint center"><div class="talk-faces">${face('nora')}${face('luis')}</div><p>Nora → Luis (her boss):<br>“${hl('Could you')} sign this, please?”</p></div>
      </div>
      <h3>1 · More polite or less polite?</h3>
      ${choices('pol1', [
        { t: '“<b>Can you</b> buy coffee?” (Mia to Daniel)', a: 'B', fb: '<b>Can you</b> = friendly and simple. OK with friends and colleagues you know well.' },
        { t: '“<b>Could you</b> help me with the printer?”', a: 'A', fb: '<b>Could you</b> = more polite than can.' },
        { t: '“<b>Would you</b> send me the report, please?” (Luis)', a: 'A', fb: '<b>Would you</b> = polite.' },
        { t: '“<b>Would you mind</b> calling the client?”', a: 'A', fb: '<b>Would you mind…?</b> = very polite. Good for a big favor or a client.' },
        { t: '“<b>Can you</b> pass me a pen?”', a: 'B', fb: 'Simple and friendly: <b>can</b>.' }
      ], ['More polite', 'Less polite'])}
      ${resetBtn('pol1', 'Reset part 1')}
      <h3>2 · Which request is better for…?</h3>
      ${choices('pol2', [
        { t: '…your best friend at work: lend me a pen', a: 'A', fb: '<b>Can you</b> lend me a pen? Friendly is perfect here.' },
        { t: '…a client in the office: wait five minutes', a: 'B', fb: '<b>Would you mind</b> waiting five minutes? Very polite for clients.' },
        { t: '…your boss: give me a day off on Friday (a big favor!)', a: 'B', fb: 'Big favor → <b>Would you mind</b> giving me Friday off?' },
        { t: '…your classmate: send me the homework', a: 'A', fb: '<b>Can you</b> send me the homework?' }
      ], ['Can you…?', 'Would you mind…?'])}
      ${resetBtn('pol2', 'Reset part 2')}
      ${reveal('Show what we discovered', `<div class="card tint discovery">
        <h4>${ic('lightbulb')} What we discovered</h4>
        ${ladder()}
        <p class="note">Add <b>please</b> to be even more polite: “Could you help me, <b>please</b>?”</p>
      </div>`)}`,
    notes: `
      <p class="when">0:14–0:20 · 6 min · inductive: students find the politeness scale</p>
      <ul>
        <li>Read the two example cards with different voices: relaxed (friends) and careful (boss). Ask: “Who is the boss? Which one is more polite?”</li>
        <li><b>Part 1:</b> thumbs up = more polite, thumbs down = less polite, everyone at the same time; then click.</li>
        <li><b>Part 2:</b> chat waterfall: type <i>can</i> or <i>mind</i>; then click. Ask one student: “Who do you speak to with <i>can you</i> at your work?”</li>
        <li>Before revealing, ask the group to put the four forms in order from friendly to very polite. Then reveal: the steps grow!</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Part 1: less, more, more, more, less. Part 2: Can, Mind, Mind, Can. Accept <i>could / would</i> as polite alternatives in part 2 if students suggest them.</li></ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 5 ---------------- */
  {
    section: 'pres', start: 20, dur: 7, title: 'Discover: the form and the answers',
    body: () => `
      <h1>help or helping? <em>Find the pattern!</em></h1>
      <div class="grid-2" style="align-items:start">
        <div class="card tint">
          <h4>${ic('chat-circle-text')} Can / Could / Would you…?</h4>
          <p>Could you ${hl('help')} me with the printer?<br>Can you ${hl('buy')} coffee?<br>Would you ${hl('send')} me the report?</p>
        </div>
        <div class="card tint">
          <h4>${ic('chat-circle-dots')} Would you mind…?</h4>
          <p>Would you mind ${hl('calling')} the client?<br>Would you mind ${hl('opening')} the window?<br>Would you mind ${hl('waiting')} five minutes?</p>
        </div>
      </div>
      <h3>1 · Correct or wrong? Look at the verb.</h3>
      ${choices('form1', [
        { t: 'Could you <b>help</b> me, please?', a: 'A', fb: 'Correct: could you + <b>verb</b>.' },
        { t: 'Would you mind <b>help</b> me?', a: 'B', fb: 'Wrong → Would you mind <b>helping</b> me?' },
        { t: 'Can you <b>to open</b> the door?', a: 'B', fb: 'Wrong → Can you <b>open</b> the door? (no <i>to</i>)' },
        { t: 'Would you mind <b>closing</b> the door?', a: 'A', fb: 'Correct: would you mind + <b>-ing</b>.' },
        { t: 'Would you <b>sending</b> the email?', a: 'B', fb: 'Wrong → Would you <b>send</b> the email?' },
        { t: 'Would you mind <b>answering</b> the phone?', a: 'A', fb: 'Correct.' }
      ], ['Correct', 'Wrong'])}
      ${resetBtn('form1', 'Reset part 1')}
      <h3>2 · Yes, I’ll do it… or no? Read the answer.</h3>
      ${choices('form2', [
        { t: '“Can you help me?” → “<b>Sure!</b>”', a: 'A', fb: 'Sure = yes.' },
        { t: '“Could you call the client?” → “<b>Sorry, I can’t. I’m in a meeting.</b>”', a: 'B', fb: 'A polite no + a reason.' },
        { t: '“Would you mind closing the window?” → “<b>No, not at all.</b>”', a: 'A', fb: 'Surprise! <b>No, not at all</b> = it’s not a problem for me → YES, I’ll do it.' },
        { t: '“Would you mind waiting a minute?” → “<b>Of course not.</b>”', a: 'A', fb: '<b>Of course not</b> = no problem → yes.' },
        { t: '“Would you send it today?” → “<b>No problem.</b>”', a: 'A', fb: 'No problem = yes.' },
        { t: '“Would you mind working on Saturday?” → “<b>I’m sorry, but I can’t.</b>”', a: 'B', fb: 'A polite no.' }
      ], ['Yes, I’ll do it', 'No, I can’t'])}
      ${resetBtn('form2', 'Reset part 2')}
      ${reveal('Show what we discovered', `<div class="card tint discovery">
        <h4>${ic('lightbulb')} What we discovered</h4>
        <div class="table-wrap"><table>
          <tr><th>Ask</th><th>Say yes 👍</th><th>Say no politely 🙏</th></tr>
          <tr><td><b>Can / Could / Would you</b> + verb…?<br><i>Could you <b>help</b> me?</i></td><td>Sure! · Of course! · No problem.</td><td rowspan="2">Sorry, I can’t. I’m busy.<br>I’m sorry, but I can’t. + a reason</td></tr>
          <tr><td><b>Would you mind</b> + verb<b>-ing</b>…?<br><i>Would you mind <b>helping</b> me?</i></td><td><b>No, not at all.</b> · <b>Of course not.</b><br>(= it’s no problem!)</td></tr>
        </table></div>
        <p class="note">Don’t say “Yes!” to <i>Would you mind…?</i>: it means “Yes, it’s a problem for me”!</p>
      </div>`)}`,
    notes: `
      <p class="when">0:20–0:27 · 7 min · inductive: form + answers</p>
      <ul>
        <li>Choral reading of both cards. Ask: “Look at the highlighted verbs. What’s different?” Let students say “-ing” before you do.</li>
        <li><b>Part 1:</b> thumbs up / thumbs down at the same time. For the wrong ones, the group fixes the sentence aloud.</li>
        <li><b>Part 2:</b> chat waterfall: type Y or N. Item 3 is the key moment: go back to slide 3, question 3. “Now you know why!”</li>
        <li><b>Quick drill:</b> you ask “Would you mind opening the door?”; the class answers in chorus “No, not at all!”. Then “Could you help me?”: “Sure!”.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Part 1: C, W, W, C, W, C. Part 2: Y, N, Y, Y, Y, N. Typical errors: “Would you mind help…”, “Can you to…”, answering “Yes!” to <i>would you mind</i>.</li></ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 6 ---------------- */
  {
    section: 'prac', start: 27, dur: 7, title: 'Controlled practice: a busy afternoon',
    body: () => `
      <h1>Complete the <em>conversations</em></h1>
      <p class="lead big"><b>It’s 2:00 at SunnyDay Travel. Click the right option for each gap.</b></p>
      ${faceRow(['nora', 'kenji', 'luis', 'daniel', 'mia', 'alex'], 80)}
      ${gapfill('ctrl', [
        { t: 'Nora: Kenji, ___ you help me with my computer?', opts: ['could', 'mind', 'would mind'], a: 'could' },
        { t: 'Kenji: ___! What’s the problem?', opts: ['Sure', 'Not at all', 'I mind'], a: 'Sure' },
        { t: 'Luis: Daniel, would you mind ___ the door?', opts: ['closing', 'close', 'to close'], a: 'closing' },
        { t: 'Daniel: No, not ___. 🚪', opts: ['at all', 'yes', 'please'], a: 'at all' },
        { t: 'Mia (to her friend Ana): ___ you pass me the stapler?', opts: ['Can', 'Mind', 'Would mind'], a: 'Can' },
        { t: 'Ana: Could you ___ this letter, please?', opts: ['send', 'sending', 'to send'], a: 'send' },
        { t: 'Nora (to a client): ___ you mind waiting five minutes?', opts: ['Would', 'Could', 'Can'], a: 'Would' },
        { t: 'Client: Of ___ not. I can wait.', opts: ['course', 'sure', 'problem'], a: 'course' },
        { t: 'Luis: Alex, can you work late tonight? · Alex: ___, I can’t. I have a class.', opts: ['Sorry', 'Sure', 'No problem'], a: 'Sorry' },
        { t: 'Luis: Would you mind ___ me the report by Friday?', opts: ['sending', 'send', 'to send'], a: 'sending' }
      ], { buttons: true })}`,
    notes: `
      <p class="when">0:27–0:34 · 7 min · controlled: every topic (can / could / would / would you mind, verb form, answers)</p>
      <ul>
        <li><b>Think (90 s):</b> everyone reads silently and chooses mentally. No answers yet.</li>
        <li><b>Student turns:</b> press <kbd>E</kbd>; the student says the answer and why (“<i>closing</i>, because after <i>would you mind</i> we use -ing”). Click the option on screen.</li>
        <li>For doubtful items, do a quick waterfall before clicking.</li>
        <li>Check answers, then <b>role-play:</b> pairs read the mini-conversations aloud (Nora/Kenji, Luis/Daniel, Nora/client, Luis/Alex).</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>could · Sure · closing · at all · Can · send · Would · course · Sorry · sending. Common errors: “mind” after <i>Kenji,</i>; “close” after <i>would you mind</i>; “Sure” as a refusal.</li></ul>
      <h4>Materials</h4>
      <ul><li>None: the answer buttons are visible when sharing the screen.</li></ul>`
  },

  /* ---------------- 7 ---------------- */
  {
    section: 'prac', start: 34, dur: 8, title: 'Semi-controlled practice: who are you asking?',
    body: () => `
      <h1>Who are you <em>asking?</em></h1>
      <p class="lead big"><b>Make the request with the right words for the person. Your partner says yes or no.</b> If no, give a reason!</p>
      <div class="grid-2 prompt-set" style="align-items:start">
        <div class="prompts">
          ${cueRow(`${ic('user')} Your friend Ana · pass the stapler`, 'A: Ana, can you pass me the stapler, please? · B: Sure, here you are!')}
          ${cueRow(`${ic('crown')} Your boss · sign this document`, 'A: Could you sign this document, please? · B: Of course.')}
          ${cueRow(`${ic('briefcase')} A client · wait five minutes`, 'A: Would you mind waiting five minutes? · B: No, not at all.')}
          ${cueRow(`${ic('desktop')} Kenji (IT) · fix my laptop`, 'A: Kenji, could you fix my laptop? · B: Sorry, I can’t right now. I’m in a meeting. Maybe at 2?')}
        </div>
        <div class="prompts">
          ${cueRow(`${ic('crown')} Your boss · open the window`, 'A: Would you mind opening the window? · B: Of course not.')}
          ${cueRow(`${ic('user-plus')} A new colleague · show me the kitchen`, 'A: Would you show me the kitchen, please? · B: No problem! Follow me.')}
          ${cueRow(`${ic('user')} Your friend at work · buy me a sandwich`, 'A: Can you buy me a sandwich? · B: Sorry, I can’t. I’m very busy today.')}
          ${cueRow(`${ic('star')} Your turn: a real favor for a classmate!`, 'Free: e.g. “Laura, would you mind explaining the homework?” · “No, not at all!”')}
        </div>
      </div>
      ${picker('semi', { label: 'Spin who asks', topics: ['Ana (friend)', 'your boss', 'a client', 'Kenji (IT)', 'a new colleague', 'a classmate'] })}`,
    notes: `
      <p class="when">0:34–0:42 · 8 min · semi-controlled: students build the requests and the answers</p>
      <ul>
        <li><b>Model prompt 1</b> with a confident student: you ask, they answer. Point at the icon: friend → <i>can</i>.</li>
        <li><b>Chat waterfall:</b> everyone writes the request for prompt 3 (the client); 3-2-1-send; compare, reveal the model.</li>
        <li><b>Spin:</b> the student picked makes a request to the person on the wheel and chooses a classmate to answer. The answer can be yes or a polite no + reason. Then the person who answered asks next (chain).</li>
        <li>With 10 students, keep the chain fast: everyone speaks at least once.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>See the “Model” buttons. Any polite form is OK for the boss and clients (could / would / would you mind); <i>can</i> only for friends. Watch the -ing after <i>mind</i> and the answer “No, not at all”.</li></ul>
      <h4>Materials</h4>
      <ul><li>The prompts on screen.</li></ul>`
  },

  /* ---------------- 8 ---------------- */
  {
    section: 'prod', start: 42, dur: 8, title: 'Role-play: a busy day at the office',
    body: () => `
      <h1>A busy day at <em>the office</em></h1>
      <p class="lead big"><b>Choose a role. Ask a colleague for a favor and answer their requests.</b> Say yes, or say no politely with a reason.</p>
      <div class="role-grid">${ROLES.map(([k, role, tasks], i) => `<div class="card role-card" style="--k:${i}"><div class="role-av">${face(k)}</div><h4>${role}</h4><p class="small">${tasks}</p></div>`).join('')}</div>
      <div class="grid-2" style="align-items:start">
        <div style="display:grid;gap:14px">
          ${picker('role', { label: 'Spin who asks', topics: TASKS })}
          ${timerDemo(60, '1 minute per pair', 'Ask, answer, then swap.')}
        </div>
        <div class="card">
          <h4>${ic('trophy')} Class challenge: collect them all!</h4>
          <p class="small" style="margin-bottom:12px">When you hear one, type it in the chat. The teacher ticks it.</p>
          ${tracker('office', ['Can you…?', 'Could you…?', 'Would you…?', 'Would you mind + -ing?', 'please', 'Sure! / Of course!', 'No problem.', 'No, not at all.', 'Of course not.', 'Sorry, I can’t + reason'])}
        </div>
      </div>`,
    notes: `
      <p class="when">0:42–0:50 · 8 min · freer speaking, 4–5 pairs</p>
      <ul>
        <li><b>Roles:</b> students choose a role (two students can share a role). Waterfall: “Type your role.”</li>
        <li><b>Spin:</b> the wheel picks who asks and a task. The student chooses a colleague with a different role and makes a request that fits: the new employee asks the manager politely, two sales assistants can use <i>can</i>.</li>
        <li>Start the <b>1-minute timer</b>: they ask, answer (yes, or no + reason + another idea: “Sorry, I can’t. Maybe Kenji can help?”), then swap.</li>
        <li>Tick the tracker as expressions appear. Goal: all 10 before slide 9.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>“Luis, would you mind moving the meeting to 4:00?” “No, not at all.” · “Kenji, could you fix the printer?” “Sorry, I can’t. I’m busy now. Maybe at 3?” Note errors quietly for slide 10.</li></ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 9 ---------------- */
  {
    section: 'prod', start: 50, dur: 6, title: 'Let’s talk: favors at work',
    body: () => `
      <h1>Let’s talk: <em>favors at work</em></h1>
      <p class="lead big"><b>Talk about common requests in your life.</b> Answer the question on the wheel, then ask a classmate.</p>
      <div class="split">
        <div style="display:grid;gap:14px">
          ${picker('talk', { label: 'Spin a question', topics: [
            'What favors do people often ask you?',
            'Who do you ask for help at work or school?',
            'Is it easy for you to say “no”?',
            'What is a big favor? What is a small favor?',
            'Do you prefer to help or to ask for help?',
            'What favor do you need this week?'
          ] })}
          <div class="card">
            <h4>${ic('chat-circle-dots')} Useful language</h4>
            <p class="small">People often ask me to… · I usually ask… for help. · A big favor is… · Yes, it’s easy / No, it’s difficult because… · This week, I need someone to…</p>
          </div>
        </div>
        <div class="card">
          <h4>${ic('push-pin')} The favor board: ask the class for a real favor!</h4>
          <p class="small" style="margin-bottom:10px">Write a request. A classmate unmutes and answers yes or no.</p>
          ${chips('board', 'e.g. Would you mind sending me the class notes?')}
        </div>
      </div>`,
    notes: `
      <p class="when">0:50–0:56 · 6 min · discussion + real requests</p>
      <ul>
        <li><b>Spin:</b> the student picked answers the question in 2–3 sentences, then asks a classmate the same question. Do 4–5 spins.</li>
        <li><b>Favor board (waterfall):</b> everyone writes a real request for the class (study, work, home). Add them to the board; read each one aloud and a volunteer answers: “Sure! / No, not at all! / Sorry, I can’t…”.</li>
        <li>Celebrate creative and polite requests: “Great, very polite!”.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>“People often ask me to help with the computer.” “It’s difficult for me to say no.” Board: “Would you mind sending me the notes?” “Could you explain number 5?”</li></ul>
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
          <h4>${ic('target')} 1 · Today’s objectives</h4>
          <ul class="check-list">
            ${OBJECTIVES.map(([icon, t]) => `<li><label><span>${ic(icon)}</span><span>${t}</span></label></li>`).join('')}
          </ul>
          <h4>${ic('smiley')} 2 · How confident do you feel now?</h4>
          <div class="conf emoji">${[[1, '😟', 'Not yet'], [2, '🙂', 'Almost'], [3, '🤩', 'I’ve got it!']].map(([n, e, t]) => `<button data-conf="${n}" title="${t}"><span>${e}</span><small>${t}</small></button>`).join('')}</div>
          <h4>${ic('lightning')} 3 · Last request!</h4>
          <p>Ask the teacher a polite favor in the chat: “Would you mind…?” / “Could you…?”</p>
        </div>
        <div class="card" style="display:grid;gap:12px;align-content:start">
          <h4>${ic('house-line')} Homework</h4>
          <ul class="check-list">
            <li><label><input type="checkbox" data-hw="a"><span><b>My requests:</b> Write 6 requests for your work or study: 2 with <i>can you</i>, 2 with <i>could you / would you</i> and 2 with <i>would you mind + -ing</i>. Write the answer for each one: 4 yes and 2 polite no + a reason.</span></label></li>
            <li><label><input type="checkbox" data-hw="b"><span><b>Practise online:</b> <a href="https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference/requests-offers-invitations" target="_blank" rel="noopener">British Council LearnEnglish: Requests, offers and invitations</a>. Read the page and do the 3 exercises.</span></label></li>
            <li><label><input type="checkbox" data-hw="c"><span><b>Practise online:</b> <a href="https://grammarbank.com/would-you-mind-exercise.html" target="_blank" rel="noopener">GrammarBank: Would you mind exercise</a>. Focus on <i>would you mind + -ing</i>, and check your answers.</span></label></li>
          </ul>
          <button class="btn" data-act="download">${ic('download-simple')} Download homework sheet</button>
        </div>
      </div>
      <div class="card tint" style="text-align:center;padding:44px 32px">
        <div style="margin-bottom:16px">${faceRow(['luis', 'nora', 'kenji', 'daniel', 'mia', 'ana', 'alex', 'laura', 'omar', 'amira'], 72, false)}</div>
        <p style="font-size:clamp(22px,2.6vw,30px);font-weight:800;color:var(--ink);margin-bottom:10px">Thank you for participating in this class!</p>
        <h4 style="justify-content:center;font-size:clamp(24px,3vw,36px);font-weight:900">Would you mind coming back next class? 😉 See you at SMART ONLINE!</h4>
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
      $('[data-act=download]', root).addEventListener('click', () => downloadText('Basic-2-Week-4.1-Homework.txt', HOMEWORK_TEXT));
    },
    notes: `
      <p class="when">0:56–1:00 · 4 min</p>
      <ul>
        <li><b>1 · Objectives:</b> two students read one objective each. “Did we do this today?” Thumbs up.</li>
        <li><b>2 · Confidence:</b> students send 😟, 🙂 or 🤩 in the chat; click the most common one.</li>
        <li><b>3 · Last request:</b> waterfall: everyone asks you a polite favor. Answer a few with “Sure!” / “No, not at all!”. Smile at the one-line ending: “Would you mind coming back next class?”.</li>
        <li>Explain the homework in 60 seconds; send the downloaded sheet and the two links after class.</li>
        <li>Feedback: share 2–3 errors you noted on slides 8–9 and let the class correct them.</li>
      </ul>
      <h4>Materials</h4>
      <ul><li>Homework sheet (download button) and the two websites.</li></ul>`
  }
];

const HOMEWORK_TEXT = `SMART ONLINE · BASIC 2 · WEEK 4.1 · WOULD YOU MIND...? · HOMEWORK

1. MY REQUESTS
   Write 6 requests for your work or study:
   - 2 with CAN YOU ...?                (Can you lend me a pen?)
   - 2 with COULD YOU / WOULD YOU ...?  (Could you help me with the printer?)
   - 2 with WOULD YOU MIND + -ING ...?  (Would you mind calling the client?)
   Write an answer for each one: 4 YES and 2 polite NO + a reason.

2. PRACTISE ONLINE (free)
   a) British Council LearnEnglish - Requests, offers and invitations
      https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference/requests-offers-invitations
      Read the page and do the 3 exercises.
   b) GrammarBank - Would you mind exercise
      https://grammarbank.com/would-you-mind-exercise.html
      Focus on "would you mind + -ing" and check your answers.

Useful patterns
   Can / Could / Would you + verb?    Could you help me, please?
   Would you mind + verb-ing?         Would you mind opening the window?
   Say yes:   Sure! · Of course! · No problem.
              (to "Would you mind...?")  No, not at all. · Of course not.
   Say no:    Sorry, I can't. I'm busy. · I'm sorry, but I can't + a reason.
   Friendly: can  →  polite: could / would  →  very polite: would you mind
`;

/* Palette (all Basic 2 classes): Baltic Blue #22577A · Tropical Teal #38A3A5 · Emerald #57CC99 · Light Green #80ED99 · Tea Green #C7F9CC */
(() => {
  const L = 'body.smart[data-lesson="basic_two_week_four_point_one"]';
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
