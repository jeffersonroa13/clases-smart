'use strict';

const SECTIONS = {
  warm: { name: 'Warm-up', color: '#B60025', icon: 'fire' },
  pres: { name: 'Presentation', color: '#65006E', icon: 'magnifying-glass' },
  prac: { name: 'Practice', color: '#88004C', icon: 'pencil-simple-line' },
  prod: { name: 'Production', color: '#FF4643', icon: 'chats-teardrop' }
};

// Palette: Red #ff0000 · Coral #ff4643 · Crimson #b60025 · Plum #88004c · Purple #65006e · Violet #64009d
const THEME = {
  '--bg': '#FFFFFF',
  '--dots': '#F7E4EA',
  '--surface-2': '#FCF3F6',
  '--line': '#EBD3DB',
  '--line-strong': '#D9AFC0',
  '--muted': '#5B4A5E',
  '--ink': '#2A0F2E',
  '--sun': '#F9D9DF',
  '--key-bg': '#F8C9D2',
  '--brand': '#65006E',
  '--brand-dark': '#4E0055',
  '--blob-2': '#FF4643',
  '--title-font': '"Fredoka", "Nunito", system-ui, sans-serif',
  '--title-weight': '600'
};

/* Inventions background: a faint pattern of light bulbs, gears, flasks and sparks. */
const INV_TILE = `<svg xmlns="http://www.w3.org/2000/svg" width="420" height="320" viewBox="0 0 420 320" fill="none" stroke-linecap="round" stroke-linejoin="round">
<g stroke="#B60025" stroke-width="3" opacity=".11"><path d="M60 44 a22 22 0 1 1 22 22 q-6 6 -6 16 h-32 q0 -10 -6 -16 a22 22 0 0 1 22 -22z" transform="translate(-6 -10) scale(.9)"/><path d="M52 86 h28 M56 94 h20"/></g>
<g stroke="#65006E" stroke-width="3" opacity=".10"><circle cx="330" cy="70" r="16"/><circle cx="330" cy="70" r="30" stroke-dasharray="9 8"/><circle cx="130" cy="240" r="12"/><circle cx="130" cy="240" r="24" stroke-dasharray="8 7"/></g>
<g stroke="#88004C" stroke-width="3" opacity=".10"><path d="M250 190 v-30 h16 v30 l16 32 q4 10 -6 10 h-36 q-10 0 -6 -10z M246 160 h24"/><path d="M30 190 v-24 h12 v24 l12 24 q3 8 -5 8 h-26 q-8 0 -5 -8z M26 166 h20"/></g>
<g stroke="#FF4643" stroke-width="3" opacity=".14"><path d="M190 40 l6 14 l14 6 l-14 6 l-6 14 l-6 -14 l-14 -6 l14 -6z"/><path d="M370 200 l5 11 l11 5 l-11 5 l-5 11 l-5 -11 l-11 -5 l11 -5z"/><path d="M20 292 q16 -16 32 0 q16 16 32 0"/></g>
<g stroke="#64009D" stroke-width="3" opacity=".10"><path d="M340 280 l24 -24 M352 258 l12 12 M332 288 l-6 6"/><path d="M200 280 h50 M214 280 v-16 h22 v16"/></g>
</svg>`;
const BULBLINE = `<svg xmlns="http://www.w3.org/2000/svg" width="360" height="40" viewBox="0 0 360 40" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M4 30 L60 24 L110 28 L170 14 L230 18 L300 6 L340 10" stroke="#FF4643" stroke-width="3.5"/><path d="M350 4 l3 6 l6 3 l-6 3 l-3 6 l-3 -6 l-6 -3 l6 -3z" fill="#FF4643" stroke="none"/></svg>`;

