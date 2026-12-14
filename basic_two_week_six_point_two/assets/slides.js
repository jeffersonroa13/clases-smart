'use strict';

/* ============================================================
   Audio: one short clip at the end of the presentation (synthetic voices;
   drop audio/TS.mp3 next to index.html to use a recording)
   ============================================================ */
const CLIPS = {
  TS: {
    title: 'Calling customer support', level: 'A2', length: '40 s', rate: .9,
    lines: [
      { s: 'Emma', v: 'f', t: 'Tech support, this is Emma. How can I help you?' },
      { s: 'Tom', v: 'm2', t: 'Hi, my tablet [[key|won’t turn on]]. If I press the button, nothing happens.' },
      { s: 'Emma', v: 'f', t: 'OK, let’s [[key|troubleshoot]]. If the battery is dead, the screen [[key|will stay black]]. Is it plugged in?' },
      { s: 'Tom', v: 'm2', t: 'Yes, but the light is off.' },
      { s: 'Emma', v: 'f', t: 'Then try another charger. If it works, you [[key|will see a red light]].' },
      { s: 'Tom', v: 'm2', t: 'Oh! It’s red now. What will happen if I wait?' },
      { s: 'Emma', v: 'f', t: 'In ten minutes, it will turn on. If it [[key|doesn’t turn on]], call us again and we will [[key|send you a new one]].' },
      { s: 'Tom', v: 'm2', t: 'Great, thank you!' }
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

// The palette is pastel: use dark text on every coloured surface (white text would be hard to read),
// darker shades of each colour for outlines and text, and a dark version of the logo.
(() => {
  const L = 'body.smart[data-lesson="basic_two_week_six_point_two"]';
  const dark = { warm: '#3BA6A4', pres: '#39A5A4', prac: '#33919B', prod: '#39A5A4' };
  const css = Object.entries(dark).map(([k, v]) => `${L}[data-section="${k}"] { --accent-dark: ${v}; }`).join('\n') + `
${L} .btn:not(.ghost):not(.line), ${L} .tool:not(.ghost), ${L} .nav-btn.primary, ${L} .kicker-chip,
${L} .notes-body .when, ${L} .prow.top .num, ${L} .steps li.done::before, ${L} .opt.selected .letter,
${L} .mcard.sel .tagnum, ${L} .gf-opts button.on, ${L} .conf button.on, ${L} .progress button.current > span,
${L} .so-tip .so-av, ${L} .so-class span.topic, ${L} .tile-head .tile-n, ${L} .mock-tab.on { color: var(--ink); text-shadow: none; }
${L} .flip-front { background: #CAF9CF; border-color: #AEF5BA; border-bottom-color: #75E499; }
${L} .flip-back, ${L} .flip-back.ok { background: #D2FAD7; border-color: #BDF7C5; border-bottom-color: #7BE999; }
${L} .flip-back b, ${L} .flip-back.ok b { color: var(--ink); }
${L} .screens { grid-template-columns: repeat(4, minmax(0, 1fr)); }
${L} .screens .flip, ${L} .screens .flip-in { min-height: 182px; }
${L} .flip-front.mk { display: flex; place-content: unset; padding: 8px; background: #F1FDF3; border-color: #AEF5BA; border-bottom-color: #75E499; }
${L} .mk-win, ${L} .mk-phone { flex: 1; min-width: 0; background: #fff; border: 2px solid #99F1AB; border-radius: 10px; overflow: hidden; display: flex; flex-direction: column; text-align: left; position: relative; }
${L} .mk-phone { flex: 0 0 78%; margin: 0 auto; border-radius: 16px; border-width: 3px; border-color: #3BA6A4; }
${L} .mk-bar { background: #99F1AB; padding: 4px 6px; display: flex; gap: 4px; }
${L} .mk-bar i { width: 7px; height: 7px; border-radius: 50%; background: #fff; opacity: .85; }
${L} .mk-body { padding: 8px 9px; display: grid; gap: 5px; align-content: center; flex: 1; position: relative; z-index: 1; }
${L} .mk-body b { font-size: 14px; line-height: 1.2; }
${L} .mk-body small { font-size: 12px; font-weight: 600; line-height: 1.25; color: var(--muted); }
${L} .mk-btn { justify-self: start; background: #BDF7C5; border-radius: 6px; padding: 2px 10px; font-size: 11px; font-weight: 800; }
${L} .mk-prog { height: 9px; background: #D1FAD6; border-radius: 9px; overflow: hidden; }
${L} .mk-prog span { display: block; height: 100%; background: #AEF5BA; }
${L} .mk-prog.full span { background: #81ED9A; }
${L} .mk-red { border-color: #81ED9A; }
${L} .mk-red .mk-bar { background: #BDF7C5; }
${L} .mk-red .mk-body { background: #F0FDF3; }
${L} .mk-black { background: #173E59; }
${L} .mk-black .mk-body small { color: #D1FAD6; }
${L} .mk-batt { font-size: 26px; }
${L} .mk-field { background: #F1FDF3; border: 1px solid #AEF5BA; border-radius: 5px; padding: 2px 6px; font-size: 11px; font-weight: 700; }
${L} .mk-err { color: #3DAAA3 !important; }
${L} .mk-crack { position: absolute; inset: 0; width: 100%; height: 100%; z-index: 2; fill: none; stroke: #2E8292; stroke-width: 1.6; vector-effect: non-scaling-stroke; }
${L} .mcard.matched { background: var(--pbg); border-color: var(--pair); box-shadow: 0 4px 0 var(--pair); }
${L} .mcard.matched .tagnum { background: #fff; border-color: var(--pair); color: var(--ink); }
${L} .mcard.matched[style*="--hue: 0;"] { --pbg: #99F1AB; --pair: #5ACE99; }
${L} .mcard.matched[style*="--hue: 47;"] { --pbg: #D2FAD7; --pair: #7BE999; }
${L} .mcard.matched[style*="--hue: 94;"] { --pbg: #AEF5BA; --pair: #5CD099; }
${L} .mcard.matched[style*="--hue: 141;"] { --pbg: #BDF7C5; --pair: #68DA99; }
${L} .mcard.matched[style*="--hue: 188;"] { --pbg: #CAF9CF; --pair: #75E499; }
${L} .mcard.matched[style*="--hue: 235;"] { --pbg: #CEF9D3; --pair: #71E199; }
${L} .scoreboard b { color: var(--ink); }
@media (max-width: 1000px) { ${L} .screens { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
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
  ['wrench', 'Troubleshoot a technological problem'],
  ['warning', 'Establish a problem and its consequences']
];

/* Row of cartoon faces. names = CAST keys; labels = show the names. */
const faceRow = (names, size = 84, labels = true) => `<div class="face-row pop" style="--size:${size}px">${names.map((n, k) => `<div class="face" style="--k:${k}">${face(n)}${labels ? CAST[n].label : ''}</div>`).join('')}</div>`;

const resetBtn = (id, label = 'Reset answers') => `<div class="row"><button class="btn ghost" data-reset-choices="${id}">${ic('arrow-counter-clockwise')} ${label}</button></div>`;
const cueRow = (cue, model) => `<div class="prompt"><span class="cue">${cue}</span>${reveal('Model', `<p class="model">${model}</p>`, 'btn ghost')}</div>`;


/* Slide 6: troubleshooting vocabulary. Click a card to see the meaning. */
const FIX_WORDS = [
  ['troubleshoot', 'To look for a problem and fix it step by step 🔍'],
  ['reboot / restart', 'To turn a device off and on again 🔄'],
  ['update', 'To install the newest version of a program ⬆️'],
  ['uninstall', 'To remove a program from a device 🗑️'],
  ['back up', 'To save a copy of your files in another place ☁️'],
  ['reset', 'To return a device to its original settings ♻️'],
  ['run a scan', 'To check your computer for viruses 🦠'],
  ['clear storage', 'To delete files to get more space 🧹'],
  ['log in / log out', 'To enter / leave your account with a password 🔑'],
  ['error message', 'A warning on the screen that says something is wrong ⚠️']
];
const fixWall = () => `<div class="flip-grid">${FIX_WORDS.map(([w, m], i) => `
  <button class="flip" data-flip style="--k:${i}">
    <span class="flip-in">
      <span class="flip-front">${w}</span>
      <span class="flip-back ok"><b>${m}</b></span>
    </span>
  </button>`).join('')}</div>`;
const bindFlips = root => $$('[data-flip]', root).forEach(b => b.addEventListener('click', () => b.classList.toggle('flipped')));


/* Slide 2: "What's the problem?" game. Each card is a mock screen showing a situation.
   Students read the screen, say the problem, then click the card to check. */
const SCREENS = [
  ['slow computer', 'Everything takes a long time to open.',
    `<div class="mk-win"><div class="mk-bar"><i></i><i></i><i></i></div><div class="mk-body"><b>Opening your file…</b><div class="mk-prog"><span style="width:4%"></span></div><small>4% · 25 minutes left</small></div></div>`],
  ['error message', 'A warning that says something is wrong.',
    `<div class="mk-win"><div class="mk-bar"><i></i><i></i><i></i></div><div class="mk-body"><b>⚠️ Error 404</b><small>Something went wrong. The page can’t be found.</small><span class="mk-btn">OK</span></div></div>`],
  ['virus', 'A bad program that damages your computer.',
    `<div class="mk-win mk-red"><div class="mk-bar"><i></i><i></i><i></i></div><div class="mk-body"><b>🦠 Threat found!</b><small>12 infected files. Your computer is in danger.</small><span class="mk-btn">Scan now</span></div></div>`],
  ['no Wi-Fi', 'You can’t connect to the internet.',
    `<div class="mk-win"><div class="mk-bar"><i></i><i></i><i></i></div><div class="mk-body"><b>📶 No internet</b><small>You’re offline. Check your connection.</small><span class="mk-btn">Try again</span></div></div>`],
  ['overheating', 'The phone gets too hot.',
    `<div class="mk-phone mk-red"><div class="mk-body"><b>🌡️ Temperature</b><small>Your phone must cool down before you can use it.</small></div></div>`],
  ['cracked screen', 'The glass of the phone is broken.',
    `<div class="mk-phone"><svg viewBox="0 0 100 130" preserveAspectRatio="none" class="mk-crack"><path d="M70 0 L52 38 L66 52 L38 84 L50 100 L30 130 M52 38 L22 46 M66 52 L92 70 M38 84 L12 96" /></svg><div class="mk-body"><b>10:42</b><small>Tuesday</small></div></div>`],
  ['forgotten password', 'You can’t log in to your account.',
    `<div class="mk-win"><div class="mk-bar"><i></i><i></i><i></i></div><div class="mk-body"><b>🔒 Log in</b><span class="mk-field">Password: ••••••</span><small class="mk-err">Incorrect password. Forgot it?</small></div></div>`],
  ['storage full', 'There is no space for more photos or files.',
    `<div class="mk-phone"><div class="mk-body"><b>💾 Storage</b><div class="mk-prog full"><span style="width:99%"></span></div><small>99% used. Can’t save photos.</small></div></div>`],
  ['update', 'Install the newest version of an app.',
    `<div class="mk-win"><div class="mk-bar"><i></i><i></i><i></i></div><div class="mk-body"><b>⬆️ New version</b><small>An update is available for this app.</small><span class="mk-btn">Install</span></div></div>`],
  ['won’t turn on', 'You press the button and nothing happens.',
    `<div class="mk-phone mk-black"><div class="mk-body"><span class="mk-batt">🪫</span><small>You press the power button… nothing.</small></div></div>`],
  ['pop-up ad', 'A window with an advertisement that opens by itself.',
    `<div class="mk-win"><div class="mk-bar"><i></i><i></i><i></i></div><div class="mk-body"><b>🎁 You WON a free phone!</b><small>Click here now!!!</small><span class="mk-btn">✕</span></div></div>`],
  ['uninstall', 'Remove an app from your phone.',
    `<div class="mk-phone"><div class="mk-body"><b>📲 Delete app?</b><small>The app and its data will be removed.</small><span class="mk-btn">Delete</span></div></div>`]
];
const picGame = () => `<div class="flip-grid screens">${SCREENS.map(([w, tip, mock], i) => `
  <button class="flip" data-flip style="--k:${i}">
    <span class="flip-in">
      <span class="flip-front mk">${mock}</span>
      <span class="flip-back ok"><b>${w}</b><br><small>${tip}</small></span>
    </span>
  </button>`).join('')}</div>`;

/* Slide 10: gadget problems to spin. */
const GADGET_PROBLEMS = [
  'people lose their keys', 'phones run out of battery', 'plants die when we travel', 'bags get stolen',
  'we can’t find our glasses', 'we forget to take medicine', 'it is hard to wake up', 'pets get lost'
];

/* Slide 11: vote on each objective. */
const VOTES = [['😟', 'Not yet'], ['🙂', 'Almost'], ['🤩', 'I’ve got it!']];

/* Slide 3: choose-your-path story. Each choice leads to a consequence written with the first conditional. */
const STORY = {
  s1: { step: 1, text: `Ana’s laptop is very <b>slow</b> and she keeps getting an <b>error message</b>. 😩 Kenji, from tech support, is on the phone. What should Ana do?`,
        opts: [['Update the laptop ⬆️', 's2'], ['Ignore the error message 🙈', 'x1']] },
  x1: { bad: true, text: `${'If Ana ignores the error message, the problem will get worse. The laptop will crash and she will lose her report. 💥'}` },
  s2: { step: 2, text: `Good idea! The update needs to <b>restart</b> the laptop, but Ana’s report is not saved. ${'If she restarts it now, she will lose her work.'} What should she do?`,
        opts: [['Save her files first 💾', 's3'], ['Restart it now 🔄', 'x2']] },
  x2: { bad: true, text: `If Ana restarts the laptop now, she will lose her work. “Always save your files first!” says Kenji. 😬` },
  s3: { step: 3, text: `The laptop restarts. It is faster, but the error message is still there… and there are strange <b>pop-ups</b>. Kenji says: “You might have a <b>virus</b>.” What should Ana do?`,
        opts: [['Run a scan 🔍', 's4'], ['Click on the pop-up 🎰', 'x3']] },
  x3: { bad: true, text: `If Ana clicks on the pop-up, she might get another virus. “Never click on strange pop-ups!” says Kenji. 😱` },
  s4: { step: 4, text: `The scan finds <b>a virus</b> and a strange app. “If you <b>uninstall</b> the app, the pop-ups will stop,” says Kenji. What should Ana do?`,
        opts: [['Uninstall the strange app 🗑️', 'win'], ['Buy a new laptop 💸', 'x4']] },
  x4: { bad: true, text: `If Ana buys a new laptop, she won’t have any money for the weekend! 😅 She doesn’t need a new one: she only needs to uninstall the app.` },
  win: { win: true, text: `If Ana uninstalls the strange app, the pop-ups will stop, and the laptop will work again! 🎉 “If it works, I’ll tell my boss you’re a hero,” says Ana.` }
};
// Words of the first conditional are highlighted in each ending.
const markIf = t => t.replace(/\b(If [^,.]+,)/g, '<span class="mk mk-key">$1</span>');

const SLIDES = [
  /* ---------------- 1 ---------------- */
  {
    section: 'warm', start: 0, dur: 2, title: 'Welcome to SMART ONLINE',
    body: () => `
      <div class="so-hero">
        <img class="so-hero-logo" src="../shared/img/smart-online-logo.png" alt="SMART ONLINE">
        <h1>Welcome to SMART ONLINE!</h1>
        <div class="so-class"><span>Basic 2 · Week 6.2</span><span class="topic">My computer crashed</span></div>
        <div style="margin-top:18px">${faceRow(['ana', 'kenji', 'mia', 'leo', 'laura', 'omar'], 78, false)}</div>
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
        <li>Spin the wheel: two students read one objective each.</li>
        <li>Link with last class: “Last week Leo’s computer crashed. Today, what do <i>you</i> do when technology fails?” Don’t explain the grammar: they will discover it.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Students share quick stories: “My phone froze!”, “I restart it.” Cameras on, “Hello!” in the chat.</li></ul>
      <h4>Materials</h4>
      <ul><li>None. Students only need the video call and the chat.</li></ul>`
  },

  /* ---------------- 2 ---------------- */
  {
    section: 'warm', start: 2, dur: 7, title: 'What’s the problem? Troubleshooting vocabulary',
    body: () => `
      <h1>What’s the <em>problem?</em></h1>
      <p class="lead big"><b>Read the screen or look at the device. What is the problem?</b> Say it in English, then click the card to check.</p>
      ${picGame()}
      <div class="grid-2" style="align-items:start">
        ${picker('pics', { label: 'Who guesses?' })}
        <div class="card">
          <h4>${ic('trophy')} How many did you know?</h4>
          <p class="small" style="margin-bottom:10px">Type the new words you learned in the chat, then add them here.</p>
          ${chips('newwords', 'e.g. virus, pop-up ad')}
        </div>
      </div>`,
    mount: bindFlips,
    notes: `
      <p class="when">0:02–0:09 · 7 min · warm-up: troubleshooting vocabulary from screens, no grammar</p>
      <ul>
        <li>Spin the wheel: the student reads the screen and says the problem (“It’s a… virus!”). The class helps if they don’t know it. Click the card to check.</li>
        <li>Make it a race: show the screen for 5 seconds and the first student to type the name in the chat wins.</li>
        <li>After each card, ask one quick question: “Has this happened to you? What did you do?” Listen for sentences like “I restart it” and “I update it”: you will use them on slide 4.</li>
        <li>Add new words to the “How many did you know?” wall.</li>
        <li><b>Round 2 (last 3 min):</b> ask “What do you do first when this happens to you?” Quick review of week 6.1: “Which words from last class can you use? (flash drive, frozen screen, software bug…)”. Don’t reteach them.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>slow computer · error message · virus · no Wi-Fi · overheating · cracked screen · forgotten password · storage full · update · won’t turn on · pop-up ad · uninstall. Accept “no internet”, “too hot”, “broken screen”, “can’t log in”.</li></ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 3 ---------------- */
  {
    section: 'pres', start: 9, dur: 5, title: 'Choose your path: Ana’s laptop is slow',
    body: () => `
      <h1>Help Ana <em>fix it!</em></h1>
      ${faceRow(['ana', 'kenji'], 92)}
      <p class="lead big"><b>Ana has a problem. You decide what she does.</b> Read, vote as a class and click the best option. What will happen?</p>
      <div class="card story" id="story"></div>
      <div class="grid-2" style="align-items:start">
        ${picker('story', { label: 'Who decides?' })}
        <div class="card">
          <h4>${ic('lightbulb')} Look at the highlighted words</h4>
          <p class="small">What comes after <b>if</b>? And what comes in the second part? Don’t answer yet: we will discover it next.</p>
        </div>
      </div>`,
    mount: root => {
      const box = $('#story', root);
      let prev = 's1';
      const show = id => {
        const n = STORY[id];
        if (n.opts) {
          prev = id;
          box.innerHTML = `<div class="small muted" style="margin-bottom:8px">Step ${n.step} of 4</div>
            <p class="lead" style="margin-bottom:14px">${markIf(n.text)}</p>
            <div class="row">${n.opts.map(([t, to]) => `<button class="btn" data-go="${to}">${t}</button>`).join('')}</div>`;
        } else {
          box.innerHTML = `<h4>${n.win ? ic('trophy') + ' Problem solved!' : ic('warning') + ' Oh no!'}</h4>
            <p class="lead" style="margin:10px 0 14px">${markIf(n.text)}</p>
            <div class="row">${n.win
              ? `<button class="btn ghost" data-go="s1">${ic('arrow-counter-clockwise')} Play again</button>`
              : `<button class="btn" data-go="${prev}">${ic('arrow-u-up-left')} Try another option</button>`}</div>`;
          if (n.win) confetti(30);
        }
        $$('[data-go]', box).forEach(b => b.addEventListener('click', () => show(b.dataset.go)));
      };
      show('s1');
    },
    notes: `
      <p class="when">0:09–0:14 · 5 min · presentation: first conditional in context (choose-your-path story, no audio)</p>
      <ul>
        <li><b>Set up:</b> “Ana’s laptop is slow. Kenji is on the phone. You decide what Ana does!” Spin the wheel: one student reads each scene aloud.</li>
        <li><b>Decide:</b> after reading, the class votes at the same time (1 or 2 fingers, or A / B in the chat). Click the winning option. Bad choices lead to “Oh no!”: read the consequence and go back to try another option.</li>
        <li><b>Notice:</b> after each ending, point to the highlighted <i>If…</i> part and ask: “What will happen if Ana…?” Students answer in their own words. Don’t explain the grammar: the next slide does it.</li>
        <li>If there is time, play again and choose all the bad options on purpose: students predict each consequence before you click.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Good path: update → save files first → run a scan → uninstall the strange app. Possible student language: “If she ignores it, it will get worse.” “If she clicks, she will get a virus.” Typical errors: “If she will click”, “she lose her work”.</li></ul>
      <h4>Materials</h4>
      <ul><li>None. No audio here: the audio comes later, on slide 6.</li></ul>`
  },

  /* ---------------- 4 ---------------- */
  {
    section: 'pres', start: 14, dur: 5, title: 'Discover: the first conditional',
    body: () => `
      <h1>If this happens, <em>that will happen</em></h1>
      <div class="grid-2" style="align-items:start">
        <div class="card tint"><h4>${ic('warning')} Problem (if…)</h4><p>If you ${hl('don’t update')} it…<br>If you ${hl('update')} it…<br>If the scan ${hl('finds')} a virus…<br>If you ${hl('uninstall')} the app…</p></div>
        <div class="card tint"><h4>${ic('arrow-right')} Consequence (will…)</h4><p>…the problem ${hl('will get')} worse.<br>…it ${hl('will restart')}.<br>…it ${hl('will delete')} it.<br>…the pop-ups ${hl('will stop')}.</p></div>
      </div>
      <h3>1 · Find the pattern. Is the sentence correct?</h3>
      ${choices('fc', [
        { t: 'If you restart it, it will work.', a: 'A', fb: 'Correct: <b>if + present</b>, <b>will + verb</b>.' },
        { t: 'If you will restart it, it works.', a: 'B', fb: 'Wrong → If you <b>restart</b> it, it <b>will work</b>. No <s>will</s> after <i>if</i>.' },
        { t: 'If the battery dies, the phone will turn off.', a: 'A', fb: 'Correct.' },
        { t: 'If you don’t back up your files, you will to lose them.', a: 'B', fb: 'Wrong → you <b>will lose</b> them. Never <s>will to</s>.' },
        { t: 'The screen will crack if you drop it.', a: 'A', fb: 'Correct: the <i>if</i> part can go second. No comma then.' },
        { t: 'If I will find the problem, I will tell you.', a: 'B', fb: 'Wrong → If I <b>find</b> the problem, I will tell you.' }
      ], ['Correct', 'Wrong'])}
      ${resetBtn('fc', 'Reset')}
      <h3>2 · How sure are we? Will or might?</h3>
      ${choices('fc2', [
        { t: 'If you update the app, it ___ restart. (100% sure)', a: 'A', fb: '<b>will</b> = sure.' },
        { t: 'If you click on the pop-up, you ___ get a virus. (maybe)', a: 'B', fb: '<b>might</b> = possible, not sure.' }
      ], ['will', 'might'])}
      ${resetBtn('fc2', 'Reset')}
      ${reveal('Show what we discovered', `<div class="card tint discovery">
        <h4>${ic('lightbulb')} What we discovered: first conditional</h4>
        <p>We use it for a <b>real problem or situation</b> and its <b>consequence</b> in the future.</p>
        <div class="table-wrap"><table>
          <tr><th>Form</th><th>Example</th></tr>
          <tr><td><b>If</b> + present simple, <b>will</b> + verb</td><td><i>If the battery <b>dies</b>, the phone <b>will turn</b> off.</i></td></tr>
          <tr><td>will + verb + <b>if</b> + present simple</td><td><i>The phone <b>will turn</b> off if the battery <b>dies</b>.</i></td></tr>
          <tr><td>negative: <b>don’t / doesn’t</b> · <b>won’t</b></td><td><i>If you <b>don’t</b> update, it <b>won’t</b> work.</i></td></tr>
          <tr><td><b>might</b> = maybe</td><td><i>If you click it, you <b>might</b> get a virus.</i></td></tr>
          <tr><td>advice: if + present, <b>imperative</b></td><td><i>If it freezes, <b>restart</b> it.</i></td></tr>
          <tr><td>question</td><td><i>What <b>will</b> happen if I reset it?</i></td></tr>
        </table></div>
        <p class="note">NEVER <s>will</s> after <i>if</i>: <s>If you will update</s>. Use the present: <b>If you update</b>. · The comma only goes after the <i>if</i> part when it comes first.</p>
      </div>`)}`,
    notes: `
      <p class="when">0:14–0:19 · 5 min · inductive: students notice the first conditional</p>
      <ul>
        <li>Choral reading of the two cards. Ask: “Which part is the problem? Which part is the consequence? Is it past, present or future?” (a possible future). “Which verb form comes after <i>if</i>?” (present).</li>
        <li><b>Part 1:</b> thumbs up / down at the same time. For the wrong ones, the group fixes the sentence aloud. Go back to the sentences you heard on slide 2.</li>
        <li><b>Part 2:</b> will = sure, might = maybe. Ask for another example with each.</li>
        <li>Reveal the table, then drill: “What will happen if you don’t update your phone?” in chorus.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Part 1: C, W, C, W, C, W. Part 2: will, might. Typical errors from Spanish: “If you will update”, “If it will work, I tell you”, “will to lose”, “if it doesn’t works”.</li></ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 5 ---------------- */
  {
    section: 'pres', start: 19, dur: 4, title: 'Problems and consequences + troubleshooting words',
    body: () => `
      <h1>Problem and <em>consequence</em></h1>
      <p class="lead big"><b>Match each problem with its consequence.</b> What happens next?</p>
      ${match('pc', [
        ['If your phone overheats,', 'it will shut down.'],
        ['If you don’t update your apps,', 'they might stop working.'],
        ['If you click on a pop-up ad,', 'you might get a virus.'],
        ['If your storage is full,', 'you won’t be able to take photos.'],
        ['If you forget your password,', 'you will need to reset it.'],
        ['If you don’t back up your files,', 'you will lose them.']
      ], { left: 'Problem (if…)', right: 'Consequence' })}
      <h3>${ic('wrench')} Troubleshooting words. Click a card to see the meaning</h3>
      ${fixWall()}`,
    mount: bindFlips,
    notes: `
      <p class="when">0:19–0:23 · 4 min · problem → consequence, and new troubleshooting verbs</p>
      <ul>
        <li><b>Match game:</b> spin the wheel; the student reads the whole sentence aloud (“If your phone overheats, it will shut down”) and clicks the pair.</li>
        <li>Ask: “Which consequence is sure? Which is possible?” (will vs. might / won’t = negative).</li>
        <li>Click the <b>vocabulary cards</b>: a student reads the word, the class guesses the meaning, then flip to check. Quick drill: “What do you do if you want to delete an app?” (uninstall).</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>1-A … 6-F depending on the shuffle (the page marks it). Typical errors: “If your phone will overheat”, “you will lose it” (them).</li></ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 6 ---------------- */
  {
    section: 'pres', start: 23, dur: 4, title: 'Listen: calling customer support',
    body: () => `
      <h1>Call <em>customer support</em></h1>
      <p class="lead big"><b>Tom’s tablet has a problem. Emma helps him.</b> Listen and answer: what is the problem? What is the solution?</p>
      ${player('TS')}
      ${choices('ts', [
        { t: 'Tom’s tablet won’t turn on.', a: 'A', fb: '“My tablet <b>won’t turn on</b>.”' },
        { t: 'If the battery is dead, the screen will turn red.', a: 'B', fb: '“If the battery is dead, the screen will <b>stay black</b>.”' },
        { t: 'With another charger, Tom will see a red light.', a: 'A', fb: '“If it works, you will see a <b>red light</b>.”' },
        { t: 'If the tablet doesn’t turn on in ten minutes, Tom has to buy a new one.', a: 'B', fb: 'They will <b>send him a new one</b>.' }
      ])}
      ${resetBtn('ts')}
      ${reveal('Show the script', `<div class="card tint"><p>${CLIPS.TS.lines.map(l => `<b>${l.s}:</b> ${l.t.replace(MARK_RE, '<span class="mk mk-key">$2</span>')}`).join('<br>')}</p></div>`, 'btn ghost')}`,
    notes: `
      <p class="when">0:23–0:27 · 4 min · listening: first conditional in real speech</p>
      <ul>
        <li><b>First listening:</b> gist only. Ask: “What is the problem? What is the solution?” (the tablet won’t turn on; try another charger).</li>
        <li><b>Second listening:</b> students answer true / false with thumbs. Click each answer to check.</li>
        <li>Show the script and read it in pairs (one is Emma, one is Tom) if there is time. The clip is short (about 40 seconds). If the voice doesn’t play, read the script aloud.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>T, F, T, F. Gist: the tablet won’t turn on / try another charger and wait ten minutes.</li></ul>
      <h4>Materials</h4>
      <ul><li>Audio plays in the browser (synthetic voices). Use headphones or share the computer sound in the video call.</li></ul>`
  },

  /* ---------------- 7 ---------------- */
  {
    section: 'prac', start: 27, dur: 5, title: 'Controlled practice: choose the answer',
    body: () => `
      <h1>Tech <em>problems</em></h1>
      <p class="lead big"><b>Complete the sentences. Click the right option for each gap.</b></p>
      ${faceRow(['ana', 'kenji'], 80)}
      ${gapfill('fix', [
        { t: 'If you ___ your files, you will lose them.', opts: ['don’t back up', 'won’t back up', 'didn’t back up'], a: 'don’t back up' },
        { t: 'If the screen ___, I will buy a new phone.', opts: ['cracks', 'will crack', 'cracking'], a: 'cracks' },
        { t: 'Your phone ___ if you leave it in the sun.', opts: ['will overheat', 'overheats', 'overheating'], a: 'will overheat' },
        { t: 'If you click on that link, you ___ get a virus. (maybe)', opts: ['might', 'are', 'might to'], a: 'might' },
        { t: 'What ___ if I reset my phone?', opts: ['will happen', 'happens', 'would happen'], a: 'will happen' },
        { t: 'If you forget your password, you ___ it.', opts: ['will need to reset', 'need will reset', 'are need to reset'], a: 'will need to reset' },
        { t: 'To remove an app from your phone, you ___ it.', opts: ['uninstall', 'update', 'troubleshoot'], a: 'uninstall' },
        { t: 'To find a problem and fix it step by step is to ___.', opts: ['troubleshoot', 'download', 'overheat'], a: 'troubleshoot' },
        { t: 'If you ___ the strange app, the pop-ups will stop.', opts: ['uninstall', 'will uninstall', 'uninstalling'], a: 'uninstall' },
        { t: 'It is an ___ message.', opts: ['error', 'errors', 'erroring'], a: 'error' }
      ], { buttons: true })}`,
    notes: `
      <p class="when">0:27–0:32 · 5 min · controlled: first conditional + troubleshooting vocabulary</p>
      <ul>
        <li><b>Think (60 s):</b> everyone reads silently and chooses mentally. No answers yet.</li>
        <li><b>Student turns:</b> spin the wheel; the student says the full sentence aloud and why (“<i>cracks</i>, because after <i>if</i> we use the present”). Click the option.</li>
        <li>For each conditional, ask: “Which part is the problem? Which part is the consequence?”</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>don’t back up · cracks · will overheat · might · will happen · will need to reset · uninstall · troubleshoot · uninstall · error. Common errors: “If the screen will crack”, “won’t back up”, “an errors message”.</li></ul>
      <h4>Materials</h4>
      <ul><li>None: the answer buttons are visible when sharing the screen.</li></ul>`
  },

  /* ---------------- 8 ---------------- */
  {
    section: 'prac', start: 32, dur: 4, title: 'Semi-controlled practice: say the consequence',
    body: () => `
      <h1>If this… <em>then that!</em></h1>
      <p class="lead big"><b>Use the clue to say a full first conditional sentence.</b> Then click to see a model answer.</p>
      ${cueRow('slow laptop → update it', 'If you update it, it will work faster.')}
      ${cueRow('phone → leave it in the sun', 'If you leave your phone in the sun, it will overheat.')}
      ${cueRow('forget password → reset', 'If you forget your password, you will need to reset it.')}
      ${cueRow('storage full → take photos', 'If your storage is full, you won’t be able to take photos.')}
      ${cueRow('click on a pop-up → virus (maybe)', 'If you click on that pop-up, you might get a virus.')}
      ${cueRow('don’t back up → lose files', 'If you don’t back up your files, you will lose them.')}
      ${cueRow('tablet won’t turn on → try another charger', 'If you try another charger, it might turn on.')}
      ${picker('cue', { label: 'Spin a student' })}`,
    notes: `
      <p class="when">0:32–0:36 · 4 min · semi-controlled: forming the sentence alone</p>
      <ul>
        <li>Spin the wheel for a student for each clue. They say the full sentence before you click the model.</li>
        <li>If it is hard, give the first words: “If you…”. Accept different correct answers (the model is one option).</li>
        <li>Chain game: the next student starts with the consequence of the previous sentence (“If it overheats, it will turn off.” → “If it turns off, you will…”).</li>
        <li>Note errors quietly for the exit ticket.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>The model answers on screen. Typical errors: “If you will update”, “if it overheat”, “you will to lose”.</li></ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 9 ---------------- */
  {
    section: 'prod', start: 36, dur: 11, title: 'Production: design a gadget and test it',
    body: () => `
      <h1>Design a <em>gadget!</em></h1>
      <p class="lead big"><b>Work in pairs. Invent a gadget that solves a problem.</b> Draw it, present it, and let your classmates test it: <b>will it work?</b></p>
      <div class="grid-2" style="align-items:start">
        <div style="display:grid;gap:14px">
          <div class="card">
            <h4>${ic('number-circle-one')} Choose a problem</h4>
            ${picker('gadget', { label: 'Spin a problem', topics: GADGET_PROBLEMS })}
          </div>
          <div class="card">
            <h4>${ic('number-circle-two')} Draw it · 3 minutes</h4>
            <p class="small" style="margin-bottom:10px">Open the free whiteboard (no account needed). Draw your gadget, add labels and give it a name.</p>
            <div class="row"><a class="btn" href="https://excalidraw.com" target="_blank" rel="noopener">${ic('pencil-simple-line')} Open Excalidraw</a></div>
            ${timerDemo(180, '3 minutes to draw', 'Name · what it is for · 2 parts')}
          </div>
          <div class="card">
            <h4>${ic('number-circle-three')} Present it · 1 minute each pair</h4>
            <p class="small"><b>It’s called the …</b> It is <b>for</b> …ing / It helps people <b>to</b> … · <b>If</b> you press …, it <b>will</b> … · <b>If</b> the battery dies, it <b>will</b> …</p>
          </div>
        </div>
        <div style="display:grid;gap:14px">
          <div class="card">
            <h4>${ic('number-circle-four')} Test it! Will it work?</h4>
            <p class="small" style="margin-bottom:8px">The class asks tough questions. The designers answer with <b>if + will</b>.</p>
            <p class="small"><b>Class:</b> What will happen if the battery dies? / if it rains? / if it breaks? / if someone loses it?<br><b>Designers:</b> If the battery dies, it <b>will</b> … / We <b>will</b> troubleshoot it: if it freezes, <b>restart</b> it.</p>
          </div>
          <div class="card">
            <h4>${ic('trophy')} Test results: tick when you hear it</h4>
            ${tracker('gadget', ['Clear name and purpose', 'Problem explained', 'If + will: consequence', 'If + will: troubleshooting', 'Used might', 'Used for + -ing / to + verb', 'Survived the test! 🎉'])}
          </div>
          <div class="card">
            <h4>${ic('push-pin')} Gadgets that work</h4>
            <p class="small" style="margin-bottom:10px">Add the name of each gadget that passed the test.</p>
            ${chips('gadgets', 'e.g. the KeyFinder')}
          </div>
        </div>
      </div>`,
    notes: `
      <p class="when">0:36–0:47 · 11 min · production: design, present and test a gadget</p>
      <ul>
        <li><b>1 (1 min):</b> pairs (breakout rooms or turns). Spin a problem. Pairs can choose another one if they prefer.</li>
        <li><b>2 (3 min):</b> pairs open <a href="https://excalidraw.com" target="_blank" rel="noopener">excalidraw.com</a> (free, no account) and draw. One student shares the screen. They name the gadget and label two parts. If drawing is hard, a simple sketch with boxes and arrows is fine; paper and phone camera also work.</li>
        <li><b>3 (3–4 min):</b> each pair presents in 1 minute: name, what it’s for (purpose from 6.1: <i>for…ing / to…</i>) and one sentence with <i>if + will</i>.</li>
        <li><b>4 (3 min):</b> test. The class asks “What will happen if…?” The designers answer with the first conditional. The class votes with 👍 / 👎: “Will it work?” Add the survivors to the wall and tick the tracker as expressions appear.</li>
        <li>Correct only the key language (if + present, will + verb). Praise creativity!</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>“It’s called the KeyFinder. It is for finding your keys. If you lose your keys, it will make a sound.” “If the battery dies, it will use solar power.” “If it rains, it won’t stop working.”</li></ul>
      <h4>Materials</h4>
      <ul><li>Free website: <b>excalidraw.com</b> (no account). Optional: paper and pencil.</li></ul>`
  },

  /* ---------------- 10 ---------------- */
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
            <li><label><input type="checkbox" data-hw="a"><span><b>Practice online:</b> <a href="https://www.learnenglishfeelgood.com/grammar-firstconditional1.html" target="_blank" rel="noopener">Learn English Feel Good: First Conditional Exercise 1</a>. Do the 20 questions and check your answers.</span></label></li>
            <li><label><input type="checkbox" data-hw="b"><span><b>Practice online:</b> <a href="https://english-grammar.app/exercises/conditionals/first-conditional" target="_blank" rel="noopener">English Grammar App: First Conditional</a>. Do the first two (A2) sets.</span></label></li>
          </ul>
          <button class="btn" data-act="download">${ic('download-simple')} Download homework sheet</button>
        </div>
      </div>
      <div class="card tint" style="text-align:center;padding:44px 32px">
        <div style="margin-bottom:16px">${faceRow(['mia', 'leo', 'ana', 'kenji', 'laura', 'omar', 'sofia', 'luis', 'amira', 'alex'], 72, false)}</div>
        <p style="font-size:clamp(22px,2.6vw,30px);font-weight:800;color:var(--ink);margin-bottom:10px">Thank you for participating in this class!</p>
        <h4 style="justify-content:center;font-size:clamp(24px,3vw,36px);font-weight:900">If you restart it, it will work! See you at SMART ONLINE! 🔄</h4>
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
      $('[data-act=download]', root).addEventListener('click', () => downloadText('Basic-2-Week-6-2-Homework.txt', HOMEWORK_TEXT));
    },
    notes: `
      <p class="when">0:47–0:50 · 3 min</p>
      <ul>
        <li><b>Vote:</b> spin the wheel; two students read one objective each. For each objective, students send 😟, 🙂 or 🤩 in the chat (or show 1, 2 or 3 fingers). Click the face once for each vote; the bars show the class result. If many say “Not yet”, give one more example.</li>
        <li>Share 2–3 errors you noted on slides 7–9 and let the class correct them.</li>
        <li>Show the two websites; send the downloaded sheet with the links after class.</li>
      </ul>
      <h4>Materials</h4>
      <ul><li>Homework sheet (download button) and the two websites.</li></ul>`
  }
];

const HOMEWORK_TEXT = `SMART ONLINE · BASIC 2 · WEEK 6.2 · MY COMPUTER CRASHED · HOMEWORK

PRACTICE ONLINE (free)
   1) Learn English Feel Good - First Conditional Exercise 1
      https://www.learnenglishfeelgood.com/grammar-firstconditional1.html
      Do the 20 questions and check your answers.
   2) English Grammar App - First Conditional
      https://english-grammar.app/exercises/conditionals/first-conditional
      Do the first two (A2) sets.

Useful patterns
   First conditional:  If + present simple, will + verb      If you update it, it will restart.
                       will + verb + if + present simple     The phone will turn off if the battery dies.
   Negative:           If you don't back up your files, you will lose them.  /  It won't work.
   Possibility:        If you click on that pop-up, you might get a virus.
   Question:           What will happen if I reset my phone?
   Never use will after if:  If you update (NOT: If you will update).
   Troubleshooting words: troubleshoot, restart, update, uninstall, back up, reset, run a scan, clear storage, log in, error message.
`;

/* Palette (all Basic 2 classes): Baltic Blue #22577A · Tropical Teal #38A3A5 · Emerald #57CC99 · Light Green #80ED99 · Tea Green #C7F9CC */
(() => {
  const L = 'body.smart[data-lesson="basic_two_week_six_point_two"]';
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
