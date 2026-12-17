'use strict';

/* No audio in this class. */
const CLIPS = {};

/* ============================================================
   Slides
   section: warm | pres | prac | wrap
   start / dur in minutes from lesson start (100-minute lesson)
   Test facts follow Cambridge's "Linguaskill Writing: advice for the candidate" (2023)
   and the official sample test (cambridgeenglish.org → Linguaskill → practice materials).
   ============================================================ */
const SECTIONS = {
  warm: { name: 'Warm-up', color: '#FB5607', icon: 'fire' },
  pres: { name: 'Presentation', color: '#3A86FF', icon: 'presentation-chart' },
  prac: { name: 'Practice', color: '#8338EC', icon: 'pencil-simple-line' },
  wrap: { name: 'Wrap-up & homework', color: '#FF006E', icon: 'flag-checkered' }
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
const faceRow = (names, size = 84, labels = true) => `<div class="face-row pop" style="--size:${size}px">${names.map((n, k) => `<div class="face" style="--k:${k}">${face(n)}${labels ? CAST[n].label : ''}</div>`).join('')}</div>`;
const resetBtn = (id, label = 'Reset answers') => `<div class="row"><button class="btn ghost" data-reset-choices="${id}">${ic('arrow-counter-clockwise')} ${label}</button></div>`;
const cueRow = (cue, model) => `<div class="prompt"><span class="cue">${cue}</span>${reveal('Model', `<p class="model">${model}</p>`, 'btn ghost')}</div>`;

const OBJECTIVES = [
  ['clipboard-text', 'Understand the format of the Linguaskill Writing test and how it is assessed at B2 and C1.'],
  ['path', 'Apply a step-by-step strategy to read, plan, write and check an email and an essay.'],
  ['trend-up', 'Upgrade your writing from B2 to C1 with better content, organization, register and range.']
];

/* Sample tasks used in practice */
const SAM_EMAIL = [
  { s: 'Sam', t: 'Hi! I’m thinking about doing an online course this summer to improve my skills for work, but I’m not sure. You did one last year, didn’t you? What was it like? Was it worth the money? Any advice? 😅 Sam' }
];
const PART1_TASK = `<b>Write an email to Sam.</b> In your email:
  <ul style="margin:6px 0 6px 18px;padding:0">
    <li>describe the online course you did</li>
    <li>say whether it was worth the money, and why</li>
    <li>give Sam some advice.</li>
  </ul>Write at least 50 words.`;

const PART2_TASK = `<p><b>Some people think that working from home is better for employees than working in an office. Others disagree.</b></p>
  <p style="margin-top:8px">Here are some comments from people on this topic:</p>
  <p style="margin-top:6px">💬 “Working from home saves time and money.”<br>💬 “People who work from home feel lonely and learn less from colleagues.”</p>
  <p style="margin-top:8px">Write an <b>essay</b> for your teacher discussing both views and giving your own opinion. Write at least 180 words.</p>`;

const MODEL_EMAIL = `<p>Hi Sam,</p>
  <p>It was great to hear from you! Last year I did an online course in digital marketing, which was run by a university in Canada. It lasted ten weeks, with live sessions every Thursday evening, short videos and a small project each week.</p>
  <p>Was it worth the money? Definitely. Although it wasn’t cheap, the classes were really practical, so I could put what I learned into practice at work straight away. In fact, if I hadn’t done it, I wouldn’t have gotten my current job!</p>
  <p>My advice? Make sure you choose a course with live sessions, not just videos, because you’ll want someone to answer your questions. It’s also worth checking reviews from former students before you pay.</p>
  <p>Let me know what you decide. Speak soon!<br>Alex</p>`;

/* The model essay. k() marks the language highlighted on slide 13; a(w, n) marks the answer to slide 12 question n. */
const essay = (k, a) => `
  <p><span class="pn">1</span><b>Working from home: progress or problem?</b><br>Since the pandemic, millions of employees have discovered that their jobs can be done from a kitchen table. ${k(a('While', 1))} working from home saves time, it can also make people feel isolated. Some see this change as the greatest improvement in working life for decades, while others believe it is quietly damaging both workers and companies.</p>
  <p><span class="pn">2</span>${k('On the one hand')}, the advantages are hard to ignore. ${k(`Not only ${a('do', 2)} remote workers save`)} money on transport, but they also gain free time. ${k(`The ${a('elimination', 5)} of`)} the daily commute is perhaps the greatest benefit, as it leaves more time for family, exercise and rest. Furthermore, people with caring responsibilities or disabilities can access jobs that would otherwise be out of reach.</p>
  <p><span class="pn">3</span>${k('On the other hand')}, ${k(`it could be argued ${a('that', 4)}`)} teamwork suffers when colleagues never meet. ${k(`What many managers fear ${a('is', 3)}`)} that productivity will fall, yet the real risk may be that people learn less: junior staff, in particular, pick up a great deal simply by watching experienced colleagues. Loneliness is another genuine concern, especially for those who live alone.</p>
  <p><span class="pn">4</span>${k(a('On balance', 6))}, a hybrid model seems to offer the best of both worlds. ${k(`Having worked from home for two years, ${a('I have learned', 7)}`)} that discipline is essential, but so is contact with colleagues. ${k('I therefore believe')} that a model ${k('in which')} employees spend two or three days a week in the office is the best solution. Companies should ensure that remote workers ${k(a('are given', 8))} regular opportunities to meet, or the benefits may come at too high a price.</p>`;
const MODEL_ESSAY = essay(hl, w => w);
/* Slide 14: paragraphs 1–3 of the essay (no highlights), so students can guide themselves when they write paragraph 4. */
const ESSAY_START = essay(w => w, w => w).split('</p>').slice(0, 3).join('</p>') + '</p>';
const CONC_CHECK = ['a conclusion linker (On balance…)', 'a clear opinion', 'one reason for the opinion', 'reference to both views', 'one C1 upgrade', 'neutral essay style (no “guys”, no “!!!”)', 'correct spelling & capitals', 'no new ideas'];
const ANSWER_ESSAY = essay(w => w, (w, n) => `<span class="mk mk-key ans-mark"><sup>${n}</sup>${w}</span>`);

/* Linking words chart for slide 14: [category, linkers, example about working from home]. */
const LINKERS = [
  ['Listing &amp; order', 'firstly · secondly · thirdly · fourthly · lastly · last but not least · finally', '<b>Firstly</b>, remote workers save money on transport.'],
  ['Adding information', 'in addition · additionally · furthermore · moreover · also · not only… but also · as well as', '<b>Not only</b> do they save time, <b>but</b> they <b>also</b> have more energy.'],
  ['Giving examples', 'for example · one clear example is · for instance · such as · namely · to illustrate · in other words', 'Some jobs, <b>such as</b> design or programming, are easy to do from home.'],
  ['Results &amp; consequences', 'as a result · consequently · therefore · thus · hence · so · for this reason', 'There is no commute. <b>As a result</b>, people have more time for their families.'],
  ['Highlighting &amp; stressing', 'particularly · in particular · specifically · especially · obviously · of course · clearly', 'Loneliness is a problem, <b>especially</b> for people who live alone.'],
  ['Concessions &amp; contrasts', 'admittedly · however · nevertheless · even though · although · despite · in spite of · still · on the other hand · by contrast · in comparison · alternatively · another option could be', '<b>Although</b> working from home is convenient, new employees learn less.'],
  ['Reasons &amp; causes', 'because · owing to · due to · since · as', 'Many people feel isolated <b>due to</b> the lack of contact with colleagues.'],
  ['Giving your opinion', 'in my opinion · I think · I believe · I admit · in my view · I concur · I agree · I disagree · I cannot accept', '<b>In my view</b>, a hybrid model is the best solution.'],
  ['Concluding linkers', 'in conclusion · to conclude · to sum up · to reiterate', '<b>To sum up</b>, working from home has clear benefits, but it also has real costs.']
];

/* Slide 13: the features students look for in the model essay. */
const ESS_FEATURES = ['a contrast linker', 'inversion', 'a cleft sentence', 'nominalization', 'hedging (it could be argued)', 'a clear opinion', 'a passive', 'a relative clause'];

/* One-screen essay: a full-screen overlay with the whole essay shrunk until it fits, next to the 8 features to find.
   Esc or Close returns to the slide. The ticks and the highlighted words stay in step with the slide. */
(() => {
  const css = `.ew-wall { position: fixed; inset: 0; z-index: 9999; background: #fff; display: grid; grid-template-rows: auto minmax(0, 1fr); font-family: inherit; }
.ew-top { display: flex; align-items: center; gap: 12px; padding: 10px 18px; background: var(--brand, #6B2FD9); color: #fff; }
.ew-top b { font-size: 20px; margin-right: auto; }
.ew-top [hidden] { display: none !important; }
.ew-timer { display: inline-flex; align-items: center; gap: 10px; background: #fff; color: var(--brand, #6B2FD9); border-radius: 14px; padding: 4px 8px 4px 16px; font-weight: 800; }
.ew-timer .ew-time { font-size: 30px; font-variant-numeric: tabular-nums; min-width: 2.6em; text-align: center; }
.ew-timer.low { background: #FFB703; color: #3A2B00; animation: ewpulse 1s infinite; }
.ew-timer.done { background: #E5484D; color: #fff; }
@keyframes ewpulse { 50% { transform: scale(1.06); } }
.ew-body { display: grid; grid-template-columns: minmax(0, 1fr) 270px; gap: 16px; padding: 14px 18px; min-height: 0; }
.ew-essay { border: 2px solid var(--line-strong, #ccc); border-radius: 16px; padding: 14px 20px; overflow: hidden; min-height: 0; background: #fff; }
.ew-essay.passage { font-size: 16px; line-height: 1.5; gap: 0.6em; }
.ew-essay.passage p { margin: 0; }
.ew-essay .pn { width: 1.5em; height: 1.5em; font-size: .8em; }
.ew-feats { display: grid; gap: 8px; align-content: start; overflow: hidden; }
.ew-feats h4 { margin: 0 0 2px; }
.ew-feats button { text-align: left; border: 2px solid var(--line-strong, #ccc); background: #fff; border-radius: 12px; padding: 7px 10px; font: inherit; font-weight: 700; font-size: 15px; cursor: pointer; display: flex; gap: 8px; align-items: center; }
.ew-feats button::before { content: ''; width: 18px; height: 18px; border-radius: 50%; border: 2px solid var(--accent, #6B2FD9); flex: none; }
.ew-feats button.on { background: var(--accent-soft, #EBDDFF); }
.ew-feats button.on::before { background: var(--accent, #6B2FD9); }
@media (max-width: 900px) { .ew-body { grid-template-columns: 1fr; } }`;
  const st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);
})();
function openEssayScreen(btn) {
  const root = btn.closest('#stage') || document;
  const conc = btn.dataset.ewMode === 'conclusion'; // slide 14: paragraphs 1–3 + a 4-minute timer
  const srcEssay = conc ? null : $('[data-essay]', root), srcTrk = $$('.trk', root);
  const wall = document.createElement('div');
  wall.className = 'ew-wall';
  wall.innerHTML = `<div class="ew-top"><b>${conc ? 'The essay so far: write your conclusion' : 'The model essay: find the 8 features'}</b><span class="ew-timer">${ic('timer')} <span class="ew-time">${conc ? '4:00' : '2:00'}</span><button class="btn" data-ew-go>${ic('play')} Start</button><button class="btn ghost" data-ew-rst title="Reset the timer">${ic('arrow-counter-clockwise')}</button></span><button class="btn line" data-ew-marks${conc ? ' hidden' : ''}>${ic('highlighter')} <span></span></button><button class="btn ghost" data-ew-close>${ic('x')} Close</button></div>
    <div class="ew-body"><div class="card passage ew-essay">${conc ? ESSAY_START : srcEssay.innerHTML}</div><div class="ew-feats"><h4>${conc ? ic('list-checks') + ' Your conclusion has…' : ic('magnifying-glass') + ' Find it!'}</h4>${(conc ? CONC_CHECK : ESS_FEATURES).map((f, i) => `<button data-i="${i}">${f}</button>`).join('')}</div></div>`;
  document.body.appendChild(wall);
  const essay = $('.ew-essay', wall), mb = $('[data-ew-marks]', wall);
  if (srcEssay && srcEssay.classList.contains('hide-marks')) essay.classList.add('hide-marks');
  const label = () => { $('span', mb).textContent = essay.classList.contains('hide-marks') ? 'Show highlighted words' : 'Hide highlighted words'; };
  label();
  mb.addEventListener('click', () => { essay.classList.toggle('hide-marks'); label(); });
  const feats = $$('.ew-feats button', wall);
  const sync = () => feats.forEach((b, i) => b.classList.toggle('on', srcTrk[i] && srcTrk[i].classList.contains('on')));
  feats.forEach((b, i) => b.addEventListener('click', () => { if (srcTrk[i]) srcTrk[i].click(); sync(); }));
  sync();
  const fit = () => {
    let fs = 28; essay.style.fontSize = fs + 'px';
    while (essay.scrollHeight > essay.clientHeight + 2 && fs > 8) { fs -= 0.5; essay.style.fontSize = fs + 'px'; }
  };
  fit();
  const onResize = () => fit();
  window.addEventListener('resize', onResize);
  /* 2-minute timer: students look for the 8 features before time is up */
  const tm = $('.ew-timer', wall), tt = $('.ew-time', wall), go = $('[data-ew-go]', wall);
  const TOTAL = conc ? 240 : 120; let left = TOTAL, iv = null;
  const draw = () => { tt.textContent = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`; tm.classList.toggle('low', left > 0 && left <= 20); tm.classList.toggle('done', left === 0); };
  const stopT = () => { clearInterval(iv); iv = null; go.innerHTML = `${ic('play')} ${left === TOTAL || left === 0 ? 'Start' : 'Resume'}`; };
  go.addEventListener('click', () => {
    if (iv) { stopT(); return; }
    if (left === 0) left = TOTAL;
    go.innerHTML = `${ic('pause')} Pause`; draw();
    iv = setInterval(() => { left--; draw(); if (left <= 0) { stopT(); if (typeof chime === 'function') chime(); } }, 1000);
  });
  $('[data-ew-rst]', wall).addEventListener('click', () => { clearInterval(iv); iv = null; left = TOTAL; draw(); stopT(); });
  const esc = e => { if (e.key === 'Escape') { e.stopPropagation(); close(); } };
  function close() { clearInterval(iv); wall.remove(); document.removeEventListener('keydown', esc, true); window.removeEventListener('resize', onResize); }
  document.addEventListener('keydown', esc, true);
  $('[data-ew-close]', wall).addEventListener('click', close);
}
document.addEventListener('click', e => { const b = e.target.closest('[data-essay-screen]'); if (b) openEssayScreen(b); });

/* Short writing activities (slides 9–14): the task, tips and starters, a timer, and a model to compare with.
   Students write in the chat and send together on 3-2-1. `stack` = one column (for narrow places). */
(() => {
  const css = `.wr-card { border: 3px solid var(--accent, #6B2FD9); background: #fff; display: grid; gap: 10px; align-content: start; }
.wr-top { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
.wr-badge { display: inline-flex; align-items: center; gap: 6px; background: var(--accent, #6B2FD9); color: #fff; border-radius: 999px; padding: 3px 14px; font-weight: 800; font-size: 15px; }
.wr-min { font-weight: 800; color: var(--muted, #555); }
.wr-title { margin: 0; font-size: 22px; }
.wr-task { font-size: 21px; line-height: 1.5; font-weight: 600; color: var(--ink, #111); }
.wr-sent { background: #F6F1FF; border: 2px dashed var(--accent, #6B2FD9); border-radius: 14px; padding: 8px 14px; font-size: 22px; font-weight: 800; color: var(--ink, #111); }
.wr-tips { margin: 0; padding-left: 22px; display: grid; gap: 4px; font-size: 17px; line-height: 1.45; }
.wr-start { margin: 0; display: flex; flex-wrap: wrap; gap: 6px; align-items: center; font-size: 16px; }
.wr-start span { background: #EBDDFF; border-radius: 10px; padding: 2px 10px; font-weight: 700; }
.wr-model { font-size: 18px; line-height: 1.55; }
.wr-model p { margin: 0 0 8px; }
.wr-side { display: grid; gap: 12px; align-content: start; }`;
  const st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);
})();
const writeCard = ({ label = 'Write it', secs, title, task, sentence = '', tips = [], starters = [], modelLabel = 'Compare with a model', model = '', stack = false, sub = 'Don’t send yet. When the timer ends: 3-2-1-send!' }) => {
  const card = `<div class="card wr-card">
    <div class="wr-top"><span class="wr-badge">${ic('pencil-simple-line')} ${label}</span><span class="wr-min">${secs >= 60 ? (secs / 60) + ' min' : secs + ' s'}</span></div>
    <h4 class="wr-title">${title}</h4>
    <div class="wr-task">${task}</div>
    ${sentence ? `<div class="wr-sent">${sentence}</div>` : ''}
    ${tips.length ? `<ul class="wr-tips">${tips.map(t => `<li>${t}</li>`).join('')}</ul>` : ''}
    ${starters.length ? `<p class="wr-start"><b>Starters:</b> ${starters.map(x => `<span>${x}</span>`).join('')}</p>` : ''}
  </div>`;
  const side = `${timerDemo(secs, 'Write in the chat', sub)}${model ? reveal(modelLabel, `<div class="card tint wr-model">${model}</div>`, 'btn ghost') : ''}`;
  return stack ? `<div style="display:grid;gap:12px">${card}${side}</div>` : `<div class="split">${card}<div class="wr-side">${side}</div></div>`;
};
const EMAIL_OPENING = MODEL_EMAIL.split('</p>').slice(0, 2).join('</p>') + '</p>';

const SLIDES = [
  /* ---------------- 1 ---------------- */
  {
    section: 'warm', start: 0, dur: 3, title: 'Welcome to SMART ONLINE',
    body: () => `
      <div class="so-hero">
        <img class="so-hero-logo" src="../shared/img/smart-online-logo.png" alt="SMART ONLINE">
        <h1>Welcome to SMART ONLINE!</h1>
        <div class="so-class"><span>Linguaskill Writing</span><span class="topic">B2–C1 · 100 minutes</span></div>
        <div style="margin-top:18px">${faceRow(['kate', 'laura', 'kenji', 'amira', 'daniel', 'mia'], 78, false)}</div>
      </div>
      <h3 style="margin:6px 0 0">${ic('target')} Today’s objectives</h3>
      <div class="grid-3">
        ${OBJECTIVES.map(([icon, t], i) => `<div class="card center"><div class="icon-badge" style="margin:0 auto 14px">${ic(icon)}</div><h4>${i + 1}</h4><p style="color:var(--ink);font-weight:700;font-size:18px">${t}</p></div>`).join('')}
      </div>
      <div class="grid-2">
        <button class="routine" data-tool="waterfall"><div class="icon-badge">${ic('chats-circle')}</div><h4>Chat waterfall</h4><p class="muted">Type your answer. Wait. Everyone sends together on 3-2-1.</p><span class="try">Try it ${ic('arrow-right')}</span></button>
        <div class="routine"><div class="icon-badge">${ic('shuffle')}</div><h4>Who’s next?</h4><p class="muted">The wheel picks who speaks, so everyone is ready all the time.</p></div>
      </div>`,
    mount: root => {
      $$('[data-tool]', root).forEach(b => b.addEventListener('click', () => runFlash(b.dataset.tool)));
    },
    notes: `
      <p class="when">0:00–0:03 · 3 min</p>
      <ul>
        <li>Welcome the 5 students to SMART ONLINE. Add their names to the wheel in the top bar.</li>
        <li>Rehearse the chat waterfall: “Type your target level, B2 or C1… don’t send… 3-2-1!” (<kbd>W</kbd>).</li>
        <li>Three students read one objective each (<kbd>E</kbd>). Say: “Today you will write a lot, but always together: everyone writes at the same time, and we improve the texts as a group.”</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Target levels in the chat. Note who wants B2 and who wants C1; you will use this on slides 5 and 15.</li></ul>
      <h4>Materials</h4>
      <ul><li>None. Students need the video call, the chat, and pen and paper for planning.</li></ul>`
  },

  /* ---------------- 2 ---------------- */
  {
    section: 'warm', start: 3, dur: 5, title: 'What kind of writer are you?',
    body: () => `
      <h1>What kind of <em>writer</em> are you?</h1>
      <div class="so-tip" style="justify-content:center">
        <span class="so-av pic">${face('kate')}</span>
        <span class="so-say">Be honest! There are no wrong answers here.</span>
      </div>
      <div class="grid-2" style="align-items:start">
        <div class="card">
          <h4>${ic('chart-bar')} When I write in English, my biggest problem is…</h4>
          ${poll('problem', ['finding ideas', 'organizing my ideas', 'grammar mistakes', 'vocabulary', 'time'])}
        </div>
        <div class="card">
          <h4>${ic('sparkle')} One word: what makes a piece of writing “great”?</h4>
          ${chips('great', 'e.g. clear, organized, natural…')}
        </div>
      </div>`,
    notes: `
      <p class="when">0:03–0:08 · 5 min</p>
      <ul>
        <li><b>Poll:</b> everyone shows 1–5 fingers at the same time; click + for each vote. Ask the two most common groups: “Why?”</li>
        <li><b>One word:</b> chat waterfall. Add all 5 words to the wall. Group them aloud: “clear / organized” = organization; “interesting” = content; “correct / rich” = language.</li>
        <li>Say: “Keep these words. On slide 6, you’ll see the examiners use almost the same ideas.”</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Time and organization are the most common problems at B2. Words: clear, organized, interesting, correct, formal, natural.</li></ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 3 ---------------- */
  {
    section: 'warm', start: 8, dur: 6, title: 'Answer Sam, then compare',
    body: () => `
      <h1>Your turn: <em>answer Sam!</em></h1>
      <div class="so-tip" style="justify-content:center">
        <span class="so-av pic">${face('sam')}</span>
        <span class="so-say" style="font-size:clamp(20px,2vw,26px)">“What did you do last weekend? Would you recommend it?”</span>
      </div>
      <p class="lead big"><b>Write a short answer to Sam in the chat (3–4 sentences).</b> Don’t send it yet!</p>
      ${timerDemo(120, '2 minutes: write', 'Everyone writes at the same time. Send on 3-2-1.')}
      <div class="so-cover" data-cover>
        <button class="so-cover-front" data-act="uncover">
          <span class="so-cover-icon">${ic('eye-slash', 'fill')}</span>
          <b>Which answer is better?</b>
          <span>Click to see Laura’s and Daniel’s answers</span>
        </button>
        <div class="so-cover-body" hidden>
          <h3 style="margin-top:0">Which answer is <em>better?</em> Compare them with yours.</h3>
        <div class="grid-2" style="align-items:start">
          <div class="card">
            <div class="so-tip"><span class="so-av pic">${face('laura')}</span><span class="so-say">Answer A · Laura</span></div>
            <p style="margin-top:12px;color:var(--ink)">Hi. Last weekend I go to a new restaurant. It was good. The food was good and the waiter was good. I recommend it. Bye.</p>
          </div>
          <div class="card">
            <div class="so-tip"><span class="so-av pic">${face('daniel')}</span><span class="so-say">Answer B · Daniel</span></div>
            <p style="margin-top:12px;color:var(--ink)">Hi Sam! Last weekend I finally tried the new Thai restaurant near the station, and I loved it. The green curry was amazing, although it was a bit spicy for me! The staff were really friendly, too. I’d definitely recommend it, but book a table first because it gets busy on Saturdays. Talk soon!</p>
          </div>
        </div>
        <h3>Why is B better? True or false?</h3>
        ${choices('better', [
          { t: 'B gives more <b>details, reasons and examples</b>.', a: 'A', fb: 'True → <b>Content</b>: develop every point.' },
          { t: 'B is better because it is <b>longer</b>, that’s all.', a: 'B', fb: 'False: length helps only when you add useful detail.' },
          { t: 'B <b>links</b> ideas: <i>and, although, but, because</i>.', a: 'A', fb: 'True → <b>Organization</b>.' },
          { t: 'B uses a <b>wider range</b> of words: <i>finally tried, amazing, a bit spicy</i>.', a: 'A', fb: 'True → <b>Language</b>.' },
          { t: 'B sounds like a friend writing to a friend.', a: 'A', fb: 'True → <b>Communicative achievement</b>: right tone for the reader.' },
          { t: 'A has no grammar mistakes.', a: 'B', fb: 'False: “I <b>go</b>” → I <b>went</b>.' }
        ])}
        ${resetBtn('better')}
          <div class="row"><button class="btn ghost" data-act="recover">${ic('eye-slash')} Cover again</button></div>
        </div>
      </div>`,
    mount: root => {
      const box = $('[data-cover]', root);
      const front = $('.so-cover-front', box), body = $('.so-cover-body', box);
      $('[data-act=uncover]', box).addEventListener('click', () => { front.hidden = true; body.hidden = false; });
      $('[data-act=recover]', box).addEventListener('click', () => { front.hidden = false; body.hidden = true; });
    },
    notes: `
      <p class="when">0:08–0:14 · 6 min · inductive: students write first, then discover the criteria</p>
      <ul>
        <li><b>Write (2 min):</b> read Sam’s question aloud. Start the timer; everyone writes 3–4 sentences in the chat <b>without sending</b>.</li>
        <li>At the chime: 3-2-1-send (<kbd>W</kbd>). Read 2 answers aloud with enthusiasm.</li>
        <li><b>Uncover:</b> click the cover. Two students read A and B aloud (<kbd>E</kbd>). <b>Vote:</b> everyone types A or B, 3-2-1-send.</li>
        <li><b>True/false:</b> thumbs up or down, all at the same time; click each one. After each “true”, ask: “What would you call this? Ideas? Organization?”</li>
        <li><b>Compare:</b> “Is your answer more like A or like B? What ONE thing would you add?” Two students answer.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Student answers: “I went to the cinema. It was great, I recommend it.” Most are closer to A: perfect for the comparison. Everyone votes B. Possible doubt: “Is long always better?” → No: detail, not length.</li></ul>
      <h4>Materials</h4>
      <ul><li>The chat. The cover hides the two model answers until everyone has written.</li></ul>`
  },

  /* ---------------- 4 ---------------- */
  {
    section: 'pres', start: 14, dur: 6, title: 'Linguaskill Writing at a glance',
    body: () => `
      <h1>Linguaskill Writing <em>at a glance</em></h1>
      <div class="grid-2" style="align-items:start">
        <div class="card">
          <div class="icon-badge">${ic('envelope-simple')}</div>
          <h4>Part 1 · Email · about 15 minutes</h4>
          <p>Read a short message and reply. Answer <b>every bullet point</b> with details, reasons or examples. Choose the right style for the reader (friend? manager?).</p>
          <button class="zoom-img" data-zoom title="Click to enlarge"><img src="assets/img/writing-part1.png" alt="The real Linguaskill Writing Part 1 screen: the task on the left, the answer box with Cut, Copy, Paste and a word count on the right, and the timer at the top"><span>${ic('magnifying-glass-plus')} Click to enlarge</span></button>
        </div>
        <div class="card">
          <div class="icon-badge">${ic('article')}</div>
          <h4>Part 2 · Essay · about 40 minutes</h4>
          <p>Discuss a topic. The task gives you some <b>views</b>: discuss them, add your own ideas, and give and support <b>your opinion</b>.</p>
          <button class="zoom-img" data-zoom title="Click to enlarge"><img src="assets/img/writing-part2.png" alt="The real Linguaskill Writing Part 2 screen: a statement to agree or disagree with, three views to consider, and the answer box with Cut, Copy, Paste and a word count"><span>${ic('magnifying-glass-plus')} Click to enlarge</span></button>
        </div>
      </div>
      <div class="grid-3">
        <div class="card center"><h4>${ic('desktop')} Online</h4><p>You type on a computer. There’s a <b>timer</b> and a <b>word count</b>.</p></div>
        <div class="card center"><h4>${ic('text-aa')} No spellcheck</h4><p>Check spelling, capitals, full stops and spaces yourself.</p></div>
        <div class="card center"><h4>${ic('arrows-left-right')} Free to move</h4><p>Move between parts and change your answers. No maximum word count.</p></div>
      </div>
      <h3>True or false?</h3>
      ${choices('glance', [
        { t: 'There is a maximum number of words.', a: 'B', fb: 'False: no maximum. Write as much as you can, well.' },
        { t: 'The test has a spellcheck.', a: 'B', fb: 'False: check your typing!' },
        { t: 'You can go back to Part 1 after you start Part 2.', a: 'A', fb: 'True.' },
        { t: 'You need an email address and a subject line in Part 1.', a: 'B', fb: 'False: just start with “Dear… / Hi…”.' },
        { t: 'In Part 2 you must give your own opinion.', a: 'A', fb: 'True: and support it with your own ideas.' },
        { t: 'Spend the same time on both parts.', a: 'B', fb: 'False: about 15 minutes on Part 1 and 40 on Part 2.' }
      ])}
      ${resetBtn('glance')}`,
    mount: root => {
      // Open the screenshot full screen (on <body>, outside the animated slide); click again to close.
      $$('[data-zoom]', root).forEach(b => b.addEventListener('click', () => {
        const box = document.createElement('div');
        box.className = 'zoom-overlay';
        box.innerHTML = `<img src="${$('img', b).src}" alt="${esc($('img', b).alt)}">`;
        box.addEventListener('click', () => box.remove());
        document.body.appendChild(box);
      }));
    },
    notes: `
      <p class="when">0:14–0:20 · 6 min</p>
      <ul>
        <li>Two students read the Part 1 and Part 2 cards. Ask: “Which part is more important for your score?” Elicit: Part 2 is longer, but both count; never leave a part empty.</li>
        <li><b>True/false:</b> chat waterfall T or F for each one, then click.</li>
        <li>Practical tip: in the real test, ask for pen and paper to plan. Use the copy/paste buttons to move sentences.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>F, F, T, F, T, F. Common surprise: no maximum word count, and no spellcheck.</li></ul>
      <h4>If…</h4>
      <ul><li>“How many words exactly?” → Each task tells you the minimum (the real Part 1 screen on this slide says “at least 50 words”). Always check the task, then write more, with useful detail.</li></ul>
      <h4>Materials</h4>
      <ul><li>The real Part 1 and Part 2 screens (on the slide; click to enlarge). In Part 2, show the statement, the three views and “You can also include any other ideas”.</li><li>Part 1: Point out: the timer at the top (the whole test starts at 55 minutes), the advice “about 15 minutes”, the Cut / Copy / Paste buttons and the word count.</li></ul>`
  },

  /* ---------------- 5 ---------------- */
  {
    section: 'pres', start: 20, dur: 5, title: 'Scores: B2 vs C1',
    body: () => `
      <h1>Your score: <em>160</em> opens B2, <em>180</em> opens C1</h1>
      <div class="card scale">
        <div class="scale-bar" style="grid-template-columns:1fr 1fr 1fr">
          <div class="b1">B1<small>140–159</small></div>
          <div class="b2">B2<small>160–179</small></div>
          <div class="c1">C1 or above<small>180+</small></div>
        </div>
        <input type="range" min="140" max="200" value="170" aria-label="Score">
        <div class="scale-readout">Score <b data-out>170</b> → <span data-lvl>B2</span></div>
      </div>
      <div class="table-wrap"><table>
        <tr><th></th><th>B2 writer</th><th>C1 writer</th></tr>
        <tr><td><b>Ideas</b></td><td>Covers all points with relevant details</td><td>Develops all points fully, with precise examples</td></tr>
        <tr><td><b>Style</b></td><td>Mostly the right tone for the reader</td><td>The right tone all the way, used to persuade and engage</td></tr>
        <tr><td><b>Organization</b></td><td>Clear paragraphs and common linkers (however, because)</td><td>Flexible linking (while, not only… but also, which)</td></tr>
        <tr><td><b>Language</b></td><td>Some less common words; simple and complex sentences; errors don’t block meaning</td><td>Precise vocabulary; a wide range of structures; very few errors</td></tr>
      </table></div>
      <h3>Game: B2 or C1?</h3>
      ${choices('lvl', [
        { t: '“However, there are some problems with working from home.”', a: 'A', fb: 'B2: clear, correct, common linker.' },
        { t: '“Not only do remote workers save money, but they also gain time.”', a: 'B', fb: 'C1: inversion.' },
        { t: '“I think it is good because people have more free time.”', a: 'A', fb: 'B2: clear opinion and reason, simple language.' },
        { t: '“What many managers fear is that staff will learn less.”', a: 'B', fb: 'C1: cleft sentence for emphasis.' },
        { t: '“The elimination of the daily commute is the biggest benefit.”', a: 'B', fb: 'C1: nominalization (eliminate → elimination).' }
      ], ['B2', 'C1'])}
      ${resetBtn('lvl')}`,
    mount: root => {
      const range = $('input[type=range]', root);
      const out = $('[data-out]', root), lvl = $('[data-lvl]', root);
      const bands = $$('.scale-bar div', root);
      const draw = () => {
        const v = +range.value;
        const i = v >= 180 ? 2 : v >= 160 ? 1 : 0;
        out.textContent = v >= 200 ? '200+' : v;
        lvl.textContent = ['B1', 'B2', 'C1 or above'][i];
        bands.forEach((b, k) => b.classList.toggle('dim', k !== i));
      };
      range.addEventListener('input', draw);
      draw();
    },
    notes: `
      <p class="when">0:20–0:25 · 5 min</p>
      <ul>
        <li>Drag the slider: “What’s your target score?” Each student calls out a number.</li>
        <li>Round-robin through the table: S1 reads row 1, S2 row 2… Ask: “What’s the difference in one word?” (relevant vs precise, common vs flexible…).</li>
        <li><b>Game:</b> waterfall B2 or C1, then click. Say: “By the end of today, you’ll write sentences like the C1 ones.”</li>
      </ul>
      <h4>If…</h4>
      <ul><li>“Is there a pass mark?” → No pass or fail. 160 is the door to B2, 180 the door to C1.</li></ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 6 ---------------- */
  {
    section: 'pres', start: 25, dur: 7, title: 'How your writing is assessed',
    body: () => `
      <h1>Four questions the <em>marker</em> asks</h1>
      <div class="grid-2" style="align-items:start">
        <div class="card"><div class="icon-badge">${ic('list-checks')}</div><h4>1 · Content</h4><p>Did you answer <b>everything</b> in the task? Is all of it relevant? Is the reader fully informed?</p></div>
        <div class="card"><div class="icon-badge">${ic('users')}</div><h4>2 · Communicative achievement</h4><p>Is the <b>style</b> right for this reader and this type of text? Does it hold the reader’s attention?</p></div>
        <div class="card"><div class="icon-badge">${ic('tree-structure')}</div><h4>3 · Organization</h4><p>Is it <b>logical and easy to follow</b>? Paragraphs? Linking words and referencing?</p></div>
        <div class="card"><div class="icon-badge">${ic('text-aa')}</div><h4>4 · Language</h4><p>How <b>wide and accurate</b> are your vocabulary and grammar?</p></div>
      </div>
      <h3>Which criterion is the comment about?</h3>
      ${choices('crit', [
        { t: '“You forgot the third bullet point.”', a: 'A', fb: '<b>Content</b>: cover every point.' },
        { t: '“This is too informal for an email to your manager.”', a: 'B', fb: '<b>Communicative achievement</b>: style for the reader.' },
        { t: '“It’s one long paragraph, and the ideas jump around.”', a: 'C', fb: '<b>Organization</b>.' },
        { t: '“Good range: ‘a hybrid model offers the best of both worlds’.”', a: 'D', fb: '<b>Language</b>: range of vocabulary.' },
        { t: '“You only described one view; where is the other one?”', a: 'A', fb: '<b>Content</b>: the essay asks for both views.' },
        { t: '“You repeat ‘and then’ eight times.”', a: 'C', fb: '<b>Organization</b>: vary your cohesive devices.' }
      ], ['Content', 'Communicative', 'Organization', 'Language'])}
      ${resetBtn('crit')}
      ${reveal('Show what we discovered', `<div class="card tint discovery">
        <h4>${ic('lightbulb')} What we discovered</h4>
        <div class="table-wrap"><table>
          <tr><th></th><th>B2</th><th>C1</th></tr>
          <tr><td><b>Content</b></td><td colspan="2">Same at both levels: everything relevant, every point covered, the reader fully informed.</td></tr>
          <tr><td><b>Communicative</b></td><td>Holds the reader’s attention; straightforward and complex ideas</td><td>Holds attention <b>effectively</b>; complex ideas communicated well</td></tr>
          <tr><td><b>Organization</b></td><td>Well organized; a variety of linking to good effect</td><td>Linking used with <b>flexibility</b></td></tr>
          <tr><td><b>Language</b></td><td>Range, with control; errors don’t block meaning</td><td><b>Precise</b> range; full control; errors only with rare language</td></tr>
        </table></div>
      </div>`)}`,
    notes: `
      <p class="when">0:25–0:32 · 7 min · inductive: link to slide 3</p>
      <ul>
        <li>Before reading the cards, ask: “Remember Answer B on slide 3? Why was it better?” Map the students’ answers onto the four cards.</li>
        <li>Four students read one card each (<kbd>E</kbd>). The fifth student summarizes: “So the marker asks…”.</li>
        <li><b>Which criterion?</b> Students show fingers 1–4 at the same time, then click.</li>
        <li>Reveal the table. Ask: “Content is the same at B2 and C1. So where do you get C1 points?” (communicative, organization, language).</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>1, 2, 3, 4, 1, 3. Doubt between Content and Communicative: Content = WHAT you say; Communicative = HOW you say it for this reader.</li></ul>
      <h4>Materials</h4>
      <ul><li>The table is adapted from the Cambridge English writing assessment scales. Linguaskill’s marking (examiners and an automarker trained on examiner marks) looks at these same areas.</li></ul>`
  },

  /* ---------------- 7 ---------------- */
  {
    section: 'pres', start: 32, dur: 4, title: 'Skills the test checks',
    body: () => `
      <h1>Skills the test <em>checks</em></h1>
      <p class="lead big"><b>Which part tests each skill?</b> Some skills are in both.</p>
      ${choices('skills', [
        { t: 'Respond to every point in a message', a: 'A', fb: 'Part 1: the bullet points.' },
        { t: 'Advise, suggest, invite, apologize, recommend', a: 'A', fb: 'Part 1: functions in emails.' },
        { t: 'Present and compare different views', a: 'B', fb: 'Part 2: the views in the task.' },
        { t: 'Give and support your opinion with reasons and examples', a: 'B', fb: 'Part 2.' },
        { t: 'Choose the right style for the reader', a: 'C', fb: 'Both: friend vs manager, essay vs email.' },
        { t: 'Organise ideas into paragraphs and link them', a: 'C', fb: 'Both.' },
        { t: 'Use a range of vocabulary and grammar accurately', a: 'C', fb: 'Both.' },
        { t: 'Manage time and check your text', a: 'C', fb: 'Both.' }
      ], ['Part 1', 'Part 2', 'Both'])}
      ${resetBtn('skills')}`,
    notes: `
      <p class="when">0:32–0:36 · 4 min</p>
      <ul>
        <li>Fast round: say each skill; students show 1 (Part 1), 2 (Part 2) or 3 (Both) fingers together. Click.</li>
        <li><b>Self-check:</b> waterfall: “Type the skill you feel weakest in.” Note the answers; recall them on slide 15 (tips).</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>1, 1, 2, 2, B, B, B, B. Most students choose “organize” or “range” as their weakest skill.</li></ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 8 ---------------- */
  {
    section: 'pres', start: 36, dur: 7, title: 'Strategy: Read · Plan · Write · Check',
    body: () => `
      <h1>Your strategy: <em>Read · Plan · Write · Check</em></h1>
      <div class="grid-2" style="align-items:start">
        <div class="card">
          <h4>${ic('path')} Step by step</h4>
          ${steps([
            ['1 · Read', 'Underline WHO you write to, WHY, the TEXT type and EVERY point you must cover.'],
            ['2 · Plan', 'One paragraph per point. Note 1–2 details, reasons or examples for each. Decide formal or informal.'],
            ['3 · Write', 'Open, cover the points in order, link ideas, close. Use 2–3 “upgrades” (see slides 10 and 12).'],
            ['4 · Check', 'Every point covered? Right style? Spelling, capitals, full stops? The minimum word count?']
          ])}
        </div>
        <div class="card">
          <h4>${ic('timer')} Your time budget</h4>
          <div class="table-wrap"><table>
            <tr><th></th><th>Part 1 · 15 min</th><th>Part 2 · 40 min</th></tr>
            <tr><td>Read</td><td>1 min</td><td>2 min</td></tr>
            <tr><td>Plan</td><td>2 min</td><td>6 min</td></tr>
            <tr><td>Write</td><td>10 min</td><td>27 min</td></tr>
            <tr><td>Check</td><td>2 min</td><td>5 min</td></tr>
          </table></div>
        </div>
      </div>
      <h3>Register detective: formal or informal?</h3>
      ${choices('register', [
        { t: 'Dear Mr. Patel,', a: 'A', fb: 'Formal opening.' },
        { t: 'Hi Sam!', a: 'B', fb: 'Informal opening.' },
        { t: 'I am writing to inquire about…', a: 'A', fb: 'Formal.' },
        { t: 'Guess what?', a: 'B', fb: 'Informal.' },
        { t: 'I look forward to hearing from you.', a: 'A', fb: 'Formal closing.' },
        { t: 'Can’t wait to see you!', a: 'B', fb: 'Informal closing: contractions, exclamation.' },
        { t: 'Would it be possible to…?', a: 'A', fb: 'Formal request.' },
        { t: 'Why don’t you…?', a: 'B', fb: 'Informal suggestion.' }
      ], ['Formal', 'Informal'])}
      ${resetBtn('register')}`,
    notes: `
      <p class="when">0:36–0:43 · 7 min</p>
      <ul>
        <li>Four students read one step each (<kbd>E</kbd>). After each step, ask: “Do you usually do this?” Most students skip PLAN and CHECK.</li>
        <li>Time budget: “Why only 10 minutes to write Part 1?” Elicit: planning makes writing faster.</li>
        <li><b>Register detective:</b> chat waterfall F or I, then click. Ask: “What makes it formal?” (no contractions, full forms, polite modals).</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>F, I, F, I, F, I, F, I. Students often think “Hi” is always wrong: it’s right for a friend or a colleague you know.</li></ul>
      <h4>Materials</h4>
      <ul><li>Pen and paper for planning (as in the real test).</li></ul>`
  },

  /* ---------------- 9 ---------------- */
  {
    section: 'prac', start: 43, dur: 7, title: 'Part 1: read and plan',
    body: () => `
      <h1>Part 1: <em>read and plan</em></h1>
      <div class="grid-2" style="align-items:start">
        <div style="display:grid;gap:14px">
          ${chat('sam', SAM_EMAIL, { avatars: { Sam: face('sam') }, title: 'New message from Sam', compact: true })}
          <div class="card tint"><h4>${ic('clipboard-text')} The task</h4><div style="color:var(--ink)">${PART1_TASK}</div></div>
        </div>
        <div class="card">
          <h4>${ic('lightbulb')} Plan together: one detail, reason or example for each point</h4>
          ${chips('p1ideas', 'e.g. course: digital marketing, 10 weeks, live classes on Thursdays')}
        </div>
      </div>
      <div class="grid-2" style="align-items:start">
        ${mcq({ id: 'p1a', group: 'P1', n: 1, q: 'Who is the reader, and what style do you need?', options: { A: 'Sam, a friend: informal', B: 'Sam’s manager: formal', C: 'a university: formal' }, answer: 'A', why: { A: 'Sam is your English-speaking friend: friendly, informal style.', B: 'Sam writes as a friend, not a manager.', C: 'The university ran your course, but you’re writing to Sam.' } })}
        ${mcq({ id: 'p1b', group: 'P1', n: 2, q: 'Which plan covers the task best?', options: { A: '1 greeting · 2 my course · 3 close', B: '1 greeting · 2 my course · 3 worth it? why · 4 advice · 5 close', C: '1 greeting · 2 why online courses are popular · 3 close' }, answer: 'B', why: { A: 'Two bullet points are missing.', B: 'One paragraph for each bullet point, plus an opening and a closing.', C: 'Not relevant: Sam asked about YOUR course.' } })}
      </div>
      ${writeCard({
        label: 'Write it · the opening', secs: 150, title: 'Write the first part of your email',
        task: 'Write the <b>opening of your reply to Sam</b> (30–40 words). Greet Sam, react to the message and say <b>which course you did</b>. You can invent it.',
        tips: ['Friendly, informal style: Sam is your friend.', 'Say what the course was, who ran it and how long it lasted.', 'Join two ideas in one sentence with <b>which</b> or <b>where</b>.'],
        starters: ['Hi Sam, …', 'Last year I did …', '… which …'],
        modelLabel: 'Compare with the model opening', model: EMAIL_OPENING
      })}`,
    notes: `
      <p class="when">0:43–0:50 · 7 min · guided: step 1 READ and step 2 PLAN</p>
      <ul>
        <li>A student reads Sam’s message aloud. Everyone underlines (on paper) WHO, WHY and the 3 bullet points.</li>
        <li>Questions 1–2: chat waterfall A/B/C, then check (1 min).</li>
        <li><b>Plan together (2 min):</b> each student writes ideas for ONE bullet point in the chat (S1–S2 point 1, S3–S4 point 2, S5 point 3). Add the best ones to the wall. Everyone copies the plan on paper.</li>
        <li><b>WRITE IT: the opening (2.5 min):</b> start the timer. Everyone writes the opening of the email (30–40 words) in the chat without sending. At the chime: 3-2-1-send (<kbd>W</kbd>). Read two aloud and ask “Is it friendly? Does it say which course?”. Then click <b>Compare with the model opening</b>.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>1 A · 2 B. Opening: “Hi Sam, thanks for your message! Last year I did a coding course, which lasted three months.” Ideas: “a coding course, 3 months”, “expensive but I got a promotion”, “choose live classes”, “check reviews”.</li></ul>
      <h4>Materials</h4>
      <ul><li>Pen and paper. The task stays on screen for slide 10.</li></ul>`
  },

  /* ---------------- 10 ---------------- */
  {
    section: 'prac', start: 50, dur: 8, title: 'Part 1: upgrade the email',
    body: () => `
      <h1>Part 1: <em>upgrade</em> the email</h1>
      <p class="lead big">Alex wrote to Sam. <b>Choose the option that makes each sentence B2/C1.</b></p>
      ${gapfill('p1up', [
        { t: 'Hi Sam, it was great to ___ from you!', opts: ['hear', 'listen', 'know'], a: 'hear', fb: 'fixed phrase' },
        { t: 'Last year I did an online course in digital marketing, ___ was run by a university in Canada.', opts: ['which', 'that', 'what'], a: 'which', fb: 'non-defining relative clause' },
        { t: 'The classes were really practical, so I could ___ what I learned at work straight away.', opts: ['put into practice', 'make practice', 'do practice'], a: 'put into practice', fb: 'collocation' },
        { t: '___ it wasn’t cheap, it was definitely worth the money.', opts: ['Although', 'Despite', 'However'], a: 'Although', fb: 'contrast + clause' },
        { t: 'In fact, if I hadn’t done it, I ___ my current job!', opts: ['wouldn’t have gotten', 'won’t get', 'didn’t get'], a: 'wouldn’t have gotten', fb: '3rd conditional' },
        { t: 'My advice? ___ you choose a course with live sessions, not just videos.', opts: ['Make sure', 'Be sure that', 'Ensure to'], a: 'Make sure', fb: 'advice' },
        { t: 'It’s also ___ checking reviews from former students before you pay.', opts: ['worth', 'worthy', 'value'], a: 'worth', fb: 'it’s worth + -ing' },
        { t: 'Let me know what you decide. ___', opts: ['Speak soon!', 'Yours faithfully,', 'Regards to you.'], a: 'Speak soon!', fb: 'informal closing' }
      ], { buttons: true })}
      ${writeCard({
        label: 'Write it · upgrade', secs: 180, title: 'How would you upgrade these sentences?',
        task: 'Alex first wrote these sentences. <b>Rewrite each one as ONE better B2/C1 sentence</b> and type both in the chat.',
        sentence: '1 · The course was good. It was expensive. I learned a lot.<br>2 · You should choose a course with live classes. Read the reviews.',
        tips: ['<b>1:</b> join the ideas with a contrast linker (<i>although</i>) and a reason, and replace <i>good</i> and <i>a lot</i> with a more precise phrase.', '<b>2:</b> start with an advice phrase (<i>My advice is…, Make sure…</i>), join both ideas in one sentence and add a reason with <i>because</i>.'],
        modelLabel: 'Compare with model upgrades',
        model: '<p><b>1</b> · Although the course wasn’t cheap, it was extremely worthwhile, as I learned a great deal.</p><p><b>2</b> · Make sure you choose a course with live classes, because you can ask questions, and it’s worth reading the reviews first.</p>'
      })}
      ${reveal('Show the full model email', `<div class="card passage">${MODEL_EMAIL}
        <div class="forms" style="margin-top:12px"><span>✅ Content: all 3 points + details</span><span>✅ Communicative: friendly, natural</span><span>✅ Organization: 1 paragraph per point</span><span>✅ Language: relative clause, 3rd conditional, collocations</span></div></div>`)}`,
    notes: `
      <p class="when">0:50–0:58 · 8 min · guided: step 3 WRITE</p>
      <ul>
        <li><b>Gap-fill (3 min):</b> everyone reads and chooses silently (1 min); <b>student turns</b> (<kbd>E</kbd>): the student says the answer and the reason (“<i>Although</i> + a clause; <i>despite</i> + a noun”). Click so everyone sees it. Keep it quick: the writing is next.</li>
        <li><b>WRITE IT: upgrade the sentences (3 min):</b> read the two plain sentences aloud and ask “How would you upgrade them?”. Point to the tips. Start the timer; everyone types BOTH upgraded sentences in the chat without sending. At the chime: 3-2-1-send (<kbd>W</kbd>). Compare 2 or 3: “Which one sounds most B2/C1? Which linker did they use?” Then click <b>Compare with model upgrades</b>.</li>
        <li>Reveal the full model email (1 min). Ask: “Find one sentence for each bullet point.” Then check the 4 criteria.</li>
        <li><b>Extra if time:</b> everyone writes the advice paragraph (bullet 3) for their OWN course idea from slide 9.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>hear · which · put into practice · Although · wouldn’t have gotten · Make sure · worth · Speak soon! Common doubts: “that” after a comma (not possible); “Despite it wasn’t” (wrong).</li></ul>
      <h4>Materials</h4>
      <ul><li>Model email (on the slide; also in the homework sheet).</li></ul>`
  },

  /* ---------------- 11 ---------------- */
  {
    section: 'prac', start: 58, dur: 8, title: 'Part 2: read and plan the essay',
    body: () => `
      <h1>Part 2: <em>read and plan</em> the essay</h1>
      <div class="split">
        <div class="card tint"><h4>${ic('article')} The task</h4><div style="color:var(--ink)">${PART2_TASK}</div></div>
        <div style="display:grid;gap:14px">
          ${mcq({ id: 'p2a', group: 'P2', n: 1, q: 'What MUST your essay include?', options: { A: 'Only your opinion', B: 'Both views and your opinion, with reasons', C: 'A story about working from home' }, answer: 'B', why: { A: 'You must discuss both views too.', B: 'Both views + your own opinion, supported.', C: 'An essay discusses ideas; a personal example can help, but it isn’t the task.' } })}
        </div>
      </div>
      <div class="card center plan4">
        <h4>${ic('list-numbers')} A 4-paragraph plan</h4>
        <div class="plan4-grid">${[
          ['Introduction', 'the topic + why people disagree'],
          ['View 1', 'advantages + reasons + example'],
          ['View 2', 'disadvantages + reasons + example'],
          ['Conclusion', 'your opinion, clearly, + one reason']
        ].map(([h, t], i) => `<div class="plan4-step"><span class="plan4-n">${i + 1}</span><b>${h}</b><span>${t}</span></div>`).join('')}</div>
        <div class="so-cover plan4-cover" data-cover>
        <button class="so-cover-front" data-act="uncover">
          <span class="so-cover-icon">${ic('eye-slash', 'fill')}</span>
          <b>Example paragraphs</b>
          <span>Click to see an example of each paragraph</span>
        </button>
        <div class="so-cover-body" hidden>
        <h4 class="plan4-ex-title">Example paragraphs</h4>
        <div class="plan4-grid">${[
          ['Introduction', 'Working from home has become normal for many people. Some say it makes life easier, while others think it creates new problems.'],
          ['View 1', 'On the one hand, remote workers save time and money because they do not travel to work. For example, someone with a one-hour commute gets ten extra hours a week.'],
          ['View 2', 'On the other hand, people at home can feel lonely. Moreover, new employees learn less, as they cannot ask colleagues for help face to face.'],
          ['Conclusion', 'In my view, a mix of home and office work is best, because it gives employees freedom and keeps teams connected.']
        ].map(([h, t]) => `<div class="plan4-ex"><b>${h}</b><p>${t}</p></div>`).join('')}</div>
        <div class="row"><button class="btn ghost" data-act="recover">${ic('eye-slash')} Cover again</button></div>
        </div>
        </div>
      </div>
      <div class="card">
        <h4>${ic('lightbulb')} Ideas bank: one idea + one example for view 1 or view 2</h4>
        ${chips('p2ideas', 'e.g. no commute → 2 extra hours a day for family')}
      </div>
      ${writeCard({
        label: 'Write it · the outline', secs: 120, title: 'Write the outline of your essay',
        task: 'Write a <b>4-line outline</b> in the chat: one key idea (and an example) for each paragraph. Use your ideas from the bank.',
        tips: ['<b>1 Introduction:</b> the topic + why people disagree', '<b>2 View 1:</b> one advantage + an example', '<b>3 View 2:</b> one disadvantage + an example', '<b>4 Conclusion:</b> your opinion + one reason'],
        starters: ['1 Intro: …', '2 View 1: …', '3 View 2: …', '4 Conclusion: …'],
        modelLabel: 'Compare with a model outline',
        model: '<p><b>1 Intro:</b> working from home is now common; some love it, some don’t.</p><p><b>2 View 1:</b> no commute → saves time and money (ten extra hours a week).</p><p><b>3 View 2:</b> loneliness; new employees learn less from colleagues.</p><p><b>4 Conclusion:</b> a hybrid model is best: freedom + contact.</p>'
      })}
      ${writeCard({
        label: 'Write it · one paragraph', secs: 150, title: 'Now write ONE paragraph from your outline',
        task: 'Write <b>one paragraph</b> (35–50 words): <b>Introduction</b>, <b>View 1</b> or <b>View 2</b>. Your teacher tells you which one. Keep the examples above covered until you finish.',
        tips: ['Neutral essay style: no “guys”, no “!!!”.', 'One idea + a reason + an example.', 'Start View 1 with <i>On the one hand</i> and View 2 with <i>On the other hand</i>.'],
        starters: ['Working from home has…', 'On the one hand, …', 'On the other hand, …', 'Moreover, …'],
        sub: 'Don’t send yet. When the timer ends: 3-2-1-send, then uncover the example paragraphs and compare!'
      })}
      <h3>Which opinion sentence is clear?</h3>
      ${choices('thesis', [
        { t: '“On balance, I believe a hybrid model offers the best of both worlds.”', a: 'A', fb: 'Clear position + idea.' },
        { t: '“There are many opinions about this topic.”', a: 'B', fb: 'No position at all.' },
        { t: '“In my view, the benefits of working from home outweigh the drawbacks.”', a: 'A', fb: 'Clear.' },
        { t: '“Working from home is good and bad.”', a: 'B', fb: 'Too vague: which is stronger, and why?' }
      ], ['Clear', 'Unclear'])}
      ${resetBtn('thesis')}`,
    mount: root => {
      const box = $('[data-cover]', root);
      const front = $('.so-cover-front', box), body = $('.so-cover-body', box);
      $('[data-act=uncover]', box).addEventListener('click', () => { front.hidden = true; body.hidden = false; });
      $('[data-act=recover]', box).addEventListener('click', () => { front.hidden = false; body.hidden = true; });
    },
    notes: `
      <p class="when">0:58–1:06 · 8 min · guided: READ and PLAN</p>
      <ul>
        <li>A student reads the task. Everyone underlines: essay · teacher · both views · your opinion. Question 1: waterfall A/B/C (1 min). Read the 4-paragraph plan together: “What could each paragraph say?” Keep the <b>example paragraphs covered</b> for now.</li>
        <li><b>Ideas bank (1.5 min):</b> S1, S2, S3 write for view 1; S4, S5 for view 2 (one idea + one example). The class chooses the 2 strongest for each paragraph.</li>
        <li><b>WRITE IT: the outline (2 min):</b> start the timer; everyone types a 4-line outline in the chat without sending. At the chime: 3-2-1-send (<kbd>W</kbd>). Compare two; click <b>Compare with a model outline</b>.</li>
        <li><b>WRITE IT: one paragraph (2.5 min):</b> assign one paragraph to each student (for example S1 and S5 Introduction, S2 and S4 View 1, S3 View 2). Start the timer; everyone writes their paragraph (35–50 words) from their outline. At the chime: 3-2-1-send. Then uncover the example paragraphs: each student compares theirs with the model one and says one thing that is different.</li>
        <li><b>Clear or unclear (1 min, skip if short on time):</b> thumbs up/down at the same time. Waterfall: “Type YOUR opinion sentence.” Keep them for slide 14.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>1 B. Clear, unclear, clear, unclear. Ideas: commute, flexibility, family time / loneliness, distractions, less learning from colleagues.</li></ul>
      <h4>Materials</h4>
      <ul><li>Pen and paper for the plan.</li></ul>`
  },

  /* ---------------- 12 ---------------- */
  {
    section: 'prac', start: 66, dur: 8, title: 'Part 2: C1 language toolkit',
    body: () => `
      <h1>Part 2: your <em>C1 toolkit</em></h1>
      <p class="lead big"><b>Choose the option that makes each sentence correct and C1.</b> The feedback names the “upgrade”.</p>
      ${gapfill('p2up', [
        { t: '___ working from home saves time, it can also make people feel isolated.', opts: ['While', 'Despite', 'In spite'], a: 'While', fb: 'contrast linker' },
        { t: 'Not only ___ remote workers save money on transport, but they also gain free time.', opts: ['do', 'are', 'they'], a: 'do', fb: 'inversion' },
        { t: 'What many managers fear ___ that productivity will fall.', opts: ['is', 'are', 'it'], a: 'is', fb: 'cleft sentence' },
        { t: 'It could be argued ___ teamwork suffers when colleagues never meet.', opts: ['that', 'which', 'what'], a: 'that', fb: 'impersonal / hedging' },
        { t: 'The ___ of the daily commute is perhaps the greatest benefit.', opts: ['elimination', 'eliminate', 'eliminating of'], a: 'elimination', fb: 'nominalization' },
        { t: '___, a hybrid model seems to offer the best of both worlds.', opts: ['On balance', 'In the other hand', 'At the end'], a: 'On balance', fb: 'conclusion linker' },
        { t: 'Having worked from home for two years, ___ that discipline is essential.', opts: ['I have learned', 'it has taught me', 'my experience shows'], a: 'I have learned', fb: 'participle clause (same subject!)' },
        { t: 'Companies should ensure that remote workers ___ regular opportunities to meet.', opts: ['are given', 'are giving', 'give to'], a: 'are given', fb: 'passive' }
      ], { buttons: true })}
      ${writeCard({
        label: 'Write it · your own upgrade', secs: 120, title: 'Use one structure from the toolkit',
        task: 'Choose <b>ONE structure</b> from the toolkit and write a new sentence about <b>working from home</b> that could go in your essay.',
        tips: ['Don’t copy the sentences above: change the idea.', 'Check the grammar of your structure (for example, the verb after <i>Not only</i> comes before the subject).'],
        starters: ['Not only do … but …', 'What many people … is …', 'It could be argued that …', 'Having …, I …', 'While … , …'],
        modelLabel: 'Compare with model sentences',
        model: '<p>Not only do employees save money, but they also gain precious time.</p><p>What worries me most is that new staff learn less.</p><p>It could be argued that offices are still essential for creativity.</p><p>Having worked from home for a year, I miss the casual chats.</p>'
      })}
      <div class="so-cover" data-cover>
        <button class="so-cover-front" data-act="uncover">
          <span class="so-cover-icon">${ic('eye-slash', 'fill')}</span>
          <b>The full model essay</b>
          <span>Click to see answers 1–8 in the whole essay</span>
        </button>
        <div class="so-cover-body" hidden>
          <h3 style="margin-top:0">Answers 1–8 in <em>the full model</em></h3>
          <div class="card passage ans-essay">${ANSWER_ESSAY}</div>
          <div class="row"><button class="btn ghost" data-act="recover">${ic('eye-slash')} Cover again</button></div>
        </div>
      </div>`,
    mount: root => {
      const box = $('[data-cover]', root);
      const front = $('.so-cover-front', box), body = $('.so-cover-body', box);
      $('[data-act=uncover]', box).addEventListener('click', () => { front.hidden = true; body.hidden = false; });
      $('[data-act=recover]', box).addEventListener('click', () => { front.hidden = false; body.hidden = true; });
    },
    notes: `
      <p class="when">1:06–1:14 · 8 min · controlled: language for C1</p>
      <ul>
        <li><b>Gap-fill (4 min):</b> <b>think (1 min)</b>, then <b>student turns</b> (<kbd>E</kbd>): the answer + why. Click the option. For item 7, explain the trap: <i>Having worked…, it has taught me</i> → “it” didn’t work from home!</li>
        <li><b>WRITE IT: your own upgrade (2 min):</b> start the timer; everyone chooses ONE structure and types a new sentence about working from home in the chat without sending. At the chime: 3-2-1-send (<kbd>W</kbd>). Read 2 or 3 and check the grammar of the structure together. Then click <b>Compare with model sentences</b>.</li>
        <li>At the end (2 min), uncover <b>the full model essay</b>: students find answers 1–8 (numbered and highlighted) in context. Ask: “Which paragraph is each one in? Why there?”</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>While · do · is · that · elimination · On balance · I have learned · are given.</li></ul>
      <h4>Materials</h4>
      <ul><li>None: the options are buttons, visible when sharing the screen.</li></ul>`
  },

  /* ---------------- 13 ---------------- */
  {
    section: 'prac', start: 74, dur: 8, title: 'Part 2: model essay with commentary',
    body: () => `
      <h1>A model essay: <em>why does it work?</em></h1>
      <div class="split">
        <div style="display:grid;gap:12px">
          <div class="row"><button class="btn line" data-act="marks">${ic('highlighter')} <span>Show highlighted words</span></button><button class="btn" data-essay-screen>${ic('corners-out')} Show the whole essay on one screen</button></div>
          <div class="card passage hide-marks" data-essay>${MODEL_ESSAY}</div>
        </div>
        <div style="display:grid;gap:14px">
          <div class="card">
            <h4>${ic('question')} First, ask yourself: how does the essay do?</h4>
            ${steps([
              ['Content', 'Is it addressing everything in the task: both views and an opinion? Is it all relevant?'],
              ['Communicative achievement', 'Is the style right for the reader and the text type?'],
              ['Organization', 'Is it logical and easy to follow? Paragraphs and linking words?'],
              ['Language', 'Is the vocabulary and grammar wide and accurate?']
            ])}
            <p class="small muted" style="margin:6px 0 0">Click each question when the class has answered it.</p>
          </div>
          <div class="card">
            <h4>${ic('chart-bar')} First impression: what level is it?</h4>
            ${poll('esslvl', ['B1', 'B2', 'C1'])}
          </div>
          <div class="card">
            <h4>${ic('magnifying-glass')} Find it! Tick each one when someone finds it</h4>
            ${tracker('ess', ESS_FEATURES)}
            ${reveal('Show the answers', `<ol class="find-ans">${[
              ['a contrast linker', 'While working from home saves time, …'],
              ['inversion', 'Not only do remote workers save…, but they also gain…'],
              ['a cleft sentence', 'What many managers fear is that…'],
              ['nominalization', 'The elimination of the daily commute'],
              ['hedging', 'it could be argued that…'],
              ['a clear opinion', 'I therefore believe that…'],
              ['a passive', 'remote workers are given regular opportunities'],
              ['a relative clause', 'a model in which employees spend…']
            ].map(([k, v]) => `<li><b>${k}:</b> <i>“${v}”</i></li>`).join('')}</ol>`)}
          </div>
          ${writeCard({
            label: 'Write it · steal a technique', secs: 120, stack: true, title: 'Use a technique on a new topic',
            task: 'Choose <b>one feature</b> you found. Write <b>ONE sentence</b> with it about a new topic: <b>studying online or in a classroom</b>.',
            starters: ['While …, …', 'It could be argued that …', 'What … is …', 'Not only … but also …'],
            modelLabel: 'Compare with a model',
            model: '<p>While online classes are flexible, it could be argued that classrooms build stronger relationships.</p>'
          })}
          ${reveal('Show the examiner’s comments', `<div class="card tint">
            <p><b>Content:</b> both views and a clear opinion, all relevant. ✅</p>
            <p><b>Communicative:</b> neutral, essay style; the title and the question in paragraph 1 engage the reader. ✅</p>
            <p><b>Organization:</b> 4 clear paragraphs; “On the one hand / On the other hand / On balance”. ✅</p>
            <p><b>Language:</b> precise vocabulary (out of reach, the best of both worlds) and a wide range of structures. ✅</p>
            <p style="margin-top:8px"><b>Level: C1</b> (about 260 words).</p>
          </div>`)}
        </div>
      </div>`,
    mount: root => {
      const essay = $('[data-essay]', root);
      const btn = $('[data-act=marks]', root);
      btn.addEventListener('click', () => {
        const hidden = essay.classList.toggle('hide-marks');
        $('span', btn).textContent = hidden ? 'Show highlighted words' : 'Hide highlighted words';
      });
    },
    notes: `
      <p class="when">1:14–1:22 · 8 min · analysis: the full model</p>
      <ul>
        <li><b>Read (2 min):</b> each student reads ONE paragraph aloud (<kbd>E</kbd>); the fifth student summarizes the essay in one sentence.</li>
        <li><b>Sharing your screen (Google Meet):</b> the essay does not fit on a shared screen next to the other boxes. Click <b>Show the whole essay on one screen</b>: the full essay is shrunk to fit one screen, with the 8 features to find beside it (click a feature to tick it, <b>Show highlighted words</b> to check). Click <b>Start</b> for the <b>2-minute timer</b>: students find all 8 features before it ends (it turns yellow in the last 20 seconds and chimes at 0:00). Esc closes it.</li>
        <li><b>First, four questions (2 min):</b> students answer the questions about content, communicative achievement, organization and language (the same four criteria as slide 8). Click each question when it is answered. Don’t say the level.</li>
        <li><b>Poll:</b> then everyone votes the level with fingers (1 = B1, 2 = B2, 3 = C1), using what they found.</li>
        <li><b>Find it!</b> Students type each feature they find in the chat, quoting the words. Tick the tracker. Goal: all 8 in 3 minutes.</li>
        <li>Click <b>Show the answers</b> (under Find it!) and <b>Show highlighted words</b> to check what students found; click again to hide them.</li>
        <li><b>WRITE IT: steal a technique (2 min):</b> after the features, start the timer in the “steal a technique” box. Everyone types ONE sentence on a new topic (studying online or in a classroom) with one feature they found, then 3-2-1-send. Read 2 and name the feature.</li>
        <li>Reveal the comments. Ask: “Which ONE technique will you steal for your essay?”</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Most vote C1. Features: While… · Not only do… · What many managers fear is… · The elimination of… · it could be argued… · I therefore believe… · are given · in which employees spend…</li></ul>
      <h4>Materials</h4>
      <ul><li>Model essay (on the slide; also in the homework sheet).</li></ul>`
  },

  /* ---------------- 14 ---------------- */
  {
    section: 'prac', start: 82, dur: 10, title: 'Write it together',
    body: () => `
      <h1>Write it <em>together</em></h1>
      <div class="so-tip" style="justify-content:center">
        <span class="so-av pic">${face('kate')}</span>
        <span class="so-say">Everyone writes the conclusion paragraph at the same time. Then we improve the texts as a class.</span>
      </div>
      <div class="card">
        <div class="row"><h4 style="margin:0">${ic('article')} The essay so far: paragraphs 1–3. Use them to guide your conclusion.</h4><button class="btn" data-essay-screen data-ew-mode="conclusion">${ic('corners-out')} Essay + 4-minute timer on one screen</button></div>
        <div class="passage" style="margin-top:10px;font-size:15.5px;line-height:1.6">${ESSAY_START}</div>
      </div>
      <div class="split">
        <div style="display:grid;gap:14px">
          ${timerDemo(240, '4 minutes: write', 'Write your conclusion (50–70 words) in the chat. Don’t send yet!')}
          ${picker('write', { label: 'Spin whose text we improve' })}
          <div class="card">
            <h4>${ic('note-pencil')} Paste the text here to edit it together</h4>
            <textarea class="note" data-note="shared" placeholder="Paste the student’s paragraph here, then improve it together."></textarea>
          </div>
        </div>
        <div class="card">
          <h4>${ic('list-checks')} The class checklist</h4>
          <p class="small" style="margin-bottom:12px">Read the paragraph on screen. Tick what it has.</p>
          ${tracker('check', CONC_CHECK)}
        </div>
      </div>
      ${writeCard({
        label: 'Write it · upgrade round', secs: 90, title: 'Upgrade one sentence of your conclusion',
        task: 'Pick <b>ONE sentence</b> from your conclusion and <b>rewrite it</b> with a C1 upgrade: a linker from the chart, inversion, a cleft sentence or hedging. Type the new version in the chat.',
        starters: ['On balance, …', 'It could be argued that …', 'What matters most is …', 'Not only … but …'],
        sub: 'Send when the timer ends: 3-2-1-send!'
      })}
      <div class="card linkers">
        <h4>${ic('link')} Linking words chart: use at least 3 in your paragraph</h4>
        <div class="linkers-grid">${LINKERS.map(([h, words, ex]) => `<div class="linker-box">
          <b>${h}</b>
          <p class="linker-words">${words}</p>
          <p class="linker-ex">${ex}</p>
        </div>`).join('')}</div>
      </div>`,
    mount: root => {
      const ta = $('[data-note=shared]', root);
      ta.value = Store.get('note:shared', '');
      ta.addEventListener('input', () => Store.set('note:shared', ta.value));
    },
    notes: `
      <p class="when">1:22–1:32 · 10 min · freer practice: step 3 WRITE + step 4 CHECK</p>
      <ul>
        <li>Students read <b>paragraphs 1–3</b> of the essay on the slide (or click <b>Essay + 4-minute timer on one screen</b>: the three paragraphs, the checklist and a 4-minute timer in one view; Esc closes it) so their conclusion follows what the essay already said. Start the <b>4-minute timer</b>. All 5 students write the conclusion of the essay (from their slide 11 opinion sentence) in the chat, without sending.</li>
        <li>At the chime: 3-2-1-send (<kbd>W</kbd>). Everyone reads all 5 texts.</li>
        <li><b>Spin:</b> paste the chosen paragraph into the box. The class goes through the checklist; tick what it has.</li>
        <li><b>Upgrade round:</b> each student suggests ONE change (a better word, a C1 structure, a correction). Type it into the box live. Do 2 texts.</li>
        <li><b>Linking words chart:</b> before writing, each student chooses 3 linkers from different boxes. In the checklist round, the class finds them in the text.</li>
        <li><b>WRITE IT: upgrade round (1.5 min):</b> after the two texts, everyone picks ONE sentence of their own conclusion and rewrites it with a C1 upgrade (start the timer in the “upgrade round” box). 3-2-1-send; read 2 aloud.</li>
        <li>Celebrate: read the final version aloud chorally.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>“To sum up / On balance, I believe that… because…”. Typical problems: no clear opinion, a new idea in the conclusion, informal style (“I think it’s cool”).</li></ul>
      <h4>Materials</h4>
      <ul><li>The chat. Optional: copy the improved paragraphs into the homework email.</li></ul>`
  },

  /* ---------------- 15 ---------------- */
  {
    section: 'wrap', start: 92, dur: 4, title: 'Tips for B2 and C1',
    body: () => `
      <h1>Tips to reach <em>your</em> level</h1>
      <p class="lead big"><b>Star the ONE tip you’ll use in your next practice test.</b> Copy it into the chat.</p>
      <div class="grid-2">
        <div>
          <h3 style="margin-top:0"><span class="tag b2">B2 · 160+</span> Secure your B2</h3>
          <div class="tips">${[
            'Answer EVERY bullet point and both views: missing content costs the most',
            'Plan for 2 minutes (Part 1) and 6 minutes (Part 2) before you write',
            'One paragraph per idea; start each with a clear topic sentence',
            'Match your style to the reader: friend = informal, manager/teacher = neutral or formal',
            'Write more than the minimum, with details, reasons and examples',
            'Save 2–5 minutes to check: there is no spellcheck'
          ].map((t, i) => `<button class="tip" data-tip="b${i}">${ic('star')}${ic('star', 'fill')}<span>${t}</span></button>`).join('')}</div>
        </div>
        <div>
          <h3 style="margin-top:0"><span class="tag c1">C1 · 180+</span> Reach C1</h3>
          <div class="tips">${[
            'Use 3–4 “upgrades” per essay: inversion, cleft, nominalization, participle clauses',
            'Vary your linking: while, whereas, not only… but also, which, this means that',
            'Hedge your claims: it could be argued, tends to, to some extent',
            'Choose precise words: out of reach, the best of both worlds, a genuine concern',
            'Make your opinion run through the whole essay, not only the end',
            'Practise with timed tasks every week and get feedback on Write & Improve'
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
      <p class="when">1:32–1:36 · 4 min</p>
      <ul>
        <li>Waterfall: “Copy the ONE tip you will use.” Read all 5 aloud and star them.</li>
        <li>Link to slide 7: “S2, your weakest skill was organization. Which tip helps you most?”</li>
      </ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 16 ---------------- */
  {
    section: 'wrap', start: 96, dur: 4, title: 'Exit ticket & homework',
    body: () => `
      <h1>Exit ticket & <em>homework</em></h1>
      <div class="grid-2">
        <div class="card" style="display:grid;gap:14px;align-content:start">
          <h4>${ic('target')} 1 · Today’s objectives</h4>
          <ul class="check-list">
            ${OBJECTIVES.map(([icon, t]) => `<li><label><span>${ic(icon)}</span><span>${t}</span></label></li>`).join('')}
          </ul>
          <h4>${ic('smiley')} 2 · How confident do you feel now?</h4>
          <div class="conf emoji">${[[1, '😟', 'Not yet'], [2, '🙂', 'Almost'], [3, '🤩', 'I’ve got it!']].map(([n, e, t]) => `<button data-conf="${n}" title="${t}"><span>${e}</span><small>${t}</small></button>`).join('')}</div>
          <div class="row"><button class="btn ghost" data-act="conf-reset">${ic('arrow-counter-clockwise')} Reset</button></div>
        </div>
        <div class="card" style="display:grid;gap:12px;align-content:start">
          <h4>${ic('house-line')} Homework: practice on these 2 websites</h4>
          <ul class="check-list">
            <li><label><input type="checkbox" data-hw="a"><span><b>1 · Official Linguaskill sample test (Cambridge English).</b> Do the <i>Linguaskill General Writing</i> sample test with a timer: about 15 minutes for Part 1 and 40 for Part 2. Use Read · Plan · Write · Check.<br><a href="https://www.cambridgeenglish.org/exams-and-tests/linguaskill/information-about-the-exam/practice-materials/" target="_blank" rel="noopener">cambridgeenglish.org → Linguaskill → Practice materials</a></span></label></li>
            <li><label><input type="checkbox" data-hw="b"><span><b>2 · Write & Improve (Cambridge, free).</b> Paste your two answers, read the automatic feedback and CEFR level, improve them, and submit again. Send your teacher the final versions.<br><a href="https://writeandimprove.com/" target="_blank" rel="noopener">writeandimprove.com</a></span></label></li>
          </ul>
          <button class="btn" data-act="download">${ic('download-simple')} Download homework sheet</button>
        </div>
      </div>
      <div class="card tint" style="text-align:center;padding:44px 32px">
        <div style="margin-bottom:16px">${faceRow(['kate', 'laura', 'daniel', 'sam', 'alex', 'kenji', 'amira', 'mia'], 72, false)}</div>
        <p style="font-size:clamp(22px,2.6vw,30px);font-weight:800;color:var(--ink);margin-bottom:10px">Thank you for participating in this class!</p>
        <h4 style="justify-content:center;font-size:clamp(24px,3vw,36px);font-weight:900">On balance, today was a great writing session. See you next class at SMART ONLINE!</h4>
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
      $('[data-act=conf-reset]', root).addEventListener('click', () => { Store.set('conf', 0); $$('[data-conf]', root).forEach(x => x.classList.remove('on')); });
      $$('[data-hw]', root).forEach(c => {
        c.checked = Store.get('hw:' + c.dataset.hw, false);
        c.addEventListener('change', () => Store.set('hw:' + c.dataset.hw, c.checked));
      });
      $('[data-act=download]', root).addEventListener('click', () => downloadText('Linguaskill-Writing-Homework.txt', HOMEWORK_TEXT));
    },
    notes: `
      <p class="when">1:36–1:40 · 4 min</p>
      <ul>
        <li><b>1 · Objectives:</b> three students read one objective each. “Did we do this today?”</li>
        <li><b>2 · Confidence:</b> students send 😟, 🙂 or 🤩 in the chat; click the most common one. Ask one 😟 student: “Which part, 1 or 2, worries you most?”</li>
        <li>Show both websites on screen for 30 seconds (open the links). Send the downloaded homework sheet after class.</li>
      </ul>
      <h4>Materials</h4>
      <ul><li>Homework sheet (download button): tasks, both links, the two model answers and the C1 toolkit.</li></ul>`
  }
];

const stripTags = h => h.replace(/<br>/g, '\n').replace(/<\/p>/g, '\n\n').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/\n{3,}/g, '\n\n').trim();

const HOMEWORK_TEXT = `SMART ONLINE · LINGUASKILL WRITING (B2–C1) · HOMEWORK

PRACTISE ON THESE 2 WEBSITES

1. Official Linguaskill sample test (Cambridge English)
   https://www.cambridgeenglish.org/exams-and-tests/linguaskill/information-about-the-exam/practice-materials/
   Do the "Linguaskill General Writing" sample test with a timer:
   about 15 minutes for Part 1 (email) and 40 minutes for Part 2 (essay).
   Use Read - Plan - Write - Check.

2. Write & Improve (Cambridge, free)
   https://writeandimprove.com/
   Paste your two answers, read the automatic feedback and CEFR level,
   improve them, and submit again. Send your teacher the final versions.

YOUR STRATEGY
  1 READ   who? why? text type? every point to cover
  2 PLAN   one paragraph per point; 1-2 details, reasons or examples each; formal or informal?
  3 WRITE  open, cover the points in order, link ideas, close; use 2-3 upgrades
  4 CHECK  every point? right style? spelling, capitals, full stops? minimum words?

C1 TOOLKIT
  While working from home saves time, it can also ...          (contrast)
  Not only do remote workers save money, but they also ...     (inversion)
  What many managers fear is that ...                          (cleft sentence)
  It could be argued that ...                                  (hedging)
  The elimination of the daily commute ...                     (nominalization)
  Having worked from home for two years, I have learned ...     (participle clause)
  On balance, ...                                              (conclusion)

MODEL ANSWER · PART 1 (EMAIL)
${stripTags(MODEL_EMAIL)}

MODEL ANSWER · PART 2 (ESSAY)
${stripTags(MODEL_ESSAY).replace(/^\d/gm, '')}
`;