(() => {
  const L = 'body.smart[data-lesson="advanced_week_seven"]';
  const dark = { warm: '#8A001B', pres: '#4E0055', prac: '#6A003B', prod: '#B60025' };
  const css = `${L} { background-color: #FFFFFF; background-image: url("data:image/svg+xml,${encodeURIComponent(INV_TILE)}"); background-size: 420px 320px; }
${L} h1::after { content: ''; display: block; height: 30px; width: min(340px, 70%); margin: 8px auto 0; background: url("data:image/svg+xml,${encodeURIComponent(BULBLINE)}") center / contain no-repeat; }
${L} .so-hero h1::after { display: none; }
` + Object.entries(dark).map(([k, v]) => `${L}[data-section="${k}"] { --accent-dark: ${v}; }`).join('\n') + `
${L}[data-section="prod"] .btn:not(.ghost):not(.line), ${L}[data-section="prod"] .tool:not(.ghost), ${L}[data-section="prod"] .nav-btn.primary,
${L}[data-section="prod"] .kicker-chip, ${L}[data-section="prod"] .notes-body .when, ${L}[data-section="prod"] .prow.top .num,
${L}[data-section="prod"] .steps li.done::before, ${L}[data-section="prod"] .mcard.sel .tagnum, ${L}[data-section="prod"] .progress button.current > span,
${L}[data-section="prod"] .tile-head .tile-n { color: var(--ink); text-shadow: none; }
${L} .scoreboard b { color: #fff; }
${L}[data-section="prod"] .scoreboard b { color: var(--ink); }
${L} .hero-strip { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 10px; margin-top: 16px; }
${L} .hero-strip img { width: 100%; aspect-ratio: 3 / 4; object-fit: cover; object-position: top; border-radius: 14px; border: 3px solid rgba(255,255,255,.85); display: block; }
${L} .obj-g { display: inline-block; background: #65006E; color: #fff; border-radius: 8px; padding: 3px 12px; font-weight: 800; font-size: 14.5px; text-align: left; line-height: 1.35; }
${L} .pf-credit { font-size: 12px; color: var(--muted); margin: 0; }
${L} .vt-tabs { display: flex; flex-wrap: wrap; gap: 8px; margin: 6px 0 10px; }
${L} .vt-tab { font: inherit; font-weight: 800; padding: 8px 18px; border-radius: 12px; border: 2px solid #D9AFC0; background: #FCF3F6; color: var(--muted); cursor: pointer; }
${L} .vt-tab.on { background: #65006E; border-color: #65006E; color: #fff; }
${L} .icq ol { margin: 0; padding: 0; list-style: none; display: grid; gap: 8px; counter-reset: q; }
${L} .icq li { counter-increment: q; font-size: 19px; font-weight: 600; line-height: 1.9; }
${L} .icq li::before { content: counter(q); display: inline-grid; place-items: center; width: 26px; height: 26px; border-radius: 50%; background: #65006E; color: #fff; font-size: 13px; font-weight: 800; margin-right: 8px; }
${L} .ic-pair { display: inline-flex; gap: 4px; vertical-align: middle; margin: 0 2px; flex-wrap: wrap; }
${L} .ic-b { border: 2px solid #88004C; background: #EBD9F0; color: var(--ink); border-radius: 10px; padding: 1px 12px; font: inherit; font-weight: 800; cursor: pointer; }
${L} .ic-b:hover { transform: translateY(-2px); }
${L} .ic-b.good { background: #D8F0D8; border-color: #2E7D32; }
${L} .ic-b.bad { background: #FBD5D5; border-color: #B60025; text-decoration: line-through; }
${L} .wf-strip { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 10px; }
${L} .wf-fig { margin: 0; background: #fff; border: 2px solid var(--line-strong); border-radius: 16px; box-shadow: 0 4px 0 var(--line-strong); overflow: hidden; }
${L} .wf-fig img { width: 100%; aspect-ratio: 4 / 3; object-fit: cover; object-position: top; display: block; }
${L} .wf-fig figcaption { padding: 6px 8px 8px; font-weight: 800; font-size: 14px; color: #4E0055; line-height: 1.25; }
${L} .wf-fig figcaption small { display: block; font-weight: 600; color: var(--muted); font-size: 12px; }
${L} .fam { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 8px; margin-top: 8px; }
${L} .fam div { background: #F9D9DF; border: 2px solid #FF4643; border-radius: 12px; padding: 8px 6px; text-align: center; font-weight: 800; color: #4E0055; }
${L} .fam small { display: block; font-weight: 700; font-size: 12px; color: #B60025; text-transform: uppercase; letter-spacing: .04em; }
${L} .gw-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; }
${L} .gw-card { background: #fff; border: 3px solid #65006E; border-radius: 20px; box-shadow: 0 6px 0 #4E0055; padding: 14px 16px; display: grid; gap: 10px; align-content: start; }
${L} .gw-n { margin: 0; display: inline-grid; place-items: center; width: 30px; height: 30px; border-radius: 50%; background: #65006E; color: #fff; font-weight: 800; }
${L} .gw-clue { margin: 0; font-size: 17px; font-weight: 600; line-height: 1.45; }
${L} .gw-clue b { background: #F8C9D2; border-radius: 5px; padding: 0 4px; }
${L} .gw-ans { display: grid; grid-template-columns: 84px minmax(0, 1fr); gap: 10px; align-items: center; background: #F9D9DF; border: 2px solid #FF4643; border-radius: 14px; padding: 8px; animation: gwin .4s both; }
${L} .gw-ans[hidden] { display: none; }
${L} .gw-ans img { width: 84px; height: 100px; object-fit: cover; object-position: top; border-radius: 10px; display: block; }
${L} .gw-ans b { font-family: var(--title-font); font-size: 20px; color: #4E0055; }
${L} .gw-ans span { display: block; font-size: 13.5px; font-weight: 600; color: var(--muted); }
@keyframes gwin { from { opacity: 0; transform: scale(.9); } to { opacity: 1; transform: none; } }
${L} .pf-stage { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 6fr); gap: 22px; align-items: start; }
${L} .pf-card { border-radius: 22px; background: linear-gradient(160deg, #65006E, #88004C); color: #fff; border: 4px solid #fff; box-shadow: 0 8px 0 #D9AFC0; min-height: 280px; display: grid; place-items: center; text-align: center; padding: 22px; gap: 10px; align-content: center; }
${L} .pf-card .pf-q { font-family: var(--title-font); font-weight: 700; font-size: 96px; color: #FF4643; line-height: 1; }
${L} .pf-card h3 { margin: 0; font-size: clamp(26px, 3vw, 40px); color: #fff; }
${L} .pf-card p { margin: 0; font-weight: 700; font-size: 16px; opacity: .92; }
${L} .pf-info { background: #F9D9DF; border-color: #FF4643; display: grid; gap: 6px; }
${L} .pf-name { margin: 0; font-size: clamp(22px, 2.4vw, 30px); color: #65006E; }
${L} .pf-src li { margin: 5px 0; }
${L} .tally { display: grid; gap: 8px; }
${L} .tl-row { display: grid; grid-template-columns: minmax(0, 1fr) 36px 40px 36px; gap: 8px; align-items: center; font-weight: 700; }
${L} .tl-row button { border: 2px solid #65006E; background: #EBD9F0; border-radius: 10px; font: inherit; font-weight: 900; font-size: 18px; cursor: pointer; }
${L} .tl-row b { text-align: center; font-size: 22px; color: #65006E; }
${L} .fb-card { border: 3px dashed #65006E; background: #F9D9DF; text-align: center; display: grid; gap: 10px; justify-items: center; }
@media (max-width: 1000px) { ${L} .pf-stage, ${L} .gw-grid { grid-template-columns: 1fr; } ${L} .hero-strip, ${L} .wf-strip { grid-template-columns: repeat(3, minmax(0, 1fr)); } ${L} .fam { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
`;
  const st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);
})();

/* No audio in this class: everything is read, discussed or spoken. */
const CLIPS = {};

const EXPLAINER_LABEL = 'Student';
const EXPLAINER_ICON = 'student';

const hl = w => `<span class="mk mk-key">${w}</span>`;

/* Objectives (as written by the teacher) with the grammar inside each card. */
const OBJECTIVES = [
  ['users-three', 'Outline the qualities of a good role model and give your opinions about people who have made a difference in history.',
    'Grammar: superlative compound adjectives',
    '“Marie Curie is one of the best-known scientists in history.”'],
  ['lightbulb', 'Recognize and use different lexical concepts by expressing the importance of scientists and inventors.',
    'Grammar: word formation',
    '“invent → inventor · invention · inventive · inventively”']
];

/* Link for the class feedback form. */
const FEEDBACK_URL = 'https://docs.google.com/forms/d/e/1FAIpQLScuz0ovf_TUslSzZCjXWaKK6EDWyrTCGSREfmb0o3rgUoAasA/viewform';

/* ============================================================
   Photos: Wikimedia Commons, all public domain
   ============================================================ */
const CR = {
  curie: ['Henri Manuel', 'Public domain'],
  tesla: ['Napoleon Sarony', 'Public domain'],
  lovelace: ['Alfred Edward Chalon', 'Public domain'],
  edison: ['Louis Bachrach (restored by Michel Vuijlsteke)', 'Public domain'],
  einstein: ['Ferdinand Schmutzer (restored by Adam Cuerden)', 'Public domain'],
  bell: ['Moffett Studio', 'Public domain']
};
const credit = k => `${CR[k][0]} · ${CR[k][1]}`;
const img = (k, alt = '') => `<img src="assets/img/${k}.jpg" alt="${alt}">`;
const CREDITS_NOTE = `<li><b>Photo credits (Wikimedia Commons, all public domain):</b> ${Object.keys(CR).map(k => `${k}: ${credit(k)}`).join(' · ')}.</li>`;

const PEOPLE = {
  curie: { name: 'Marie Curie', years: '1867–1934' },
  tesla: { name: 'Nikola Tesla', years: '1856–1943' },
  lovelace: { name: 'Ada Lovelace', years: '1815–1852' },
  edison: { name: 'Thomas Edison', years: '1847–1931' },
  einstein: { name: 'Albert Einstein', years: '1879–1955' },
  bell: { name: 'Alexander Graham Bell', years: '1847–1922' }
};

/* ============================================================
   Shared helper: inline two-option choices ("{{correct|wrong}}"), shuffled when rendered
   ============================================================ */
