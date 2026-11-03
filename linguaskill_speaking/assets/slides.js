'use strict';

/* ============================================================
   Audio (synthetic voices; drop audio/<ID>.mp3 next to index.html to use a recording)
   ============================================================ */
const CLIPS = {
  CA: {
    title: 'Candidate A', level: 'B1', length: '15 s', rate: .92,
    lines: [{ v: 'm', t: 'Uh… I like… uh… football. Football is nice. I play football with my friends… uh… on Sunday. And I like the music. It’s good. Uh… that’s all.' }]
  },
  CB: {
    title: 'Candidate B', level: 'C1', length: '20 s', rate: 1,
    lines: [{ v: 'f', t: 'Well, I’m a [[key|big fan of]] cooking, [[key|actually]]. During the week I don’t have much time, so on Saturdays I usually try a new recipe from a different country. Last weekend, [[key|for example]], I made a Thai green curry, and it [[key|turned out]] really well! It [[key|helps me switch off]] after a busy week.' }]
  },
  P1: {
    title: 'Model answer · Part 1 Presentation', level: 'C1', length: '60 s', rate: 1,
    lines: [{ v: 'f3', t: '[[key|I’d like to talk about]] a skill I’ve wanted to learn for years, and that’s photography. [[key|To begin with]], what attracts me is that it’s both creative and technical: you need an eye for a good picture, but you also need to understand light and settings. [[key|As for why]], I travel quite a lot for work, and at the moment my photos just don’t capture what I see, which is really frustrating. Being able to take better pictures would help me remember those places. [[key|In terms of how]] I’d learn, I think the best option would be a short weekend course, because I’d get feedback from a real photographer. Then I’d practise every day with my phone. [[key|So, all in all]], photography is a skill that would make my travels even more memorable.' }]
  },
  MT: {
    title: 'Team meeting: the volunteering day', level: 'B2', length: '45 s', rate: 1,
    lines: [
      { s: 'Priya', v: 'f', t: 'Okay, thanks for coming, everyone. Just a quick update on the volunteering day. First of all, we’ve had to move it: it was going to be on the 7th of May, but it’ll now be on the [[key|14th]], because the food bank can’t take a big group on the 7th.' },
      { s: 'Tom', v: 'm', t: 'And that’s the other thing: we’ve decided to go with the [[key|food bank]] rather than the park clean-up. Most people voted for it, and it’s indoors, so the weather won’t be a problem.' },
      { s: 'Priya', v: 'f', t: 'Right. As for getting there, the company [[key|minibus]] will leave from the main entrance at [[key|half past eight]], so please don’t be late.' },
      { s: 'Tom', v: 'm', t: 'And finally, if you want to take part, you need to [[key|sign up on the intranet by this Friday]]. There are only twenty places, so the sooner the better.' }
    ]
  },
  SU: {
    title: 'Model answer · Part 2.1 Summary', level: 'C1', length: '40 s', rate: 1.05,
    lines: [{ v: 'm2', t: 'Hi Jordan, you missed the meeting, so here’s a quick summary. [[key|Basically, there were four main points]]. [[key|First]], the volunteering day has been moved from the 7th to the 14th of May, because the food bank couldn’t take a big group on the 7th. [[key|Second]], we’re going to the food bank, not the park clean-up: most people voted for it, and it’s indoors. [[key|Third]], a minibus will leave from the main entrance at 8:30. [[key|And finally]], you need to sign up on the intranet by Friday, because there are only twenty places.' }]
  },
  MT2: {
    title: 'Mock test: the office move', level: 'B2', length: '40 s', rate: 1,
    lines: [
      { s: 'Dana', v: 'f2', t: 'Morning, all. Quick news about the office move. The good news is that it’s happening sooner than we thought: we’re moving at the end of June, not in September.' },
      { s: 'Ben', v: 'm', t: 'The new building is on River Street, right next to the metro station, so getting there should be much easier for most of you.' },
      { s: 'Dana', v: 'f2', t: 'One big change, though: there won’t be any fixed desks. You’ll book a desk through an app the day before.' },
      { s: 'Ben', v: 'm', t: 'And before the move, everyone needs to pack their things into boxes by the 20th of June. IT will collect the laptops on the 27th.' }
    ]
  },
  P3: {
    title: 'Model answer · Part 3 Recommendation', level: 'C1', length: '55 s', rate: 1,
    lines: [{ v: 'f', t: 'Hi Mia! I’ve had a look at the three gyms, and [[key|I’d definitely recommend]] Pulse Studio. [[key|The main reason is that]] it has group classes every evening at half past seven, which is perfect, because you can only go after seven. It’s also within your budget: it’s thirty-nine pounds a month, so just under forty. FlexFit is even cheaper, [[key|but]] it doesn’t have any group classes, and you said you’d love those. Urban Gym is open twenty-four hours, which is great, [[key|but]] at forty-nine pounds it’s more than you want to pay. And Pulse is only ten minutes’ walk from your new office, so you can go straight after work. [[key|It ticks all your boxes]]!' }]
  },
  P4: {
    title: 'Model answer · Part 4 Argument', level: 'C1', length: '60 s', rate: 1,
    lines: [{ v: 'm', t: 'There are strong arguments on both sides of this question. [[key|On the one hand]], working for a year can help young people become more mature and work out what they really want to study. They can also save money for their fees, and gain practical skills that employers value. [[key|On the other hand]], it delays their degree and their career, and some students may find it hard to get back into the habit of studying. [[key|What’s more]], not everyone can find a useful job at eighteen. [[key|Weighing everything up, I’d say]] a year of work is a good idea, but it shouldn’t be compulsory. For students who are unsure about their future, it’s extremely valuable; [[key|however]], for those who already know what they want, it could simply be a waste of time.' }]
  }
};

/* ============================================================
   Slides
   section: warm | pres | prac | wrap
   start / dur in minutes from lesson start (100-minute lesson)
   Test facts follow Cambridge's Linguaskill test format page (updated test, 2025):
   3 unmarked warm-up questions + Part 1 Presentation, 2.1 Summary, 2.2 Discussion,
   3 Recommendation, 4 Argument; about 16 minutes; hybrid marking.
   Cambridge publishes the speaking time only for Part 1 (1 min) and Part 2.1 (40 s);
   the other timers here are practice timings.
   ============================================================ */
const SECTIONS = {
  warm: { name: 'Warm-up', color: '#FB5607', icon: 'fire' },
  pres: { name: 'Presentation', color: '#3A86FF', icon: 'presentation-chart' },
  prac: { name: 'Practice', color: '#8338EC', icon: 'microphone' },
  wrap: { name: 'Wrap-up & homework', color: '#FF006E', icon: 'flag-checkered' }
};

// Palette: Amber Gold #FFBE0B · Blaze Orange #FB5607 · Neon Pink #FF006E · Blue Violet #8338EC · Azure Blue #3A86FF
const THEME = {
  '--bg': '#FFFFFF',
  '--dots': '#E6DCF8',
  '--surface-2': '#F7F3FE',
  '--line': '#E7E0F3',
  '--line-strong': '#D5CAEA',
  '--muted': '#625B78',
  '--sun': '#FFBE0B',
  '--title-font': '"Fredoka", "Nunito", system-ui, sans-serif',
  '--title-weight': '600'
};

const EXPLAINER_LABEL = 'Student';
const EXPLAINER_ICON = 'student';

const faceRow = (names, size = 84, labels = true) => `<div class="face-row pop" style="--size:${size}px">${names.map((n, k) => `<div class="face" style="--k:${k}">${face(n)}${labels ? CAST[n].label : ''}</div>`).join('')}</div>`;
const resetBtn = (id, label = 'Reset answers') => `<div class="row"><button class="btn ghost" data-reset-choices="${id}">${ic('arrow-counter-clockwise')} ${label}</button></div>`;
const cueRow = (cue, model) => `<div class="prompt"><span class="cue">${cue}</span>${reveal('C1 version', `<p class="model">${model}</p>`, 'btn ghost')}</div>`;

const OBJECTIVES = [
  ['clipboard-text', 'Understand the format of the Linguaskill Speaking test and how it is assessed at B2 and C1.'],
  ['path', 'Apply a step-by-step strategy to plan and deliver a presentation, a summary, a recommendation and an argument.'],
  ['trend-up', 'Upgrade your speaking from B2 to C1 with better fluency, organisation, range and pronunciation.']
];

