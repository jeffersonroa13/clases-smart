'use strict';

/* ============================================================
   Give me a hand · B1 · 60 min
   No audio in this class: dialogues are shown as chats.
   ============================================================ */
const CLIPS = {};

/* ============================================================
   Slides
   section: warm | pres | prac | prod
   start / dur in minutes from lesson start
   ============================================================ */
const SECTIONS = {
  warm: { name: 'Warm-up', color: '#F59E0B', icon: 'fire' },
  pres: { name: 'Presentation', color: '#2563EB', icon: 'magnifying-glass' },
  prac: { name: 'Practice', color: '#DB2777', icon: 'pencil-simple-line' },
  prod: { name: 'Production', color: '#059669', icon: 'chats-teardrop' }
};

// Fresh mint palette for this class (light mode).
const THEME = {
  '--bg': '#EEF9F4',
  '--dots': '#D2ECE0',
  '--surface-2': '#F1FAF6',
  '--line': '#D3E8DE',
  '--line-strong': '#B7D8C9',
  '--muted': '#5B6B65',
  '--sun': '#FFC53D'
};

const hl = w => `<span class="mk mk-key">${w}</span>`;

const OBJECTIVES = [
  ['users-three', 'Make unusual requests suited to different people, according to your relationship with them'],
  ['envelope-simple', 'Make direct and indirect requests with different information'],
  ['hammer', 'Use collocations with do and make']
];

/* Jake's chats (slide 3). [[key|…]] = today's language, highlighted on demand. */
const CHAT_SAM = [
  { s: 'Jake', t: 'Hey Sam, [[key|can I use]] your car tomorrow?' },
  { s: 'Sam', t: 'Sure. Just [[key|make sure]] you fill it up!' },
  { s: 'Jake', t: 'Thanks! And [[key|could you give me]] a hand with the dishes? I [[key|made a mess]] in the kitchen.' },
  { s: 'Sam', t: 'Ugh, OK. But you [[key|do the laundry]] this week!' }
];
const CHAT_LEE = [
  { s: 'Jake', t: 'Hi Mrs Lee! [[key|Is it OK if I]] leave a package with you today?' },
  { s: 'Mrs Lee', t: 'Of course, dear.' },
  { s: 'Jake', t: '[[key|Do you mind if I]] pick it up after work? And [[key|would you mind watering]] my plants this weekend?' },
  { s: 'Mrs Lee', t: 'Not at all! But [[key|do me a favor]]: don’t [[key|make any noise]] after 10 pm, please!' }
];
const CHAT_CARTER = [
  { s: 'Jake', t: 'Good morning, Ms Carter. [[key|Would it be alright if I left]] early on Friday?' },
  { s: 'Ms Carter', t: 'Why?' },
  { s: 'Jake', t: 'I need to [[key|do some paperwork]] for my new apartment. [[key|I was wondering if you could]] give me Monday off, too. And [[key|would you mind if I worked]] from home on Tuesday?' },
  { s: 'Ms Carter', t: 'That’s a lot of requests! OK, but [[key|make a decision]] about the project first and [[key|do the report]] by Thursday.' }
];
const CHAT_RELAY = [
  { s: 'Jake', t: 'Sam, can you [[key|do me a favor]]? I can’t call my sister Lisa.' },
  { s: 'Sam', t: 'Sure. What do you need?' },
  { s: 'Jake', t: '[[key|Tell her that]] the party is on Saturday. [[key|Tell her to]] bring some snacks, and [[key|ask her not to]] be late.' },
  { s: 'Jake', t: 'Oh, and [[key|ask her if]] she can give me a hand with the decorations. And [[key|ask her what time]] she finishes work.' },
  { s: 'Sam', t: 'Anything else, boss? Should I [[key|make]] her a cake too?' }
];