const icq = (id, items) => `<div class="card icq" data-icq="${id}" data-n="${items.length}">
  <ol>${items.map(t => `<li>${t.replace(/\{\{([^|}]+)\|([^}]+)\}\}/g, (m, g, b) => {
    const a = [`<button class="ic-b" data-ok="1">${g}</button>`, `<button class="ic-b">${b}</button>`];
    if (Math.random() < .5) a.reverse();
    return `<span class="ic-pair">${a.join('')}</span>`;
  })}</li>`).join('')}</ol>
  <div class="row" style="margin-top:10px"><span class="scoreboard">Correct <b class="ic-n">0</b>/${items.length}</span><button class="btn ghost ic-reset">${ic('arrow-counter-clockwise')} Reset</button></div>
</div>`;
function mountIcq(root) {
  $$('.icq', root).forEach(box => {
    const n = $('.ic-n', box); let ok = 0;
    $$('.ic-pair', box).forEach(p => $$('.ic-b', p).forEach(b => b.addEventListener('click', () => {
      if (p.dataset.done) return;
      p.dataset.done = '1';
      const good = !!b.dataset.ok;
      b.classList.add(good ? 'good' : 'bad');
      if (!good) $$('.ic-b', p).find(x => x.dataset.ok).classList.add('good'); else { ok++; n.textContent = ok; if (ok === +box.dataset.n) confetti(30); }
    })));
    $('.ic-reset', box).addEventListener('click', () => {
      ok = 0; n.textContent = 0;
      $$('.ic-pair', box).forEach(p => { delete p.dataset.done; $$('.ic-b', p).forEach(b => b.classList.remove('good', 'bad')); });
    });
  });
}

/* ============================================================
   Content data
   ============================================================ */
/* Slide 3: role-model qualities and expressions of importance. */
const QUALITIES = [
  ['resilient', 'able to recover quickly after difficulties or failure'],
  ['visionary', 'having clear, creative ideas about what the future could be'],
  ['selfless', 'caring more about other people than about yourself'],
  ['persistent', 'continuing to try even when things are very difficult'],
  ['pioneering', 'being the first to try new ideas or methods'],
  ['open-minded', 'willing to consider new ideas and different opinions']
];
const IMPORTANCE = [
  ['make a difference', 'have a real, positive effect on people or on the world'],
  ['pave the way for', 'make it possible or easier for others to do something later'],
  ['break new ground', 'do something completely new in a field'],
  ['a breakthrough', 'an important discovery or achievement that solves a problem'],
  ['leave a legacy', 'leave something important that people remember and use after you are gone'],
  ['be ahead of your time', 'have ideas that people do not understand until many years later']
];
const IMP_EX = [
  'Teachers can make a difference in a child’s life.', 'Ada Lovelace paved the way for modern programmers.', 'Marie Curie broke new ground in the study of radioactivity.',
  'The polio vaccine was a major medical breakthrough.', 'Edison left a legacy of more than 1,000 patents.', 'Tesla was ahead of his time: wireless energy is still being studied today.'
];
const QUAL_EX = [
  'After thousands of failed tests, she stayed resilient.', 'A visionary leader imagines solutions before others see the problem.', 'A selfless doctor treats patients for free.',
  'Edison was persistent: he tested thousands of materials for the light bulb.', 'Curie was a pioneering woman in science.', 'Good scientists are open-minded: they change their minds when the data change.'
];

/* Slide 6: word formation gap-fill (profiles). */
const WF_ITEMS = [
  { t: 'Marie Curie’s ___ of radium and polonium changed modern science.', opts: ['discover', 'discovery', 'discoverable', 'discovering'], a: 'discovery', fb: 'a noun after “’s”' },
  { t: 'She was the first woman to win a Nobel Prize, a remarkable ___.', opts: ['achieve', 'achievement', 'achievable', 'achievingly'], a: 'achievement', fb: 'a / remarkable + noun: -ment' },
  { t: 'Her ___ in a poorly equipped lab impressed everyone.', opts: ['persist', 'persistent', 'persistence', 'persistently'], a: 'persistence', fb: 'Her ___ = noun: -ence' },
  { t: 'Ada Lovelace was a ___ thinker who imagined that machines could make music.', opts: ['create', 'creation', 'creative', 'creatively'], a: 'creative', fb: 'a ___ noun → adjective: -ive' },
  { t: 'Tesla’s ___ ideas about wireless energy were ahead of his time.', opts: ['innovate', 'innovation', 'innovative', 'innovatively'], a: 'innovative', fb: 'adjective before a noun: -ive' },
  { t: 'Alexander Graham Bell was the ___ of the first practical telephone.', opts: ['invent', 'inventor', 'inventive', 'invention'], a: 'inventor', fb: 'a person: -or' },
  { t: 'Einstein’s theories were so complex that many people ___ them at first.', opts: ['understood', 'misunderstood', 'overunderstood', 'disunderstood'], a: 'misunderstood', fb: 'prefix mis- = wrongly' },
  { t: 'Scientists around the world work ___ to share their results.', opts: ['collaborate', 'collaboration', 'collaborative', 'collaboratively'], a: 'collaboratively', fb: 'adverb of “work”: -ly' }
];

/* Slide 8: guess who. */
const GUESS = [
  { k: 'edison', clue: 'This American was one of the <b>hardest-working</b> inventors in history. He held more than 1,000 U.S. patents, and one of his <b>best-known</b> inventions is a practical electric light bulb.', note: 'Qualities: persistent, hard-working. Left a legacy of more than 1,000 patents.' },
  { k: 'curie', clue: 'This scientist was the first woman to win a Nobel Prize and the first person to win it twice. She discovered two elements, polonium and radium, and she is among the <b>best-respected</b> women in science.', note: 'Qualities: resilient, pioneering, determined.' },
  { k: 'tesla', clue: 'Born in what is now Croatia, this engineer’s <b>most far-reaching</b> work was on alternating current (AC), the system that brings electricity to our homes.', note: 'Qualities: visionary, innovative. Ahead of his time.' },
  { k: 'lovelace', clue: 'In the 1840s, this mathematician wrote notes about an early computing machine. They include what many people call the first computer program, one of the <b>most forward-thinking</b> ideas of her time.', note: 'Qualities: creative, visionary. Paved the way for programmers.' },
  { k: 'einstein', clue: 'Probably the <b>best-known</b> scientist of the twentieth century, he won the Nobel Prize in Physics in 1921 and is famous for his theory of relativity.', note: 'Qualities: curious, open-minded, imaginative.' },
  { k: 'bell', clue: 'This Scottish-born inventor patented the telephone in 1876, one of the most <b>life-changing</b> inventions of the nineteenth century.', note: 'Qualities: inventive, determined. Broke new ground in communication.' }
];

/* Slide 9: nomination categories. */
const CATS = [
  { icon: 'first-aid-kit', name: 'Medicine and health', ex: 'Alexander Fleming (penicillin) · Jonas Salk (polio vaccine)' },
  { icon: 'laptop', name: 'Computers and technology', ex: 'Grace Hopper (programming languages) · Tim Berners-Lee (the World Wide Web)' },
  { icon: 'rocket-launch', name: 'Space and discovery', ex: 'Katherine Johnson (NASA mathematician) · Neil Armstrong' },
  { icon: 'smiley-wink', name: 'The wittiest everyday invention', ex: 'Spencer Silver and Art Fry (Post-it Notes) · George de Mestral (Velcro)' },
  { icon: 'plant', name: 'Environment and energy', ex: 'Wangari Maathai (the Green Belt Movement) · Nikola Tesla (AC power)' },
  { icon: 'heart', name: 'Someone in your own life', ex: 'A teacher, a grandparent, a coach, a boss: anyone who made a difference to you' }
];