/* A Linguaskill-style task screen. */
const screen = (part, n, html) => `<div class="ls-screen">
  <div class="ls-screen-bar"><span>${ic('headphones', 'fill')} Linguaskill · Speaking</span><span>${part}</span><span class="ls-q">${n}</span></div>
  <div class="ls-screen-body">${html}</div>
</div>`;

/* Exam timer: runs the phases of a part like the real test, with a chime between phases.
   phases = [{ t: 'Prepare', s: 40 }, { t: 'Speak', s: 60 }]; a phase with q is read aloud first
   (the question is shown on screen too), then the speaking time starts. */
const examTimer = (id, title, phases) => `<div class="xt card" data-xt="${id}" data-phases="${esc(JSON.stringify(phases))}">
  <div class="xt-head">
    <span class="xt-title">${ic('timer', 'fill')} ${title}</span>
    <span class="xt-clock"><b>${fmtSecs(phases[0].s)}</b></span>
  </div>
  <div class="xt-steps">${phases.map((p, i) => `<span class="xt-step ${p.t === 'Prepare' ? 'prep' : 'speak'}" data-i="${i}">${ic(p.t === 'Prepare' ? 'note-pencil' : 'microphone')} ${p.l || p.t} · ${p.s >= 60 ? p.s / 60 + ' min' : p.s + ' s'}</span>`).join('')}</div>
  <div class="xt-now"><b>Ready?</b><span>Press Start. The timer works like the real test: no pausing!</span></div>
  <div class="xt-bar"><i></i></div>
  <div class="row">
    <button class="btn" data-act="go">${ic('play', 'fill')} Start</button>
    <button class="btn ghost" data-act="skip">${ic('skip-forward')} Next phase</button>
    <button class="btn ghost" data-act="reset">${ic('arrow-counter-clockwise')} Reset</button>
  </div>
</div>`;

function bindExamTimers(root) {
  $$('[data-xt]', root).forEach(el => {
    const phases = JSON.parse(el.dataset.phases);
    const clock = $('.xt-clock b', el), now = $('.xt-now', el), bar = $('.xt-bar i', el), steps = $$('.xt-step', el);
    const goBtn = $('[data-act=go]', el);
    let run = null;
    const say = (title, sub) => { now.innerHTML = `<b>${title}</b><span>${sub}</span>`; };
    const mark = i => steps.forEach((s, k) => { s.classList.toggle('on', k === i); s.classList.toggle('done', k < i); });
    const reset = () => {
      if (run) run.stop = true;
      run = null; Speech.cancel();
      el.classList.remove('prep', 'speak', 'over');
      clock.textContent = fmtSecs(phases[0].s); bar.style.width = '0';
      mark(-1); say('Ready?', 'Press Start. The timer works like the real test: no pausing!');
      goBtn.innerHTML = `${ic('play', 'fill')} Start`;
    };
    const go = async () => {
      reset();
      const me = run = { stop: false, skip: false };
      goBtn.innerHTML = `${ic('arrow-counter-clockwise')} Restart`;
      for (const [i, p] of phases.entries()) {
        if (me.stop || !document.contains(el)) return;
        me.skip = false;
        mark(i);
        el.classList.toggle('prep', p.t === 'Prepare');
        el.classList.toggle('speak', p.t !== 'Prepare');
        clock.textContent = fmtSecs(p.s); bar.style.width = '0';
        if (p.q) {
          say(`${ic('ear')} ${p.l || 'Listen'}`, p.q);
          await Speech.say(p.q, 'm', .95);
          if (me.stop) return;
        }
        say(p.t === 'Prepare' ? `${ic('note-pencil')} Prepare` : `${ic('microphone', 'fill')} Speak now!`, p.q || (p.t === 'Prepare' ? 'Think and note 3 key words. Don’t write sentences.' : 'Keep going until the time is up.'));
        chime();
        const end = Date.now() + p.s * 1000;
        while (Date.now() < end) {
          if (me.stop || me.skip || !document.contains(el)) break;
          const left = Math.ceil((end - Date.now()) / 1000);
          clock.textContent = fmtSecs(left);
          bar.style.width = `${(1 - (end - Date.now()) / (p.s * 1000)) * 100}%`;
          await sleep(200);
        }
      }
      if (me.stop || !document.contains(el)) return;
      chime(); mark(phases.length);
      el.classList.remove('prep', 'speak'); el.classList.add('over');
      clock.textContent = '0'; bar.style.width = '100%';
      say(`${ic('check-circle', 'fill')} Time’s up!`, 'Stop speaking. How did it go?');
      run = null;
    };
    $('[data-act=go]', el).addEventListener('click', go);
    $('[data-act=skip]', el).addEventListener('click', () => { if (run) { run.skip = true; Speech.cancel(); } });
    $('[data-act=reset]', el).addEventListener('click', reset);
  });
}

/* Slide 6: examiner comments; students guess the criterion, then flip. */
const COMMENTS = [
  ['“You only talked about two of the three bullet points.”', 'Task achievement'],
  ['“Lots of long pauses: uh… uh… uh…”', 'Fluency'],
  ['“Your ideas jumped around. I couldn’t follow your argument.”', 'Organisation'],
  ['“Great range: <i>it turned out really well</i>, <i>switch off</i>.”', 'Language'],
  ['“I couldn’t understand <i>comfortable</i>: the stress was on the wrong syllable.”', 'Pronunciation'],
  ['“You said <i>I have went</i> and <i>more cheaper</i>.”', 'Language'],
  ['“You recommended a gym, but you didn’t say why it suits your friend.”', 'Task achievement'],
  ['“You stopped after 30 seconds and said nothing for the rest of the minute.”', 'Fluency']
];
const flipCards = () => `<div class="flip-grid">${COMMENTS.map(([t, c], i) => `
  <button class="flip" data-flip style="--k:${i}">
    <span class="flip-in">
      <span class="flip-front"><span class="flip-pin">📌</span>${t}</span>
      <span class="flip-back ok"><b>${c}</b></span>
    </span>
  </button>`).join('')}</div>`;

/* Slide 10: put the four sentences of an AREA answer in order. */
const AREA = [
  ['Answer', 'Yes, I definitely think they should.'],
  ['Reason', 'The main reason is that it’s good for everyone: the community gets help, and staff feel proud of their company.'],
  ['Example', 'For example, my cousin’s company gives everyone two volunteering days a year, and she says it’s the best team-building they do.'],
  ['Answer again', 'So, all in all, it’s a small cost for a big benefit.']
];
const orderGame = (id, items) => {
  const mix = [2, 0, 3, 1];
  return `<div class="order card" data-order="${id}">
    <div class="order-list">${mix.map(k => `<button class="order-item" data-k="${k}"><span class="order-n"></span><span>${items[k][1]}</span><small class="order-tag">${items[k][0]}</small></button>`).join('')}</div>
    <div class="row"><span class="small muted order-msg">Click the sentences in the right order: 1, 2, 3, 4.</span><button class="btn ghost" data-act="reset">${ic('arrow-counter-clockwise')} Reset</button></div>
  </div>`;
};
function bindOrder(root) {
  $$('[data-order]', root).forEach(box => {
    const items = $$('.order-item', box), msg = $('.order-msg', box);
    let next = 0;
    const reset = () => { next = 0; items.forEach(b => { b.classList.remove('on', 'ok'); $('.order-n', b).textContent = ''; }); msg.textContent = 'Click the sentences in the right order: 1, 2, 3, 4.'; };
    items.forEach(b => b.addEventListener('click', () => {
      if (b.classList.contains('on')) return;
      if (+b.dataset.k === next) {
        b.classList.add('on', 'ok'); $('.order-n', b).textContent = ++next;
        if (next === items.length) { msg.textContent = 'Perfect: Answer → Reason → Example → Answer again!'; confetti(60); }
      } else { shake(b); }
    }));
    $('[data-act=reset]', box).addEventListener('click', reset);
  });
}

