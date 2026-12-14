'use strict';

/* ============================================================
   No audio in this class
   ============================================================ */
const CLIPS = {};  // No audio in this class.

/* Slide 4: Mia and Leo's chat. Read it message by message. */
const TECH_CHAT = [
  { s: 'Leo', t: 'Mia, help! My [[key|computer crashed]]! 😱 I use it [[key|for writing]] my reports, and now the [[key|screen is frozen]].' },
  { s: 'Mia', t: 'Don’t panic! I’m a bit of a [[key|computer wiz]]. [[key|Press the power button]] and [[key|restart it]]. 💪' },
  { s: 'Leo', t: 'It’s working again! But my report is gone. I think it was a [[key|software bug]]. 🐞' },
  { s: 'Mia', t: '[[key|Check your flash drive]]. I use mine [[key|to save]] a copy of everything. Always make a backup! 💾' },
  { s: 'Leo', t: 'Good idea. I’m a bit of a [[key|geek]]: I have lots of [[key|smart devices]] at home, and I use my phone [[key|for online shopping]]. But I forget the basics!' },
  { s: 'Mia', t: 'Be careful, too. A [[key|hacker]] can steal your data. [[key|Identity theft]] is a real problem. Don’t use the same password everywhere. 🔐' },
  { s: 'Leo', t: 'Got it! I’m going to the park to work today. I have my [[key|solar power batteries]] [[key|to charge]] my laptop. ☀️🔋' },
  { s: 'Mia', t: 'Great idea! But don’t forget your flash drive! 😄' }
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

// The palette is pastel: use dark text on every coloured surface (white text would be hard to read),
// darker shades of each colour for outlines and text, and a dark version of the logo.
(() => {
  const L = 'body.smart[data-lesson="basic_two_week_six_point_one"]';
  const dark = { warm: '#3BA6A4', pres: '#39A5A4', prac: '#33919B', prod: '#39A5A4' };
  const css = Object.entries(dark).map(([k, v]) => `${L}[data-section="${k}"] { --accent-dark: ${v}; }`).join('\n') + `
${L} .btn:not(.ghost):not(.line), ${L} .tool:not(.ghost), ${L} .nav-btn.primary, ${L} .kicker-chip,
${L} .notes-body .when, ${L} .prow.top .num, ${L} .steps li.done::before, ${L} .opt.selected .letter,
${L} .mcard.sel .tagnum, ${L} .gf-opts button.on, ${L} .conf button.on, ${L} .progress button.current > span,
${L} .so-tip .so-av, ${L} .so-class span.topic, ${L} .tile-head .tile-n, ${L} .mock-tab.on { color: var(--ink); text-shadow: none; }
${L} .flip-front { background: #CAF9CF; border-color: #AEF5BA; border-bottom-color: #75E499; }
${L} .flip-back, ${L} .flip-back.ok { background: #D2FAD7; border-color: #BDF7C5; border-bottom-color: #7BE999; }
${L} .flip-back b, ${L} .flip-back.ok b { color: var(--ink); }
${L} .mcard.matched { background: var(--pbg); border-color: var(--pair); box-shadow: 0 4px 0 var(--pair); }
${L} .mcard.matched .tagnum { background: #fff; border-color: var(--pair); color: var(--ink); }
${L} .scoreboard b { color: var(--ink); }
${L} .mcard.matched[style*="--hue: 0;"] { --pbg: #99F1AB; --pair: #5ACE99; }
${L} .mcard.matched[style*="--hue: 47;"] { --pbg: #D2FAD7; --pair: #7BE999; }
${L} .mcard.matched[style*="--hue: 94;"] { --pbg: #AEF5BA; --pair: #5CD099; }
${L} .mcard.matched[style*="--hue: 141;"] { --pbg: #BDF7C5; --pair: #68DA99; }
${L} .mcard.matched[style*="--hue: 188;"] { --pbg: #CAF9CF; --pair: #75E499; }
${L} .mcard.matched[style*="--hue: 235;"] { --pbg: #CEF9D3; --pair: #71E199; }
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
  ['device-mobile', 'Express the use of technological devices'],
  ['puzzle-piece', 'Use compound nouns to talk about technology']
];
// Third objective is the imperative + infinitive language for tech problems.
OBJECTIVES.push(['wrench', 'Give advice for tech problems with imperatives']);

/* Row of cartoon faces. names = CAST keys; labels = show the names. */
const faceRow = (names, size = 84, labels = true) => `<div class="face-row pop" style="--size:${size}px">${names.map((n, k) => `<div class="face" style="--k:${k}">${face(n)}${labels ? CAST[n].label : ''}</div>`).join('')}</div>`;

const resetBtn = (id, label = 'Reset answers') => `<div class="row"><button class="btn ghost" data-reset-choices="${id}">${ic('arrow-counter-clockwise')} ${label}</button></div>`;
const cueRow = (cue, model) => `<div class="prompt"><span class="cue">${cue}</span>${reveal('Model', `<p class="model">${model}</p>`, 'btn ghost')}</div>`;

/* Slide 4: vocabulary wall. Click a card to see the meaning. */
const TECH_WORDS = [
  ['tech addict', 'A person who can’t live without technology 📱'],
  ['computer wiz', 'A person who is very good with computers 🧙'],
  ['geek', 'A person who is very interested in technology 🤓'],
  ['hacker', 'A person who enters other people’s computers without permission 🕵️'],
  ['software bug', 'A mistake in a program that makes it fail 🐞'],
  ['identity theft', 'When a criminal uses your personal information 🪪'],
  ['smart devices', 'Devices connected to the internet: watch, speaker, TV, lights 🏠'],
  ['solar power batteries', 'Batteries that use energy from the sun ☀️'],
  ['online shopping', 'Buying things on the internet 🛒'],
  ['flash drive', 'A small device to save and move your files 💾'],
  ['computer crash', 'When your computer suddenly stops working 💥'],
  ['frozen screen', 'When the screen doesn’t move or respond 🧊']
];
const techWall = () => `<div class="flip-grid">${TECH_WORDS.map(([w, m], i) => `
  <button class="flip" data-flip style="--k:${i}">
    <span class="flip-in">
      <span class="flip-front">${w}</span>
      <span class="flip-back ok"><b>${m}</b></span>
    </span>
  </button>`).join('')}</div>`;
const bindFlips = root => $$('[data-flip]', root).forEach(b => b.addEventListener('click', () => b.classList.toggle('flipped')));

/* Slide 2: "What is it?" game. Students see the picture and say the name; click the card to check. */
const PICS = [
  ['📱', 'smartphone', 'You call, text and shop online with it.'],
  ['💻', 'laptop', 'A portable computer.'],
  ['🎧', 'headphones', 'You use them to listen to music.'],
  ['⌚', 'smartwatch', 'A smart device you wear on your wrist.'],
  ['📷', 'camera', 'You use it to take photos.'],
  ['🔌', 'charger', 'You use it to charge your battery.'],
  ['⌨️', 'keyboard', 'You use it for typing.'],
  ['🖱️', 'computer mouse', 'You use it to click on the screen.'],
  ['🖨️', 'printer', 'You use it to print documents.'],
  ['📺', 'smart TV', 'A TV connected to the internet.'],
  ['🤖', 'robot', 'A machine that does tasks for you.'],
  ['☀️🔋', 'solar power batteries', 'Batteries that use energy from the sun.']
];
const picGame = () => `<div class="flip-grid">${PICS.map(([e, w, tip], i) => `
  <button class="flip" data-flip style="--k:${i}">
    <span class="flip-in">
      <span class="flip-front"><span style="font-size:clamp(44px,5vw,64px);line-height:1">${e}</span></span>
      <span class="flip-back ok"><b>${w}</b><br><small>${tip}</small></span>
    </span>
  </button>`).join('')}</div>`;

/* Slide 9: role-play situations. */
const PROBLEMS = [
  'your computer crashed', 'your screen is frozen', 'you lost your flash drive', 'your phone battery is dead',
  'there is a software bug in your app', 'a hacker has your password', 'you can’t connect to the Wi-Fi', 'your smart speaker doesn’t answer'
];

/* Slide 10: vote on each objective. */
const VOTES = [['😟', 'Not yet'], ['🙂', 'Almost'], ['🤩', 'I’ve got it!']];

const SLIDES = [
  /* ---------------- 1 ---------------- */
  {
    section: 'warm', start: 0, dur: 2, title: 'Welcome to SMART ONLINE',
    body: () => `
      <div class="so-hero">
        <img class="so-hero-logo" src="../shared/img/smart-online-logo.png" alt="SMART ONLINE">
        <h1>Welcome to SMART ONLINE!</h1>
        <div class="so-class"><span>Basic 2 · Week 6.1</span><span class="topic">My computer crashed</span></div>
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
      <p class="when">0:00–0:02 · 2 min</p>
      <ul>
        <li>Welcome students to SMART ONLINE with energy. Type the names in the roster, open the wheel (<kbd>R</kbd>) and click “Class list” to load them.</li>
        <li>Spin the wheel: three students read one objective each.</li>
        <li>Hook: “Raise your hand if your phone is less than one metre from you right now!” Don’t explain the grammar: they will discover it.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Students laugh and show their phones. Cameras on, “Hello!” in the chat.</li></ul>
      <h4>Materials</h4>
      <ul><li>None. Students only need the video call and the chat.</li></ul>`
  },

  /* ---------------- 2 ---------------- */
  {
    section: 'warm', start: 2, dur: 4, title: 'What is it? Tech vocabulary',
    body: () => `
      <h1>What is <em>it?</em></h1>
      <p class="lead big"><b>Look at the picture and say the name in English.</b> Then click the card to check.</p>
      ${picGame()}
      <div class="grid-2" style="align-items:start">
        ${picker('pics', { label: 'Who guesses?' })}
        <div class="card">
          <h4>${ic('trophy')} How many did you know?</h4>
          <p class="small" style="margin-bottom:10px">Type the new words you learned in the chat, then add them here.</p>
          ${chips('newwords', 'e.g. smartwatch, charger')}
        </div>
      </div>`,
    mount: bindFlips,
    notes: `
      <p class="when">0:02–0:06 · 4 min · warm-up: tech vocabulary with pictures, no grammar</p>
      <ul>
        <li>Spin the wheel: the student says the name of a picture (“It’s a… smartphone!”). The class helps if they don’t know it. Click the card to check.</li>
        <li>Make it a race: show the picture for 5 seconds and the first student to type the name in the chat wins.</li>
        <li>After each card, ask one quick question: “Do you have one? What do you use it for?” Collect the answers you hear for slides 3 and 6 (“I use my … for / to …”). Don’t correct yet.</li>
        <li>Add new words to the “How many did you know?” wall.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>smartphone · laptop · headphones · smartwatch · camera · charger · keyboard · computer mouse · printer · smart TV · robot · solar power batteries. Accept “cell phone”, “mobile”, “notebook”, “earphones”.</li></ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 3 ---------------- */
  {
    section: 'warm', start: 6, dur: 3, title: 'Which device do you use the most?',
    body: () => `
      <h1>Which device do you <em>use the most?</em></h1>
      <p class="lead big"><b>Which device is always with you?</b> Vote, then tell us what you use it for.</p>
      <div class="grid-2" style="align-items:start">
        <div class="card">
          <h4>${ic('chart-bar')} The device I use the most</h4>
          ${poll('device', ['My phone 📱', 'My laptop 💻', 'My tablet', 'My smart TV or smart speaker'])}
        </div>
        <div class="card">
          <h4>${ic('device-mobile')} What do you use it for?</h4>
          <p class="small" style="margin-bottom:10px">Type it in the chat first, then add the best ideas here.</p>
          ${chips('phone', 'e.g. watching videos, online shopping, to talk to my family')}
        </div>
      </div>
      <p class="lead">${ic('lightbulb')} Notice how your classmates say it. Do they use <b>for</b> or <b>to</b>?</p>`,
    notes: `
      <p class="when">0:06–0:09 · 3 min · activate ideas, no grammar yet</p>
      <ul>
        <li><b>Poll:</b> students show 1–4 fingers at the same time; click + for each vote. Ask: “Why do you use it the most? What would you do without it for a day?”</li>
        <li><b>Chat waterfall (<kbd>W</kbd>):</b> “What do you use your favourite device for?” Everyone types an answer and sends together.</li>
        <li>Read some answers aloud and add them to the wall. Don’t correct <i>for</i> / <i>to</i> yet: write the examples you hear on a side list for slide 6.</li>
        <li>Collect natural examples: “for texting”, “to listen to music”, “for online shopping”.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Any reasonable answer: calling, texting, watching videos, taking photos, banking, online shopping, listening to music, social media, maps.</li></ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 4 ---------------- */
  {
    section: 'pres', start: 9, dur: 7, title: 'Read: help, my computer crashed!',
    body: () => `
      <h1>Help! My computer <em>crashed!</em></h1>
      ${faceRow(['mia', 'leo'], 92)}
      <p class="lead big"><b>Leo has a problem. Mia is a computer wiz.</b> Read the chat message by message, then answer true or false.</p>
      ${chat('tc', TECH_CHAT, { right: 'Leo', avatars: { Leo: face('leo'), Mia: face('mia') }, title: 'Leo and Mia · Chat' })}
      ${choices('tc', [
        { t: 'Leo uses his computer for writing reports.', a: 'A', fb: '“I use it <b>for writing</b> my reports.”' },
        { t: 'Mia says: don’t restart the computer.', a: 'B', fb: '“Press the power button and <b>restart</b> it.”' },
        { t: 'Leo thinks the problem was a software bug.', a: 'A', fb: '“I think it was a <b>software bug</b>.”' },
        { t: 'Mia uses her flash drive to save a copy of everything.', a: 'A', fb: '“I use mine <b>to save</b> a copy of everything.”' },
        { t: 'Leo uses his phone for online shopping.', a: 'A', fb: '“I use my phone <b>for online shopping</b>.”' },
        { t: 'Leo wants to charge his laptop with a flash drive.', a: 'B', fb: 'With his <b>solar power batteries</b>.' }
      ])}
      ${resetBtn('tc')}`,
    notes: `
      <p class="when">0:09–0:16 · 7 min · reading for meaning</p>
      <ul>
        <li><b>Before:</b> “Leo’s computer crashed. What can Mia say?” Two quick ideas.</li>
        <li><b>Read:</b> click <b>Next message</b> to reveal the chat one message at a time. Spin the wheel: a student reads each message aloud with feeling (Leo is panicking, Mia is calm).</li>
        <li><b>Answer:</b> thumbs up = true, thumbs down = false, everyone at the same time; then click.</li>
        <li><b>Highlight:</b> click “Highlight today’s words” to show the language. Ask: “Which words are two words together? What is Leo’s phone <i>for</i>? What does Mia say to help him?” Don’t explain: slides 5 and 6 do it.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>T, F, T, T, T, F. Highlighted: computer crash, for writing, frozen screen, computer wiz, press the power button, restart it, software bug, flash drive, to save, geek, smart devices, for online shopping, hacker, identity theft, solar power batteries, to charge.</li></ul>
      <h4>Materials</h4>
      <ul><li>None: the chat is on screen. No audio.</li></ul>`
  },

  /* ---------------- 5 ---------------- */
  {
    section: 'pres', start: 16, dur: 6, title: 'Discover: compound nouns',
    body: () => `
      <h1>Two words, <em>one idea</em></h1>
      <div class="grid-2" style="align-items:start">
        <div class="card tint"><p>Leo: “My ${hl('computer crash')}… the ${hl('frozen screen')}.”<br>Mia: “Check your ${hl('flash drive')}.”<br>Leo: “It was a ${hl('software bug')}.”</p></div>
        <div class="card tint"><p>Mia: “${hl('Identity theft')} is a real problem.”<br>Leo: “I have ${hl('smart devices')} and ${hl('solar power batteries')}.”<br>Leo: “I’m a ${hl('tech addict')}.”</p></div>
      </div>
      <p class="lead big"><b>Match the first word with the second word.</b> What do you notice?</p>
      ${match('cn', [
        ['computer', 'crash'],
        ['flash', 'drive'],
        ['software', 'bug'],
        ['power', 'button'],
        ['identity', 'theft'],
        ['online', 'shopping']
      ], { left: 'First word', right: 'Second word' })}
      ${reveal('Show what we discovered', `<div class="card tint discovery">
        <h4>${ic('lightbulb')} What we discovered: compound nouns</h4>
        <p>A <b>compound noun</b> is two (or more) words that make one new idea. The <b>last word</b> is the main thing. The first word tells us the type.</p>
        <div class="table-wrap"><table>
          <tr><th>Pattern</th><th>Example</th><th>Main thing</th></tr>
          <tr><td>noun + noun</td><td><i>flash drive · software bug · computer crash</i></td><td>a drive · a bug · a crash</td></tr>
          <tr><td>adjective + noun</td><td><i>frozen screen · smart devices</i></td><td>a screen · devices</td></tr>
          <tr><td>noun + noun + noun</td><td><i>solar power batteries</i></td><td>batteries</td></tr>
          <tr><td>noun + <b>-ing</b></td><td><i>online shopping · identity theft</i></td><td>shopping · theft</td></tr>
          <tr><td>person</td><td><i>tech addict · computer wiz · hacker · geek</i></td><td>a person</td></tr>
        </table></div>
        <p class="note">The plural goes on the <b>last word</b>: two flash drive<b>s</b> (NOT <s>flashes drive</s>). Say it with a stress on the first word: <b>FLASH</b> drive, <b>SOFT</b>ware bug.</p>
      </div>`)}
      <h3>Click a card to see the meaning</h3>
      ${techWall()}`,
    mount: bindFlips,
    notes: `
      <p class="when">0:16–0:22 · 6 min · inductive: students find how compound nouns work</p>
      <ul>
        <li>Choral reading of the two cards. Ask: “Look at the blue words. How many words are in each one?” (two or more).</li>
        <li><b>Match game:</b> spin the wheel; the student says the pair aloud (“computer… crash!”) and clicks. The stopwatch times the group. Ask: “Which word is the main thing, the first or the last?”</li>
        <li>Before revealing, ask: “Can you say <i>drive flash</i>? Why not?” (the main word goes last). “How do we say two flash drives?”</li>
        <li>Click the <b>vocabulary cards</b>: one student reads a word, the class guesses the meaning, then flip to check. Choral drill with stress on the first word.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>computer crash · flash drive · software bug · power button · identity theft · online shopping. Typical errors from Spanish: “drive flash”, “bug software”, “flashes drive”, “screen frozen”.</li></ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 6 ---------------- */
  {
    section: 'pres', start: 22, dur: 6, title: 'Discover: for + -ing or to + infinitive',
    body: () => `
      <h1>What is it <em>for?</em></h1>
      <div class="grid-2" style="align-items:start">
        <div class="card tint"><h4>${ic('text-aa')} for + -ing</h4><p>I use my computer ${hl('for writing')} reports.<br>I use my phone ${hl('for online shopping')}.<br>A flash drive is ${hl('for saving')} files.</p></div>
        <div class="card tint"><h4>${ic('arrow-right')} to + infinitive</h4><p>I use a flash drive ${hl('to save')} a copy.<br>I have solar power batteries ${hl('to charge')} my laptop.<br>I use my smart speaker ${hl('to listen')} to music.</p></div>
      </div>
      <h3>1 · Find the pattern. Is the sentence correct?</h3>
      ${choices('purpose', [
        { t: 'I use my tablet for reading the news.', a: 'A', fb: 'Correct: <b>for + -ing</b>.' },
        { t: 'I use my tablet to read the news.', a: 'A', fb: 'Correct: <b>to + infinitive</b>. Same meaning!' },
        { t: 'I use my tablet for read the news.', a: 'B', fb: 'Wrong → for <b>reading</b> / <b>to read</b>.' },
        { t: 'I use my laptop to working from home.', a: 'B', fb: 'Wrong → to <b>work</b> / for <b>working</b>.' },
        { t: 'I use a password manager for to save my passwords.', a: 'B', fb: 'Wrong → never <s>for to</s>. Say <b>to save</b> or <b>for saving</b>.' },
        { t: 'Smart watches are for tracking your sleep.', a: 'A', fb: 'Correct: <b>for tracking</b> = what the thing is for.' }
      ], ['Correct', 'Wrong'])}
      ${resetBtn('purpose', 'Reset')}
      <h3>2 · Which one is better with a person?</h3>
      ${choices('purpose2', [
        { t: 'I use my phone ___ my family. (call)', a: 'A', fb: '<b>to call</b> my family: with a person (“I”), we like <b>to + infinitive</b>.' },
        { t: 'A flash drive is ___ files. (save)', a: 'B', fb: 'A flash drive <b>is for saving</b> files: when we talk about what a thing is for, <b>for + -ing</b> is natural.' }
      ], ['to + infinitive', 'for + -ing'])}
      ${resetBtn('purpose2', 'Reset')}
      ${reveal('Show what we discovered', `<div class="card tint discovery">
        <h4>${ic('lightbulb')} What we discovered: purpose</h4>
        <p>We use these to say <b>why</b> we use something. The question is <b>What do you use it for?</b></p>
        <div class="table-wrap"><table>
          <tr><th>Form</th><th>Example</th></tr>
          <tr><td><b>for</b> + verb<b>-ing</b></td><td><i>I use my phone <b>for</b> shopp<b>ing</b> online.</i></td></tr>
          <tr><td><b>to</b> + infinitive (verb)</td><td><i>I use my phone <b>to</b> shop online.</i></td></tr>
          <tr><td><b>for</b> + noun</td><td><i>I use my phone <b>for</b> online shopping.</i></td></tr>
        </table></div>
        <p class="note">NEVER <s>for to</s> + verb · NEVER <s>for</s> + infinitive (<s>for save</s>).</p>
      </div>`)}`,
    notes: `
      <p class="when">0:22–0:28 · 6 min · inductive: students notice the form of purpose</p>
      <ul>
        <li>Choral reading of both cards. Ask: “What comes after <i>for</i>?” (verb + -ing). “What comes after <i>to</i>?” (the verb, no -ing). “Do they mean the same?” (yes).</li>
        <li><b>Part 1:</b> thumbs up / down at the same time. For the wrong ones, the group fixes the sentence aloud. Go back to the examples you heard in slide 2.</li>
        <li><b>Part 2:</b> chat waterfall: type A or B; then click. Spoken English often uses <i>to</i> for people’s purposes and <i>for -ing</i> for what a thing is for.</li>
        <li>Reveal, then drill the question: “What do you use your laptop for?” “To…” in chorus.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Part 1: C, C, W, W, W, C. Part 2: to + infinitive, for + -ing. Typical errors: “for to”, “for save”, “to working”, “for the read”.</li></ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 7 ---------------- */
  {
    section: 'prac', start: 28, dur: 5, title: 'Controlled practice: choose the answer',
    body: () => `
      <h1>Tech <em>talk</em></h1>
      <p class="lead big"><b>Complete the sentences. Click the right option for each gap.</b></p>
      ${faceRow(['mia', 'leo'], 80)}
      ${gapfill('tech', [
        { t: 'I use my laptop ___ emails.', opts: ['to write', 'for write', 'for to write'], a: 'to write' },
        { t: 'A flash drive is useful ___ files.', opts: ['for saving', 'to saving', 'for save'], a: 'for saving' },
        { t: 'Mia is very good with computers. She is a computer ___.', opts: ['wiz', 'wizzes', 'wiz computer'], a: 'wiz' },
        { t: 'My screen doesn’t move. It is a ___ screen.', opts: ['frozen', 'freeze', 'freezing'], a: 'frozen' },
        { t: 'I use online ___ to buy shoes.', opts: ['shopping', 'shop', 'shops'], a: 'shopping' },
        { t: 'The program has a mistake. It is a software ___.', opts: ['bug', 'bugs', 'bugging'], a: 'bug' },
        { t: 'Someone used my passport details. That is ___ theft.', opts: ['identity', 'identify', 'identities'], a: 'identity' },
        { t: 'I have two ___ in my bag.', opts: ['flash drives', 'flashes drive', 'flash drive'], a: 'flash drives' },
        { t: 'We use solar power batteries ___ our devices.', opts: ['to charge', 'for charge', 'charging'], a: 'to charge' },
        { t: 'He can’t live without his phone. He is a tech ___.', opts: ['addict', 'addicts', 'addicted'], a: 'addict' }
      ], { buttons: true })}`,
    notes: `
      <p class="when">0:28–0:33 · 5 min · controlled: purpose + compound nouns</p>
      <ul>
        <li><b>Think (60 s):</b> everyone reads silently and chooses mentally. No answers yet.</li>
        <li><b>Student turns:</b> spin the wheel; the student says the full sentence aloud and why (“<i>to write</i>, because I use it to write”). Click the option.</li>
        <li>For compound nouns, ask: “Which word is the main one? Where does the plural go?”</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>to write · for saving · wiz · frozen · shopping · bug · identity · flash drives · to charge · addict. Common errors: “for write”, “flashes drive”, “freeze screen”.</li></ul>
      <h4>Materials</h4>
      <ul><li>None: the answer buttons are visible when sharing the screen.</li></ul>`
  },

  /* ---------------- 8 ---------------- */
  {
    section: 'prac', start: 33, dur: 4, title: 'Controlled practice: problem and advice',
    body: () => `
      <h1>Fix <em>it!</em></h1>
      <p class="lead big"><b>Match each tech problem with the best advice.</b> The advice uses imperatives. Look at the verb!</p>
      ${match('fix', [
        ['My screen is frozen.', 'Restart it.'],
        ['I lost my report.', 'Check your flash drive.'],
        ['My phone battery is dead.', 'Use your solar power batteries.'],
        ['I think a hacker has my password.', 'Change it now. Don’t use the same password everywhere.'],
        ['The app has a software bug.', 'Update it. Don’t panic!'],
        ['I never make a backup.', 'Save a copy of your files. Always make a backup!']
      ], { left: 'Problem', right: 'Advice' })}
      <div class="card tint">
        <h4>${ic('lightbulb')} Notice the verbs</h4>
        <p><b>Do it:</b> Restart it. Check your flash drive. · <b>Don’t do it:</b> <b>Don’t</b> use the same password. <b>Don’t</b> panic! · <b>No subject</b>, no <i>to</i>: <s>You restart</s>, <s>to restart</s>.</p>
      </div>`,
    notes: `
      <p class="when">0:33–0:37 · 4 min · controlled: imperatives for tech problems</p>
      <ul>
        <li>Spin the wheel; the student reads the problem aloud with feeling (“My screen is frozen!”). The class says the advice in chorus.</li>
        <li>Ask: “Is there a subject? <i>You</i>? Is there <i>to</i>?” (no). “How do we say no?” (don’t + verb).</li>
        <li>Quick drill: you say a problem, students answer with advice using the imperative.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>1-A, 2-B, 3-C, 4-D, 5-E, 6-F depending on the shuffle (the page marks it). Typical errors: “You restart it”, “To restart it”, “No panic”.</li></ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 9 ---------------- */
  {
    section: 'prac', start: 37, dur: 4, title: 'Semi-controlled practice: fix the word',
    body: () => `
      <h1>Fix the <em>word!</em></h1>
      <p class="lead big"><b>Is the compound noun correct or wrong?</b> If it is wrong, say the correct one aloud.</p>
      ${choices('fixword', [
        { t: 'flash drive', a: 'A', fb: 'Correct.' },
        { t: 'drive flash', a: 'B', fb: 'Wrong → <b>flash drive</b> (the main word goes last).' },
        { t: 'screen frozen', a: 'B', fb: 'Wrong → <b>frozen screen</b>.' },
        { t: 'software bug', a: 'A', fb: 'Correct.' },
        { t: 'three computers crash', a: 'B', fb: 'Wrong → three computer<b>s</b>? We say <b>three computer crashes</b>: the plural goes on the last word.' },
        { t: 'theft identity', a: 'B', fb: 'Wrong → <b>identity theft</b>.' },
        { t: 'solar power batteries', a: 'A', fb: 'Correct: plural only on the last word.' },
        { t: 'shopping online', a: 'B', fb: 'It can work as an expression, but as a compound noun we say <b>online shopping</b>.' }
      ], ['Correct', 'Wrong'])}
      ${resetBtn('fixword')}
      ${picker('fixword', { label: 'Spin a student' })}`,
    notes: `
      <p class="when">0:37–0:41 · 4 min · semi-controlled: noticing word order</p>
      <ul>
        <li>Spin the wheel for a student for each phrase. They say “correct” or “wrong” and, if wrong, say the right one.</li>
        <li>Make it a game: cameras on, students who get three in a row become the “computer wiz of the day”.</li>
        <li>Push for use: after each right answer, ask a quick question with <i>for</i> / <i>to</i> (“What is a flash drive for?”).</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>C, W, W, C, W, W, C, W. Note errors quietly for slide 11.</li></ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 10 ---------------- */
  {
    section: 'prod', start: 41, dur: 6, title: 'Production: call tech support',
    body: () => `
      <h1>Call <em>tech support</em></h1>
      <p class="lead big"><b>Work in pairs.</b> Student A has a tech problem. Student B is a computer wiz and gives advice. Then say what you use your devices <b>for</b>.</p>
      <div class="grid-2" style="align-items:start">
        <div style="display:grid;gap:14px">
          ${picker('problem', { label: 'Spin a problem', topics: PROBLEMS })}
          ${timerDemo(90, '90 seconds per pair', 'Problem · 2 pieces of advice · What do you use it for?')}
          <div class="card">
            <h4>${ic('chat-circle-dots')} Useful language</h4>
            <p class="small"><b>A:</b> Help! My … / I think there’s a … / I lost my …<br><b>B:</b> Don’t panic! · Restart it. · Check your … · Use your … <b>to</b> … · Don’t …<br><b>Both:</b> I use my … <b>for</b> …ing / <b>to</b> …</p>
          </div>
          <div class="card">
            <h4>${ic('push-pin')} What I use my devices for</h4>
            <p class="small" style="margin-bottom:10px">Type your best sentence here.</p>
            ${chips('devices', 'e.g. I use my smartwatch to check my sleep.')}
          </div>
        </div>
        <div class="card">
          <h4>${ic('trophy')} Class challenge: collect them all!</h4>
          <p class="small" style="margin-bottom:12px">When you hear one, type it in the chat. The teacher ticks it.</p>
          ${tracker('tech', ['computer crash', 'flash drive', 'frozen screen', 'software bug', 'hacker', 'identity theft', 'smart devices', 'solar power batteries', 'tech addict', 'computer wiz / geek', 'for + -ing', 'to + infinitive', 'Don’t + verb', 'Restart it! / Check…!'])}
        </div>
      </div>`,
    notes: `
      <p class="when">0:41–0:47 · 6 min · freer speaking: advice for tech problems and uses of devices</p>
      <ul>
        <li><b>Model:</b> “A: Help! My screen is frozen! B: Don’t panic. Restart it. Use your power button to turn it off. I use my laptop for working and to watch series.”</li>
        <li><b>Pairs (breakout rooms or turns):</b> spin the wheel for pairs and click <b>Spin a problem</b>. Start the timer. A explains; B gives at least two pieces of advice with imperatives; both say one thing they use their devices for.</li>
        <li>Switch roles with a new problem. Add the best sentences to the wall. Tick the tracker as expressions appear. Goal: as many as possible.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>“Help! I lost my flash drive.” “Don’t panic. Check your bag. Use the cloud to save your files.” “I use my phone for banking and to listen to music.” Note errors quietly for slide 11.</li></ul>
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
            <li><label><input type="checkbox" data-hw="a"><span><b>Practice online:</b> <a href="https://learnenglish.britishcouncil.org/grammar/a1-a2-grammar/infinitive-purpose" target="_blank" rel="noopener">British Council: Infinitive of purpose</a>. Read the explanation and do the two grammar tests.</span></label></li>
            <li><label><input type="checkbox" data-hw="b"><span><b>Practice online:</b> <a href="https://test-english.com/grammar-points/a2/purpose-to-for/" target="_blank" rel="noopener">Test-English: Expressing purpose with ‘to’ and ‘for’</a>. Do all the exercises and check your answers.</span></label></li>
          </ul>
          <button class="btn" data-act="download">${ic('download-simple')} Download homework sheet</button>
        </div>
      </div>
      <div class="card tint" style="text-align:center;padding:44px 32px">
        <div style="margin-bottom:16px">${faceRow(['mia', 'leo', 'ana', 'kenji', 'laura', 'omar', 'sofia', 'luis', 'amira', 'alex'], 72, false)}</div>
        <p style="font-size:clamp(22px,2.6vw,30px);font-weight:800;color:var(--ink);margin-bottom:10px">Thank you for participating in this class!</p>
        <h4 style="justify-content:center;font-size:clamp(24px,3vw,36px);font-weight:900">Save your files, make a backup and don’t panic! See you at SMART ONLINE! 💻</h4>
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
      $('[data-act=download]', root).addEventListener('click', () => downloadText('Basic-2-Week-6-1-Homework.txt', HOMEWORK_TEXT));
    },
    notes: `
      <p class="when">0:47–0:50 · 3 min</p>
      <ul>
        <li><b>Vote:</b> spin the wheel; three students read one objective each. For each objective, students send 😟, 🙂 or 🤩 in the chat (or show 1, 2 or 3 fingers). Click the face once for each vote; the bars show the class result. If many say “Not yet”, give one more example.</li>
        <li>Share 2–3 errors you noted on slides 9–10 and let the class correct them.</li>
        <li>Show the two websites; send the downloaded sheet with the links after class.</li>
      </ul>
      <h4>Materials</h4>
      <ul><li>Homework sheet (download button) and the two websites.</li></ul>`
  }
];

const HOMEWORK_TEXT = `SMART ONLINE · BASIC 2 · WEEK 6.1 · MY COMPUTER CRASHED · HOMEWORK

PRACTICE ONLINE (free)
   1) British Council - Infinitive of purpose
      https://learnenglish.britishcouncil.org/grammar/a1-a2-grammar/infinitive-purpose
      Read the explanation and do the two grammar tests.
   2) Test-English - Expressing purpose with 'to' and 'for'
      https://test-english.com/grammar-points/a2/purpose-to-for/
      Do all the exercises and check your answers.

Useful patterns
   Purpose:      for + verb-ing        I use my phone for shopping online.
                 to + infinitive       I use my phone to shop online.
   Question:     What do you use it for?
   Compound noun: the main word goes last, the plural goes on the last word: two flash drives.
   Advice:       verb + ...            Restart it. Check your flash drive.
                 Don't + verb          Don't use the same password everywhere.
`;

/* Palette (all Basic 2 classes): Baltic Blue #22577A · Tropical Teal #38A3A5 · Emerald #57CC99 · Light Green #80ED99 · Tea Green #C7F9CC */
(() => {
  const L = 'body.smart[data-lesson="basic_two_week_six_point_one"]';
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