const VOTES = [[ic('smiley-sad', 'fill'), 'Not yet'], [ic('smiley', 'fill'), 'Almost'], [ic('smiley-wink', 'fill'), 'I’ve got it!']];

const SLIDES = [
  /* ---------------- 1 ---------------- */
  {
    section: 'warm', start: 0, dur: 2, title: 'Welcome to SMART ONLINE',
    body: () => `
      <div class="so-hero">
        <img class="so-hero-logo" src="../shared/img/smart-online-logo.png" alt="SMART ONLINE">
        <h1>Welcome to SMART ONLINE!</h1>
        <div class="so-class"><span>Advanced · Week 7</span><span class="topic">Witty Inventions</span></div>
        <div class="hero-strip">${['curie', 'tesla', 'lovelace', 'edison', 'einstein', 'bell'].map(k => img(k, PEOPLE[k].name)).join('')}</div>
      </div>
      <h3 style="margin:6px 0 0">${ic('target')} Today’s objectives</h3>
      <div class="grid-2">
        ${OBJECTIVES.map(([icon, t, g, ex]) => `<div class="card center objective-one"><div class="icon-badge" style="margin:0 auto 14px">${ic(icon)}</div><p>${t}</p><p class="small" style="margin:10px 0 0"><span class="obj-g">${g}</span></p><p style="margin:8px 0 0;font-size:17px;font-weight:600;color:var(--muted);line-height:1.4"><i>${ex}</i></p></div>`).join('')}
      </div>`,
    notes: `
      <p class="when">0:00–0:02 · 2 min · a 40-minute class</p>
      <ul>
        <li>Welcome students to SMART ONLINE. Spin the wheel (<kbd>R</kbd>): one student reads each objective, including the grammar and the example.</li>
        <li>Hook: “Look at the six faces. Do you know any of them? What did they do?” Take two quick answers. Don’t explain any grammar.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Marie Curie, Nikola Tesla, Ada Lovelace, Thomas Edison, Albert Einstein, Alexander Graham Bell. Students may know two or three; the rest come back on slides 5 and 8.</li></ul>
      <h4>Materials</h4>
      <ul>${CREDITS_NOTE}</ul>`
  },

  /* ---------------- 2 ---------------- */
  {
    section: 'warm', start: 2, dur: 2, title: 'Warm-up: accidental inventions, true or false?',
    body: () => `
      <h1>Accidental <em>inventions</em></h1>
      <p class="lead big"><b>Some of the wittiest inventions were happy accidents.</b> Decide if each story is <b>true</b> or <b>false</b>, then click to check.</p>
      ${choices('acc', [
        { t: 'Post-it Notes started with a glue that was <b>too weak</b>: a scientist wanted a super-strong glue and made the opposite.', a: 'A', fb: '<b>True.</b> It was 1968 at 3M. Years later a colleague used the weak, reusable glue for bookmarks.' },
        { t: 'The microwave oven was invented after a <b>candy bar melted</b> in an engineer’s pocket near a radar machine.', a: 'A', fb: '<b>True.</b> Percy Spencer was testing radar equipment in the 1940s. (It’s a famous story!)' },
        { t: 'Velcro was invented by <b>NASA</b> to keep astronauts’ tools from floating away.', a: 'B', fb: '<b>False.</b> A Swiss engineer, George de Mestral, copied the tiny hooks of burrs that stuck to his dog’s fur. NASA only made it famous.' },
        { t: 'Bubble wrap was first sold as <b>wallpaper</b>.', a: 'A', fb: '<b>True.</b> The inventors wanted a textured wallpaper in the 1950s. It didn’t sell, so they tried packaging.' },
        { t: 'The Slinky was invented by a <b>chef</b> who dropped a spring into a pot.', a: 'B', fb: '<b>False.</b> A naval engineer, Richard James, watched a spring fall off a shelf and “walk” across the floor.' },
        { t: 'In 1975 a man sold more than a million <b>pet rocks</b>: plain rocks in a box with a manual.', a: 'A', fb: '<b>True.</b> Gary Dahl’s joke “pet” became a fad and made him rich.' }
      ])}
      <div class="row"><button class="btn ghost" data-reset-choices="acc">${ic('arrow-counter-clockwise')} Reset answers</button></div>
      <div class="card"><h4>${ic('chat-circle-dots')} Quick talk</h4><p class="small">Which invention surprised you most? Is a witty idea less important than a serious one? Why (not)?</p></div>
      ${picker('warm', { label: 'Who answers?' })}`,
    notes: `
      <p class="when">0:02–0:04 · 2 min · warm-up: stories behind inventions (no grammar explanation)</p>
      <ul>
        <li>Read each story. Students type T or F in the chat (waterfall <kbd>W</kbd>), then click the majority answer. Read the explanation aloud.</li>
        <li>Spin the wheel for the quick talk. Don’t correct grammar; listen for superlatives and for any words with <i>-tion</i>, <i>-or</i>, <i>-ive</i>: they come back on slides 4 and 5.</li>
      </ul>
      <h4>Answers</h4>
      <ul><li>1 True · 2 True · 3 False (a Swiss engineer, de Mestral) · 4 True · 5 False (a naval engineer, Richard James) · 6 True (Gary Dahl).</li></ul>`
  },

  /* ---------------- 3 ---------------- */
  {
    section: 'pres', start: 4, dur: 3, title: 'Vocabulary: role-model qualities and the importance of inventors',
    body: () => `
      <h1>What makes a <em>role model?</em></h1>
      <p class="lead big"><b>Match each word or expression with its meaning</b> in both sets. Number on the left, letter on the right: “3 is B!”</p>
      <div class="vt-tabs" id="vq-tabs"><button class="vt-tab on" data-s="a">${ic('medal')} Qualities (6)</button><button class="vt-tab" data-s="b">${ic('flask')} The importance of scientists and inventors (6)</button></div>
      <div id="vq-a">${match('vqa', QUALITIES.map(([w, d]) => [`<b>${w}</b>`, d]), { left: 'Quality', right: 'Meaning' })}</div>
      <div id="vq-b" hidden>${match('vqb', IMPORTANCE.map(([w, d]) => [`<b>${w}</b>`, d]), { left: 'Expression', right: 'Meaning' })}</div>
      ${reveal('Show an example for each one', `<div class="card tint"><ol class="small" style="margin:0;padding-left:22px;display:grid;gap:4px">${QUALITIES.map(([w], i) => `<li><b>${w}</b>: <i>${QUAL_EX[i]}</i></li>`).concat(IMPORTANCE.map(([w], i) => `<li><b>${w}</b>: <i>${IMP_EX[i]}</i></li>`)).join('')}</ol></div>`, 'btn ghost')}
      <div class="card"><h4>${ic('chat-circle-dots')} Quick talk</h4><p class="small">Which <b>quality</b> is the most important in a role model? Who has been a role model for you? Which <b>expression</b> would you use to describe a scientist you admire?</p></div>
      ${picker('vocab', { label: 'Who answers?' })}`,
    mount: root => {
      const tabs = $$('.vt-tab', root), A = $('#vq-a', root), B = $('#vq-b', root);
      tabs.forEach(t => t.addEventListener('click', () => {
        tabs.forEach(x => x.classList.toggle('on', x === t));
        A.hidden = t.dataset.s !== 'a'; B.hidden = t.dataset.s !== 'b';
      }));
    },
    notes: `
      <p class="when">0:04–0:07 · 3 min · vocabulary: qualities and expressions of importance</p>
      <ul>
        <li><b>Match (2 min):</b> students call out matches (number + letter) in the chat or aloud. Do the qualities first, then click the second tab (the importance of scientists and inventors).</li>
        <li><b>Examples (30 s):</b> click <b>Show an example</b> and read three aloud. Point out that several qualities are <b>adjectives from nouns or verbs</b> (<i>persist → persistent</i>, <i>pioneer → pioneering</i>): this prepares slide 4.</li>
        <li><b>Talk (30 s):</b> spin the wheel for the quick question. Accept any opinion that uses at least one quality.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul>${QUALITIES.concat(IMPORTANCE).map(([w, d]) => `<li><b>${w}</b>: ${d}.</li>`).join('')}</ul>`
  },

  /* ---------------- 4 ---------------- */
  {
    section: 'pres', start: 7, dur: 5, title: 'Discover: inside the words',
    body: () => `
      <h1>Inside the <em>words</em></h1>
      <p class="lead big"><b>Scientists and inventors give us a lot of words.</b> Look at the highlighted word in each sentence. What kind of word is it? Look at how it <u>ends</u>.</p>
      ${choices('wf', [
        { t: `The telephone was an ${hl('invention')} that connected the world.`, a: 'A', fb: 'noun: a thing. Ending <b>-tion</b>.' },
        { t: `The ${hl('researcher')} shared the prize with her team.`, a: 'A', fb: 'noun: a person. Ending <b>-er</b>.' },
        { t: `Edison’s ${hl('persistence')} paid off after thousands of tests.`, a: 'A', fb: 'noun: a quality. Ending <b>-ence</b>.' },
        { t: `Scientists often ${hl('collaborate')} with colleagues abroad.`, a: 'B', fb: 'verb: an action. Ending <b>-ate</b>.' },
        { t: `Many labs now ${hl('modernize')} their equipment.`, a: 'B', fb: 'verb: an action. Ending <b>-ize</b>.' },
        { t: `Tesla’s ideas were truly ${hl('innovative')}.`, a: 'C', fb: 'adjective: describes “ideas”. Ending <b>-ive</b>.' },
        { t: `Lovelace thought ${hl('creatively')} about machines.`, a: 'D', fb: 'adverb: how she thought. Ending <b>-ly</b>.' },
        { t: `It was an ${hl('unbelievable')} breakthrough.`, a: 'C', fb: 'adjective. Prefix <b>un-</b> + ending <b>-able</b>.' }
      ], ['noun', 'verb', 'adjective', 'adverb'])}
      <div class="row"><button class="btn ghost" data-reset-choices="wf">${ic('arrow-counter-clockwise')} Reset answers</button></div>
      <div class="card"><h4>${ic('lightbulb')} Think and talk</h4><p class="small">Which endings did you use as clues? Look at the family <b>invent · inventor · invention · inventive · inventively</b>: what changes, and what stays the same? Can you add <b>-tion</b> to <i>collaborate</i>? What happens to the last letter? Don’t answer yet: click <b>Show what we discovered</b>.</p>
        <div class="fam"><div><small>verb</small>invent</div><div><small>person</small>inventor</div><div><small>thing</small>invention</div><div><small>adjective</small>inventive</div><div><small>adverb</small>inventively</div></div></div>
      ${reveal('Show what we discovered', `<div class="card tint discovery"><h4>${ic('lightbulb')} What we discovered: one root, many words</h4>
        <div class="table-wrap"><table>
          <tr><th>Word class</th><th>Typical endings</th><th>Examples</th></tr>
          <tr><td><b>Noun: thing or idea</b></td><td><b>-tion / -sion, -ment, -ity, -ness, -ance / -ence, -ery / -y</b></td><td><i>invention, achievement, creativity, persistence, discovery</i></td></tr>
          <tr><td><b>Noun: person</b></td><td><b>-er / -or, -ist, -ian</b></td><td><i>researcher, inventor, scientist, physician</i></td></tr>
          <tr><td><b>Verb</b></td><td><b>-ize, -ify, -en, -ate</b></td><td><i>modernize, simplify, strengthen, collaborate</i></td></tr>
          <tr><td><b>Adjective</b></td><td><b>-ive, -ous, -ful, -al, -able / -ible, -ic, -less</b></td><td><i>innovative, ambitious, successful, influential, remarkable, scientific, fearless</i></td></tr>
          <tr><td><b>Adverb</b></td><td><b>-ly</b></td><td><i>creatively, collaboratively</i></td></tr>
          <tr><td><b>Prefixes</b></td><td><b>un-, in- / im- / ir- / il-</b> (not) · <b>dis-</b> (opposite) · <b>mis-</b> (wrongly) · <b>re-</b> (again) · <b>over- / under-</b></td><td><i>unbelievable, impossible, disagree, misunderstand, reinvent, overestimate</i></td></tr>
        </table></div>
        <p class="note"><b>Watch for changes:</b> the spelling can change (<i>create → creation → creative</i>, <i>happy → happiness</i>), the stress can move (<i>INvent → inVENtion</i>), and some endings make different words with different meanings (<i>inventor</i> = person, <i>invention</i> = thing). When you find a gap in a text, decide first: noun, verb, adjective or adverb?</p>
      </div>`)}
      ${picker('wf', { label: 'Who answers?' })}`,
    notes: `
      <p class="when">0:07–0:12 · 5 min · presentation (inductive): word formation</p>
      <ul>
        <li><b>Notice (2 min):</b> read each sentence. Students type the word class (noun, verb, adjective or adverb) in the chat (waterfall <kbd>W</kbd>), then click the majority answer. Ask: “How did you know?” Collect the endings on the board.</li>
        <li><b>Think and talk (1 min):</b> the <b>invent</b> family. Collect ideas <b>without</b> confirming: endings change the word class; the root stays.</li>
        <li><b>Discover (1.5 min):</b> click <b>Show what we discovered</b>. Stress person vs thing (<i>inventor</i> / <i>invention</i>), and the spelling and stress changes.</li>
        <li><b>Check (30 s):</b> spin the wheel: “Give me the noun, adjective and adverb for <i>create</i>.” (creation · creative · creatively)</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>1 noun · 2 noun · 3 noun · 4 verb · 5 verb · 6 adjective · 7 adverb · 8 adjective. Typical errors: <i>creative</i> as an adverb (<i>She thought creative</i>), <i>collaborate</i> as a noun, <i>unbelievable</i> as an adverb.</li></ul>`
  },

  /* ---------------- 5 ---------------- */
  {
    section: 'pres', start: 12, dur: 6, title: 'Discover: the greatest of them all',
    body: () => `
      <h1>The <em>Hall of Fame</em></h1>
      <p class="lead big"><b>Six people who made a difference.</b> In each sentence below, click the form that sounds right. Look at the <u>hyphenated</u> words and at the words before them.</p>
      <div class="wf-strip">${Object.keys(PEOPLE).map(k => `<figure class="wf-fig">${img(k, PEOPLE[k].name)}<figcaption>${PEOPLE[k].name}<small>${PEOPLE[k].years}</small></figcaption></figure>`).join('')}</div>
      ${icq('s1', [
        'Marie Curie is one of {{the best-known|the most best-known}} scientists in history.',
        'Edison, with more than 1,000 patents, was one of {{the hardest-working|the most hardest-working}} inventors of his time.',
        'Tesla’s work on alternating current may be {{the most far-reaching|the more far-reaching}} idea in the history of electricity.',
        'Einstein’s essays are some of {{the most thought-provoking|the thought-provokingest}} writing I have ever read.',
        'Bell’s telephone is among {{the longest-lasting|the most longest-lasting}} inventions of the nineteenth century.',
        'Ada Lovelace was one of {{the most forward-thinking|most forward-thinking}} people of her time.'])}
      <div class="card"><h4>${ic('lightbulb')} Think and talk</h4><p class="small">What kind of words are <i>well-known, hard-working, long-lasting, far-reaching</i>? How many parts do they have? When do we use <i>-est</i>, and when <i>most</i>? What happens to <i>well</i>? What word comes before every superlative? Don’t answer yet: click <b>Show what we discovered</b>.</p></div>
      ${reveal('Show what we discovered', `<div class="card tint discovery"><h4>${ic('lightbulb')} What we discovered: superlative compound adjectives</h4>
        <p class="small" style="margin:0 0 8px">A <b>compound adjective</b> joins two words to describe a noun, usually <b>adjective or adverb + participle</b> (<i>-ing / -ed</i>): <i>well-known, hard-working, long-lasting, far-reaching, thought-provoking, open-minded</i>.</p>
        <div class="table-wrap"><table>
          <tr><th>First word</th><th>Superlative</th><th>Example</th></tr>
          <tr><td><b>one syllable</b> (hard, long, high, fast)</td><td><b>the + -est</b> on the first word</td><td><i>the <b>hardest</b>-working · the <b>longest</b>-lasting · the <b>highest</b>-paid · the <b>fastest</b>-growing</i></td></tr>
          <tr><td><b>well / good</b></td><td><b>the best-…</b></td><td><i>well-known → the <b>best</b>-known · well-loved → the <b>best</b>-loved</i></td></tr>
          <tr><td><b>longer first word</b> (far-, thought-, forward-, open-)</td><td><b>the most + compound</b></td><td><i>the <b>most</b> far-reaching · the <b>most</b> thought-provoking · the <b>most</b> open-minded</i></td></tr>
        </table></div>
        <p class="note"><b>Remember:</b> <i>the</i> comes before the superlative, we often say <i>one of the</i> + plural noun, and we mark the superlative <b>once</b> (<i>the hardest-working</i>, not <i>the most hardest-working</i>). Use the hyphen before a noun (<i>the best-known scientist</i>), but not after <i>be</i> (<i>She is best known for radium</i>). <i>The most well-known</i> is also common in everyday English.</p>
      </div>`)}
      <p class="pf-credit" style="text-align:center">Photos: Wikimedia Commons, public domain (credits in the teacher notes).</p>
      ${picker('sup', { label: 'Who answers?' })}`,
    mount: root => mountIcq(root),
    notes: `
      <p class="when">0:12–0:18 · 6 min · presentation (inductive): superlative compound adjectives</p>
      <ul>
        <li><b>Notice (2.5 min):</b> point to each portrait and ask “Who is it?”. Students click the form that sounds right in each sentence (green or red). Don’t explain yet; ask “Why did you choose that form?”</li>
        <li><b>Think and talk (1.5 min):</b> in pairs (breakout) or the chat. Collect ideas <b>without</b> confirming: two words joined by a hyphen, <i>-est</i> on the first word, <i>most</i> for the longer ones.</li>
        <li><b>Discover (1.5 min):</b> click <b>Show what we discovered</b>. Stress the three patterns: short first word + <i>-est</i>; well/good → best; longer first word → <i>most</i>. Note the hyphen rule.</li>
        <li><b>Check (30 s):</b> spin the wheel: “Make a superlative with <i>fast-growing</i>, <i>well-respected</i> and <i>eye-catching</i>.” (the fastest-growing · the best-respected / most well-respected · the most eye-catching)</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Answers: the best-known · the hardest-working · the most far-reaching · the most thought-provoking · the longest-lasting · the most forward-thinking. Typical errors: <i>the most best-known</i>, <i>the most hardest-working</i>, <i>the more far-reaching</i> (comparative), <i>one of most…</i> (missing <i>the</i>).</li></ul>
      <h4>Materials</h4>
      <ul>${CREDITS_NOTE}</ul>`
  },

  /* ---------------- 6 ---------------- */
  {
    section: 'prac', start: 18, dur: 4, title: 'Controlled practice: the word forge',
    body: () => `
      <h1>The word <em>forge</em></h1>
      <p class="lead big"><b>Choose the correct form of the word</b> to complete each profile of a scientist or an inventor. First decide: noun, verb, adjective or adverb?</p>
      ${gapfill('forge', WF_ITEMS, { buttons: true })}
      ${picker('forge', { label: 'Who answers?' })}`,
    notes: `
      <p class="when">0:18–0:22 · 4 min · controlled practice: word formation</p>
      <ul>
        <li>Spin the wheel for each sentence. The student first says the <b>word class</b> the gap needs, then chooses the word. Students can answer in the chat (waterfall <kbd>W</kbd>).</li>
        <li>Click <b>Check answers</b> when the group agrees. For each wrong answer ask: “What ending told you?”</li>
        <li>If time allows: “Say the noun, adjective and adverb for <i>invent / create / achieve</i>.”</li>
      </ul>
      <h4>Answers</h4>
      <ul><li>discovery · achievement · persistence · creative · innovative · inventor · misunderstood · collaboratively.</li></ul>`
  },

  /* ---------------- 7 ---------------- */
  {
    section: 'prac', start: 22, dur: 4, title: 'Controlled practice: the Inventors’ Awards',
    body: () => `
      <h1>The Inventors’ <em>Awards</em></h1>
      <p class="lead big"><b>Write the superlative form</b> of the compound adjective in brackets. Use <b>one or two words</b> in each gap.</p>
      ${opengap('awards', `<h4>Awards night in Boston</h4>
        <p>Last night the city honored its brightest minds. Dr. Lena Park, one of the ___ (well-known) names in robotics, won the grand prize. She called the lab’s technicians “the ___ (hard-working) team in the country.” Her ___ (far-reaching) invention yet is a robot arm that helps surgeons.</p>
        <p>The prize for the ___ (long-lasting) battery went to a student team from Texas, whose start-up is now the ___ (fast-growing) company in the state. Dr. Park’s speech was easily the ___ (thought-provoking) of the night, and the panel, led by ___ (open-minded) judge Maya Ortiz, said the decision was not easy.</p>`, [
        { a: ['best-known', 'best known', 'most well-known', 'most well known'], fb: 'well-known → best-known' },
        { a: ['hardest-working', 'hardest working'], fb: 'hard → hardest' },
        { a: ['most far-reaching', 'most far reaching'], fb: 'longer first word → most' },
        { a: ['longest-lasting', 'longest lasting'], fb: 'long → longest' },
        { a: ['fastest-growing', 'fastest growing'], fb: 'fast → fastest' },
        { a: ['most thought-provoking', 'most thought provoking'], fb: 'longer first word → most' },
        { a: ['most open-minded', 'most open minded'], fb: 'longer first word → most' }
      ])}
      ${picker('awards', { label: 'Who answers?' })}`,
    notes: `
      <p class="when">0:22–0:26 · 4 min · controlled practice: superlative compound adjectives</p>
      <ul>
        <li>Students read the article silently (1 min) and type their seven answers in one message (waterfall <kbd>W</kbd>). Then they type them into the gaps, or you spin the wheel for each gap.</li>
        <li>Click <b>Check answers</b>. For each wrong answer ask: “Is the first word short? Is it <i>well</i>?”</li>
        <li>Accept <i>most well-known</i> for gap 1, and also an answer without the hyphen. The spelling and the <i>the</i> before the gap are given.</li>
      </ul>
      <h4>Answers</h4>
      <ul><li>best-known (most well-known) · hardest-working · most far-reaching · longest-lasting · fastest-growing · most thought-provoking · most open-minded.</li></ul>`
  },

  /* ---------------- 8 ---------------- */
  {
    section: 'prac', start: 26, dur: 4, title: 'Semi-controlled practice: who am I?',
    body: () => `
      <h1>Who is <em>it?</em></h1>
      <p class="lead big"><b>Read each clue and guess the person.</b> Say it in the chat or aloud, then click <b>Who is it?</b> to check. Then tell the class which <b>quality</b> fits and give your opinion.</p>
      <div class="row"><span class="scoreboard">Revealed <b id="gw-n">0</b>/${GUESS.length}</span><button class="btn ghost" id="gw-reset">${ic('arrow-counter-clockwise')} Hide all</button></div>
      <div class="gw-grid">${GUESS.map((g, i) => `<div class="gw-card" data-i="${i}"><p class="gw-n">${i + 1}</p><p class="gw-clue">${g.clue}</p>
        <div class="gw-ans" hidden><img src="assets/img/${g.k}.jpg" alt="${PEOPLE[g.k].name}"><div><b>${PEOPLE[g.k].name}</b><span>${PEOPLE[g.k].years}</span><span>${g.note}</span></div></div>
        <button class="btn ghost gw-btn">${ic('eye')} Who is it?</button></div>`).join('')}</div>
      <div class="card"><h4>${ic('chat-circle-dots')} Say it</h4><p class="small"><b>Quality:</b> I think … was <i>resilient / visionary / persistent / pioneering</i> because… · <b>Opinion:</b> In my opinion, … is the <i>best-known / most far-reaching…</i> · <b>Importance:</b> … <i>made a difference / paved the way for / broke new ground.</i></p></div>
      ${picker('guess', { label: 'Who answers?' })}`,
    mount: root => {
      const n = $('#gw-n', root);
      const count = () => { n.textContent = $$('.gw-ans:not([hidden])', root).length; };
      $$('.gw-card', root).forEach(card => $('.gw-btn', card).addEventListener('click', () => {
        const a = $('.gw-ans', card); a.hidden = !a.hidden; count();
        if ($$('.gw-ans:not([hidden])', root).length === GUESS.length) confetti(30);
      }));
      $('#gw-reset', root).addEventListener('click', () => { $$('.gw-ans', root).forEach(a => { a.hidden = true; }); count(); });
    },
    notes: `
      <p class="when">0:26–0:30 · 4 min · semi-controlled practice: speaking with the target language</p>
      <ul>
        <li>Read a clue aloud (or spin the wheel for a student to read it). Students guess in the chat. Click <b>Who is it?</b> to show the photo.</li>
        <li>Then the student says <b>which quality</b> fits the person (slide 3) and <b>one opinion</b> using a superlative compound adjective. Example: “I think Curie was resilient. In my opinion she is one of the most inspiring scientists ever.”</li>
        <li>The clues use highlighted superlative compound adjectives and word-formation words (<i>invention, inventor, innovative</i>). Ask students to underline them.</li>
        <li>Correct only the target language: <i>the</i> + superlative, <i>-est</i> or <i>most</i>, and the word class.</li>
      </ul>
      <h4>Answers</h4>
      <ul>${GUESS.map((g, i) => `<li>${i + 1}. ${PEOPLE[g.k].name} (${PEOPLE[g.k].years}).</li>`).join('')}</ul>
      <h4>Materials</h4>
      <ul>${CREDITS_NOTE}</ul>`
  },

  /* ---------------- 9 ---------------- */
  {
    section: 'prod', start: 30, dur: 7, title: 'Production: nominate a role model',
    body: () => `
      <h1>The Role Model <em>Hall of Fame</em></h1>
      <p class="lead big"><b>One student at a time.</b> 1) Draw a category. 2) Prepare. 3) Speak: <b>nominate</b> someone who made a difference, <b>outline the qualities</b> that make them a good role model, and <b>give your opinion</b> about why they matter. The class votes!</p>
      <div class="pf-stage">
        <div class="pf-left">
          <div class="pf-card" id="pf-card"><span class="pf-q">?</span><p>Click <b>Draw a category</b></p></div>
          <div class="row" style="justify-content:center;margin-top:14px">
            <button class="btn" id="pf-show">${ic('cards')} Draw a category</button>
            <button class="btn line" id="pf-names">${ic('users-three')} Wheel of names</button>
          </div>
          <p class="small muted" style="text-align:center;margin-top:6px" id="pf-left">0/${CATS.length} categories drawn</p>
        </div>
        <div class="pf-right" style="display:grid;gap:14px">
          <div class="card pf-info" id="pf-info"><h3 class="pf-name">Your nomination</h3><p class="small muted">Draw a category to see ideas and three prompts.</p></div>
          ${timerDemo(60, '1 · Prepare your ideas (1 min)', 'Choose your nominee. Notes: two qualities, one invention or achievement, one opinion')}
          ${timerDemo(90, '2 · Speak (1 min 30 s)', 'Use two superlative compound adjectives and at least three word-formation words')}
        </div>
      </div>
      <div class="grid-2">
        <div class="card"><h4>${ic('chat-circle-dots')} Useful language</h4><p class="small">
          <b>Nominate:</b> I’d like to nominate … because he / she made a real difference in… · … broke new ground / paved the way for…<br>
          <b>Qualities:</b> resilient · visionary · selfless · persistent · pioneering · open-minded<br>
          <b>Superlatives:</b> the best-known · the hardest-working · the longest-lasting · the most far-reaching · the most thought-provoking · the most open-minded<br>
          <b>Word formation:</b> invent → inventor, invention, inventive · discover → discovery · achieve → achievement · create → creative, creatively</p></div>
        <div class="card"><h4>${ic('magnifying-glass')} Voters: tally what you hear</h4>
          <div class="tally">
            <div class="tl-row"><span>Superlative compound adjectives used correctly</span><button data-t="s" data-d="-1">−</button><b id="tl-s">0</b><button data-t="s" data-d="1">+</button></div>
            <div class="tl-row"><span>Word-formation words used correctly</span><button data-t="w" data-d="-1">−</button><b id="tl-w">0</b><button data-t="w" data-d="1">+</button></div>
            <div class="tl-row"><span>Role-model qualities named</span><button data-t="q" data-d="-1">−</button><b id="tl-q">0</b><button data-t="q" data-d="1">+</button></div>
          </div></div>
      </div>`,
    mount: root => {
      const card = $('#pf-card', root), info = $('#pf-info', root), btn = $('#pf-show', root), left = $('#pf-left', root);
      let deck = [], shown = 0;
      const shuffle = a => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(x => x[1]);
      const reset = () => { deck = shuffle(CATS.map((_, i) => i)); shown = 0; card.innerHTML = '<span class="pf-q">?</span><p>Click <b>Draw a category</b></p>'; left.textContent = `0/${CATS.length} categories drawn`; };
      btn.addEventListener('click', () => {
        if (!deck.length) reset();
        const c = CATS[deck.pop()]; shown++;
        card.innerHTML = `<span style="font-size:70px;line-height:1">${ic(c.icon, 'fill')}</span><h3>${c.name}</h3><p>Nominate someone who made a difference</p>`;
        info.innerHTML = `<h3 class="pf-name">${c.name}</h3><p class="small" style="margin:0"><b>Ideas for a nominee:</b> ${c.ex}. Or choose your own.</p>
          <ol class="pf-src"><li>Who is your nominee, and what are they known for?</li><li>Outline two qualities that make them a good role model.</li><li>Give your opinion: why did they make a difference? Use two superlatives, e.g. <i>the most far-reaching…, the best-known…</i></li></ol>`;
        left.textContent = `${shown}/${CATS.length} categories drawn`;
        confetti(15);
      });
      $('#pf-names', root).addEventListener('click', () => { if (typeof Wheel !== 'undefined') Wheel.open(); });
      const t = { s: 0, w: 0, q: 0 };
      $$('.tl-row button', root).forEach(b => b.addEventListener('click', () => {
        const k = b.dataset.t; t[k] = Math.max(0, t[k] + +b.dataset.d); $('#tl-' + k, root).textContent = t[k];
      }));
      reset();
    },
    notes: `
      <p class="when">0:30–0:37 · 7 min · production: nominate a role model and give your opinion</p>
      <ul>
        <li><b>Model (1 min):</b> click <b>Draw a category</b> yourself, start the 1-minute timer and think aloud: “I’d like to nominate Marie Curie. She was resilient and pioneering. She’s one of the best-known scientists in history, and her discovery of radium was one of the most far-reaching of her time. In my opinion, she made a real difference because she paved the way for women in science.” Then speak for 30 seconds.</li>
        <li><b>Turns (5 min):</b> click <b>Wheel of names</b> to choose the student, then <b>Draw a category</b>. <b>Step 1:</b> start the <b>1-minute preparation timer</b>. <b>Step 2:</b> start the <b>90-second speaking timer</b>: the student nominates, names two qualities and gives an opinion with two superlative compound adjectives and word-formation words. Aim for 3 students.</li>
        <li><b>Voters:</b> the rest of the class listens and clicks the tally buttons. After each turn, ask: “Which superlative did you hear? Was it correct?”</li>
        <li><b>Feedback (1 min):</b> correct only key language (<i>the</i> + -est / most, hyphens, the word class). Give each student one positive comment.</li>
        <li><b>Short on time:</b> everyone prepares together; two students speak; the rest write one superlative sentence about their nominee in the chat (waterfall <kbd>W</kbd>).</li>
        <li>Students may choose any person: a scientist, an inventor or someone in their own life.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>“I’d like to nominate Alexander Fleming. He was a persistent, open-minded scientist, and his discovery of penicillin is one of the most life-saving breakthroughs in medicine. In my opinion, he is the best-known doctor of the twentieth century because he paved the way for modern antibiotics.”</li></ul>`
  },

  /* ---------------- 10 ---------------- */
  {
    section: 'prod', start: 37, dur: 3, title: 'Exit ticket, homework & class feedback',
    body: () => `
      <h1>Exit ticket, <em>homework & feedback</em></h1>
      <div class="grid-2">
        <div class="card" style="display:grid;gap:14px">
          <h4>${ic('target')} Today’s objectives: can you do it? Vote!</h4>
          ${OBJECTIVES.map(([icon, t], i) => `<div class="obj-vote" data-objvote="${i}">
            <p><span class="icon-badge">${ic(icon)}</span><span>${t}</span></p>
            <div class="obj-vote-btns">${VOTES.map(([e, label], k) => `<button data-v="${k}" title="Add a vote"><span>${e}</span><small>${label}</small><b>0</b><i class="obj-vote-bar"></i></button>`).join('')}</div>
          </div>`).join('')}
          <div class="row"><button class="btn ghost" data-act="votes-reset">${ic('arrow-counter-clockwise')} Reset votes</button><span class="small muted">Click a button to add one vote.</span></div>
        </div>
        <div class="card" style="display:grid;gap:12px;align-content:start">
          <h4>${ic('house-line')} Homework</h4>
          <ul class="check-list">
            <li><label><input type="checkbox" data-hw="a"><span><b>Read and practice:</b> <a href="https://dictionary.cambridge.org/grammar/british-grammar/word-formation" target="_blank" rel="noopener">Cambridge Dictionary: word formation</a>. Then choose one root (for example <i>create</i>, <i>decide</i> or <i>act</i>) and write its noun, adjective and adverb in a sentence each.</span></label></li>
            <li><label><input type="checkbox" data-hw="b"><span><b>Read and practice:</b> <a href="https://www.grammar-monster.com/glossary/compound_adjectives.htm" target="_blank" rel="noopener">Grammar Monster: compound adjectives</a>. Then write 5 sentences about people you admire using superlative compound adjectives (<i>the best-known…, the most far-reaching…</i>).</span></label></li>
          </ul>
        </div>
      </div>
      <div class="card fb-card" style="padding:26px 24px">
        <h4 style="justify-content:center;font-size:clamp(20px,2.4vw,28px)">${ic('chat-teardrop-text')} Class feedback</h4>
        <p style="margin:0;font-size:17px">Your opinion helps us improve. It takes one minute!</p>
        <a class="btn" href="${FEEDBACK_URL}" target="_blank" rel="noopener">${ic('arrow-square-out')} Give your feedback</a>
      </div>
      <div class="card tint" style="text-align:center;padding:36px 32px">
        <p style="font-size:clamp(22px,2.6vw,30px);font-weight:800;color:var(--ink);margin-bottom:10px">Thank you for participating in this class!</p>
        <h4 style="justify-content:center;font-size:clamp(24px,3vw,36px);font-weight:900">Stay curious, be a role model and see you at SMART ONLINE! 💡🔬🌟</h4>
      </div>`,
    mount: root => {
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
    },
    notes: `
      <p class="when">0:37–0:40 · 3 min</p>
      <ul>
        <li><b>Vote:</b> one student reads each objective. Students tell you in the chat (or with thumbs up or down) if it is <i>Not yet</i>, <i>Almost</i> or <i>I’ve got it</i>. Click the button once for each vote; the bars show the class result. If many say “Not yet”, give one more example.</li>
        <li>Share 2–3 errors you noted on slides 6–9 and let the class correct them.</li>
        <li><b>Class feedback:</b> share the feedback link (the button opens the form) and give students one minute to answer.</li>
        <li>Show the two websites and send the links in the chat after class.</li>
      </ul>
      <h4>Materials</h4>
      <ul><li>The two websites and the class feedback link.</li></ul>`
  }
];
