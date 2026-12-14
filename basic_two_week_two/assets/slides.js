'use strict';

/* ============================================================
   Audio scripts
   v = voice role: f (American female), m (British male),
       f3 (American female 2), m2 (American male)
   Recorded MP3s live in audio/
   (node shared/tools/generate-audio.js basic_two_week_two).
   ============================================================ */
const CLIPS = {
  C2: {
    title: 'A tourist asks for directions', level: 'A2', length: '35 s', rate: .9,
    lines: [
      { s: 'Tourist', v: 'm2', t: 'Excuse me. [[key|Could you tell me where the train station is]]?' },
      { s: 'Local', v: 'f3', t: 'Sure. Go straight along Main Street and turn left on Second Avenue. The station is on the right.' },
      { s: 'Tourist', v: 'm2', t: 'Thank you. And [[key|can you tell me where I can buy]] a bus ticket?' },
      { s: 'Local', v: 'f3', t: "You can buy one at the supermarket. It's on Main Street, on the corner of First Avenue." },
      { s: 'Tourist', v: 'm2', t: '[[key|Do you know what time the museum opens]]?' },
      { s: 'Local', v: 'f3', t: "It opens at nine. It's opposite the supermarket, on the other side of Main Street." },
      { s: 'Tourist', v: 'm2', t: 'Great. Thanks a lot!' },
      { s: 'Local', v: 'f3', t: 'No problem. Enjoy your visit!' }
    ]
  }
};