/* Slide 11: Mia's requirements vs the three gyms. */
const MIA_MSG = [{ s: 'Mia', t: 'Hi! 😊 I start my new job in the city centre next month and I want to join a gym. I can only go [[key|after 7 pm]], I don’t want to pay [[key|more than £40 a month]], and I’d love to do [[key|group classes]] (I get bored on my own!). Somewhere [[key|near the office]] would be great. Which one should I choose?' }];
const GYMS = [
  { n: 'FlexFit', e: '🏋️', c: '#3A86FF', facts: ['£29 a month', 'Open 6 am – 11 pm', 'Machines and weights only: no classes', '25 minutes by bus from Mia’s office'] },
  { n: 'Urban Gym', e: '🥊', c: '#FB5607', facts: ['£49 a month', 'Open 24 hours', '30 group classes a week', '15-minute walk from the office'] },
  { n: 'Pulse Studio', e: '💃', c: '#8338EC', facts: ['£39 a month', 'Open 7 am – 10 pm', 'Group classes every evening at 7:30', '10-minute walk from the office'] }
];
const NEEDS = [['Open after 7 pm', [1, 1, 1]], ['£40 a month or less', [1, 0, 1]], ['Group classes', [0, 1, 1]], ['Near the office', [0, 1, 1]]];
const tickGrid = () => `<div class="tick card" data-tick>
  <div class="table-wrap"><table>
    <tr><th>Mia needs…</th>${GYMS.map(g => `<th>${g.e} ${g.n}</th>`).join('')}</tr>
    ${NEEDS.map(([need, a], r) => `<tr><td><b>${need}</b></td>${a.map((ok, c) => `<td><button class="tick-cell" data-a="${ok}" data-rc="${r}-${c}" aria-label="${need}: ${GYMS[c].n}"></button></td>`).join('')}</tr>`).join('')}
  </table></div>
  <div class="row"><button class="btn" data-act="check">${ic('check')} Check</button><button class="btn ghost" data-act="reset">${ic('arrow-counter-clockwise')} Reset</button><span class="small muted">Click once for ✓, twice for ✗.</span></div>
</div>`;
function bindTick(root) {
  const box = $('[data-tick]', root);
  if (!box) return;
  const cells = $$('.tick-cell', box);
  const draw = c => { c.textContent = { '': '', y: '✓', n: '✗' }[c.dataset.v || '']; };
  cells.forEach(c => c.addEventListener('click', () => {
    c.dataset.v = { '': 'y', y: 'n', n: '' }[c.dataset.v || ''];
    c.classList.remove('right', 'wrong'); draw(c);
  }));
  $('[data-act=check]', box).addEventListener('click', () => {
    let good = 0;
    cells.forEach(c => {
      const ok = (c.dataset.v === 'y') === (c.dataset.a === '1') && c.dataset.v;
      c.classList.toggle('right', !!ok); c.classList.toggle('wrong', !ok);
      if (!c.dataset.v) { c.dataset.v = c.dataset.a === '1' ? 'y' : 'n'; draw(c); }
      if (ok) good++;
    });
    if (good === cells.length) confetti(80);
  });
  $('[data-act=reset]', box).addEventListener('click', () => cells.forEach(c => { c.dataset.v = ''; c.classList.remove('right', 'wrong'); draw(c); }));
}

/* Slide 12: arguments for and against. */
const ARG_FOR = ['They become more mature and find out what they really want to study.', 'They can save money for their university fees.', 'They gain practical skills that employers value.'];
const ARG_AGAINST = ['It delays their degree and their career by a year.', 'After a year off, it can be hard to get back into the habit of studying.', 'Not everyone can find a useful job at eighteen.'];

/* Slide 13: the mock test. Each tab is one part with a new task. */
const MOCK = [
  { k: 'w', tab: 'Warm-up', screen: screen('Warm-up · not marked', '3 questions', `<p class="ls-big">Answer three questions about yourself.</p><p class="small muted">Listen to each question, then answer it.</p>`),
    phases: [{ t: 'Speak', l: 'Question 1', s: 20, q: 'Where do you live?' }, { t: 'Speak', l: 'Question 2', s: 20, q: 'Do you work or study?' }, { t: 'Speak', l: 'Question 3', s: 20, q: 'What do you like most about your job or your studies?' }] },
  { k: 'p1', tab: 'Part 1', screen: screen('Part 1 · Presentation', '1 of 1', `<p class="ls-big">Talk about a place you would recommend to a visitor to your city.</p><ul class="ls-bullets"><li>what and where it is</li><li>what people can do there</li><li>why you would recommend it.</li></ul>`),
    phases: [{ t: 'Prepare', s: 40 }, { t: 'Speak', s: 60 }] },
  { k: 'p21', tab: 'Part 2.1', screen: screen('Part 2.1 · Summary', '1 of 1', `<p class="ls-big">Your colleague Sam missed a meeting about the office move. Listen, then summarise the <b>four key points</b> for Sam.</p>${player('MT2', { compact: true })}`),
    phases: [{ t: 'Prepare', s: 20 }, { t: 'Speak', s: 40 }] },
  { k: 'p22', tab: 'Part 2.2', screen: screen('Part 2.2 · Discussion', '3 questions', `<p class="ls-big">Sam asks you three questions about the office move. Give your opinion.</p>`),
    phases: [{ t: 'Speak', l: 'Question 1', s: 30, q: 'Would you prefer a fixed desk, or booking a desk each day? Why?' }, { t: 'Speak', l: 'Question 2', s: 30, q: 'How important is the location of an office when you choose a job?' }, { t: 'Speak', l: 'Question 3', s: 30, q: 'Some people say open-plan offices are bad for concentration. Do you agree?' }] },
  { k: 'p3', tab: 'Part 3', screen: screen('Part 3 · Recommendation', '1 of 1', `<div class="ls-msg">${ic('chat-circle-text', 'fill')} <span><b>Sam:</b> I want an online English course for work. I have about 3 hours a week, mostly at weekends. I’d like a real teacher, not just videos, and I can pay up to £60 a month. Which course?</span></div>
      <div class="grid-3 ls-opts">
        <div><b>LinguaLive</b><span>£55 a month · live classes with a teacher, Saturday mornings · 2 hours a week + homework</span></div>
        <div><b>SpeakApp</b><span>£15 a month · videos and an app · no teacher · study any time</span></div>
        <div><b>ProEnglish</b><span>£90 a month · live classes with a teacher · Monday to Thursday, 7 pm</span></div>
      </div>`),
    phases: [{ t: 'Prepare', s: 40 }, { t: 'Speak', s: 60 }] },
  { k: 'p4', tab: 'Part 4', screen: screen('Part 4 · Argument', '1 of 1', `<p class="ls-big">“Social media does more harm than good.”</p>
      <div class="grid-2 ls-args"><div class="for"><b>${ic('thumbs-up', 'fill')} For</b><span>It spreads fake news.</span><span>It is addictive and affects sleep.</span><span>It makes cyberbullying easy.</span></div>
      <div class="against"><b>${ic('thumbs-down', 'fill')} Against</b><span>It keeps people in touch.</span><span>It’s a free source of news and learning.</span><span>It helps small businesses find customers.</span></div></div>
      <p class="small muted">Consider both sides, then reach a conclusion and give your reasons.</p>`),
    phases: [{ t: 'Prepare', s: 40 }, { t: 'Speak', s: 60 }] }
];

/* Slide 15: vote on each objective. */
const VOTES = [['😟', 'Not yet'], ['🙂', 'Almost'], ['🤩', 'I’ve got it!']];