const SLIDES = [
  /* ---------------- 1 ---------------- */
  {
    section: 'warm', start: 0, dur: 3, title: 'Welcome',
    body: () => `
      <h1>Give me <em>a hand!</em></h1>
      <p style="font-size:22px;margin:-6px 0 2px"><b>Intermediate 1 Week 2.2</b></p>
      <p style="font-size:17px;margin:0 0 6px" class="muted">B1 · Making requests</p>
      <p class="lead">Today we ask for favors: small ones, big ones and strange ones, to friends, neighbours, bosses and strangers.</p>
      <h3 style="margin:0">${ic('target')} Today’s objectives</h3>
      <div class="grid-3">
        ${OBJECTIVES.map(([icon, t], i) => `<div class="card"><div class="icon-badge">${ic(icon)}</div><h4>${i + 1} · ${t}</h4></div>`).join('')}
      </div>
      <h3>How we work today</h3>
      <div class="grid-3">
        <button class="routine" data-tool="waterfall"><div class="icon-badge">${ic('chats-circle')}</div><h4>Chat waterfall</h4><p class="muted">Type your answer. Wait. Everyone sends together on 3-2-1.</p><span class="try">Try it ${ic('arrow-right')}</span></button>
        <div class="routine"><div class="icon-badge">${ic('shuffle')}</div><h4>Who’s next?</h4><p class="muted">The wheel picks who speaks, often two or three people together.</p></div>
        <div class="routine"><div class="icon-badge">${ic('microphone')}</div><h4>Say it together</h4><p class="muted">Unmute and repeat new phrases all at once.</p></div>
      </div>
      <div class="card">
        <h4>${ic('users-three')} Our class today</h4>
        <p style="margin-bottom:12px">Type the names; the wheel and the explainer button use them.</p>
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
        <li>Greet each student by name and type the names in the roster.</li>
        <li>Rehearse the chat waterfall: “Type one thing you need help with this week… don’t send… 3-2-1!” (<kbd>W</kbd>)</li>
        <li>Ask three students to read one objective each. No grammar explanations: we discover it.</li>
      </ul>
      <h4>Materials</h4>
      <ul><li>None. Students only need the video call and the chat.</li></ul>`
  },

  /* ---------------- 2 ---------------- */
  {
    section: 'warm', start: 3, dur: 4, title: 'Favors!',
    body: () => `
      <h1>Can you <em>give me a hand?</em></h1>
      <div class="grid-2">
        ${mcq({ id: 'hand', n: 1, q: 'What does “Can you give me a hand?” mean?', options: { A: 'Can you clap for me?', B: 'Can you help me?', C: 'Can you hold my hand?' }, answer: 'B', why: { B: 'To give someone a hand = to help them.' } })}
        <div class="card">
          <h4>${ic('chart-bar')} Who is the easiest person to ask for a <u>big</u> favor?</h4>
          ${poll('easiest', ['my best friend', 'my family', 'my neighbour', 'a colleague', 'my boss', 'a stranger'])}
        </div>
      </div>
      <div class="card">
        <h4>${ic('question')} What’s the strangest favor someone has asked you?</h4>
        ${chips('strange', 'e.g. My neighbour asked me to walk her pet rabbit!')}
      </div>`,
    notes: `
      <p class="when">0:03–0:07 · 4 min</p>
      <ul>
        <li>Question 1: waterfall A/B/C, then check. Mime “give me a hand” to make it fun.</li>
        <li>Poll: hands or reactions; click + for each vote. Ask the top and bottom: “Why?”</li>
        <li>Strangest favor: everyone types, 3-2-1-send. Add 4–5 to the wall; ask the authors one follow-up: “Did you do it?”</li>
      </ul>
      <h4>Listen for</h4>
      <ul><li>How students ask for things (“Can you…”, “Please…”). You’ll upgrade them on slide 4.</li></ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 3 ---------------- */
  {
    section: 'pres', start: 7, dur: 6, title: 'Read: Jake needs help',
    body: () => `
      <h1>Jake needs <em>a lot of help</em></h1>
      <p class="lead">Jake writes to three different people. Read the chats: who is he talking to, and how does his language change?</p>
      <div class="grid-3">
        ${chat('sam', CHAT_SAM, { right: 'Jake', avatars: { Jake: 'user', Sam: 'game-controller' }, title: 'Sam · roommate', compact: true })}
        ${chat('lee', CHAT_LEE, { right: 'Jake', avatars: { Jake: 'user', 'Mrs Lee': 'flower' }, title: 'Mrs Lee · neighbour', compact: true })}
        ${chat('carter', CHAT_CARTER, { right: 'Jake', avatars: { Jake: 'user', 'Ms Carter': 'briefcase' }, title: 'Ms Carter · boss', compact: true })}
      </div>
      <div class="grid-2">
        ${mcq({ id: 'jake1', n: 1, q: 'Who does Jake use the <u>longest</u> requests with?', options: { A: 'Sam, his roommate', B: 'Mrs Lee, his neighbour', C: 'Ms Carter, his boss' }, answer: 'C', why: { C: '“Would it be alright if I left…”, “I was wondering if you could…”: longer = more polite.', A: 'With Sam he’s short and direct: “Can I use…?”' } })}
        ${mcq({ id: 'jake2', n: 2, q: 'Mrs Lee answers “Not at all!” to “Would you mind watering my plants?” Will she water them?', options: { A: 'Yes', B: 'No', C: 'We don’t know' }, answer: 'A', why: { A: '“Would you mind…?” = “Is it a problem for you?” → “Not at all” = no problem, yes!' } })}
      </div>`,
    notes: `
      <p class="when">0:07–0:13 · 6 min</p>
      <ul>
        <li><b>Role reading:</b> pick two students per chat (<kbd>E</kbd>): one is Jake, one is the other person. Click “Next message”; they read aloud with the right tone (relaxed with Sam, very polite with Ms Carter).</li>
        <li>After each chat ask: “Is Jake relaxed or careful here? Which words tell you?”</li>
        <li>Questions 1 and 2: waterfall A/B/C, then check. Question 2 surprises students: let them argue first.</li>
        <li>Finally click “Highlight today’s words” in each chat: “What do you notice?” Don’t explain yet.</li>
      </ul>
      <h4>Materials</h4>
      <ul><li>None: the chats are on screen.</li></ul>`
  },

  /* ---------------- 4 ---------------- */
  {
    section: 'pres', start: 13, dur: 5, title: 'Discover: how polite?',
    body: () => `
      <h1>Jake’s requests: <em>what do you notice?</em></h1>
      <h3 style="margin-top:0">1 · Who is Jake talking to?</h3>
      ${choices('who', [
        { t: `“${hl('Can I use')} your car tomorrow?”`, a: 'A', fb: 'Sam: short and direct.' },
        { t: `“${hl('Could you give me')} a hand with the dishes?”`, a: 'A', fb: 'Sam: a little more polite, still friendly.' },
        { t: `“${hl('Is it OK if I')} leave a package with you?”`, a: 'B', fb: 'Mrs Lee: polite.' },
        { t: `“${hl('Would you mind watering')} my plants?”`, a: 'B', fb: 'Mrs Lee: polite, bigger favor.' },
        { t: `“${hl('Would it be alright if I left')} early on Friday?”`, a: 'C', fb: 'Ms Carter: very polite.' },
        { t: `“${hl('I was wondering if you could')} give me Monday off.”`, a: 'C', fb: 'Ms Carter: the most polite.' }
      ], ['Sam (friend)', 'Mrs Lee (neighbour)', 'Ms Carter (boss)'])}
      <h3>2 · Look at the verb after each one. What form is it?</h3>
      ${choices('form', [
        { t: `Do you mind if I ${hl('pick')} it up?`, a: 'A', fb: 'Do you mind if I + present' },
        { t: `Is it OK if I ${hl('leave')} a package?`, a: 'A', fb: 'Is it OK if I + present' },
        { t: `Would it be alright if I ${hl('left')} early?`, a: 'B', fb: 'Would… if I + past: more polite' },
        { t: `Would you mind if I ${hl('worked')} from home?`, a: 'B', fb: 'Would you mind if I + past' },
        { t: `Would you mind ${hl('watering')} my plants?`, a: 'C', fb: 'Would you mind + -ing (you do it)' },
        { t: `I was wondering if you could ${hl('give')} me Monday off.`, a: 'A', fb: 'could + base verb' }
      ], ['present / base', 'past', '-ing'])}
      <div class="row">
        <button class="btn ghost" data-reset-choices="who">${ic('arrow-counter-clockwise')} Reset part 1</button>
        <button class="btn ghost" data-reset-choices="form">${ic('arrow-counter-clockwise')} Reset part 2</button>
      </div>
      ${reveal('Show what we discovered', `<div class="card tint discovery">
        <h4>${ic('lightbulb')} What we discovered: the politeness ladder</h4>
        <div class="table-wrap"><table>
          <tr><th>Casual · friends, family</th><th>Polite · neighbours, colleagues</th><th>Very polite · boss, strangers, big favors</th></tr>
          <tr><td>Can I use…?<br>Could you give me…?</td><td>Is it OK if I + present?<br>Do you mind if I + present?<br>Would you mind + -ing?</td><td>Would it be alright if I + past?<br>Would you mind if I + past?<br>I was wondering if you could…</td></tr>
        </table></div>
        <p class="note"><b>Would you mind…? / Do you mind…?</b> → “<b>No, not at all.</b>” = Yes, no problem!</p>
      </div>`)}`,
    notes: `
      <p class="when">0:13–0:18 · 5 min · inductive: students find the rule</p>
      <ul>
        <li>Part 1: waterfall “Sam”, “Lee” or “Carter”, then click. Ask: “How do you know?” Students notice: longer request, past forms, “wondering” = more polite.</li>
        <li>Part 2: “Look at the verb. Is it now, past, or -ing?” Ask: “Is Jake leaving early in the past?” (No! The past form just makes it softer.)</li>
        <li>Ask the group to build the ladder <i>before</i> revealing it. Then choral drill one request from each column.</li>
      </ul>
      <h4>Materials</h4>
      <ul><li>Optional handout: the politeness ladder, sent after class.</li></ul>`
  },

  /* ---------------- 5 ---------------- */
  {
    section: 'pres', start: 18, dur: 4, title: 'Discover: do or make?',
    body: () => `
      <h1>Do or <em>make?</em></h1>
      <div class="card tint">
        <p>From Jake’s chats: “I ${hl('made a mess')}.” · “You ${hl('do the laundry')}.” · “${hl('Do me a favor')}.” · “Don’t ${hl('make any noise')}.” · “I need to ${hl('do some paperwork')}.” · “${hl('Make a decision')}.”</p>
      </div>
      <h3>Do or make? Trust your ear!</h3>
      ${choices('dm', [
        { t: '___ the dishes', a: 'A', fb: '<b>do</b> the dishes: a chore' },
        { t: '___ a mistake', a: 'B', fb: '<b>make</b> a mistake: something you produce' },
        { t: '___ someone a favor', a: 'A', fb: '<b>do</b> someone a favor' },
        { t: '___ a phone call', a: 'B', fb: '<b>make</b> a phone call' },
        { t: '___ your homework', a: 'A', fb: '<b>do</b> homework: work, a task' },
        { t: '___ a request', a: 'B', fb: '<b>make</b> a request' },
        { t: '___ the shopping', a: 'A', fb: '<b>do</b> the shopping: a chore' },
        { t: '___ dinner', a: 'B', fb: '<b>make</b> dinner: you create it' }
      ], ['do', 'make'])}
      <div class="row"><button class="btn ghost" data-reset-choices="dm">${ic('arrow-counter-clockwise')} Reset answers</button></div>
      ${reveal('Show what we discovered', `<div class="card tint discovery">
        <h4>${ic('lightbulb')} What we discovered</h4>
        <div class="forms"><span><b>do</b> = tasks, work, chores</span><span><b>make</b> = create or produce something</span></div>
        <p class="note"><b>do:</b> the dishes, the laundry, homework, paperwork, a report, the shopping, someone a favor<br><b>make:</b> a mess, noise, a mistake, a decision, a phone call, a request, dinner</p>
      </div>`)}`,
    notes: `
      <p class="when">0:18–0:22 · 4 min · inductive</p>
      <ul>
        <li>Choral reading of Jake’s phrases. Ask: “Which ones are jobs you have to do? Which ones create something new?”</li>
        <li>Fast round: waterfall “do” or “make”, then click. Argue the surprising ones (do a favor, make a request).</li>
        <li>Before revealing, ask: “So when do we use do? And make?”</li>
      </ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 6 ---------------- */
  {
    section: 'pres', start: 22, dur: 6, title: 'Discover: pass the message',
    body: () => `
      <h1>Pass <em>the message</em></h1>
      <p class="lead">Jake can’t call his sister Lisa, so he asks Sam to pass on some messages.</p>
      <div class="split">
        ${chat('relay', CHAT_RELAY, { right: 'Jake', avatars: { Jake: 'user', Sam: 'game-controller' }, title: 'Jake & Sam' })}
        <div style="display:grid;gap:12px">
          <h3 style="margin:0">1 · What did Jake really want to say to Lisa?</h3>
          ${choices('type', [
            { t: `${hl('Tell her that')} the party is on Saturday.`, a: 'A', fb: '“The party is on Saturday.” = a statement' },
            { t: `${hl('Tell her to')} bring some snacks.`, a: 'B', fb: '“Bring some snacks.” = an imperative' },
            { t: `${hl('Ask her not to')} be late.`, a: 'B', fb: '“Don’t be late.” = a negative imperative' },
            { t: `${hl('Ask her if')} she can give me a hand.`, a: 'C', fb: '“Can you give me a hand?” = a yes/no question' },
            { t: `${hl('Ask her what time')} she finishes work.`, a: 'D', fb: '“What time do you finish work?” = a wh- question' }
          ], ['statement', 'imperative', 'yes/no ?', 'wh- ?'])}
        </div>
      </div>
      <h3>2 · Correct or wrong?</h3>
      ${choices('relayok', [
        { t: 'Ask her what time <b>does she finish</b> work.', a: 'B', fb: 'Wrong → what time <b>she finishes</b> (no “does”, statement order).' },
        { t: 'Tell him <b>to not be</b> late.', a: 'B', fb: 'Wrong → <b>not to be</b> late.' },
        { t: 'Ask him <b>if he can</b> help us.', a: 'A', fb: 'Correct.' },
        { t: 'Tell her <b>bring</b> the snacks.', a: 'B', fb: 'Wrong → tell her <b>to bring</b>.' },
        { t: 'Ask them <b>whether</b> they’re coming.', a: 'A', fb: 'Correct. whether = if.' }
      ], ['Correct', 'Wrong'])}
      <div class="row">
        <button class="btn ghost" data-reset-choices="type">${ic('arrow-counter-clockwise')} Reset part 1</button>
        <button class="btn ghost" data-reset-choices="relayok">${ic('arrow-counter-clockwise')} Reset part 2</button>
      </div>
      ${reveal('Show what we discovered', `<div class="card tint discovery">
        <h4>${ic('lightbulb')} What we discovered: indirect requests</h4>
        <div class="table-wrap"><table>
          <tr><th>Original message</th><th>Pass it on</th></tr>
          <tr><td>Statement: “The party is on Saturday.”</td><td>Tell her <b>(that)</b> the party is on Saturday.</td></tr>
          <tr><td>Imperative: “Bring snacks.” / “Don’t be late.”</td><td>Tell her <b>to</b> bring snacks. / Ask her <b>not to</b> be late.</td></tr>
          <tr><td>Yes/no question: “Can you help?”</td><td>Ask her <b>if / whether</b> she can help.</td></tr>
          <tr><td>Wh- question: “What time do you finish?”</td><td>Ask her <b>what time she finishes</b>. (no do/does)</td></tr>
        </table></div>
      </div>`)}`,
    notes: `
      <p class="when">0:22–0:28 · 6 min · inductive</p>
      <ul>
        <li>Two students read the chat (Jake and Sam). Then: “What exactly did Jake want to say to Lisa? Say it like Jake.” Students rebuild the original messages aloud.</li>
        <li>Part 1: waterfall the type, then click. Part 2: Correct/Wrong; for wrong ones, ask the group to fix them.</li>
        <li>Ask the group to explain the pattern before revealing: “What happens to <i>does</i>? What do we add to an imperative?”</li>
      </ul>
      <h4>Materials</h4>
      <ul><li>None: everything is on screen.</li></ul>`
  },

  /* ---------------- 7 ---------------- */
  {
    section: 'prac', start: 28, dur: 5, title: 'Just right?',
    body: () => `
      <h1>Not too casual, <em>not too formal</em></h1>
      <p class="lead">Choose the best request for each person.</p>
      ${gapfill('polite', [
        { t: 'To your best friend: “___ your charger for a second?”', opts: ['Can I borrow', 'I was wondering if I could possibly borrow', 'Would it be alright if I borrowed'], a: 'Can I borrow', fb: 'too formal sounds strange with friends' },
        { t: 'To your boss: “___ leave an hour early today?”', opts: ['Can I', 'Would it be alright if I', 'Let me'], a: 'Would it be alright if I' },
        { t: 'To a neighbour: “Would you mind ___ my cat this weekend?”', opts: ['feeding', 'to feed', 'feed'], a: 'feeding' },
        { t: 'To a colleague: “Do you mind if I ___ the window?”', opts: ['open', 'opened', 'opening'], a: 'open' },
        { t: 'To your landlord: “Would you mind if I ___ a pet?”', opts: ['get', 'got', 'getting'], a: 'got' },
        { t: 'To your teacher: “I was wondering if you ___ give me an extra day.”', opts: ['could', 'can', 'would mind'], a: 'could' },
        { t: 'To your sister: “Could you ___ me a favor?”', opts: ['do', 'make'], a: 'do' },
        { t: 'To your manager: “Would you mind if I ___ a quick phone call?”', opts: ['made', 'did'], a: 'made' }
      ])}`,
    notes: `
      <p class="when">0:28–0:33 · 5 min</p>
      <ul>
        <li>60 seconds of silent thinking. Then explainer order (<kbd>E</kbd>): each student reads one request aloud <b>with the right tone</b> for that person.</li>
        <li>Check all. Discuss item 1: “Is the long one wrong?” (Not wrong, but too formal for a friend.)</li>
        <li><b>Think-pair-share:</b> pick two students; A asks B for something real (“Can I borrow…?”), B answers.</li>
      </ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 8 ---------------- */
  {
    section: 'prac', start: 33, dur: 4, title: 'Message chain',
    body: () => `
      <h1>Message <em>chain</em></h1>
      <p class="lead">Pass these messages to Ana.</p>
      ${gapfill('relay', [
        { t: '“The meeting is at 3.” → Tell Ana ___ the meeting is at 3.', opts: ['that', 'to', 'if'], a: 'that' },
        { t: '“Call me later.” → Tell Ana ___ me later.', opts: ['to call', 'call', 'calling'], a: 'to call' },
        { t: '“Don’t forget the keys.” → Ask Ana ___ the keys.', opts: ['not to forget', 'to not forget', 'don’t forget'], a: 'not to forget' },
        { t: '“Are you free on Friday?” → Ask Ana ___ free on Friday.', opts: ['if she’s', 'is she', 'if is she'], a: 'if she’s' },
        { t: '“Where did you park?” → Ask Ana where ___.', opts: ['she parked', 'did she park', 'she did park'], a: 'she parked' },
        { t: '“Can you give me a hand?” → Ask Ana ___ give me a hand.', opts: ['if she can', 'can she', 'to can'], a: 'if she can' }
      ])}
      <div class="card tint">
        <h4>${ic('arrows-left-right')} Chain game</h4>
        <p>The wheel picks <b>three</b> students. A gives a message to B: “Tell Carlos to bring his guitar.” B passes it to C: “Carlos, Maria says to bring your guitar.” C answers.</p>
      </div>`,
    notes: `
      <p class="when">0:33–0:37 · 4 min</p>
      <ul>
        <li>Gap-fill round (2 min): students call out answers; check all.</li>
        <li><b>Chain game (2 min):</b> press <kbd>E</kbd> three times to choose A, B and C. Do 2 chains. Others listen: was the message passed correctly? 👍/👎</li>
      </ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 9 ---------------- */
  {
    section: 'prac', start: 37, dur: 4, title: 'Favor roulette',
    body: () => `
      <h1>Favor <em>roulette</em></h1>
      <p class="lead">Spin. Make the request in the right way for that person. Then choose a classmate to answer: yes, no, or “Yes, but…”.</p>
      ${picker('roulette', { label: 'Spin speaker & favor', topics: [
        'Your best friend · borrow their jacket',
        'Your boss · leave early today',
        'Your neighbour · use their wifi',
        'A stranger · take a photo of you',
        'Your teacher · extra time for your homework',
        'Your mum · do your laundry',
        'A colleague · swap shifts on Saturday',
        'Your landlord · paint your bedroom pink'
      ] })}
      <div class="card">
        <h4>${ic('chat-circle-dots')} Useful answers</h4>
        <p class="small">“Sure, no problem.” · “No, not at all.” (to <i>Would you mind…?</i>) · “I’m sorry, but…” · “Yes, but you have to do me a favor too!”</p>
      </div>`,
    notes: `
      <p class="when">0:37–0:41 · 4 min · 4–5 spins</p>
      <ul>
        <li>The speaker makes the request; then chooses a classmate to answer. Keep it quick and fun.</li>
        <li>After each one, the group votes: too casual 😬, just right 👍, too formal 🎩.</li>
      </ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 10 ---------------- */
  {
    section: 'prod', start: 41, dur: 10, title: 'Unusual requests',
    body: () => `
      <h1>Unusual <em>requests</em></h1>
      <p class="lead">Spin for a speaker and a situation. Ask for the favor in the right way for that person; a classmate plays the other person and answers.</p>
      <div class="split">
        <div style="display:grid;gap:14px">
          ${picker('unusual', { label: 'Spin speaker & situation', topics: [
            'Ask your neighbour to look after your snake for a month',
            'Ask your boss if you can bring your dog to work',
            'Ask a stranger to take 20 photos of you',
            'Ask your roommate to make dinner every day this week',
            'Ask your grandmother to help you make a TikTok video',
            'Ask a colleague to switch desks with you',
            'Ask your best friend to drive you to the airport at 4 am',
            'Ask your teacher if you can do the test next month',
            'Ask a neighbour if you can use their kitchen for a party'
          ] })}
          ${timerDemo(60, '1 minute: prepare', 'Who are you talking to? Choose the right request.')}
          ${timerDemo(45, '45 seconds: role-play', 'Ask, answer, negotiate. Go!')}
        </div>
        <div class="card">
          <h4>${ic('trophy')} Class challenge: collect them all!</h4>
          <p class="small" style="margin-bottom:12px">When you hear one, type it in the chat. The teacher ticks it.</p>
          ${tracker('unusual', ['Can I / Could you…?', 'Is it OK if I…?', 'Do you mind if I…?', 'Would it be alright if I + past?', 'Would you mind if I + past?', 'Would you mind + -ing?', 'I was wondering if you could…', 'No, not at all.', 'a do collocation', 'a make collocation'])}
        </div>
      </div>`,
    notes: `
      <p class="when">0:41–0:51 · 10 min · about 1.5 min per role-play</p>
      <ul>
        <li>Start the <b>1-minute timer</b> once: <b>everyone</b> prepares at the same time (imagine any situation; plan a polite request).</li>
        <li>Spin. The speaker chooses a classmate to play the other person. Start the <b>45-second timer</b>; they role-play until the chime.</li>
        <li>Listeners type any target structure they hear; tick it in the tracker. Then the group votes: too casual 😬, just right 👍, too formal 🎩.</li>
        <li>With 8–10 students, keep it moving: 5–6 role-plays.</li>
      </ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 11 ---------------- */
  {
    section: 'prod', start: 51, dur: 5, title: 'Party planners',
    body: () => `
      <h1>Party <em>planners</em></h1>
      <p class="lead">We’re organising a class party! Spin for a messenger and a topic. The messenger tells a classmate what someone else wants, using indirect requests.</p>
      <div class="split">
        <div style="display:grid;gap:14px">
          ${picker('party', { label: 'Spin messenger & topic', topics: ['Food & drinks', 'Music', 'Decorations', 'Time & place', 'Games', 'Who to invite', 'Clean-up'] })}
          ${timerDemo(60, '1 minute: prepare', 'Think of 2 messages: one tell, one ask.')}
          ${timerDemo(45, '45 seconds: pass the messages', 'Tell… to… / Ask… if… / Ask… what…')}
        </div>
        <div class="card">
          <h4>${ic('envelope-simple')} Message types</h4>
          ${tracker('party', ['Tell … (that) …', 'Tell … to …', 'Ask … not to …', 'Ask … if / whether …', 'Ask … what / where / when …'])}
          <p class="small muted" style="margin-top:10px">Example: “Ana, Carlos asked me to tell you to bring the music. And he wants to know if you can come at 7.”</p>
        </div>
      </div>`,
    notes: `
      <p class="when">0:51–0:56 · 5 min · 3 rounds</p>
      <ul>
        <li>Start the <b>1-minute timer</b> once for everyone.</li>
        <li>Spin a messenger and a topic. The messenger picks who the message is <i>from</i> and who it’s <i>for</i> (two classmates), then delivers it in 45 seconds.</li>
        <li>The receiver answers; tick the message types in the tracker.</li>
      </ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 12 ---------------- */
  {
    section: 'prod', start: 56, dur: 4, title: 'Exit ticket & homework',
    body: () => `
      <h1>Exit ticket & <em>homework</em></h1>
      <div class="grid-2">
        <div class="card" style="display:grid;gap:14px">
          <h4>${ic('target')} 1 · Today’s objectives</h4>
          <ul class="check-list">${OBJECTIVES.map(([icon, t]) => `<li><label><span>${ic(icon)}</span><span>${t}</span></label></li>`).join('')}</ul>
          <h4>${ic('smiley')} 2 · How confident do you feel now?</h4>
          <div class="conf emoji">${[[1, '😟', 'Not yet'], [2, '🙂', 'Almost'], [3, '🤩', 'I’ve got it!']].map(([n, e, t]) => `<button data-conf="${n}" title="${t}"><span>${e}</span><small>${t}</small></button>`).join('')}</div>
          <h4>${ic('ticket')} 3 · Write three sentences in the chat</h4>
          <p>1. A very polite request to your boss.<br>2. An indirect request (Tell… to… / Ask… if…).<br>3. A sentence with do or make.</p>
          <textarea class="note" data-note="exit" placeholder="I was wondering if you could give me Friday off. Ask Carlos if he can bring the music. I always make a mess when I cook!"></textarea>
        </div>
        <div class="card" style="display:grid;gap:12px;align-content:start">
          <h4>${ic('house-line')} Homework</h4>
          <ul class="check-list">
            <li><label><input type="checkbox" data-hw="a"><span><b>Write:</b> three short messages asking for an unusual favor: one to a friend, one to a neighbour, one to your boss. Use a different request in each.</span></label></li>
            <li><label><input type="checkbox" data-hw="b"><span><b>Pass it on:</b> write 4 indirect requests for a friend to pass to someone (a statement, an imperative, a yes/no question and a wh- question).</span></label></li>
            <li><label><input type="checkbox" data-hw="c"><span><b>Do or make:</b> write 6 true sentences about your week, 3 with do and 3 with make.</span></label></li>
          </ul>
          <button class="btn" data-act="download">${ic('download-simple')} Download homework sheet</button>
        </div>
      </div>
      <div class="card tint" style="text-align:center;padding:44px 32px">
        <div class="icon-badge" style="margin:0 auto 18px;width:84px;height:84px;font-size:44px;border-radius:24px">${ic('hand-waving')}</div>
        <p style="font-size:clamp(22px,2.6vw,30px);font-weight:700;color:var(--ink);margin-bottom:10px">Thank you for participating in this class!</p>
        <h4 style="justify-content:center;font-size:clamp(24px,3vw,36px);font-weight:800">Great work today! Thanks for giving me a hand.</h4>
      </div>`,
    mount: root => {
      const ta = $('[data-note=exit]', root);
      ta.value = Store.get('note:exit', '');
      ta.addEventListener('input', () => Store.set('note:exit', ta.value));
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
      $('[data-act=download]', root).addEventListener('click', () => downloadText('Give-Me-a-Hand-Homework.txt', HOMEWORK_TEXT));
    },
    notes: `
      <p class="when">0:56–1:00 · 4 min</p>
      <ul>
        <li><b>1 · Objectives:</b> read them aloud (or ask three students). “Did we do this today?”</li>
        <li><b>2 · Confidence:</b> students send 😟, 🙂 or 🤩 in the chat; click the most common one. Ask one 😟 student: “Which objective is still difficult?”</li>
        <li><b>3 · Exit ticket:</b> students write the three sentences, 3-2-1-send. Read 2–3 aloud and fix one common error together.</li>
        <li>Explain the homework in 60 seconds; send the downloaded sheet after class.</li>
      </ul>
      <h4>Materials</h4>
      <ul><li>Homework sheet (download button).</li></ul>`
  }
];

const HOMEWORK_TEXT = `GIVE ME A HAND · B1 · HOMEWORK

1. WRITE
Three short messages asking for an unusual favor, each with a different request:
  - to a friend      (Can I ...? / Could you ...?)
  - to a neighbour   (Is it OK if I ...? / Do you mind if I ...? / Would you mind + -ing?)
  - to your boss     (Would it be alright if I + past? / Would you mind if I + past?
                      / I was wondering if you could ...)

2. PASS IT ON
Write 4 indirect requests for a friend to pass to someone:
  - a statement        Tell her (that) ...
  - an imperative      Tell him to ... / Ask him not to ...
  - a yes/no question  Ask them if / whether ...
  - a wh- question     Ask her what time / where / when ... (no do/does!)

3. DO OR MAKE
Write 6 true sentences about your week: 3 with do and 3 with make.
  do: the dishes, the laundry, homework, paperwork, a report, the shopping, someone a favor
  make: a mess, noise, a mistake, a decision, a phone call, a request, dinner

Remember
  "Would you mind ...?"  ->  "No, not at all." = Yes, no problem!
`;