/* Emma and Tom's text messages (slide 3). [[key|…]] = today's language, highlighted on demand. */
const EMMA_TOM = [
      { s: 'Tom', t: 'Emma, you live in the city now, right? Do you like it?' },
      { s: 'Emma', t: "Yes and no. There are [[key|lots of]] restaurants and [[key|plenty of]] things to do. But there's [[key|too much]] traffic and there are [[key|too many]] people. And there aren't [[key|enough]] parks." },
      { s: 'Tom', t: "My town is the opposite. It's quiet, and we have [[key|a lot of]] green space. But there's very [[key|little]] to do at night, and there aren't [[key|enough]] buses." },
      { s: 'Emma', t: 'Is your town nice?' },
      { s: 'Tom', t: "Well, it isn't [[key|as exciting as]] your city, but it's [[key|as beautiful as]] a postcard!" },
      { s: 'Emma', t: "Lucky you! I [[key|wish]] I [[key|lived]] somewhere quiet. I [[key|wish]] there [[key|were]] more parks here, and I [[key|wish]] the buses [[key|weren't]] so crowded." },
      { s: 'Tom', t: "And I [[key|wish]] my town [[key|had]] a cinema! I [[key|wish]] I [[key|could]] go out at night." },
      { s: 'Emma', t: 'Maybe we should swap!' }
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

// Cool, airy palette for this class (light mode).
const THEME = {
  '--bg': '#FFFFFF',
  '--dots': '#DDF5E3',
  '--surface-2': '#F0FBF3',
  '--line': '#CDEBD6',
  '--line-strong': '#9FD9B8',
  '--muted': '#46606F',
  '--sun': '#C7F9CC',
  '--ink': '#12293A',
  '--key-bg': '#C7F9CC',
  '--brand': '#22577A',
  '--brand-dark': '#163D57',
  '--blob-2': '#80ED99'
};

const hl = w => `<span class="mk mk-key">${w}</span>`;

const PLACES = ['the train station', 'the museum', 'the bank', 'the café', 'the park', 'the hospital', 'the bus stop', 'the supermarket'];

/* Town map used on slides 6, 9 and 11. Directions in clip C2 match this layout. */
function townMap() {
  const block = (x, y, w, h, label, fill, sub = '') => `
    <g>
      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="16" style="fill:${fill};stroke:rgba(0,0,0,.18);stroke-width:2"/>
      <text x="${x + w / 2}" y="${y + h / 2 + (sub ? -4 : 6)}" text-anchor="middle" style="font:700 17px Poppins,sans-serif;fill:#132D40">${label}</text>
      ${sub ? `<text x="${x + w / 2}" y="${y + h / 2 + 18}" text-anchor="middle" style="font:500 12px Poppins,sans-serif;fill:#215577">${sub}</text>` : ''}
    </g>`;
  return `
  <div class="card" style="padding:12px">
    <svg viewBox="0 0 720 420" role="img" aria-label="Town map" style="width:100%;height:auto;display:block;border-radius:16px">
      <rect width="720" height="420" rx="16" style="fill:#D7FADC"/>
      <rect x="0" y="180" width="720" height="40" style="fill:#96F1A8"/>
      <rect x="210" y="0" width="40" height="420" style="fill:#96F1A8"/>
      <rect x="460" y="0" width="40" height="420" style="fill:#96F1A8"/>
      <line x1="0" y1="200" x2="720" y2="200" style="stroke:#fff;stroke-width:3;stroke-dasharray:14 12"/>
      <rect x="300" y="190" width="110" height="20" rx="10" style="fill:#96F1A8"/>
      <text x="355" y="205" text-anchor="middle" style="font:700 13px Poppins,sans-serif;fill:#fff;letter-spacing:.08em">MAIN STREET</text>
      <text x="235" y="110" text-anchor="middle" transform="rotate(-90 235 110)" style="font:700 12px Poppins,sans-serif;fill:#fff;letter-spacing:.06em">FIRST AVENUE</text>
      <text x="485" y="110" text-anchor="middle" transform="rotate(-90 485 110)" style="font:700 12px Poppins,sans-serif;fill:#fff;letter-spacing:.06em">SECOND AVENUE</text>
      ${block(30, 30, 160, 130, 'Museum', '#92F0A6', 'opens at 9:00')}
      ${block(270, 30, 85, 130, 'Bank', '#CCF9D1')}
      ${block(365, 30, 80, 130, 'Café', '#C4F8CA')}
      ${block(520, 30, 170, 130, 'Train station', '#D2FAD7')}
      ${block(30, 240, 160, 150, 'Supermarket', '#B5F6BF', 'bus tickets')}
      ${block(270, 240, 175, 150, 'Park', '#98F1AA')}
      ${block(520, 260, 170, 130, 'Hospital', '#D8FADD')}
      <rect x="560" y="226" width="90" height="26" rx="13" style="fill:#5DD199"/>
      <text x="605" y="244" text-anchor="middle" style="font:700 12px Poppins,sans-serif;fill:#fff">BUS STOP</text>
      <g transform="translate(26 200)">
        <circle r="17" style="fill:#55C99A;stroke:#fff;stroke-width:3"/>
        <text y="5" text-anchor="middle" style="font:800 13px Poppins,sans-serif;fill:#fff">YOU</text>
      </g>
      <text x="8" y="172" style="font:700 12px Poppins,sans-serif;fill:#55C99A">You are here</text>
    </svg>
  </div>`;
}

const SLIDES = [
  /* ---------------- 1 ---------------- */
  {
    section: 'warm', start: 0, dur: 3, title: 'Welcome',
    body: () => `
      <h1>My place: <em>good, bad & better</em></h1>
      <p style="font-size:22px;margin:-6px 0 6px"><b>Basic 2 Week 2</b></p>
      <p class="lead">Today we talk about where we live: what we like, what we wish was different, and how to ask for directions politely.</p>
      <h3 style="margin:0">${ic('target')} Today’s objectives</h3>
      <div class="grid-3">
        <div class="card"><div class="icon-badge">${ic('buildings')}</div><h4>1 · Make comparisons and evaluations of the place you live in</h4><p>“There’s <b>too much</b> traffic. There aren’t <b>enough</b> parks.”</p></div>
        <div class="card"><div class="icon-badge">${ic('magic-wand')}</div><h4>2 · Express wishes about improvements of the place you live in</h4><p>“I <b>wish</b> my city <b>had</b> more buses.”</p></div>
        <div class="card"><div class="icon-badge">${ic('map-trifold')}</div><h4>3 · Ask about directions politely</h4><p>“<b>Could you tell me</b> where the station <b>is</b>?”</p></div>
      </div>
      <h3>How we work today</h3>
      <div class="grid-3">
        <button class="routine" data-tool="waterfall"><div class="icon-badge">${ic('chats-circle')}</div><h4>Chat waterfall</h4><p class="muted">Type your answer. Wait. Everyone sends together on 3-2-1.</p><span class="try">Try it ${ic('arrow-right')}</span></button>
        <div class="routine"><div class="icon-badge">${ic('shuffle')}</div><h4>Who’s next?</h4><p class="muted">The wheel picks who speaks, sometimes two people together.</p></div>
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
        <li>Rehearse the chat waterfall: “Type the name of your city… don’t send… 3-2-1!” (<kbd>W</kbd>)</li>
        <li>Read the three objectives aloud (or ask three students to read one each). Keep it light: no grammar explanations today, we discover it.</li>
      </ul>
      <h4>Materials</h4>
      <ul><li>None. Students only need the video call and the chat.</li></ul>`
  },

  /* ---------------- 2 ---------------- */
  {
    section: 'warm', start: 3, dur: 4, title: 'Where do you live?',
    body: () => `
      <h1>Where do <em>you</em> live?</h1>
      <div class="grid-2">
        <div class="card">
          <h4>${ic('chart-bar')} I live in…</h4>
          ${poll('live', ['a big city', 'a small town', 'a village', 'the suburbs'])}
        </div>
        <div class="card">
          <h4>${ic('chats-circle')} Describe your place in 3 words</h4>
          ${chips('words', 'e.g. busy, noisy, friendly')}
        </div>
      </div>
      <div class="card tint">
        <h4>${ic('star')} Give your place a score: 1 to 5 fingers!</h4>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin-top:10px">
          ${[
            [1, 'I want to move tomorrow.'],
            [2, 'I don’t really like it.'],
            [3, 'It’s OK.'],
            [4, 'I like it a lot.'],
            [5, 'I love it!']
          ].map(([n, t]) => `<div style="display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:14px;background:var(--surface);border:2px solid var(--line)"><span class="mcard-num" style="flex:none;width:34px;height:34px;border-radius:11px;display:grid;place-items:center;font-weight:800;background:var(--accent);color:#fff">${n}</span><span style="font-weight:600">${t}</span></div>`).join('')}
        </div>
      </div>`,
    notes: `
      <p class="when">0:03–0:07 · 4 min</p>
      <ul>
        <li>Poll: students raise hands or use reactions; click + for each vote.</li>
        <li>3 words: everyone types, 3-2-1-send. Add 6–8 to the wall. Read them aloud with enthusiasm.</li>
        <li>Score: all show fingers at the same time. Ask the highest and the lowest score: “Why?” (one sentence each).</li>
      </ul>
      <h4>Listen for</h4>
      <ul><li>Natural attempts like “there are many cars” or “not much parks”. Don’t correct yet; you’ll come back to them on slide 4.</li></ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 3 ---------------- */
  {
    section: 'pres', start: 7, dur: 4, title: 'Read: city or town?',
    body: () => `
      <h1>Emma and Tom: <em>city or town?</em></h1>
      <p class="lead">Emma lives in a big city. Tom lives in a small town. Read their messages: what’s good and bad about their places?</p>
      <div class="split">
        <div style="display:grid;gap:14px">
          ${chat('emmatom', EMMA_TOM, { right: 'Emma', avatars: { Emma: 'buildings', Tom: 'tree' }, title: 'Emma & Tom' })}
          <div class="card tint"><h4>${ic('book-open-text')} While you read</h4><p>Write <b>one problem</b> Emma or Tom has with their place.</p></div>
        </div>
        <div style="display:grid;gap:14px">
          ${mcq({ id: 'c1a', group: 'C1', n: 1, q: 'What do Emma and Tom talk about?', options: { A: 'their new jobs', B: 'good and bad things about where they live', C: 'a holiday together' }, answer: 'B', why: { A: 'They never talk about work.', B: 'Traffic, parks, buses, things to do: all about their places.', C: 'They joke about swapping, not travelling.' } })}
          ${mcq({ id: 'c1b', group: 'C1', n: 2, q: 'What does Tom wish his town had?', options: { A: 'a cinema', B: 'more parks', C: 'more restaurants' }, answer: 'A', why: { A: '“I wish my town had a cinema!”', B: 'Emma wants more parks, not Tom.', C: 'Emma has lots of restaurants.' } })}
        </div>
      </div>`,
    notes: `
      <p class="when">0:07–0:11 · 4 min</p>
      <ul>
        <li><b>Role reading:</b> press <kbd>E</kbd> to choose two students: one is Emma, one is Tom. Click “Next message”; the student reads it aloud with feeling. Everyone else reads silently.</li>
        <li>Waterfall: “One problem Emma or Tom has.” Read 3–4 aloud.</li>
        <li>Questions 1 and 2: waterfall A/B/C, then check.</li>
        <li>Then click “Highlight today’s words” and ask: “What do you notice about these words?” Don’t explain yet; you’ll use them on slides 4 and 5.</li>
        <li><b>Pair share (30 s):</b> pick two students: “Would you prefer Emma’s city or Tom’s town? Why?” The two answer each other; the rest react 👍.</li>
      </ul>
      <h4>Materials</h4>
      <ul><li>None: the conversation is on screen.</li></ul>`
  },

  /* ---------------- 4 ---------------- */
  {
    section: 'pres', start: 11, dur: 6, title: 'Discover: how much, how many?',
    body: () => `
      <h1>Emma’s city: <em>what do you notice?</em></h1>
      <div class="card tint">
        <p>“There are ${hl('lots of')} restaurants and ${hl('plenty of')} things to do. But there’s ${hl('too much')} traffic and there are ${hl('too many')} people. And there aren’t ${hl('enough')} parks.”</p>
      </div>
      <h3 style="margin-top:6px">1 · Can you count it? (one car, two cars…)</h3>
      ${choices('count', [
        { t: 'cars', a: 'A', fb: 'one car, two cars ✔' },
        { t: 'traffic', a: 'B', fb: 'not “one traffic, two traffics”' },
        { t: 'parks', a: 'A', fb: 'one park, three parks ✔' },
        { t: 'noise', a: 'B', fb: 'not “two noises” (here)' },
        { t: 'people', a: 'A', fb: 'one person, ten people ✔' },
        { t: 'money', a: 'B', fb: 'we count dollars, not “moneys”' }
      ], ['Can count', 'Can’t count'])}
      <h3>2 · Look at Emma and Tom’s words. Which nouns go with them?</h3>
      ${choices('quant', [
        { t: `${hl('too many')} people / ${hl('too many')} cars`, a: 'A', fb: 'too many + things we can count' },
        { t: `${hl('too much')} traffic / ${hl('too much')} noise`, a: 'B', fb: 'too much + things we can’t count' },
        { t: `${hl('very little')} to do / ${hl('little')} money`, a: 'B', fb: 'little + things we can’t count' },
        { t: `${hl('a lot of')} green space / ${hl('lots of')} restaurants`, a: 'C', fb: 'a lot of / lots of: both' },
        { t: `${hl('plenty of')} things to do / ${hl('plenty of')} time`, a: 'C', fb: 'plenty of: both' },
        { t: `not ${hl('enough')} parks / not ${hl('enough')} space`, a: 'C', fb: 'enough: both' }
      ], ['countable', 'uncountable', 'both'])}
      <div class="row">
        <button class="btn ghost" data-reset-choices="count">${ic('arrow-counter-clockwise')} Reset part 1</button>
        <button class="btn ghost" data-reset-choices="quant">${ic('arrow-counter-clockwise')} Reset part 2</button>
      </div>
      <div class="card">
        <h4>${ic('scales')} Tom’s town: “It isn’t ${hl('as exciting as')} your city, but it’s ${hl('as beautiful as')} a postcard.”</h4>
        <p>Same or different? What’s the pattern? <b>as + ___ + as</b></p>
      </div>
      ${reveal('Show what we discovered', `<div class="card tint discovery">
        <h4>${ic('lightbulb')} What we discovered</h4>
        <div class="table-wrap"><table>
          <tr><th>+ countable (cars, people)</th><th>+ uncountable (traffic, noise)</th><th>+ both</th></tr>
          <tr><td>too many</td><td>too much<br>(very) little</td><td>a lot of · lots of<br>plenty of · enough</td></tr>
        </table></div>
        <p class="note"><b>as + adjective + as</b> = the same &nbsp;·&nbsp; <b>not as … as</b> = less<br>“My town isn’t <b>as big as</b> Bogotá.”</p>
      </div>`)}`,
    notes: `
      <p class="when">0:11–0:17 · 6 min · inductive: students find the rule</p>
      <ul>
        <li>Choral reading of Emma’s quote. Ask: “Is too much traffic good or bad? And plenty of things to do?” (too = a problem; plenty = good).</li>
        <li>Part 1: hold up one finger and say “one car, two cars… one traffic?” Students laugh and get it. Waterfall each word, then click.</li>
        <li>Part 2: “Look at the nouns. Can we count them?” Let students explain before clicking.</li>
        <li>as … as: “Is Tom’s town exciting? Is it beautiful?” Elicit: not as exciting = less; as beautiful as = the same.</li>
        <li>Before revealing, ask the group to complete the table aloud. Then go back to students’ sentences from slide 2 and upgrade one together.</li>
      </ul>
      <h4>Materials</h4>
      <ul><li>Optional handout: the table from “Show what we discovered”, sent after class.</li></ul>`
  },

  /* ---------------- 5 ---------------- */
  {
    section: 'pres', start: 17, dur: 4, title: 'Discover: I wish…',
    body: () => `
      <h1>Emma and Tom’s <em>wishes</em></h1>
      <div class="card tint">
        <p>Emma: “I ${hl('wish')} there ${hl('were')} more parks here, and I ${hl('wish')} the buses ${hl('weren’t')} so crowded.”<br>
        Tom: “I ${hl('wish')} my town ${hl('had')} a cinema! I ${hl('wish')} I ${hl('could')} go out at night.”</p>
      </div>
      <div class="grid-2">
        <div class="card"><h4>${ic('question')} Are there more parks in Emma’s city now?</h4>${reveal('Answer', '<p>No. The wish is about <b>now</b>, but it isn’t real.</p>', 'btn ghost')}</div>
        <div class="card"><h4>${ic('clock-counter-clockwise')} Look at <i>were, had, could</i>. What tense are they?</h4>${reveal('Answer', '<p>Past forms! But the meaning is <b>present</b>.</p>', 'btn ghost')}</div>
      </div>
      <h3>Correct or wrong?</h3>
      ${choices('wish', [
        { t: 'I wish my city <b>has</b> more buses.', a: 'B', fb: 'Wrong → I wish my city <b>had</b> more buses.' },
        { t: 'I wish my city <b>had</b> more buses.', a: 'A', fb: 'Correct. wish + past.' },
        { t: 'I wish there <b>were</b> more bike lanes.', a: 'A', fb: 'Correct.' },
        { t: 'I wish I <b>live</b> near the beach.', a: 'B', fb: 'Wrong → I wish I <b>lived</b> near the beach.' },
        { t: 'I wish I <b>could</b> walk to work.', a: 'A', fb: 'Correct. can → could.' },
        { t: 'I wish the rent <b>wasn’t</b> so expensive.', a: 'A', fb: 'Correct.' }
      ], ['Correct', 'Wrong'])}
      <div class="row"><button class="btn ghost" data-reset-choices="wish">${ic('arrow-counter-clockwise')} Reset answers</button></div>
      ${reveal('Show what we discovered', `<div class="card tint discovery">
        <h4>${ic('lightbulb')} What we discovered</h4>
        <p><b>I wish + past form</b> = I want something to be different <b>now</b>.</p>
        <div class="forms"><span>have → <b>had</b></span><span>is / are → <b>was / were</b></span><span>can → <b>could</b></span><span>live → <b>lived</b></span></div>
        <p class="note">“I <b>wish</b> my city <b>had</b> more parks.” &nbsp;·&nbsp; “I <b>wish</b> I <b>could</b> walk to work.”</p>
      </div>`)}`,
    notes: `
      <p class="when">0:17–0:21 · 4 min · inductive</p>
      <ul>
        <li>Two students read Emma’s and Tom’s lines (pick with <kbd>E</kbd>). Ask the two concept questions before revealing their answers.</li>
        <li>Correct/wrong: waterfall C or W, then click. For wrong ones, ask the group to fix it aloud.</li>
        <li>Choral drill: “I wish I had…”, “I wish there were…”, “I wish I could…”</li>
      </ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 6 ---------------- */
  {
    section: 'pres', start: 21, dur: 6, title: 'Discover: polite questions',
    body: () => `
      <h1>Excuse me, <em>could you tell me…?</em></h1>
      <p class="lead">A tourist is lost in this town. Listen: where does he want to go?</p>
      <div class="split">
        <div style="display:grid;gap:14px">
          ${player('C2')}
          ${mcq({ id: 'c2a', n: 1, q: 'Where can the tourist buy a bus ticket?', options: { A: 'at the train station', B: 'at the supermarket', C: 'at the museum' }, answer: 'B', why: { B: '“You can buy one at the supermarket.”' } })}
        </div>
        ${townMap()}
      </div>
      <h3>Direct or polite? Look at the word order.</h3>
      <div class="table-wrap"><table>
        <tr><th>Direct question</th><th>Polite question</th></tr>
        <tr><td>Where <b>is</b> the train station?</td><td>Could you tell me where the train station ${hl('is')}?</td></tr>
        <tr><td>Where <b>can I</b> buy a bus ticket?</td><td>Can you tell me where ${hl('I can')} buy a bus ticket?</td></tr>
        <tr><td>What time <b>does</b> the museum <b>open</b>?</td><td>Do you know what time the museum ${hl('opens')}?</td></tr>
      </table></div>
      ${choices('polite', [
        { t: 'Could you tell me where <b>is the bank</b>?', a: 'B', fb: 'Wrong → where <b>the bank is</b>.' },
        { t: 'Could you tell me where <b>the bank is</b>?', a: 'A', fb: 'Correct.' },
        { t: 'Do you know where the bus <b>does stop</b>?', a: 'B', fb: 'Wrong → no <i>does</i>: where the bus <b>stops</b>.' },
        { t: 'Can you tell me where <b>I can</b> buy a coffee?', a: 'A', fb: 'Correct.' }
      ], ['Correct', 'Wrong'])}
      <div class="row"><button class="btn ghost" data-reset-choices="polite">${ic('arrow-counter-clockwise')} Reset answers</button></div>
      ${reveal('Show what we discovered', `<div class="card"><p><b>Could you tell me / Can you tell me / Do you know</b> + question word + <b>subject + verb</b>.<br>
        <b>be:</b> where the station <b>is</b> · <b>can:</b> where <b>I can</b> buy · <b>do/does:</b> disappears → what time the museum <b>opens</b></p>
        <p class="small muted" style="margin-top:8px">Directions: go straight · turn left / right · on the right / left · next to · opposite · on the corner of · between</p></div>`)}`,
    notes: `
      <p class="when">0:21–0:27 · 6 min · inductive</p>
      <ul>
        <li>Play once. Students follow the route on the map. Ask: “Where does he go first?” Trace the route with the annotation tool.</li>
        <li>Table: read the direct question, then the polite one. Ask: “What moved? What disappeared?” Let students discover: the verb goes to the end; <i>does</i> disappears and the verb gets -s.</li>
        <li>Correct/wrong: waterfall, then click. Choral drill of the three polite questions with friendly intonation.</li>
      </ul>
      <h4>Materials</h4>
      <ul><li>Audio C2 (in the player) and the town map (on screen; also in the homework sheet).</li></ul>`
  },

  /* ---------------- 7 ---------------- */
  {
    section: 'prac', start: 27, dur: 5, title: 'Too much, too many, enough',
    body: () => `
      <h1>Rate the <em>city</em></h1>
      <p class="lead">Choose the best word. Countable, uncountable, or both?</p>
      ${gapfill('quant', [
        { t: 'There are ___ cars in the centre. It’s impossible to park!', opts: ['too many', 'too much', 'enough'], a: 'too many' },
        { t: 'There’s ___ noise at night. I can’t sleep.', opts: ['too many', 'too much', 'plenty of'], a: 'too much' },
        { t: 'We don’t have ___ parks. Children play in the street.', opts: ['enough', 'too much', 'plenty of'], a: 'enough' },
        { t: 'Don’t worry, there are ___ cafés near the station. You can choose!', opts: ['plenty of', 'too much', 'little'], a: 'plenty of' },
        { t: 'My village is very quiet. There’s very ___ to do at night.', opts: ['little', 'too many', 'plenty of'], a: 'little' },
        { t: 'There are ___ shops in the mall: more than 200!', opts: ['lots of', 'too much', 'little'], a: 'lots of' },
        { t: 'My town isn’t ___ Bogotá. It’s much smaller.', opts: ['as big as', 'as big than', 'big as'], a: 'as big as' },
        { t: 'Is there ___ money for a new hospital?', opts: ['enough', 'too many', 'plenty'], a: 'enough' }
      ])}
      <div class="card">
        <h4>${ic('pencil-simple-line')} Your city: one good thing and one problem</h4>
        ${chips('rate', 'e.g. There are plenty of parks, but there’s too much traffic.')}
      </div>`,
    notes: `
      <p class="when">0:27–0:32 · 5 min</p>
      <ul>
        <li>60 seconds of silent thinking. Then explainer order (<kbd>E</kbd>): each student reads one sentence with their answer and says why (“cars: I can count them”).</li>
        <li>Check all. For mistakes, ask the group before showing the answer.</li>
        <li>Your city: everyone writes, 3-2-1-send. Add the best to the wall. <b>Think-pair-share:</b> pick two students; they read their sentences and say if their cities are similar.</li>
      </ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 8 ---------------- */
  {
    section: 'prac', start: 32, dur: 4, title: 'Wish makers',
    body: () => `
      <h1>Wish <em>makers</em></h1>
      <p class="lead">Turn each problem into a wish.</p>
      ${gapfill('wishes', [
        { t: 'My street is very noisy. I wish it ___ quieter.', opts: ['is', 'was', 'will be'], a: 'was' },
        { t: 'There aren’t any good restaurants. I wish there ___ more restaurants.', opts: ['are', 'were', 'be'], a: 'were' },
        { t: 'I don’t have a car. I wish I ___ a car.', opts: ['have', 'had', 'has'], a: 'had' },
        { t: 'I can’t walk to work. I wish I ___ walk to work.', opts: ['can', 'could', 'will'], a: 'could' },
        { t: 'The buses are always late. I wish the buses ___ on time.', opts: ['are', 'were', 'be'], a: 'were' },
        { t: 'I live far from my family. I wish I ___ closer to them.', opts: ['live', 'lived', 'living'], a: 'lived' }
      ])}
      <div class="card">
        <h4>${ic('magic-wand')} Your wish for your city</h4>
        ${chips('mywish', 'I wish my city…')}
      </div>`,
    notes: `
      <p class="when">0:32–0:36 · 4 min</p>
      <ul>
        <li>Quick round: students call out answers; check all.</li>
        <li>Wishes: everyone writes, 3-2-1-send, add 5–6 to the wall.</li>
        <li><b>Pair moment:</b> pick two students. A reads their wish; B answers “Me too!” or “Really? I wish…”. Repeat with 2 more pairs.</li>
      </ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 9 ---------------- */
  {
    section: 'prac', start: 36, dur: 5, title: 'The polite tourist',
    body: () => `
      <h1>The polite <em>tourist</em></h1>
      <p class="lead">Make the questions polite. Then answer them with the map.</p>
      <div class="split">
        ${gapfill('indirect', [
          { t: 'Where is the bank? → Could you tell me where ___?', opts: ['the bank is', 'is the bank', 'the bank'], a: 'the bank is' },
          { t: 'Where does the bus stop? → Do you know where the bus ___?', opts: ['stops', 'does stop', 'stop'], a: 'stops' },
          { t: 'Where can I buy a ticket? → Can you tell me where ___ a ticket?', opts: ['I can buy', 'can I buy', 'I buy can'], a: 'I can buy' },
          { t: 'What time does the café open? → Do you know what time the café ___?', opts: ['opens', 'does open', 'open'], a: 'opens' },
          { t: 'How much is a coffee? → Could you tell me how much ___?', opts: ['a coffee is', 'is a coffee', 'does a coffee'], a: 'a coffee is' }
        ])}
        ${townMap()}
      </div>`,
    notes: `
      <p class="when">0:36–0:41 · 5 min</p>
      <ul>
        <li>Gap-fill round (2 min): students call out answers; check all. Drill the five questions chorally.</li>
        <li><b>Pair moment (3 min):</b> pick two students: one asks question 1 politely, the other answers using the map (“It’s next to the café”). Then they swap. Do 2–3 pairs.</li>
        <li>Recycle direction phrases: next to, opposite, on the corner of, between, turn left/right.</li>
      </ul>
      <h4>Materials</h4>
      <ul><li>Town map (on screen; students can draw on it with annotation).</li></ul>`
  },

  /* ---------------- 10 ---------------- */
  {
    section: 'prod', start: 41, dur: 9, title: 'Rate my city',
    body: () => `
      <h1>Rate my <em>city</em></h1>
      <p class="lead">Spin for a speaker and a topic. Talk for 45 seconds about your place: what’s good, what’s bad, and your wish.</p>
      <div class="split">
        <div style="display:grid;gap:14px">
          ${picker('rate', { label: 'Spin speaker & topic', topics: ['Transport', 'Parks & green space', 'Traffic', 'Shops', 'Nightlife', 'Noise', 'Prices & rent', 'Restaurants', 'Safety', 'Things for kids'] })}
          ${timerDemo(60, '1 minute: prepare', 'Think about your topic. Write 2–3 ideas.')}
          ${timerDemo(45, '45 seconds: present', 'Talk about your place. Go!')}
          <div class="card">
            <h4>${ic('lightbulb')} Useful frames</h4>
            <p class="small">“There’s <b>too much</b> ___ / There are <b>too many</b> ___.”<br>“There aren’t <b>enough</b> ___.” / “There are <b>plenty of</b> ___.”<br>“My city isn’t <b>as</b> ___ <b>as</b> ___.”<br>“I <b>wish</b> my city <b>had</b> / there <b>were</b> ___.”</p>
          </div>
        </div>
        <div class="card">
          <h4>${ic('trophy')} Class challenge: collect them all!</h4>
          <p class="small" style="margin-bottom:12px">When you hear one, type it in the chat. The teacher ticks it.</p>
          ${tracker('rate', ['too much', 'too many', 'enough / not enough', 'a lot of / lots of', 'plenty of', 'little', 'as … as', 'I wish + had', 'I wish there were', 'I wish I could'])}
        </div>
      </div>`,
    notes: `
      <p class="when">0:41–0:50 · 9 min · about 45 s per speaker + reaction</p>
      <ul>
        <li>Model the first turn yourself (30 s) with three structures.</li>
        <li>Start the <b>1-minute timer</b> once: <b>everyone</b> prepares at the same time (2–3 ideas about their city for any topic). This saves time with 8–10 students.</li>
        <li>Spin for a speaker and topic, then start the <b>45-second timer</b>. The speaker talks until the chime. <b>Pair reaction:</b> the speaker chooses one classmate, who compares: “My city isn’t as noisy as yours, but I wish…”.</li>
        <li>Listeners type any target structure they hear; tick it in the tracker. Goal: all 10 before time is up.</li>
        <li>With 8–10 students, keep turns to 30–40 seconds so everyone speaks.</li>
      </ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 11 ---------------- */
  {
    section: 'prod', start: 50, dur: 6, title: 'Lost in town',
    body: () => `
      <h1>Lost in <em>town</em></h1>
      <p class="lead">Spin for a tourist and a place. The tourist asks a polite question; a local answers with directions from “You are here”.</p>
      <div class="split">
        <div style="display:grid;gap:14px">
          ${picker('lost', { label: 'Spin tourist & place', topics: PLACES })}
          ${timerDemo(60, '1 minute: prepare', 'Find the place on the map. Plan your polite question and the route.')}
          ${timerDemo(45, '45 seconds: role-play', 'Ask and give directions. Go!')}
          <div class="card">
            <h4>${ic('chat-circle-dots')} Ask it politely</h4>
            <p class="small">“Excuse me. <b>Could you tell me</b> where ___ is?”<br>“<b>Do you know</b> where ___ is?”<br>“<b>Can you tell me</b> how I can get to ___?”</p>
          </div>
          ${tracker('lost', ['Could you tell me…?', 'Do you know…?', 'Can you tell me…?', 'turn left / right', 'next to', 'opposite', 'on the corner of'])}
        </div>
        ${townMap()}
      </div>`,
    notes: `
      <p class="when">0:50–0:56 · 6 min · 4–5 role-plays</p>
      <ul>
        <li>Start the <b>1-minute timer</b> once: <b>everyone</b> prepares at the same time (look at the map, plan a polite question and a route).</li>
        <li>Spin: the tourist chooses a classmate to be the local. Start the <b>45-second timer</b>; the tourist asks a polite question about that place.</li>
        <li>The local gives directions from “You are here”. Everyone else follows on the map; if the route is right, they react 👍.</li>
        <li>Tick the tracker as the forms appear. Bonus: the local adds a wish (“I wish there were more buses here!”).</li>
      </ul>
      <h4>Materials</h4>
      <ul><li>Town map (on screen).</li></ul>`
  },

  /* ---------------- 12 ---------------- */
  {
    section: 'prod', start: 56, dur: 4, title: 'Exit ticket & homework',
    body: () => `
      <h1>Exit ticket & <em>homework</em></h1>
      <div class="grid-2">
        <div class="card" style="display:grid;gap:14px">
          <h4>${ic('target')} 1 · Today’s objectives</h4>
          <ul class="check-list">
            <li><label><span>${ic('buildings')}</span><span>Make comparisons and evaluations of the place you live in</span></label></li>
            <li><label><span>${ic('magic-wand')}</span><span>Express wishes about improvements of the place you live in</span></label></li>
            <li><label><span>${ic('map-trifold')}</span><span>Ask about directions politely</span></label></li>
          </ul>
          <h4>${ic('smiley')} 2 · How confident do you feel now?</h4>
          <div class="conf emoji">${[[1, '😟', 'Not yet'], [2, '🙂', 'Almost'], [3, '🤩', 'I’ve got it!']].map(([n, e, t]) => `<button data-conf="${n}" title="${t}"><span>${e}</span><small>${t}</small></button>`).join('')}</div>
          <h4>${ic('ticket')} 3 · Write three sentences in the chat</h4>
          <p>1. Evaluate your city (too much, enough, plenty of…).<br>2. A wish for your city.<br>3. A polite question to a stranger.</p>
          <textarea class="note" data-note="exit" placeholder="There are plenty of cafés, but there isn’t enough parking. I wish there were more parks. Could you tell me where the bank is?"></textarea>
        </div>
        <div class="card" style="display:grid;gap:12px;align-content:start">
          <h4>${ic('house-line')} Homework</h4>
          <ul class="check-list">
            <li><label><input type="checkbox" data-hw="a"><span><b>Write (80 words):</b> “My place: good, bad and my wishes.” Use 3 quantifiers (too much, too many, enough, plenty of…), one as … as, and 2 wishes.</span></label></li>
            <li><label><input type="checkbox" data-hw="b"><span><b>Speak:</b> Record 3 polite questions about places in your city (Could you tell me…? Do you know…? Can you tell me…?) and send them to your teacher.</span></label></li>
            <li><label><input type="checkbox" data-hw="c"><span><b>Explore:</b> Choose a place near your home on a map app and write how to get there from your house (turn left, go straight, next to…).</span></label></li>
          </ul>
          <button class="btn" data-act="download">${ic('download-simple')} Download homework sheet</button>
        </div>
      </div>
      <div class="card tint" style="text-align:center;padding:44px 32px">
        <div class="icon-badge" style="margin:0 auto 18px;width:84px;height:84px;font-size:44px;border-radius:24px">${ic('hand-waving')}</div>
        <p style="font-size:clamp(22px,2.6vw,30px);font-weight:700;color:var(--ink);margin-bottom:10px">Thank you for participating in this class!</p>
        <h4 style="justify-content:center;font-size:clamp(24px,3vw,36px);font-weight:800">Great work today! I wish every class was this fun.</h4>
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
      $('[data-act=download]', root).addEventListener('click', () => downloadText('Basic-2-Week-2-Homework.txt', HOMEWORK_TEXT));
    },
    notes: `
      <p class="when">0:56–1:00 · 4 min</p>
      <ul>
        <li><b>1 · Objectives:</b> read the three objectives aloud (or ask three students). “Did we do this today?”</li>
        <li><b>2 · Confidence:</b> students send 😟, 🙂 or 🤩 in the chat (or as a reaction); click the most common one. Ask one 😟 student: “Which objective is still difficult?”</li>
        <li><b>3 · Exit ticket:</b> students write the three sentences, 3-2-1-send. Read 2–3 aloud and fix one common error together.</li>
        <li>Explain the homework in 60 seconds; send the downloaded sheet after class.</li>
      </ul>
      <h4>Materials</h4>
      <ul><li>Homework sheet (download button).</li></ul>`
  }
];

const HOMEWORK_TEXT = `BASIC 2 · WEEK 2 · HOMEWORK

1. WRITE (80 words): "My place: good, bad and my wishes"
Use:
  - 3 quantifiers: too much, too many, enough, a lot of, lots of, plenty of, little
  - 1 comparison with as ... as  (My town isn't as big as ...)
  - 2 wishes: I wish my city had ... / I wish there were ... / I wish I could ...

2. SPEAK
Record 3 polite questions about places in your city and send them to your teacher:
  - Could you tell me where ... is?
  - Do you know what time ... opens?
  - Can you tell me how I can get to ...?

3. EXPLORE
Choose a place near your home on a map app. Write how to get there from your house:
go straight, turn left / right, next to, opposite, on the corner of, between.

Useful patterns
  too many + countable (cars, people)
  too much / little + uncountable (traffic, noise, money)
  a lot of / lots of / plenty of / enough + both
  I wish + past: had, were, could, lived
  Could you tell me / Do you know + where the station IS? (no "does": where the bus STOPS)
`;

/* Palette (all Basic 2 classes): Baltic Blue #22577A · Tropical Teal #38A3A5 · Emerald #57CC99 · Light Green #80ED99 · Tea Green #C7F9CC */
(() => {
  const L = 'body.smart[data-lesson="basic_two_week_two"]';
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