const SLIDES = [
  /* ---------------- 1 ---------------- */
  {
    section: 'warm', start: 0, dur: 3, title: 'Welcome to SMART ONLINE',
    body: () => `
      <div class="so-hero">
        <img class="so-hero-logo" src="../shared/img/smart-online-logo.png" alt="SMART ONLINE">
        <h1>Welcome to SMART ONLINE!</h1>
        <div class="so-class"><span>Linguaskill Speaking</span><span class="topic">B2–C1 · 100 minutes</span></div>
        <div style="margin-top:18px">${faceRow(['kate', 'laura', 'kenji', 'amira', 'daniel', 'mia'], 78, false)}</div>
      </div>
      <h3 style="margin:6px 0 0">${ic('target')} Today’s objectives</h3>
      <div class="grid-3">
        ${OBJECTIVES.map(([icon, t], i) => `<div class="card center"><div class="icon-badge" style="margin:0 auto 14px">${ic(icon)}</div><h4>${i + 1}</h4><p style="color:var(--ink);font-weight:700;font-size:18px">${t}</p></div>`).join('')}
      </div>
      <div class="card">
        <h4>${ic('users-three')} Our class today</h4>
        <p style="margin-bottom:12px">Type the names. The wheel of names (top bar) uses them.</p>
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
        <li>Welcome the students to SMART ONLINE and type their names in the roster. Open the wheel (<kbd>R</kbd>) and click “Class list” to load them.</li>
        <li>Spin the wheel: three students read one objective each.</li>
        <li>Say: “Today you will speak a lot, with the real test timers. Cameras and microphones on!”</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Quick chat waterfall (<kbd>W</kbd>): “Type your target level, B2 or C1.” Note who wants which; you will use this on slides 5 and 14.</li></ul>
      <h4>Materials</h4>
      <ul><li>Students need a microphone, the video call, and pen and paper for notes.</li></ul>`
  },

  /* ---------------- 2 ---------------- */
  {
    section: 'warm', start: 3, dur: 4, title: 'What kind of speaker are you?',
    body: () => `
      <h1>What kind of <em>speaker</em> are you?</h1>
      <div class="so-tip" style="justify-content:center">
        <span class="so-av pic">${face('kate')}</span>
        <span class="so-say">Be honest! There are no wrong answers here.</span>
      </div>
      <div class="grid-2" style="align-items:start">
        <div class="card">
          <h4>${ic('chart-bar')} When I speak English in an exam, my biggest problem is…</h4>
          ${poll('problem', ['finding ideas quickly', 'organising what I say', 'grammar mistakes', 'pausing too much', 'pronunciation'])}
        </div>
        <div class="card">
          <h4>${ic('sparkle')} One word: what makes a speaker sound “great”?</h4>
          ${chips('great', 'e.g. fluent, clear, confident…')}
        </div>
      </div>`,
    notes: `
      <p class="when">0:03–0:07 · 4 min</p>
      <ul>
        <li><b>Poll:</b> everyone shows 1–5 fingers at the same time; click + for each vote. Ask the two biggest groups: “Why?”</li>
        <li><b>One word:</b> chat waterfall. Add the words to the wall and group them aloud: “fluent / confident” = fluency; “clear / organised” = organisation; “rich vocabulary / correct” = language; “clear accent” = pronunciation.</li>
        <li>Say: “Keep these words. On slide 6, you’ll see the examiners listen for almost the same things.”</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>“Pausing too much” and “finding ideas quickly” are the most common at B2. Words: fluent, confident, clear, natural, organised.</li></ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 3 ---------------- */
  {
    section: 'warm', start: 7, dur: 6, title: 'Speak first, then compare',
    body: () => `
      <h1>Your turn: <em>20 seconds!</em></h1>
      ${screen('Warm-up', 'Question 1', `<p class="ls-big">What do you enjoy doing in your free time?</p>`)}
      <p class="lead big"><b>The wheel picks two students. Answer for 20 seconds.</b> Everyone else: listen. What makes an answer good?</p>
      ${examTimer('warm', 'Warm-up question', [{ t: 'Speak', s: 20 }])}
      <div class="so-cover" data-cover>
        <button class="so-cover-front" data-act="uncover">
          <span class="so-cover-icon">${ic('ear', 'fill')}</span>
          <b>Now listen to two candidates</b>
          <span>Click to hear Candidate A and Candidate B</span>
        </button>
        <div class="so-cover-body" hidden>
          <div class="row"><button class="btn line" data-act="levels">${ic('eye')} Show the levels</button><span class="small muted">or click “Level ?” on each audio</span></div>
          <div class="grid-2" style="align-items:start">
            <div>${player('CA', { compact: true, hideLevel: true })}</div>
            <div>${player('CB', { compact: true, hideLevel: true })}</div>
          </div>
          <h3 style="margin:0">Which candidate…?</h3>
          ${choices('cand', [
            { t: '…pauses a lot and says “uh” again and again?', a: 'A', fb: 'A → <b>Fluency</b>: long pauses lose marks.' },
            { t: '…gives a reason and an example?', a: 'B', fb: 'B: <i>so on Saturdays…</i>, <i>for example…</i> → <b>Task</b>: develop your answer.' },
            { t: '…uses only simple words like <i>nice</i> and <i>good</i>?', a: 'A', fb: 'A → <b>Language</b>: limited range.' },
            { t: '…uses natural expressions like <i>a big fan of</i> and <i>switch off</i>?', a: 'B', fb: 'B → <b>Language</b>: a wide range.' },
            { t: '…stops before the time is up?', a: 'A', fb: 'A: “that’s all”. Always use the whole time!' },
            { t: '…links the ideas: <i>so</i>, <i>for example</i>, <i>and</i>?', a: 'B', fb: 'B → <b>Organisation</b>.' }
          ], ['Candidate A', 'Candidate B'])}
          ${resetBtn('cand')}
          ${transcript('CB', 'Read Candidate B')}
          <div class="row"><button class="btn ghost" data-act="recover">${ic('eye-slash')} Cover again</button></div>
        </div>
      </div>`,
    mount: root => {
      bindExamTimers(root);
      const box = $('[data-cover]', root);
      const front = $('.so-cover-front', box), body = $('.so-cover-body', box);
      $('[data-act=uncover]', box).addEventListener('click', () => { front.hidden = true; body.hidden = false; });
      $('[data-act=recover]', box).addEventListener('click', () => { front.hidden = false; body.hidden = true; });
      const lvlBtn = $('[data-act=levels]', box);
      lvlBtn.addEventListener('click', () => {
        const show = lvlBtn.dataset.on !== '1';
        lvlBtn.dataset.on = show ? '1' : '';
        $$('.lvl-hidden', box).forEach(t => showLevel(t, show));
        lvlBtn.innerHTML = show ? `${ic('eye-slash')} Hide the levels` : `${ic('eye')} Show the levels`;
        if (show) confetti(40);
      });
    },
    notes: `
      <p class="when">0:07–0:13 · 6 min · inductive: students speak first, then discover the criteria</p>
      <ul>
        <li><b>Speak (2 min):</b> spin the wheel (<kbd>R</kbd>). Start the timer; the student answers for 20 seconds. Repeat with a second student. Praise one thing in each answer.</li>
        <li><b>Listen:</b> uncover and play Candidate A, then B. Vote: “Who’s better?”: everyone shows 1 or 2 fingers. Ask: “What level is each one?”, then click <b>Show the levels</b> or “Level ?” on each audio (A = B1, B = C1). Click again to cover them.</li>
        <li><b>Which candidate?</b> Students say A or B together, then click. After each answer ask: “What would you call this? Fluency? Language?”</li>
        <li><b>Compare:</b> “Were our two answers more like A or like B? What ONE thing would you add?”</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>A, B, A, B, A, B. Students notice that B is longer; ask: “Is it only longer?” → No: reasons, examples and natural language.</li></ul>
      <h4>Materials</h4>
      <ul><li>Audio with synthetic voices (no files needed). The warm-up questions in the real test are not marked, but they are perfect for practising fluency.</li></ul>`
  },

  /* ---------------- 4 ---------------- */
  {
    section: 'pres', start: 13, dur: 6, title: 'Linguaskill Speaking at a glance',
    body: () => `
      <h1>Linguaskill Speaking <em>at a glance</em></h1>
      <div class="grid-4">
        <div class="card center"><h4>${ic('desktop')} On a computer</h4><p>You wear <b>headphones</b> and speak into a <b>microphone</b>. Your answers are recorded.</p></div>
        <div class="card center"><h4>${ic('clock')} About 16 minutes</h4><p>A <b>timer</b> on the screen shows your time for each answer.</p></div>
        <div class="card center"><h4>${ic('user-circle-dashed')} No examiner</h4><p>You speak to the computer: no one helps you or asks you to say more.</p></div>
        <div class="card center"><h4>${ic('robot')} Hybrid marking</h4><p>Examiners and Cambridge’s <b>auto-marker</b> score your answers.</p></div>
      </div>
      <div class="parts">
        ${[
          ['hand-waving', 'Warm-up', '3 questions about you', 'Not marked', 'w'],
          ['presentation', 'Part 1 · Presentation', 'Talk about a topic: 3 bullet points', 'Speak 1 min', '1'],
          ['ear', 'Part 2.1 · Summary', 'Listen to a meeting: summarise 4 key points', 'Speak 40 s', '2'],
          ['chats', 'Part 2.2 · Discussion', 'Answer 3 follow-up questions with your opinion', '3 answers', '2'],
          ['lightbulb', 'Part 3 · Recommendation', 'Read a message, check the options, recommend one', '1 answer', '3'],
          ['scales', 'Part 4 · Argument', 'Arguments for and against: reach a conclusion', '1 answer', '4']
        ].map(([icon, n, t, time, c], i) => `<div class="part p${c}" style="--k:${i}"><div class="icon-badge">${ic(icon)}</div><b>${n}</b><span>${t}</span><small>${ic('timer')} ${time}</small></div>`).join('')}
      </div>
      <h3>Where do you do this?</h3>
      ${choices('where', [
        { t: 'You hear people talking in a meeting, then tell a colleague what they missed.', a: 'B', fb: 'Part 2.1: Summary.' },
        { t: 'You read your friend’s needs and choose the best option for them.', a: 'C', fb: 'Part 3: Recommendation.' },
        { t: 'You talk for one minute about a topic, covering three points.', a: 'A', fb: 'Part 1: Presentation.' },
        { t: 'You look at both sides of a statement and give your conclusion.', a: 'D', fb: 'Part 4: Argument.' },
        { t: 'You give your opinion in answer to three questions.', a: 'B', fb: 'Part 2.2: Discussion.' }
      ], ['Part 1', 'Part 2', 'Part 3', 'Part 4'])}
      ${resetBtn('where')}`,
    notes: `
      <p class="when">0:13–0:19 · 6 min</p>
      <ul>
        <li>Spin the wheel: four students read the four fact cards. Ask: “What’s the hardest thing about speaking to a computer?” (no reactions, no help, strict timer).</li>
        <li>Read the six parts quickly. Ask: “Which part looks easiest? Which looks hardest?”</li>
        <li><b>Where do you do this?</b> Students show 1–4 fingers together, then click.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>2, 3, 1, 4, 2. Common doubt: Part 2 has two sections (2.1 Summary and 2.2 Discussion) about the same meeting.</li></ul>
      <h4>If…</h4>
      <ul><li>“How long do I have for Parts 2.2, 3 and 4?” → The timer on the screen tells you. Cambridge publishes 1 minute for Part 1 and 40 seconds for Part 2.1; in class we practise with similar timings.</li></ul>
      <h4>Materials</h4>
      <ul><li>Format from Cambridge’s Linguaskill test format page (updated test). There are no visual tasks (graphs or pictures) in the updated test.</li></ul>`
  },

  /* ---------------- 5 ---------------- */
  {
    section: 'pres', start: 19, dur: 4, title: 'Scores: B2 vs C1',
    body: () => `
      <h1>Your score: <em>160</em> opens B2, <em>180</em> opens C1</h1>
      <div class="card scale">
        <div class="scale-bar">
          <div class="b1">B1<small>140–159</small></div>
          <div class="b2">B2<small>160–179</small></div>
          <div class="c1">C1<small>180–199</small></div>
          <div class="c2">C2<small>200–210</small></div>
        </div>
        <input type="range" min="140" max="210" value="170" aria-label="Score">
        <div class="scale-readout">Score <b data-out>170</b> → <span data-lvl>B2</span></div>
      </div>
      <div class="table-wrap"><table>
        <tr><th></th><th>B2 speaker</th><th>C1 speaker</th></tr>
        <tr><td><b>Fluency</b></td><td>Speaks for the whole time; some pauses to find words</td><td>Speaks easily and naturally; pauses only to think about ideas</td></tr>
        <tr><td><b>Organisation</b></td><td>Clear points with common linkers (first, but, because)</td><td>Well-structured talk with signposting (moving on to…, weighing everything up…)</td></tr>
        <tr><td><b>Language</b></td><td>Good range; errors don’t stop the listener understanding</td><td>Wide, precise range (idioms, collocations); very few errors</td></tr>
        <tr><td><b>Pronunciation</b></td><td>Clear; some features of the first language</td><td>Clear and natural: word stress, sentence stress and intonation help the meaning</td></tr>
      </table></div>
      <h3>Game: B2 or C1?</h3>
      ${choices('lvl', [
        { t: '“I think it’s a good idea because it’s useful.”', a: 'A', fb: 'B2: clear opinion and reason, simple language.' },
        { t: '“What I find most appealing about it is the freedom it gives you.”', a: 'B', fb: 'C1: a cleft sentence for emphasis.' },
        { t: '“There are some advantages and some disadvantages.”', a: 'A', fb: 'B2: correct, but general.' },
        { t: '“Weighing everything up, I’d say the benefits outweigh the drawbacks.”', a: 'B', fb: 'C1: precise conclusion language.' },
        { t: '“That’s a tricky one… I suppose it depends on the person.”', a: 'B', fb: 'C1: buys time naturally and hedges.' },
        { t: '“Firstly, I will talk about the first point.”', a: 'A', fb: 'B2: organised, but mechanical.' }
      ], ['B2', 'C1'])}
      ${resetBtn('lvl')}`,
    mount: root => {
      const range = $('input[type=range]', root);
      const out = $('[data-out]', root), lvl = $('[data-lvl]', root);
      const bands = $$('.scale-bar div', root);
      const draw = () => {
        const v = +range.value;
        const i = v >= 200 ? 3 : v >= 180 ? 2 : v >= 160 ? 1 : 0;
        out.textContent = v;
        lvl.textContent = ['B1', 'B2', 'C1', 'C2'][i];
        bands.forEach((b, k) => b.classList.toggle('dim', k !== i));
      };
      range.addEventListener('input', draw);
      draw();
    },
    notes: `
      <p class="when">0:19–0:23 · 4 min</p>
      <ul>
        <li>Drag the slider: “What’s your target score?” Each student calls out a number.</li>
        <li>Spin the wheel for each row of the table. Ask: “What’s the difference in one word?” (pauses vs natural, common vs precise…).</li>
        <li><b>Game:</b> students <b>say</b> each sentence aloud first, then vote B2 or C1 with their fingers (1 or 2). Click.</li>
      </ul>
      <h4>If…</h4>
      <ul><li>“Is there a pass mark?” → No pass or fail. Each module gets a score from 140 to 210: 160 is the door to B2, 180 to C1, 200 to C2.</li></ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 6 ---------------- */
  {
    section: 'pres', start: 23, dur: 6, title: 'What the marker listens for',
    body: () => `
      <h1>What does the <em>marker</em> listen for?</h1>
      <p class="lead big"><b>Read each comment. Guess what it is about, then flip the card.</b></p>
      ${flipCards()}
      ${reveal('Show what we discovered', `<div class="card tint discovery">
        <h4>${ic('lightbulb')} What we discovered: five things the marker listens for</h4>
        <div class="table-wrap"><table>
          <tr><th></th><th>The question</th><th>B2 → C1</th></tr>
          <tr><td><b>Task achievement</b></td><td>Did you do what the task asked? Every point, relevant and developed?</td><td>Same at both levels: cover everything!</td></tr>
          <tr><td><b>Fluency</b></td><td>Do you keep going for the whole time?</td><td>Some pauses → speaks easily</td></tr>
          <tr><td><b>Organisation</b></td><td>Is it easy to follow? Linkers and signposting?</td><td>Common linkers → flexible signposting</td></tr>
          <tr><td><b>Language</b></td><td>How wide and accurate are your vocabulary and grammar?</td><td>Good range → precise range, very few errors</td></tr>
          <tr><td><b>Pronunciation</b></td><td>Is it easy to understand? Stress and intonation?</td><td>Clear → clear and natural</td></tr>
        </table></div>
      </div>`)}`,
    mount: root => $$('[data-flip]', root).forEach(b => b.addEventListener('click', () => b.classList.toggle('flipped'))),
    notes: `
      <p class="when">0:23–0:29 · 6 min · inductive: link to slides 2 and 3</p>
      <ul>
        <li>Before flipping, ask: “Remember Candidate B? Why was she better?” Collect the words from slide 2.</li>
        <li>Spin the wheel for each card: the student reads the comment aloud and guesses the area. The class agrees or disagrees, then flip.</li>
        <li>Reveal the table. Ask: “Task achievement is the same at B2 and C1. So where do you get C1 points?” (fluency, organisation, language, pronunciation).</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Students may say “grammar” for the long pauses: no, it’s fluency. Doubt between Task and Organisation: Task = WHAT you say; Organisation = HOW you connect it.</li></ul>
      <h4>Materials</h4>
      <ul><li>The five areas are adapted from the Cambridge English speaking assessment scales. Linguaskill’s hybrid marking (examiners and the auto-marker) looks at these same areas.</li></ul>`
  },

  /* ---------------- 7 ---------------- */
  {
    section: 'pres', start: 29, dur: 7, title: 'Strategy and C1 toolkit',
    body: () => `
      <h1>Your strategy: <em>Think · Note · Speak · Finish</em></h1>
      <div class="grid-2" style="align-items:start">
        <div class="card">
          <h4>${ic('path')} In every part</h4>
          ${steps([
            ['1 · Think', 'In the preparation time, read the task twice: WHO are you talking to, and WHAT must you cover?'],
            ['2 · Note', 'Write 3 key words, one per point. Never write full sentences: you won’t have time to read them.'],
            ['3 · Speak', 'Signpost every point and extend it: Answer → Reason → Example.'],
            ['4 · Finish', 'Use the whole time. If you finish early, add an example or a conclusion.']
          ])}
        </div>
        <div class="card">
          <h4>${ic('lifebuoy')} Help! I don’t know what to say…</h4>
          <ul class="check-list">
            <li><label><span>${ic('hourglass-medium')}</span><span><b>Buy time:</b> “That’s an interesting question… let me think.”</span></label></li>
            <li><label><span>${ic('arrows-clockwise')}</span><span><b>Lost a word?</b> Explain it: “It’s a kind of… / the thing you use to…”</span></label></li>
            <li><label><span>${ic('user')}</span><span><b>No ideas?</b> Talk about a friend, a family member or your city.</span></label></li>
            <li><label><span>${ic('arrow-u-up-left')}</span><span><b>Made a mistake?</b> Correct it quickly and keep going.</span></label></li>
          </ul>
        </div>
      </div>
      <h3>Upgrade it! Say the C1 version aloud, then check.</h3>
      <div class="prompts">
        ${cueRow('“I think…”', '“As far as I’m concerned…” / “The way I see it…”')}
        ${cueRow('“Uh… uh… uh…”', '“That’s an interesting question… let me think for a second.”')}
        ${cueRow('“Firstly… secondly… thirdly…”', '“To begin with… Moving on to… Last but not least…”')}
        ${cueRow('“It’s good and bad.”', '“It has clear benefits, but also some real drawbacks.”')}
        ${cueRow('“You should go to Pulse.”', '“If I were you, I’d go for Pulse, mainly because…”')}
        ${cueRow('“In conclusion, I agree.”', '“Weighing everything up, I’d say I’m in favour, although…”')}
      </div>`,
    notes: `
      <p class="when">0:29–0:36 · 7 min</p>
      <ul>
        <li>Spin the wheel: four students read one step each. After each step ask: “Do you usually do this?” Most students write full sentences and stop early.</li>
        <li><b>Help!</b> Practise “buying time” chorally: everyone says “That’s an interesting question… let me think” with natural intonation.</li>
        <li><b>Upgrade it!</b> Spin the wheel for each line. The student says the C1 version; the class helps; reveal and the whole class repeats it.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Other good upgrades: “In my view…”, “Personally, I’d say…”, “On the plus side… on the downside…”.</li></ul>
      <h4>Materials</h4>
      <ul><li>Pen and paper for the 3 key words (allowed in the real test? Check with the test centre: some centres give you paper, others don’t).</li></ul>`
  },

  /* ---------------- 8 ---------------- */
  {
    section: 'prac', start: 36, dur: 9, title: 'Part 1: Presentation',
    body: () => `
      <h1>Part 1: <em>Presentation</em></h1>
      <div class="grid-2" style="align-items:start">
        ${screen('Part 1 · Presentation', '1 of 1', `<p class="ls-big">Talk about a skill you would like to learn.</p><ul class="ls-bullets"><li>what the skill is</li><li>why you would like to learn it</li><li>how you would learn it.</li></ul>`)}
        <div class="card">
          <h4>${ic('note-pencil')} Your notes: 3 key words, no sentences!</h4>
          <div class="notes3">${['What?', 'Why?', 'How?'].map((h, i) => `<label><b>${h}</b><input data-n3="${i}" placeholder="key word"></label>`).join('')}</div>
          <p class="small muted" style="margin-top:10px">Signposts: <i>I’d like to talk about… · To begin with… · As for why… · In terms of how… · So, all in all…</i></p>
        </div>
      </div>
      ${examTimer('p1', 'Part 1 · Presentation', [{ t: 'Prepare', s: 40 }, { t: 'Speak', s: 60 }])}
      <h3>Listen to a C1 model</h3>
      ${player('P1', { compact: true })}
      ${transcript('P1', 'Read the model')}`,
    mount: root => {
      bindExamTimers(root);
      $$('[data-n3]', root).forEach(inp => {
        inp.value = Store.get('n3:' + inp.dataset.n3, '');
        inp.addEventListener('input', () => Store.set('n3:' + inp.dataset.n3, inp.value));
      });
    },
    notes: `
      <p class="when">0:36–0:45 · 9 min</p>
      <ul>
        <li><b>Prepare together (1 min):</b> everyone uses the 40-second preparation time and writes 3 key words. One student types theirs in the notes box.</li>
        <li><b>Speak (4 min):</b> spin the wheel: two or three students give their presentation with the timer (40 s prepare + 1 min speak). The others count the signposts they hear.</li>
        <li><b>Model (2 min):</b> play the C1 model, then reveal the transcript. Ask: “How does she start each point?” (the highlighted signposts).</li>
        <li><b>Feedback:</b> “Did our speakers cover all three bullet points? Did they use the whole minute?”</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Skills: cooking, driving, a musical instrument, coding, a new language. Common problems: spending 40 seconds on “what” and forgetting “how”.</li></ul>
      <h4>Materials</h4>
      <ul><li>The real test gives you a one-minute speaking time for Part 1. The 40-second preparation is our practice timing.</li></ul>`
  },

  /* ---------------- 9 ---------------- */
  {
    section: 'prac', start: 45, dur: 9, title: 'Part 2.1: Summary',
    body: () => `
      <h1>Part 2.1: <em>Summary</em></h1>
      ${screen('Part 2.1 · Summary', '1 of 1', `<p class="ls-big">Your colleague Jordan missed a team meeting about the volunteering day. Listen to the meeting, then summarise the <b>four key points</b> for Jordan.</p>`)}
      ${player('MT')}
      <h3>Note the four key points while you listen</h3>
      ${opengap('mt', `<p>1 · The volunteering day is now on the ___ of May.</p>
        <p>2 · They chose the ___ ___, not the park clean-up.</p>
        <p>3 · The minibus leaves from the main entrance at ___.</p>
        <p>4 · Sign up on the ___ by ___.</p>`, [
        { a: ['14th', '14', 'fourteenth'], fb: 'not the 7th: the food bank couldn’t take a big group' },
        { a: ['food'] }, { a: ['bank'], fb: 'most people voted for it; it’s indoors' },
        { a: ['8:30', '8.30', 'half past eight'], fb: 'don’t be late!' },
        { a: ['intranet'] }, { a: ['Friday'], fb: 'only twenty places' }
      ])}
      ${examTimer('p21', 'Part 2.1 · Summary', [{ t: 'Prepare', s: 20 }, { t: 'Speak', s: 40 }])}
      <div class="grid-2" style="align-items:start">
        <div>${player('SU', { compact: true })}</div>
        <div>${transcript('SU', 'Read the model summary')}</div>
      </div>`,
    mount: bindExamTimers,
    notes: `
      <p class="when">0:45–0:54 · 9 min</p>
      <ul>
        <li><b>Predict (1 min):</b> “What do people usually need to know about an event?” (when, what, how to get there, how to join).</li>
        <li><b>Listen (2 min):</b> play the meeting once; students note key words, not sentences. Play it again only if most students missed points. Then check the four points together.</li>
        <li><b>Speak (4 min):</b> spin the wheel: two students summarise for Jordan with the timer (40 seconds). Rule: all four points, no extra details.</li>
        <li><b>Model:</b> play the model summary. Ask: “How does he organise it?” (Basically, there were four main points… First… Second… Third… And finally…).</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>14th · food bank · 8:30 · intranet, Friday. Common mistake: adding opinions (“I think the food bank is a good idea”): the summary only reports the meeting. Opinions come in Part 2.2.</li></ul>
      <h4>Materials</h4>
      <ul><li>Meeting audio with synthetic voices. Cambridge gives 40 seconds to speak in Part 2.1; the 20-second preparation is our practice timing.</li></ul>`
  },

  /* ---------------- 10 ---------------- */
  {
    section: 'prac', start: 54, dur: 7, title: 'Part 2.2: Discussion',
    body: () => `
      <h1>Part 2.2: <em>Discussion</em></h1>
      <div class="grid-4">
        <div class="card center"><h4>A = Answer</h4><p>Give your <b>opinion</b> directly.</p></div>
        <div class="card center"><h4>R = Reason</h4><p>Say <b>why</b> you think so.</p></div>
        <div class="card center"><h4>E = Example</h4><p>Give a <b>real example</b> or experience.</p></div>
        <div class="card center"><h4>A = Answer again</h4><p><b>Close</b> by repeating your opinion.</p></div>
      </div>
      <p class="lead big"><b>Build a strong answer with A·R·E·A.</b> Put Jordan’s answer in order.</p>
      <div class="so-tip"><span class="so-av pic">${face('daniel')}</span><span class="so-say">Jordan: “Do you think companies should give employees time off to volunteer?”</span></div>
      ${orderGame('area', AREA)}
      <h3>Now you! Jordan asks you three questions.</h3>
      <p class="lead big"><b>Listen to each question and answer it with A·R·E·A.</b> The timer reads the questions aloud.</p>
      ${examTimer('p22', 'Part 2.2 · Discussion', [
        { t: 'Speak', l: 'Question 1', s: 30, q: 'Do you think companies should give employees time off to volunteer?' },
        { t: 'Speak', l: 'Question 2', s: 30, q: 'What’s the best way to get colleagues to take part in events like this?' },
        { t: 'Speak', l: 'Question 3', s: 30, q: 'Some people say team-building days are a waste of time. What do you think?' }
      ])}`,
    mount: root => { bindOrder(root); bindExamTimers(root); },
    notes: `
      <p class="when">0:54–1:01 · 7 min</p>
      <ul>
        <li><b>A·R·E·A (2 min):</b> spin the wheel; each student clicks the next sentence. Ask: “Why is the last sentence useful?” (it closes the answer, so you don’t stop suddenly).</li>
        <li><b>Speak (4 min):</b> spin the wheel for each question. The timer reads the question; the student answers in 30 seconds with A·R·E·A. The others show fingers: 1 = answer, 2 = reason, 3 = example, 4 = answer again.</li>
        <li><b>Upgrade:</b> after each answer, the class suggests one C1 phrase from slide 7.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Order: Answer → Reason → Example → Answer again. Ideas for question 3: “It depends on the activity…”, “If they’re well organised, they…”.</li></ul>
      <h4>Materials</h4>
      <ul><li>The questions are read with a synthetic voice. Cambridge doesn’t publish the time for each answer in Part 2.2; 30 seconds is our practice timing.</li></ul>`
  },

  /* ---------------- 11 ---------------- */
  {
    section: 'prac', start: 61, dur: 9, title: 'Part 3: Recommendation',
    body: () => `
      <h1>Part 3: <em>Recommendation</em></h1>
      <div class="grid-2" style="align-items:start">
        ${chat('mia', MIA_MSG, { avatars: { Mia: face('mia') }, title: 'New message from Mia', compact: true })}
        <div class="gyms">${GYMS.map((g, i) => `<div class="gym" style="--c:${g.c};--k:${i}"><span class="gym-e">${g.e}</span><div><b>${g.n}</b><ul>${g.facts.map(f => `<li>${f}</li>`).join('')}</ul></div></div>`).join('')}</div>
      </div>
      <h3>Which gym meets Mia’s needs? Tick or cross.</h3>
      ${tickGrid()}
      ${examTimer('p3', 'Part 3 · Recommendation', [{ t: 'Prepare', s: 40 }, { t: 'Speak', s: 60 }])}
      <div class="grid-2" style="align-items:start">
        <div>${player('P3', { compact: true })}</div>
        <div>${transcript('P3', 'Read the model')}</div>
      </div>`,
    mount: root => { bindTick(root); bindExamTimers(root); },
    notes: `
      <p class="when">1:01–1:10 · 9 min</p>
      <ul>
        <li><b>Read (2 min):</b> show Mia’s message and highlight her four needs. Spin the wheel: three students read one gym each.</li>
        <li><b>Tick or cross (2 min):</b> spin the wheel for each row; the student says “✓” or “✗” and why. Check.</li>
        <li><b>Speak (3 min):</b> two students recommend a gym with the timer. Rule: say why your gym is best AND why the other two aren’t.</li>
        <li><b>Model (2 min):</b> play the model and ask: “How does she reject the other gyms?” (FlexFit is even cheaper, <b>but</b>…).</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Pulse Studio: ✓ all four. FlexFit ✗ classes, ✗ near. Urban Gym ✗ price. Useful phrases: “I’d definitely recommend…”, “It ticks all your boxes”, “…which is perfect because…”.</li></ul>
      <h4>Materials</h4>
      <ul><li>Cambridge doesn’t publish the times for Part 3; 40 s + 1 min is our practice timing.</li></ul>`
  },

  /* ---------------- 12 ---------------- */
  {
    section: 'prac', start: 70, dur: 9, title: 'Part 4: Argument',
    body: () => `
      <h1>Part 4: <em>Argument</em></h1>
      ${screen('Part 4 · Argument', '1 of 1', `<p class="ls-big">“Young people should work for a year before they go to university.”</p><p class="small muted">Consider the arguments for and against, then reach a conclusion and give your reasons.</p>`)}
      <h3>Find the pairs: which argument against answers each argument for?</h3>
      ${match('args', ARG_FOR.map((f, i) => [f, ARG_AGAINST[i]]), { left: '👍 For', right: '👎 Against' })}
      <h3>Which argument is the strongest?</h3>
      <div class="card">${poll('strong', [...ARG_FOR, ...ARG_AGAINST])}</div>
      ${examTimer('p4', 'Part 4 · Argument', [{ t: 'Prepare', s: 40 }, { t: 'Speak', s: 60 }])}
      <div class="grid-2" style="align-items:start">
        <div>${player('P4', { compact: true })}</div>
        <div>${transcript('P4', 'Read the model')}</div>
      </div>`,
    mount: bindExamTimers,
    notes: `
      <p class="when">1:10–1:19 · 9 min</p>
      <ul>
        <li><b>Pairs (2 min):</b> students call out “1 is B!”; click the pairs. Say: “Pairing arguments is how you <i>weigh</i> them: one side answers the other.”</li>
        <li><b>Strongest (1 min):</b> everyone votes with fingers 1–6. Your conclusion should follow the strongest argument.</li>
        <li><b>Speak (4 min):</b> two students, one for and one against, with the timer. Structure: on the one hand… on the other hand… weighing everything up…</li>
        <li><b>Model (2 min):</b> play the model. Ask: “Is the conclusion yes or no?” (“Yes, but not compulsory”: a C1 conclusion is often nuanced).</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Pairs (suggested): mature ↔ some already know what to study; save money ↔ not everyone can find a useful job; practical skills ↔ it delays their degree. Accept other logical pairs if students justify them.</li></ul>
      <h4>Materials</h4>
      <ul><li>Cambridge doesn’t publish the times for Part 4; 40 s + 1 min is our practice timing.</li></ul>`
  },

  /* ---------------- 13 ---------------- */
  {
    section: 'prac', start: 79, dur: 11, title: 'Mock test',
    body: () => `
      <h1>Mock test: <em>the whole exam!</em></h1>
      <p class="lead big"><b>The wheel picks a student for each part.</b> New tasks, real timers. The class listens and ticks the checklist.</p>
      <div class="mock-tabs" role="tablist">${MOCK.map((m, i) => `<button class="mock-tab${i ? '' : ' on'}" data-tab="${m.k}">${m.tab}</button>`).join('')}</div>
      ${MOCK.map((m, i) => `<div class="mock-pane" data-pane="${m.k}"${i ? ' hidden' : ''}>
        ${m.screen}
        ${examTimer('mock-' + m.k, m.tab, m.phases)}
      </div>`).join('')}
      <h3>${ic('list-checks')} Peer checklist: did the speaker…?</h3>
      ${tracker('peer', ['cover every point', 'use the whole time', 'signpost (to begin with, moving on…)', 'give reasons and examples', 'use 2 C1 phrases', 'speak clearly, with good stress'])}`,
    mount: root => {
      bindExamTimers(root);
      $$('.mock-tab', root).forEach(t => t.addEventListener('click', () => {
        stopAudio();
        $$('.mock-tab', root).forEach(x => x.classList.toggle('on', x === t));
        $$('.mock-pane', root).forEach(p => {
          const show = p.dataset.pane === t.dataset.tab;
          if (!show && !p.hidden) $('[data-act=reset]', p).click();
          p.hidden = !show;
        });
      }));
    },
    notes: `
      <p class="when">1:19–1:30 · 11 min · freer practice: the whole test</p>
      <ul>
        <li>Spin the wheel for each part, so everyone speaks at least once. Go through the tabs in order: Warm-up → Part 1 → 2.1 → 2.2 → 3 → 4.</li>
        <li>Part 2.1: play the meeting first (inside the tab), then start the timer.</li>
        <li>After each speaker, the class clicks the checklist items they heard (reset for the next speaker). Give one “star” (something good) and one “wish” (something to improve).</li>
        <li>Remind them: no help, no pausing: like the real test.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Part 2.1 key points: end of June (not September) · River Street, next to the metro · no fixed desks: book through an app · pack by 20 June; laptops collected on the 27th. Part 3: LinguaLive (teacher, weekends, £55).</li></ul>
      <h4>Materials</h4>
      <ul><li>All tasks are on the slide; the warm-up and discussion questions are read aloud by the timer.</li></ul>`
  },

  /* ---------------- 14 ---------------- */
  {
    section: 'wrap', start: 90, dur: 5, title: 'Tips for B2 and C1',
    body: () => `
      <h1>Tips to reach <em>your</em> level</h1>
      <p class="lead big"><b>Star the ONE tip you’ll use in your next practice test.</b> Copy it into the chat.</p>
      <div class="grid-2">
        <div>
          <h3 style="margin-top:0"><span class="tag b2">B2 · 160+</span> Secure your B2</h3>
          <div class="tips">${[
            'Cover EVERY bullet point: missing content costs the most',
            'Use the preparation time to note 3 key words, not sentences',
            'Speak until the timer stops: add an example if you finish early',
            'Use clear signposts: to begin with, moving on to, finally',
            'Extend every answer: Answer → Reason → Example',
            'In Part 2.1, report the four points only: no opinions'
          ].map((t, i) => `<button class="tip" data-tip="b${i}">${ic('star')}${ic('star', 'fill')}<span>${t}</span></button>`).join('')}</div>
        </div>
        <div>
          <h3 style="margin-top:0"><span class="tag c1">C1 · 180+</span> Reach C1</h3>
          <div class="tips">${[
            'Buy time naturally: “That’s an interesting question… let me think”',
            'Use precise phrases: it ticks all the boxes, weighing everything up',
            'Use 2–3 “upgrades”: cleft sentences, conditionals, hedging (I’d say, to some extent)',
            'Give a nuanced conclusion in Part 4: “yes, but…”',
            'Stress the key words and let your voice go down at the end of a point',
            'Practise with a timer every day and listen to your own recordings'
          ].map((t, i) => `<button class="tip" data-tip="c${i}">${ic('star')}${ic('star', 'fill')}<span>${t}</span></button>`).join('')}</div>
        </div>
      </div>`,
    mount: root => {
      const picked = Store.get('tips', {});
      $$('.tip', root).forEach(t => {
        t.classList.toggle('picked', !!picked[t.dataset.tip]);
        t.addEventListener('click', () => {
          picked[t.dataset.tip] = !picked[t.dataset.tip];
          Store.set('tips', picked);
          t.classList.toggle('picked', picked[t.dataset.tip]);
        });
      });
    },
    notes: `
      <p class="when">1:30–1:35 · 5 min</p>
      <ul>
        <li>Chat waterfall: “Copy the ONE tip you will use.” Read them aloud and star them.</li>
        <li>Link to slide 2: “S2, your biggest problem was pausing. Which tip helps you most?”</li>
        <li>Each student says their tip aloud as a promise: “In my next practice test, I’m going to…”.</li>
      </ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 15 ---------------- */
  {
    section: 'wrap', start: 95, dur: 5, title: 'Exit ticket & homework',
    body: () => `
      <h1>Exit ticket & <em>homework</em></h1>
      <div class="grid-2">
        <div class="card" style="display:grid;gap:14px;align-content:start">
          <h4>${ic('target')} Today’s objectives: can you do it? Vote!</h4>
          ${OBJECTIVES.map(([icon, t], i) => `<div class="obj-vote" data-objvote="${i}">
            <p><span class="icon-badge">${ic(icon)}</span><span>${t}</span></p>
            <div class="obj-vote-btns">${VOTES.map(([e, label], k) => `<button data-v="${k}" title="Add a vote"><span>${e}</span><small>${label}</small><b>0</b><i class="obj-vote-bar"></i></button>`).join('')}</div>
          </div>`).join('')}
          <div class="row"><button class="btn ghost" data-act="votes-reset">${ic('arrow-counter-clockwise')} Reset votes</button><span class="small muted">Click a face to add one vote.</span></div>
        </div>
        <div class="card" style="display:grid;gap:12px;align-content:start">
          <h4>${ic('house-line')} Homework: practise on these 2 websites</h4>
          <ul class="check-list">
            <li><label><input type="checkbox" data-hw="a"><span><b>1 · Official Linguaskill sample test (Cambridge English).</b> Do the <i>Speaking</i> sample test. Record yourself on your phone and keep to the timer. Then listen: did you cover every point and use the whole time?<br><a href="https://www.cambridgeenglish.org/exams-and-tests/linguaskill/information-about-the-exam/practice-materials/" target="_blank" rel="noopener">cambridgeenglish.org → Linguaskill → Practice materials</a></span></label></li>
            <li><label><input type="checkbox" data-hw="b"><span><b>2 · Speak & Improve (Cambridge, free).</b> Do at least two speaking practice sessions this week. Read the automatic feedback and your level, then try again.<br><a href="https://speakandimprove.com/" target="_blank" rel="noopener">speakandimprove.com</a></span></label></li>
          </ul>
          <button class="btn" data-act="download">${ic('download-simple')} Download homework sheet</button>
        </div>
      </div>
      <div class="card tint" style="text-align:center;padding:44px 32px">
        <div style="margin-bottom:16px">${faceRow(['kate', 'laura', 'daniel', 'sam', 'alex', 'kenji', 'amira', 'mia'], 72, false)}</div>
        <p style="font-size:clamp(22px,2.6vw,30px);font-weight:800;color:var(--ink);margin-bottom:10px">Thank you for participating in this class!</p>
        <h4 style="justify-content:center;font-size:clamp(24px,3vw,36px);font-weight:900">Weighing everything up, today was a great speaking session. See you next class at SMART ONLINE!</h4>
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
      $('[data-act=download]', root).addEventListener('click', () => downloadText('Linguaskill-Speaking-Homework.txt', HOMEWORK_TEXT));
    },
    notes: `
      <p class="when">1:35–1:40 · 5 min</p>
      <ul>
        <li><b>Vote:</b> for each objective, students send 😟, 🙂 or 🤩 in the chat (or show 1, 2 or 3 fingers). Click the face once for each vote. Ask one 😟 student: “Which part worries you most?”</li>
        <li>Show both websites on screen for 30 seconds (open the links). Send the downloaded homework sheet after class.</li>
      </ul>
      <h4>Materials</h4>
      <ul><li>Homework sheet (download button): both links, the timings, the strategy and the C1 toolkit.</li></ul>`
  }
];

const HOMEWORK_TEXT = `SMART ONLINE · LINGUASKILL SPEAKING (B2–C1) · HOMEWORK

PRACTISE ON THESE 2 WEBSITES

1. Official Linguaskill sample test (Cambridge English)
   https://www.cambridgeenglish.org/exams-and-tests/linguaskill/information-about-the-exam/practice-materials/
   Do the Speaking sample test. Record yourself on your phone and keep to the timer.
   Then listen: did you cover every point and use the whole time?

2. Speak & Improve (Cambridge, free)
   https://speakandimprove.com/
   Do at least two speaking practice sessions this week.
   Read the automatic feedback and your level, then try again.

THE TEST (about 16 minutes, on a computer with headphones and a microphone)
  Warm-up    3 questions about you (not marked)
  Part 1     Presentation: a topic with 3 bullet points (speak 1 minute)
  Part 2.1   Summary: listen to a meeting, summarise 4 key points (speak 40 seconds)
  Part 2.2   Discussion: answer 3 follow-up questions with your opinion
  Part 3     Recommendation: read a message and the options, recommend one
  Part 4     Argument: arguments for and against, reach a conclusion

YOUR STRATEGY
  1 THINK   who are you talking to? what must you cover?
  2 NOTE    3 key words, one per point (no sentences)
  3 SPEAK   signpost every point; Answer -> Reason -> Example
  4 FINISH  use the whole time; add an example or a conclusion

C1 TOOLKIT
  That's an interesting question... let me think.         (buying time)
  I'd like to talk about... / To begin with... / Moving on to...   (signposting)
  Basically, there were four main points. First...       (summary)
  If I were you, I'd go for..., mainly because...        (recommendation)
  It ticks all your boxes.                               (recommendation)
  On the one hand... On the other hand...                (argument)
  Weighing everything up, I'd say...                     (conclusion)
  What I find most appealing about it is...              (cleft sentence)
`;
