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

/* Money background: a faint pattern of coins, rising bar charts, piggy banks and receipts. */
const MONEY_TILE = `<svg xmlns="http://www.w3.org/2000/svg" width="420" height="320" viewBox="0 0 420 320" fill="none" stroke-linecap="round" stroke-linejoin="round">
<g stroke="#B60025" stroke-width="3" opacity=".11"><circle cx="60" cy="62" r="24"/><path d="M60 48 v28 M52 54 q8 -8 16 0 q-8 8 -16 0 q8 8 16 0"/><circle cx="330" cy="250" r="24"/><path d="M330 236 v28 M322 242 q8 -8 16 0 q-8 8 -16 0 q8 8 16 0"/></g>
<g stroke="#65006E" stroke-width="3" opacity=".10"><path d="M230 120 v-26 M250 120 v-44 M270 120 v-60 M290 120 v-84 M224 124 h74"/><path d="M40 270 v-20 M58 270 v-34 M76 270 v-48 M34 274 h50"/></g>
<g stroke="#88004C" stroke-width="3" opacity=".10"><path d="M330 60 h56 v78 l-8 -6 -8 6 -8 -6 -8 6 -8 -6 -8 6 -8 -6 z M342 78 h32 M342 92 h32 M342 106 h20"/><path d="M120 190 q0 -26 28 -26 h30 q26 0 26 24 v10 q0 14 -14 14 h-6 v10 h-14 v-10 h-26 v10 h-14 v-10 q-10 -8 -10 -22z"/></g>
<g stroke="#FF4643" stroke-width="3" opacity=".13"><path d="M190 40 l10 -14 l10 14 l10 -14 l10 14"/><path d="M380 190 q-10 16 0 24 q10 -8 0 -24z"/><path d="M20 160 q-10 16 0 24 q10 -8 0 -24z"/></g>
</svg>`;
const COINLINE = `<svg xmlns="http://www.w3.org/2000/svg" width="360" height="40" viewBox="0 0 360 40" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M4 30 L60 24 L110 28 L170 14 L230 18 L300 6 L352 10" stroke="#FF4643" stroke-width="3.5"/><circle cx="352" cy="10" r="4" fill="#FF4643" stroke="none"/></svg>`;

(() => {
  const L = 'body.smart[data-lesson="advanced_week_six_point_two"]';
  const dark = { warm: '#8A001B', pres: '#4E0055', prac: '#6A003B', prod: '#B60025' };
  const css = `${L} { background-color: #FFFFFF; background-image: url("data:image/svg+xml,${encodeURIComponent(MONEY_TILE)}"); background-size: 420px 320px; }
${L} h1::after { content: ''; display: block; height: 30px; width: min(340px, 70%); margin: 8px auto 0; background: url("data:image/svg+xml,${encodeURIComponent(COINLINE)}") center / contain no-repeat; }
${L} .so-hero h1::after { display: none; }
` + Object.entries(dark).map(([k, v]) => `${L}[data-section="${k}"] { --accent-dark: ${v}; }`).join('\n') + `
${L}[data-section="prod"] .btn:not(.ghost):not(.line), ${L}[data-section="prod"] .tool:not(.ghost), ${L}[data-section="prod"] .nav-btn.primary,
${L}[data-section="prod"] .kicker-chip, ${L}[data-section="prod"] .notes-body .when, ${L}[data-section="prod"] .prow.top .num,
${L}[data-section="prod"] .steps li.done::before, ${L}[data-section="prod"] .mcard.sel .tagnum, ${L}[data-section="prod"] .progress button.current > span,
${L}[data-section="prod"] .tile-head .tile-n { color: var(--ink); text-shadow: none; }
${L} .scoreboard b { color: #fff; }
${L}[data-section="prod"] .scoreboard b { color: var(--ink); }
${L} .hero-strip { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 10px; margin-top: 16px; }
${L} .hero-strip img { width: 100%; aspect-ratio: 4 / 3; object-fit: cover; border-radius: 14px; border: 3px solid rgba(255,255,255,.85); display: block; }
${L} .obj-g { display: inline-block; background: #65006E; color: #fff; border-radius: 8px; padding: 3px 12px; font-weight: 800; font-size: 14.5px; text-align: left; line-height: 1.35; }
${L} .ph-tag { display: inline-block; justify-self: start; background: #65006E; color: #fff; border-radius: 6px; padding: 1px 9px; font-weight: 800; font-size: 12.5px; letter-spacing: .03em; }
${L} .pf-credit { font-size: 12px; color: var(--muted); margin: 0; }
${L} .qz-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }
${L} .qz-q { display: grid; grid-template-columns: 150px minmax(0, 1fr); gap: 14px; align-items: center; background: #fff; border: 2px solid var(--line-strong); border-radius: 18px; box-shadow: 0 4px 0 var(--line-strong); padding: 10px; }
${L} .qz-q img { width: 150px; height: 112px; object-fit: cover; border-radius: 12px; display: block; }
${L} .qz-q p { margin: 0 0 6px; font-weight: 800; font-size: 16.5px; color: #4E0055; }
${L} .qz-opts { display: grid; gap: 6px; }
${L} .qz-o { border: 2px solid #88004C; background: #EBD9F0; color: var(--ink); border-radius: 12px; padding: 6px 10px; font: inherit; font-weight: 700; font-size: 14.5px; text-align: left; cursor: pointer; }
${L} .qz-o.on { background: #65006E; color: #fff; border-color: #65006E; }
${L} .qz-res { background: #F9D9DF; border: 3px solid #FF4643; border-radius: 18px; padding: 14px 20px; display: grid; gap: 6px; animation: gtin .4s both; }
${L} .qz-res h3 { margin: 0; font-size: 26px; color: #65006E; }
@keyframes gtin { from { opacity: 0; transform: translateX(-18px); } to { opacity: 1; transform: none; } }
${L} .vt-tabs { display: flex; flex-wrap: wrap; gap: 8px; margin: 6px 0 10px; }
${L} .vt-tab { font: inherit; font-weight: 800; padding: 8px 18px; border-radius: 12px; border: 2px solid #D9AFC0; background: #FCF3F6; color: var(--muted); cursor: pointer; }
${L} .vt-tab.on { background: #65006E; border-color: #65006E; color: #fff; }
${L} .icq ol { margin: 0; padding: 0; list-style: none; display: grid; gap: 8px; counter-reset: q; }
${L} .icq li { counter-increment: q; font-size: 19px; font-weight: 600; line-height: 1.9; }
${L} .icq li::before { content: counter(q); display: inline-grid; place-items: center; width: 26px; height: 26px; border-radius: 50%; background: #65006E; color: #fff; font-size: 13px; font-weight: 800; margin-right: 8px; }
${L} .ic-pair { display: inline-flex; gap: 4px; vertical-align: middle; margin: 0 2px; }
${L} .ic-b { border: 2px solid #88004C; background: #EBD9F0; color: var(--ink); border-radius: 10px; padding: 1px 12px; font: inherit; font-weight: 800; cursor: pointer; }
${L} .ic-b:hover { transform: translateY(-2px); }
${L} .ic-b.good { background: #D8F0D8; border-color: #2E7D32; }
${L} .ic-b.bad { background: #FBD5D5; border-color: #B60025; text-decoration: line-through; }
${L} .rc-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }
${L} .rcpt { background: #fff; border: 2px solid var(--line-strong); border-radius: 6px 6px 0 0; padding: 12px 16px 20px; font-family: "Courier New", ui-monospace, monospace; position: relative; box-shadow: 0 4px 0 var(--line-strong); --zz: conic-gradient(from -45deg at bottom, transparent 90deg, #fff 0) 0 100% / 16px 10px repeat-x; }
${L} .rcpt h4 { margin: 0 0 6px; font-family: var(--title-font); color: #65006E; letter-spacing: .08em; text-transform: uppercase; border-bottom: 2px dashed #D9AFC0; padding-bottom: 6px; }
${L} .rcpt p { margin: 4px 0; font-size: 15px; line-height: 1.4; }
${L} .rcpt .mk-key, ${L} .rcpt b { background: #F8C9D2; border-radius: 5px; padding: 0 4px; font-weight: 800; color: #2A0F2E; }
${L} .rcpt .vb { background: #65006E; color: #fff; border-radius: 5px; padding: 0 5px; font-weight: 800; }
${L} .rcpt hr { border: 0; border-top: 2px dotted #D9AFC0; margin: 6px 0; }
${L} .rcpt.c2 h4 { color: #88004C; } ${L} .rcpt.c3 h4 { color: #B60025; } ${L} .rcpt.c4 h4 { color: #6A003B; }
${L} .sl-cards { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; }
${L} .sl-card { background: #fff; border: 2px solid var(--line-strong); border-radius: 16px; padding: 12px 14px; display: grid; gap: 8px; box-shadow: 0 4px 0 var(--line-strong); align-content: start; }
${L} .sl-card q { font-family: var(--title-font); font-weight: 600; font-size: 21px; color: #4E0055; quotes: "“" "”"; }
${L} .fc-stage { position: relative; min-height: 250px; margin: 10px 0; overflow: hidden; padding: 6px; }
${L} .fc-card { background: #fff; border: 3px solid #65006E; border-radius: 20px; padding: 18px 22px; box-shadow: 0 6px 0 #4E0055; display: grid; gap: 10px; animation: fc-in .45s ease-out; }
${L} .fc-card.out { animation: fc-out .6s ease-in forwards; }
${L} .fc-q { margin: 0; font-size: clamp(20px, 2.2vw, 28px); font-weight: 800; color: #4E0055; }
${L} .fc-opt { border: 2px solid #88004C; background: #EBD9F0; color: var(--ink); border-radius: 14px; padding: 10px 16px; font: inherit; font-weight: 700; text-align: left; cursor: pointer; }
${L} .fc-opt b { display: inline-grid; place-items: center; width: 28px; height: 28px; border-radius: 50%; background: #65006E; color: #fff; margin-right: 10px; }
${L} .fc-opt.good { background: #D8F0D8; border-color: #2E7D32; }
${L} .fc-opt.bad { background: #FBD5D5; border-color: #B60025; }
${L} .fc-card.done .fc-opt { pointer-events: none; }
${L} .fc-why { margin: 0; font-weight: 600; color: var(--muted); min-height: 1.4em; }
${L} .fc-end { text-align: center; display: grid; gap: 8px; justify-items: center; animation: fc-in .45s ease-out; }
@keyframes fc-in { from { transform: translateY(40px) scale(.9); opacity: 0; } to { transform: none; opacity: 1; } }
@keyframes fc-out { to { transform: translate(120%, -60%) rotate(18deg); opacity: 0; } }
${L} .aud-doc { background: #fff; border: 3px solid #65006E; border-radius: 10px; padding: 8px 16px; box-shadow: 0 6px 0 #4E0055; display: grid; gap: 0; }
${L} .aud-head { display: flex; justify-content: space-between; font-family: "Courier New", monospace; font-weight: 800; color: #65006E; border-bottom: 3px double #D9AFC0; padding: 6px 0; letter-spacing: .06em; }
${L} .aud-row { display: grid; grid-template-columns: 30px minmax(0, 1fr) auto; gap: 10px; align-items: center; padding: 7px 0; border-bottom: 1px dashed #D9AFC0; }
${L} .aud-row:last-child { border-bottom: 0; }
${L} .aud-n { display: grid; place-items: center; width: 26px; height: 26px; border-radius: 50%; background: #65006E; color: #fff; font-weight: 800; font-size: 13px; }
${L} .aud-t { font-size: 18px; font-weight: 600; }
${L} .aud-fix { display: block; font-size: 14.5px; font-weight: 800; color: #2E7D32; }
${L} .aud-btns { display: flex; gap: 6px; }
${L} .aud-btn { border: 2px solid #65006E; background: #EBD9F0; color: var(--ink); border-radius: 10px; padding: 4px 12px; font: inherit; font-weight: 800; cursor: pointer; }
${L} .aud-btn.no { border-color: #B60025; background: #F8C9D2; }
${L} .aud-row.right .aud-t { color: #2E7D32; } ${L} .aud-row.right { background: #F0FAF0; }
${L} .aud-row.wrong { background: #FBE9E9; } ${L} .aud-row.wrong .aud-t { color: #B60025; }
${L} .aud-stamp { font-family: "Courier New", monospace; font-weight: 900; letter-spacing: .08em; font-size: 14px; padding: 3px 10px; border: 3px solid currentColor; border-radius: 6px; transform: rotate(-6deg); }
${L} .aud-stamp.ok { color: #2E7D32; } ${L} .aud-stamp.fl { color: #B60025; }
${L} .dice-row { display: flex; gap: 22px; justify-content: center; margin: 14px 0; flex-wrap: wrap; }
${L} .die { min-width: 240px; padding: 26px 24px; text-align: center; font-family: var(--title-font); font-weight: 700; font-size: 38px; color: #fff; background: #65006E; border-radius: 26px; box-shadow: 0 8px 0 #4E0055; }
${L} .die.d2 { background: #B60025; box-shadow: 0 8px 0 #8A001B; font-size: 30px; }
${L} .die.roll { animation: dieroll .5s ease-out; }
@keyframes dieroll { from { transform: rotate(-200deg) scale(.5); opacity: .2; } to { transform: none; opacity: 1; } }
${L} .dice-hint { text-align: center; background: #F9D9DF; border: 2px solid #FF4643; border-radius: 12px; padding: 10px; font-weight: 700; margin: 0 0 10px; }
${L} .pf-stage { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 6fr); gap: 22px; align-items: start; }
${L} .pf-photo { position: relative; border-radius: 20px; overflow: hidden; background: #F9D9DF; border: 4px solid #fff; box-shadow: 0 8px 0 #D9AFC0; aspect-ratio: 4 / 3; display: grid; place-items: center; width: 100%; max-width: 500px; margin: 0 auto; }
${L} .pf-photo img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
${L} .pf-q { font-family: var(--title-font); font-weight: 700; font-size: 96px; color: #B60025; }
${L} .pf-info { background: #F9D9DF; border-color: #FF4643; display: grid; gap: 6px; }
${L} .pf-name { margin: 0; font-size: clamp(22px, 2.4vw, 30px); color: #65006E; }
${L} .pf-meta { margin: 0; font-weight: 800; color: #B60025; font-size: 14.5px; letter-spacing: .03em; text-transform: uppercase; }
${L} .pf-src li { margin: 5px 0; }
${L} .stance { display: flex; flex-wrap: wrap; gap: 6px; margin: 6px 0; }
${L} .st { border: 2px solid #88004C; background: #EBD9F0; color: var(--ink); border-radius: 999px; padding: 4px 12px; font: inherit; font-weight: 700; font-size: 13px; cursor: pointer; }
${L} .st.on { background: #65006E; color: #fff; border-color: #65006E; }
${L} .tally { display: grid; gap: 8px; }
${L} .tl-row { display: grid; grid-template-columns: minmax(0, 1fr) 36px 40px 36px; gap: 8px; align-items: center; font-weight: 700; }
${L} .tl-row button { border: 2px solid #65006E; background: #EBD9F0; border-radius: 10px; font: inherit; font-weight: 900; font-size: 18px; cursor: pointer; }
${L} .tl-row b { text-align: center; font-size: 22px; color: #65006E; }
${L} .fb-card { border: 3px dashed #65006E; background: #F9D9DF; text-align: center; display: grid; gap: 10px; justify-items: center; }
@media (max-width: 1000px) { ${L} .qz-grid, ${L} .rc-grid, ${L} .sl-cards, ${L} .pf-stage { grid-template-columns: 1fr; } ${L} .hero-strip { grid-template-columns: 1fr 1fr; } }
`;
  const st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);
})();

/* ============================================================
   Audio: one short fictional radio show (neural-voice recording in audio/MM.mp3;
   the browser voices are the fallback)
   ============================================================ */
const CLIPS = {
  MM: {
    title: 'Money Matters', level: 'C1', length: '49 s', rate: .95,
    lines: [
      { s: 'Tom', v: 'm2', t: 'Welcome to Money Matters. Today: the new Northway Bank campaign, “Be your own [[key|gravy train]].” Honestly, I [[key|suggest that the bank drop]] that slogan.' },
      { s: 'Sara', v: 'f3', t: 'Really? [[key|A great deal of the feedback has]] been positive, and [[key|a number of customers have]] opened savings accounts since the ads started.' },
      { s: 'Tom', v: 'm2', t: 'Maybe, but [[key|the number of complaints is]] growing too. [[key|Neither of the posters explains]] the fees, and regulators [[key|insist that every ad state]] the interest rate clearly.' },
      { s: 'Sara', v: 'f3', t: 'Fair point. [[key|It’s essential that the bank not mislead]] anyone. Still, [[key|if I were]] the marketing director, I’d keep the humor, because [[key|none of the rival ads is]] memorable.' },
      { s: 'Tom', v: 'm2', t: 'Perhaps. But [[key|the majority of my friends]] who [[key|live from hand to mouth find]] it insulting.' }
    ]
  }
};

const FC = [
  { q: 'Tom believes the posters are clear about the cost of the accounts.', o: { A: 'Probably true', B: 'Probably false', C: 'We can’t tell' }, a: 'B', why: '“Neither of the posters explains the fees.”' },
  { q: 'The bank is going to change its slogan.', o: { A: 'Probably true', B: 'Probably false', C: 'We can’t tell' }, a: 'C', why: 'Nobody says what the bank will decide: Tom only suggests dropping it.' },
  { q: 'Sara thinks the campaign has worked, at least partly.', o: { A: 'Probably true', B: 'Probably false', C: 'We can’t tell' }, a: 'A', why: 'Positive feedback and new savings accounts since the ads started.' }
];

const EXPLAINER_LABEL = 'Student';
const EXPLAINER_ICON = 'student';

const hl = w => `<span class="mk mk-key">${w}</span>`;

/* Objectives (as written by the teacher) with the grammar inside each card. */
const OBJECTIVES = [
  ['megaphone', 'Agree or disagree when discussing effective advertisement using the subjunctive',
    'Grammar: the subjunctive (suggest / insist / recommend that…; It’s essential that…; if I were…)',
    '“I suggest that the slogan be shorter.” · “If I were you, I’d cut it.”'],
  ['magnifying-glass', 'Inspect correctness in language and the use of financial transactions using subject-verb agreement with quantifiers',
    'Grammar: subject-verb agreement with quantifiers and collective nouns',
    '“A large number of payments were late.” · “Everyone has a budget.”']
];

/* Link for the class feedback form. */
const FEEDBACK_URL = 'https://docs.google.com/forms/d/e/1FAIpQLScuz0ovf_TUslSzZCjXWaKK6EDWyrTCGSREfmb0o3rgUoAasA/viewform';

/* ============================================================
   Photos: Wikimedia Commons, free licences
   ============================================================ */
const CR = {
  piggy: ['Abraham', 'CC0'], atm: ['WrS.tm.pl', 'CC0'], billboard: ['Fons Heijnsbroek', 'CC0'],
  shopping: ['Donald Trung Quoc Don', 'CC BY-SA 4.0'], dollars: ['United States Department of the Treasury', 'Public domain'],
  cards: ['Lotus Head', 'CC BY-SA 2.5'], nyse: ['Carol M. Highsmith', 'Public domain'], calc: ['ubahnverleih', 'CC0']
};
const credit = k => `${CR[k][0]} · ${CR[k][1]}`;
const img = (k, alt = '') => `<img src="assets/img/${k}.jpg" alt="${alt}">`;
const CREDITS_NOTE = `<li><b>Photo credits (Wikimedia Commons):</b> ${Object.keys(CR).map(k => `${k}: ${credit(k)}`).join(' · ')}.</li>`;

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
/* Slide 2: money style quiz. */
const QUIZ = [
  { k: 'dollars', q: 'You get an unexpected $200 bonus. You…', o: ['put all of it in savings.', 'save half and enjoy the rest.', 'buy something you’ve wanted right away.'] },
  { k: 'cards', q: 'The check arrives after dinner with friends. You…', o: ['pay exactly for what you ate.', 'split the bill evenly.', 'pay for everyone and say “my treat!”'] },
  { k: 'shopping', q: 'There’s a huge sale at the mall. You…', o: ['walk right past the stores.', 'only buy what’s on your list.', 'come home with five shopping bags.'] },
  { k: 'atm', q: 'At the end of the month, your account…', o: ['has more money than at the start.', 'has about the same.', 'is almost empty.'] }
];
const STYLES = [
  ['The Saver', 'You love a rainy-day fund. Some people might call that being thrifty… others might say a cheapskate!'],
  ['The Balancer', 'You keep a healthy mix of saving and spending, and you try to balance the books every month.'],
  ['The Spender', 'You enjoy your money while you have it. Does your friend group say you have money to burn?']
];

/* Slide 3: idioms (spending style and the economy). */
const IDIOMS_A = [
  ['be a cheapskate', 'a person who hates spending money, even on small things'],
  ['go Dutch', 'each person pays their own part of the bill'],
  ['have money to burn', 'have so much money that you can spend it carelessly'],
  ['tighten your belt', 'spend less because money is short'],
  ['live from hand to mouth', 'earn just enough to get by, with nothing saved']
];
const IDIOMS_B = [
  ['balance the books', 'make sure the money coming in equals the money going out'],
  ['cook the books', 'change financial records dishonestly'],
  ['a gravy train', 'a job or situation that brings a lot of money for little effort'],
  ['a golden handshake', 'a large payment given to someone who leaves a company'],
  ['bring home the bacon', 'earn the money that supports a family'],
  ['a nest egg', 'money saved for the future, such as for retirement'],
  ['Money doesn’t grow on trees.', 'money is limited, so we can’t spend it carelessly']
];
const IDIOM_EX = [
  'My uncle is a cheapskate: he never leaves a tip.', 'Let’s go Dutch: you pay for your pasta and I’ll pay for my salad.', 'She buys a new phone every year; she must have money to burn.',
  'Prices are up, so we’ll have to tighten our belts this winter.', 'After losing his job, he lived from hand to mouth for a year.',
  'The accountant worked all weekend to balance the books.', 'The CEO went to jail for cooking the books.', 'He got a job as a “consultant” with no clients: what a gravy train!',
  'When she left the company, she received a golden handshake of $200,000.', 'She works two jobs to bring home the bacon.', 'He has a nice nest egg for retirement.', '“Stop ordering things online! Money doesn’t grow on trees.”'
];

/* Slide 4: slogans for a first reaction. */
const SLOGANS = [
  { q: 'Spend now. Worry later.', m: 'I disagree. I’d suggest that the bank not encourage people to overspend. It’s essential that ads be responsible.' },
  { q: 'Your nest egg deserves a nap.', m: 'I agree it’s memorable, but if I were the director, I would insist that the ad mention the interest rate.' },
  { q: 'Money doesn’t grow on trees. We do.', m: 'I agree. It’s witty, and I recommend that the company keep it for the whole campaign.' }
];

/* Slide 7: the auditor (text, is it correct?, fix). */
const AUDIT = [
  ['A large number of transactions was flagged by the system.', false, 'A large number of transactions <b>were</b> flagged.'],
  ['The number of overdrafts has dropped this quarter.', true, ''],
  ['The manager insisted that every invoice is checked twice.', false, '…that every invoice <b>be</b> checked twice.'],
  ['Everyone in the finance team have received the new statement.', false, 'Everyone … <b>has</b> received.'],
  ['It is essential that the client sign the form before the wire transfer.', true, ''],
  ['Two thirds of the budget were spent on TV ads.', false, 'Two thirds of the budget <b>was</b> spent (budget is singular).'],
  ['The board has approved the new budget.', true, ''],
  ['The auditor recommended that the company doesn’t cook the books.', false, '…that the company <b>not cook</b> the books.'],
  ['Lots of money are wasted on ads that nobody remembers.', false, 'Lots of money <b>is</b> wasted (money is uncountable).'],
  ['If I were the CFO, I would cancel the golden handshake.', true, '']
];

/* Slide 8: idiom + structure roller. */
const DICE_I = ['be a cheapskate', 'go Dutch', 'have money to burn', 'tighten your belt', 'live from hand to mouth', 'balance the books', 'cook the books', 'a gravy train', 'a golden handshake', 'bring home the bacon', 'a nest egg', 'Money doesn’t grow on trees'];
const DICE_S = [
  ['I suggest that…', 'I suggest that + subject + base verb'], ['It’s essential that…', 'It’s essential that + subject + base verb'], ['If I were…', 'If I were…, I would…'],
  ['A large number of…', 'A large number of + plural noun + plural verb'], ['The number of…', 'The number of + plural noun + singular verb'], ['Everyone / No one…', 'Everyone / No one + singular verb'],
  ['Two thirds of…', 'Fraction + of + noun (the noun decides the verb)'], ['The majority of…', 'The majority of + noun (the noun decides the verb)'], ['The committee / The board…', 'A collective noun as one unit: singular verb (U.S.)']
];

/* Slide 9: ad concepts (fictional) with campaign data. */
const ADS = [
  { k: 'piggy', slogan: 'Your nest egg deserves a nap.', med: 'Savings app · billboards', data: ['8,000 new savers in three months', 'Most of the users are under 30', 'Two thirds of the budget went to billboards'] },
  { k: 'cards', slogan: 'Spend now. Worry later.', med: 'Credit card · TV', data: ['2 million views, a great deal of buzz', 'A number of customers complained about interest', 'The majority of the viewers are teenagers'] },
  { k: 'shopping', slogan: 'Go Dutch. Go digital.', med: 'Bill-splitting app · social media', data: ['50,000 downloads in one month', 'Half of the users split a bill every week', 'A small number of refund requests'] },
  { k: 'atm', slogan: 'Money doesn’t grow on trees. We do.', med: 'Green bank · radio', data: ['1,200 trees planted', 'Neither the radio ad nor the website lists the fees', 'None of the competitors plants trees'] },
  { k: 'dollars', slogan: 'Retire early on the gravy train.', med: 'Investment fund · newspapers', data: ['A great deal of money goes to fees', 'The number of clients dropped by 10%', 'Every client gets a monthly statement'] },
  { k: 'nyse', slogan: 'Tighten your belt. Loosen your smile.', med: 'Budgeting app · podcasts', data: ['Everyone in the focus group remembered the slogan', 'A minority of the listeners downloaded the app', 'The marketing team has asked for a bigger budget'] }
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
        <div class="so-class"><span>Advanced · Week 6.2</span><span class="topic">Funds and Finances</span></div>
        <div class="hero-strip">${['dollars', 'piggy', 'cards', 'atm'].map(k => img(k, '')).join('')}</div>
      </div>
      <h3 style="margin:6px 0 0">${ic('target')} Today’s objectives</h3>
      <div class="grid-2">
        ${OBJECTIVES.map(([icon, t, g, ex]) => `<div class="card center objective-one"><div class="icon-badge" style="margin:0 auto 14px">${ic(icon)}</div><p>${t}</p><p class="small" style="margin:10px 0 0"><span class="obj-g">${g}</span></p><p style="margin:8px 0 0;font-size:17px;font-weight:600;color:var(--muted);line-height:1.4"><i>${ex}</i></p></div>`).join('')}
      </div>`,
    notes: `
      <p class="when">0:00–0:02 · 2 min · a 40-minute class</p>
      <ul>
        <li>Welcome students to SMART ONLINE. Spin the wheel (<kbd>R</kbd>): one student reads each objective, including the grammar and the examples.</li>
        <li>Hook: “Think of an ad that made you buy something. Why did it work?” Take two quick answers. Don’t explain any grammar.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Natural answers about ads: humor, celebrities, music, a catchy slogan, a discount. Cameras on, “Hello!” in the chat.</li></ul>
      <h4>Materials</h4>
      <ul>${CREDITS_NOTE}</ul>`
  },

  /* ---------------- 2 ---------------- */
  {
    section: 'warm', start: 2, dur: 2, title: 'Warm-up: what is your spending style?',
    body: () => `
      <h1>What’s your <em>money style?</em></h1>
      <p class="lead big"><b>Answer the four questions</b> by clicking the option that sounds most like you. Your result appears at the end.</p>
      <div class="qz-grid">${QUIZ.map((q, i) => `<div class="qz-q" data-q="${i}">${img(q.k, '')}<div><p>${i + 1}. ${q.q}</p><div class="qz-opts">${q.o.map((o, k) => `<button class="qz-o" data-k="${k}">${'ABC'[k]} · ${o}</button>`).join('')}</div></div></div>`).join('')}</div>
      <div id="qz-res" style="margin-top:12px"></div>
      <div class="row"><button class="btn ghost" id="qz-reset">${ic('arrow-counter-clockwise')} Start again</button></div>
      <p class="pf-credit" style="text-align:center">Photos: Wikimedia Commons, free licences (credits in the teacher notes).</p>
      ${picker('warm', { label: 'Who answers?' })}`,
    mount: root => {
      const ans = []; const res = $('#qz-res', root);
      $$('.qz-q', root).forEach((box, i) => $$('.qz-o', box).forEach(b => b.addEventListener('click', () => {
        $$('.qz-o', box).forEach(x => x.classList.remove('on')); b.classList.add('on'); ans[i] = +b.dataset.k;
        if (ans.filter(x => x !== undefined).length === QUIZ.length) {
          const c = [0, 0, 0]; ans.forEach(x => c[x]++);
          const top = c.indexOf(Math.max(...c)); const [name, txt] = STYLES[c.filter(x => x === c[top]).length > 1 ? 1 : top];
          res.innerHTML = `<div class="qz-res"><h3>${name}</h3><p style="margin:0">${txt}</p><p class="small muted" style="margin:0"><b>Talk:</b> Do you agree with your result? Is your spending style the same as your family’s? How do ads change the way we spend?</p></div>`;
          confetti(25);
        }
      })));
      $('#qz-reset', root).addEventListener('click', () => { ans.length = 0; res.innerHTML = ''; $$('.qz-o', root).forEach(x => x.classList.remove('on')); });
    },
    notes: `
      <p class="when">0:02–0:04 · 2 min · warm-up: talk about money habits (no grammar explanation)</p>
      <ul>
        <li>Students answer the quiz in their heads or in the chat (A, B or C for each question). Click their answers to see the result, or answer yourself as a model.</li>
        <li>Spin the wheel: “Do you agree with your result? How do ads change the way you spend?” Follow up: “Is a bank ad different from a clothing ad?”</li>
        <li>Don’t correct grammar. Listen for opinions about advertising and for any quantifiers or <i>should / suggest</i> structures; they come back on slides 4 and 5.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Personal answers. Typical ideas: ads create needs, “buy now, pay later” is dangerous, social media influencers, sales make people spend more than they planned.</li></ul>
      <h4>Materials</h4>
      <ul>${CREDITS_NOTE}</ul>`
  },

  /* ---------------- 3 ---------------- */
  {
    section: 'pres', start: 4, dur: 3, title: 'Vocabulary: spending styles and money expressions',
    body: () => `
      <h1>Money <em>expressions</em></h1>
      <p class="lead big"><b>Match each expression with its meaning</b> in both sets. Number on the left, letter on the right: “3 is B!”</p>
      <div class="vt-tabs" id="mi-tabs"><button class="vt-tab on" data-s="a">${ic('shopping-bag')} Spending style (5)</button><button class="vt-tab" data-s="b">${ic('chart-line-up')} Finances and the economy (7)</button></div>
      <div id="mi-a">${match('mia', IDIOMS_A.map(([w, d]) => [`<b>${w}</b>`, d]), { left: 'Expression', right: 'Meaning' })}</div>
      <div id="mi-b" hidden>${match('mib', IDIOMS_B.map(([w, d]) => [`<b>${w}</b>`, d]), { left: 'Expression', right: 'Meaning' })}</div>
      ${reveal('Show an example for each expression', `<div class="card tint"><ol class="small" style="margin:0;padding-left:22px;display:grid;gap:4px">${IDIOMS_A.concat(IDIOMS_B).map(([w], i) => `<li><b>${w}</b>: <i>${IDIOM_EX[i]}</i></li>`).join('')}</ol></div>`, 'btn ghost')}
      <div class="card"><h4>${ic('chat-circle-dots')} Quick talk</h4><p class="small">Which expressions are <b>positive</b>, which are <b>negative</b> and which are <b>neutral</b>? Which one describes you or someone you know?</p></div>
      ${picker('vocab', { label: 'Who answers?' })}`,
    mount: root => {
      const tabs = $$('.vt-tab', root), A = $('#mi-a', root), B = $('#mi-b', root);
      tabs.forEach(t => t.addEventListener('click', () => {
        tabs.forEach(x => x.classList.toggle('on', x === t));
        A.hidden = t.dataset.s !== 'a'; B.hidden = t.dataset.s !== 'b';
      }));
    },
    notes: `
      <p class="when">0:04–0:07 · 3 min · vocabulary: spending style and finance expressions</p>
      <ul>
        <li><b>Match (2 min):</b> students call out matches (number + letter) in the chat or aloud. Do the first set (spending style), then click the second tab (finances and the economy).</li>
        <li><b>Examples (30 s):</b> click <b>Show an example</b> and read two or three aloud. Point out register: <i>cheapskate</i> is negative; <i>thrifty</i> is the positive word for the same behavior.</li>
        <li><b>Talk (30 s):</b> spin the wheel for the quick question.</li>
        <li>These expressions appear in the next slides (slogans, receipts) and in the listening.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul>${IDIOMS_A.concat(IDIOMS_B).map(([w, d]) => `<li><b>${w}</b>: ${d}.</li>`).join('')}</ul>`
  },

  /* ---------------- 4 ---------------- */
  {
    section: 'pres', start: 7, dur: 5, title: 'Discover: verbs after suggestions and wishes',
    body: () => `
      <h1>In the <em>boardroom</em></h1>
      <p class="lead big"><b>The marketing team is discussing an ad campaign.</b> In each sentence, click the verb form that sounds right. Then compare your choices with a partner.</p>
      <div class="so-two" style="display:grid;grid-template-columns:minmax(0,3fr) minmax(0,7fr);gap:18px;align-items:start">
        <div class="wu-photo" style="border-radius:20px;overflow:hidden;border:4px solid #fff;box-shadow:0 8px 0 #D9AFC0"><img src="assets/img/billboard.jpg" alt="A billboard on a city street" style="width:100%;height:100%;max-height:560px;object-fit:cover;display:block"></div>
        <div style="display:grid;gap:12px">
          <h4 style="margin:0">${ic('chats')} Recommendations</h4>
          ${icq('s1', [
            'The director insisted that the slogan {{be|is}} shorter.',
            'I recommend that she {{review|reviews}} the budget before Friday.',
            'The board demanded that no more money {{be|is}} spent on the old campaign.',
            'We suggest that the company {{not use|doesn’t use}} celebrities.'])}
          <h4 style="margin:0">${ic('lightbulb')} Opinions</h4>
          ${icq('s2', [
            'It’s essential that the ad {{reflect|reflects}} the brand’s values.',
            'It is vital that every customer {{understand|understands}} the fees.'])}
          <h4 style="margin:0">${ic('sparkle')} Imagining</h4>
          ${icq('s3', [
            'If the ad {{were|will be}} shorter, more people would watch it.',
            'I wish the slogan {{were|would be}} easier to remember.',
            'He spends money as if it {{were|is}} growing on trees.'])}
        </div>
      </div>
      <div class="card"><h4>${ic('lightbulb')} Think and talk</h4><p class="small">Look at the verb after <i>that</i>: does it change for <i>he, she</i> or <i>it</i>? How do we make it negative? What do <i>insist, recommend, demand, suggest</i> and <i>essential, vital</i> have in common? In the last group, what is special about the verb <i>to be</i>? Don’t answer yet: click <b>Show what we discovered</b>.</p></div>
      ${reveal('Show what we discovered', `<div class="card tint discovery"><h4>${ic('lightbulb')} What we discovered: the subjunctive</h4>
        <div class="table-wrap"><table>
          <tr><th>Use</th><th>Pattern</th><th>Example</th></tr>
          <tr><td><b>Suggestions, demands and advice</b></td><td>verb or adjective of recommendation + <b>that</b> + subject + <b>base form</b> (no <i>-s</i>, no tense)<br><i>suggest, recommend, insist, demand, propose, request, require, advise · essential, vital, crucial, important, necessary</i></td><td><i>I suggest that she <b>review</b> it. It’s vital that every ad <b>be</b> honest.</i></td></tr>
          <tr><td><b>Negative</b></td><td><b>not</b> + base form (no <i>do</i>)</td><td><i>We recommend that the bank <b>not mislead</b> customers.</i></td></tr>
          <tr><td><b>Unreal situations</b></td><td><i>if / wish / as if</i> + <b>were</b> (for all persons)</td><td><i>If I <b>were</b> the CEO… · I wish it <b>were</b> shorter.</i></td></tr>
        </table></div>
        <p class="note">The subjunctive is formal. In American English we use the base form directly (<i>I suggest that he <b>go</b></i>); British English often adds <i>should</i> (<i>that he should go</i>). With <i>suggest</i> and <i>recommend</i>, you can also use the <i>-ing</i> form (<i>I suggest changing the slogan</i>).</p>
      </div>`)}
      <h3>Now react to the slogan: agree or disagree?</h3>
      <div class="sl-cards">${SLOGANS.map(s => `<div class="sl-card"><q>${s.q}</q><p class="small" style="margin:0">Use: <i>I suggest that… · It’s essential that… · If I were…</i></p>${reveal('Model', `<p class="small">${s.m}</p>`, 'btn ghost')}</div>`).join('')}</div>
      ${picker('subj', { label: 'Who answers?' })}
      <p class="pf-credit" style="text-align:center">Photo: ${credit('billboard')} · Wikimedia Commons</p>`,
    mount: root => mountIcq(root),
    notes: `
      <p class="when">0:07–0:12 · 5 min · presentation (inductive): the subjunctive</p>
      <ul>
        <li><b>Notice (2 min):</b> students click the verb form that sounds right in each sentence (inline choices turn green or red). Don’t explain yet; ask “Why did you choose that form?”</li>
        <li><b>Think and talk (1 min):</b> in pairs (breakout) or in the chat. Collect ideas <b>without</b> confirming.</li>
        <li><b>Discover (1 min):</b> click <b>Show what we discovered</b>. Stress: base form after <i>that</i>, <i>not</i> + base form for negatives, <i>were</i> for all persons in unreal situations. Note: it is formal; American English uses the base form without <i>should</i>.</li>
        <li><b>React (1 min):</b> spin the wheel; the student agrees or disagrees with a slogan using one subjunctive structure, then clicks <b>Model</b> to compare.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Group 1: be / review / be / not use · Group 2: reflect / understand · Group 3: were / were / were. Typical errors: <i>that he reviews</i>, <i>doesn’t use</i>, <i>If I was</i> (acceptable in informal speech, but the formal subjunctive is <i>were</i>), <i>I suggest him to go</i>.</li></ul>
      <h4>Materials</h4>
      <ul>${CREDITS_NOTE}</ul>`
  },

  /* ---------------- 5 ---------------- */
  {
    section: 'pres', start: 12, dur: 6, title: 'Discover: verbs after quantifiers and group words',
    body: () => `
      <h1>Read the <em>receipts</em></h1>
      <p class="lead big"><b>Four receipts from a bank’s transaction log.</b> Look at the highlighted words and the <span class="vb">verbs</span>. Which verbs are singular? Which are plural? What decides the verb?</p>
      <div class="rc-grid">
        <div class="rcpt"><h4>Receipt A</h4>
          <p><b>The number of</b> refunds <span class="vb">is</span> rising.</p>
          <p><b>Each of</b> the accounts <span class="vb">has</span> a monthly fee.</p>
          <p><b>Every one of</b> the cards <span class="vb">was</span> declined.</p>
          <p><b>Each</b> deposit <span class="vb">needs</span> a receipt. <b>Every</b> client <span class="vb">gets</span> a statement.</p>
          <p><b>Everyone / Someone / Anyone / No one</b> <span class="vb">was</span> charged twice.</p>
          <p><b>A great deal of</b> interest <span class="vb">is</span> charged on late payments.</p>
        </div>
        <div class="rcpt c2"><h4>Receipt B</h4>
          <p><b>A large number of</b> clients <span class="vb">were</span> charged twice.</p>
          <p><b>A small number of</b> deposits <span class="vb">have</span> not arrived.</p>
          <p><b>A great number of</b> payments <span class="vb">are</span> overdue.</p>
          <hr>
          <p><b>A couple of</b> invoices <span class="vb">are</span> late.</p>
          <p><b>A few / Several / Many / Both</b> transfers <span class="vb">were</span> delayed.</p>
        </div>
        <div class="rcpt c3"><h4>Receipt C</h4>
          <p><b>All of</b> the money <span class="vb">is</span> gone. · <b>All of</b> the clients <span class="vb">are</span> angry.</p>
          <p><b>A lot of / Lots of</b> money <span class="vb">was</span> saved. · <b>A lot of / Lots of</b> people <span class="vb">were</span> surprised.</p>
          <p><b>Some of</b> the interest <span class="vb">was</span> paid. · <b>Some of</b> the payments <span class="vb">were</span> late.</p>
          <p><b>Most of</b> the budget <span class="vb">is</span> spent. · <b>Most of</b> the staff <span class="vb">are</span> unhappy.</p>
          <p><b>Two thirds of</b> the budget <span class="vb">was</span> spent. · <b>Two thirds of</b> the clients <span class="vb">were</span> under 30.</p>
          <p><b>The majority of</b> the money <span class="vb">was</span> saved. · <b>The majority of</b> clients <span class="vb">are</span> happy. · <b>A minority of</b> clients <span class="vb">are</span> unhappy.</p>
          <p><b>None of</b> the money <span class="vb">has</span> been withdrawn. · <b>None of</b> the clients <span class="vb">has / have</span> complained.</p>
        </div>
        <div class="rcpt c4"><h4>Receipt D</h4>
          <p>The <b>team</b> <span class="vb">has</span> finished the report.</p>
          <p>The <b>board</b> <span class="vb">has</span> approved the budget.</p>
          <p>The <b>committee</b> <span class="vb">is</span> meeting today.</p>
          <p>The <b>majority</b> <span class="vb">has</span> decided.</p>
          <hr>
          <p>The <b>staff</b> <span class="vb">are</span> arguing about their bonuses.</p>
          <p>The <b>board</b> <span class="vb">are</span> divided about the plan.</p>
        </div>
      </div>
      <div class="card"><h4>${ic('lightbulb')} Think and talk</h4><p class="small">Receipt A: what do all these subjects have in common? Receipt B: what is different? Receipt C: look at the pairs: what decides the verb, the quantifier or the noun after <i>of</i>? Receipt D: what kind of nouns are <i>team, board, committee, staff</i>? Why are some verbs singular and some plural? Don’t answer yet: click <b>Show what we discovered</b>.</p></div>
      ${reveal('Show what we discovered', `<div class="card tint discovery"><h4>${ic('lightbulb')} What we discovered: subject-verb agreement with quantifiers</h4>
        <div class="table-wrap"><table>
          <tr><th>Quantifier</th><th>Verb</th><th>Example</th></tr>
          <tr><td><b>each (of), every (one of), each / every + noun, everyone, someone, anyone, no one, the number of, a great deal of, the amount of</b></td><td><b>singular</b></td><td><i>Each of the accounts <b>has</b> a fee. Everyone <b>was</b> charged.</i></td></tr>
          <tr><td><b>a large / small / great number of, a couple of, a few, several, many, both</b></td><td><b>plural</b></td><td><i>A large number of clients <b>were</b> charged twice.</i></td></tr>
          <tr><td><b>all (of), a lot of, lots of, some (of), most (of), fractions and percentages (half of, two thirds of, 20 percent of), the majority / minority of, none of</b></td><td><b>the noun after <i>of</i> decides</b></td><td><i>Most of the money <b>is</b> spent. Most of the clients <b>are</b> unhappy.</i></td></tr>
        </table></div>
        <p class="note"><b>Careful:</b> <i>a number of</i> + plural = plural verb, but <i>the number of</i> = singular verb. <b>None of</b> + plural: singular in formal writing, plural in everyday speech. Add <i>the</i> or a possessive after <i>of</i> (<i>Most of <u>the</u> clients</i>), but use <i>most</i> alone for general statements (<i>Most clients are…</i>).</p>
        <div class="card" style="margin-top:10px"><h4>${ic('users-three')} What is a collective noun?</h4>
          <p class="small" style="margin:0">A <b>collective noun</b> is a singular noun that names a <b>group</b> of people or things: <i>team, board, committee, staff, family, company, bank, class, crowd, audience, government, jury, group, majority, minority</i>. In American English we usually treat the group as <b>one unit</b> and use a <b>singular</b> verb (<i>The board <b>has</b> approved the budget</i>). We use a <b>plural</b> verb only when we think about the <b>individual members</b> acting separately (<i>The staff <b>are</b> arguing about their bonuses</i>). British English uses plural verbs with collective nouns more often. Use one pronoun consistently: <i>The company said <b>it</b> would…</i></p></div>
      </div>`)}
      <h3>Choose the correct verb</h3>
      ${icq('q1', [
        'The number of overdrafts {{is|are}} going down.',
        'A great number of customers {{have|has}} asked for a refund.',
        'Each of the accounts {{has|have}} a monthly fee.',
        'Everyone in the department {{wants|want}} a raise.',
        'Two thirds of the money {{was|were}} spent on ads.',
        'Two thirds of the customers {{were|was}} under thirty.',
        'The majority of the clients {{are|is}} satisfied with the bank.',
        'The board {{has|have}} voted to cut the ad budget.'])}`,
    mount: root => mountIcq(root),
    notes: `
      <p class="when">0:12–0:18 · 6 min · presentation (inductive): subject-verb agreement with quantifiers and collective nouns</p>
      <ul>
        <li><b>Notice (2 min):</b> read Receipts A–D aloud with the class. In pairs (breakout) or the chat: which verbs are singular, which are plural, what decides the verb? Collect ideas <b>without</b> confirming.</li>
        <li><b>Discover (2 min):</b> click <b>Show what we discovered</b>. Stress three groups: (1) always singular (<i>each, every, everyone, no one, the number of, a great deal of</i>), (2) always plural (<i>a large / small / great number of, a couple of, a few, several, both</i>), (3) the noun after <i>of</i> decides (<i>all, a lot of, lots of, some, most, fractions, percentages, majority / minority, none</i>).</li>
        <li><b>Collective nouns (1 min):</b> read the explanation box. Check with: “Which verb do we use for <i>The team ___ (win) the game</i> in the U.S.?” (singular). Contrast <i>The staff <b>is</b> small</i> (one unit) with <i>The staff <b>are</b> arguing</i> (individuals).</li>
        <li><b>Check (1 min):</b> students click the correct verb in the 8 sentences. Review any errors with the rule in the table.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>A: singular, even when a plural noun follows (<i>each of the accounts has</i>, <i>the number of refunds is</i>). B: plural. C: the noun after <i>of</i> decides (<i>money</i> is uncountable, so singular; <i>clients</i> is plural). D: collective nouns, singular as one unit, plural when members act separately.</li>
      <li>Check answers: is · have · has · wants · was · were · are · has.</li>
      <li>Typical errors: <i>A number of clients was…</i>, <i>The number of complaints are…</i>, <i>Each of the clients have…</i>, <i>Everyone were…</i>, <i>Two thirds of the money were…</i>.</li></ul>`
  },

  /* ---------------- 6 ---------------- */
  {
    section: 'pres', start: 18, dur: 3, title: 'Listen: Money Matters',
    body: () => `
      <h1>Money <em>Matters</em></h1>
      <p class="lead big"><b>Tom and Sara discuss a new bank campaign.</b> Listen and read between the lines: decide if each statement is <b>probably true</b>, <b>probably false</b>, or if <b>we can’t tell</b>.</p>
      ${player('MM')}
      <div class="row"><span class="scoreboard">Card <b id="fc-n">1/3</b></span><button class="btn ghost" id="fc-reset">${ic('arrow-counter-clockwise')} Restart</button></div>
      <div class="fc-stage" id="fc-stage"></div>
      ${reveal('Show the script', `<div class="card tint"><p>${CLIPS.MM.lines.map(l => `<b>${l.s}:</b> ${l.t.replace(MARK_RE, '<span class="mk mk-key">$2</span>')}`).join('<br>')}</p><p class="small muted">Find: two subjunctives (<i>suggest that…, insist that…, essential that…, if I were</i>) and four quantifier structures.</p></div>`, 'btn ghost')}`,
    mount: root => {
      const stage = $('#fc-stage', root), nEl = $('#fc-n', root);
      let i = 0, ok = 0;
      const show = () => {
        nEl.textContent = `${Math.min(i + 1, FC.length)}/${FC.length}`;
        if (i >= FC.length) {
          stage.innerHTML = `<div class="card fc-end"><h2>${ok}/${FC.length} correct</h2><p class="muted">Now read the script and find the structures from today.</p></div>`;
          if (ok === FC.length) confetti(40);
          return;
        }
        const c = FC[i];
        stage.innerHTML = `<div class="fc-card"><p class="fc-q">${i + 1}. ${c.q}</p>${Object.entries(c.o).map(([k, t]) => `<button class="fc-opt" data-k="${k}"><b>${k}</b>${t}</button>`).join('')}<p class="fc-why"></p></div>`;
        const card = $('.fc-card', stage);
        $$('.fc-opt', card).forEach(btn => btn.addEventListener('click', () => {
          const good = btn.dataset.k === c.a;
          btn.classList.add(good ? 'good' : 'bad');
          if (!good) $$('.fc-opt', card).find(x => x.dataset.k === c.a).classList.add('good');
          if (good) ok++;
          card.classList.add('done');
          $('.fc-why', card).textContent = (good ? 'Correct! ' : 'Not quite. ') + c.why;
          setTimeout(() => { card.classList.add('out'); setTimeout(() => { i++; show(); }, 550); }, 2200);
        }));
      };
      $('#fc-reset', root).addEventListener('click', () => { i = 0; ok = 0; show(); });
      show();
    },
    notes: `
      <p class="when">0:18–0:21 · 3 min · listening for inference: a short radio show (about 50 seconds)</p>
      <ul>
        <li><b>First listening:</b> gist. Ask: “What is the campaign? Do Tom and Sara agree?”</li>
        <li><b>Second listening:</b> students decide if each flying card is <i>probably true</i> (A), <i>probably false</i> (B) or <i>we can’t tell</i> (C), and say which words helped them. These are <b>inference</b> questions. After the answer the card flies away and the next one comes.</li>
        <li>Show the script and ask students to find the subjunctives and quantifiers (highlighted).</li>
        <li>The clip is short and fictional (natural neural voices, recorded as audio/MM.mp3). If it does not play, read the script aloud.</li>
      </ul>
      <h4>Script</h4>
      <ul>${CLIPS.MM.lines.map(l => `<li><b>${l.s}:</b> ${l.t.replace(MARK_RE, '$2')}</li>`).join('')}</ul>
      <h4>Expected responses</h4>
      <ul><li>1-B (probably false: “Neither of the posters explains the fees”) · 2-C (we can’t tell: Tom only suggests dropping the slogan) · 3-A (probably true: positive feedback and new savings accounts).</li></ul>
      <h4>Materials</h4>
      <ul><li>Audio plays from audio/MM.mp3. Use headphones or share the computer sound in the video call.</li></ul>`
  },

  /* ---------------- 7 ---------------- */
  {
    section: 'prac', start: 21, dur: 4, title: 'Controlled practice: you are the auditor',
    body: () => `
      <h1>You are <em>the auditor</em></h1>
      <p class="lead big"><b>Check each line of the bank’s report.</b> Click <b>Approve</b> if the language is correct or <b>Flag</b> if it has a mistake. Catch whoever cooked the books!</p>
      <div class="row" style="align-items:center"><span class="scoreboard">Correct decisions <b id="au-n">0</b>/${AUDIT.length}</span><button class="btn ghost" id="au-reset">${ic('arrow-counter-clockwise')} Reset</button></div>
      <div class="aud-doc"><div class="aud-head"><span>NORTHWAY BANK · AUDIT REPORT</span><span>${ic('calculator')}</span></div>
        ${AUDIT.map(([t], i) => `<div class="aud-row" data-i="${i}"><span class="aud-n">${i + 1}</span><span class="aud-t">${t}</span><span class="aud-btns"><button class="aud-btn" data-a="1">${ic('check')} Approve</button><button class="aud-btn no" data-a="0">${ic('flag')} Flag</button></span></div>`).join('')}
      </div>
      ${picker('aud', { label: 'Who answers?' })}`,
    mount: root => {
      const n = $('#au-n', root); let ok = 0;
      const done = () => { if (ok === AUDIT.length) confetti(50); };
      const rows = $$('.aud-row', root);
      const bind = row => {
        const i = +row.dataset.i, [, good, fix] = AUDIT[i];
        $$('.aud-btn', row).forEach(b => b.addEventListener('click', () => {
          if (row.dataset.done) return; row.dataset.done = '1';
          const said = b.dataset.a === '1', right = said === good;
          row.classList.add(right ? 'right' : 'wrong');
          if (right) { ok++; n.textContent = ok; }
          $('.aud-btns', row).innerHTML = `<span class="aud-stamp ${said ? 'ok' : 'fl'}">${said ? 'APPROVED' : 'FLAGGED'}</span>`;
          if (!good) $('.aud-t', row).insertAdjacentHTML('beforeend', `<span class="aud-fix">${ic('arrow-bend-down-right')} ${fix}</span>`);
          else if (!said) $('.aud-t', row).insertAdjacentHTML('beforeend', `<span class="aud-fix">${ic('check')} This one was correct.</span>`);
          done();
        }));
      };
      rows.forEach(bind);
      $('#au-reset', root).addEventListener('click', () => {
        ok = 0; n.textContent = 0;
        rows.forEach(row => {
          delete row.dataset.done; row.classList.remove('right', 'wrong'); $$('.aud-fix', row).forEach(x => x.remove());
          $('.aud-btns', row).innerHTML = `<button class="aud-btn" data-a="1">${ic('check')} Approve</button><button class="aud-btn no" data-a="0">${ic('flag')} Flag</button>`;
          bind(row);
        });
      });
    },
    notes: `
      <p class="when">0:21–0:25 · 4 min · controlled practice: find the language errors</p>
      <ul>
        <li>Spin the wheel for each line. The student decides: approve or flag. If flagged, they say <b>why</b> and how to fix it before you click the answer.</li>
        <li>After each decision, the correction appears. Ask the class: “Which rule did we use? Subjunctive or quantifier?”</li>
        <li>Keep a quick score. Use <b>Reset</b> to play again with different students (the lines stay the same).</li>
      </ul>
      <h4>Answers</h4>
      <ul>${AUDIT.map(([t, g, f], i) => `<li>${i + 1}. ${g ? 'Correct' : 'Mistake'}: ${t}${g ? '' : ' → ' + f.replace(/<\/?b>/g, '')}</li>`).join('')}</ul>
      <h4>Expected responses</h4>
      <ul><li>Mistakes: lines 1, 3, 4, 6, 8, 9. Correct: lines 2, 5, 7, 10. Line 7 shows a collective noun used as one unit.</li></ul>`
  },

  /* ---------------- 8 ---------------- */
  {
    section: 'prac', start: 25, dur: 4, title: 'Semi-controlled practice: a memo and a roll of the dice',
    body: () => `
      <h1>The CFO’s <em>memo</em></h1>
      <p class="lead big"><b>Complete the memo</b> by choosing the correct form in each gap. Then roll the dice and make a sentence.</p>
      ${gapfill('memo', [
        { t: 'Our CFO suggests that every department ___ its spending this month.', opts: ['cut', 'cuts'], a: 'cut', fb: 'subjunctive: base form' },
        { t: 'A great number of clients ___ asked for a refund on their annual fee.', opts: ['has', 'have'], a: 'have', fb: 'a great number of + plural' },
        { t: 'The number of complaints about hidden fees ___ gone up.', opts: ['has', 'have'], a: 'has', fb: 'the number of = singular' },
        { t: 'It’s vital that the ad ___ the interest rate in the first line.', opts: ['state', 'states'], a: 'state', fb: 'subjunctive after “vital that”' },
        { t: 'None of the money ___ been spent yet.', opts: ['has', 'have'], a: 'has', fb: 'money is uncountable' },
        { t: 'The majority of the customers ___ happy with the new app.', opts: ['is', 'are'], a: 'are', fb: 'customers is plural' },
        { t: 'Each account ___ a monthly fee.', opts: ['has', 'have'], a: 'has', fb: 'each + singular noun' },
        { t: 'The committee ___ voted to cut the ad budget.', opts: ['has', 'have'], a: 'has', fb: 'collective noun as one unit' },
        { t: 'If I ___ the CEO, I would tighten my belt.', opts: ['was', 'were'], a: 'were', fb: 'subjunctive: were' },
        { t: 'Someone in accounting ___ cooking the books.', opts: ['is', 'are'], a: 'is', fb: 'someone = singular' }])}
      <h3>${ic('dice-five')} Roll an idiom and a structure, then make one sentence</h3>
      <div class="dice-row"><div class="die" id="d1">?</div><div class="die d2" id="d2">?</div></div>
      <p class="dice-hint" id="d-hint">Click <b>Roll</b> to start.</p>
      <div class="row" style="justify-content:center"><button class="btn" id="d-roll">${ic('dice-five')} Roll</button></div>
      ${picker('dice', { label: 'Who answers?' })}`,
    mount: root => {
      const d1 = $('#d1', root), d2 = $('#d2', root), hint = $('#d-hint', root);
      $('#d-roll', root).addEventListener('click', () => {
        const a = DICE_I[Math.floor(Math.random() * DICE_I.length)], [b, h] = DICE_S[Math.floor(Math.random() * DICE_S.length)];
        d1.textContent = a; d2.textContent = b; hint.textContent = h;
        [d1, d2].forEach(d => { d.classList.remove('roll'); void d.offsetWidth; d.classList.add('roll'); });
      });
    },
    notes: `
      <p class="when">0:25–0:29 · 4 min · semi-controlled practice</p>
      <ul>
        <li><b>Memo (2 min):</b> students choose the form for each gap (in the chat or aloud), then click <b>Check answers</b>. Ask why for each answer.</li>
        <li><b>Dice (2 min):</b> click <b>Roll</b> to get one idiom and one structure. A student says a sentence that uses both. Example: <i>Idiom “go Dutch” + “I suggest that…” → “I suggest that we go Dutch at lunch.”</i> Roll again for the next student.</li>
        <li>Correct only the target structure: the verb after <i>that</i>, <i>were</i>, and the verb after the quantifier.</li>
      </ul>
      <h4>Answers</h4>
      <ul><li>cut · have · has · state · has · are · has · has · were · is.</li></ul>
      <h4>Expected responses (dice)</h4>
      <ul><li>“It’s essential that people tighten their belts when prices go up.” · “A large number of people live from hand to mouth.” · “If I were rich, I’d have money to burn.” · “The majority of the managers hope for a golden handshake.”</li></ul>`
  },

  /* ---------------- 9 ---------------- */
  {
    section: 'prod', start: 29, dur: 8, title: 'Production: is the ad effective?',
    body: () => `
      <h1>Is the ad <em>effective?</em></h1>
      <p class="lead big"><b>One student at a time.</b> 1) Show an ad and choose where you stand. 2) Prepare. 3) Speak: <b>agree or disagree</b> that the ad is effective, <b>recommend changes</b> with the subjunctive, and <b>report the campaign data</b> with quantifiers. The class acts as the auditors.</p>
      <div class="pf-stage">
        <div class="pf-left">
          <div class="pf-photo" id="pf-photo"><span class="pf-q">?</span></div>
          <div class="row" style="justify-content:center;margin-top:14px">
            <button class="btn" id="pf-show">${ic('image')} Show an ad</button>
            <button class="btn line" id="pf-names">${ic('users-three')} Wheel of names</button>
          </div>
          <p class="small muted" style="text-align:center;margin-top:6px" id="pf-left">0/${ADS.length} ads shown</p>
        </div>
        <div class="pf-right" style="display:grid;gap:14px">
          <div class="card pf-info" id="pf-info"><h3 class="pf-name">Your ad</h3><p class="small muted">Click <b>Show an ad</b> to see a photo, a slogan, the campaign data and three prompts.</p></div>
          ${timerDemo(60, '1 · Prepare your ideas (1 min)', 'Make notes: your position, two recommendations, two facts from the data')}
          ${timerDemo(90, '2 · Speak (1 min 30 s)', 'Use one subjunctive (suggest / essential that… / if I were…) and two quantifiers')}
        </div>
      </div>
      <div class="grid-2">
        <div class="card"><h4>${ic('chat-circle-dots')} Useful language</h4><p class="small">
          <b>Position:</b> I (strongly) agree / disagree that the ad is effective because… · It depends on…<br>
          <b>Subjunctive:</b> I suggest / recommend / insist that they… · It’s essential / vital that the ad… · If I were the director, I would…<br>
          <b>Quantifiers:</b> The number of… is · A large number of… are · Most of the… · Two thirds of the… · Everyone / No one… · Neither of… · The board has…<br>
          <b>Money words:</b> a nest egg · go Dutch · a gravy train · tighten your belt · money to burn</p></div>
        <div class="card"><h4>${ic('magnifying-glass')} Auditors: tally what you hear</h4>
          <div class="tally">
            <div class="tl-row"><span>Subjunctives used correctly</span><button data-t="s" data-d="-1">−</button><b id="tl-s">0</b><button data-t="s" data-d="1">+</button></div>
            <div class="tl-row"><span>Quantifier agreement used correctly</span><button data-t="q" data-d="-1">−</button><b id="tl-q">0</b><button data-t="q" data-d="1">+</button></div>
            <div class="tl-row"><span>Agreement slips to fix together</span><button data-t="e" data-d="-1">−</button><b id="tl-e">0</b><button data-t="e" data-d="1">+</button></div>
          </div></div>
      </div>`,
    mount: root => {
      const box = $('#pf-photo', root), info = $('#pf-info', root), btn = $('#pf-show', root), left = $('#pf-left', root);
      let deck = [], shown = 0;
      const shuffle = a => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(x => x[1]);
      const reset = () => { deck = shuffle(ADS.map((_, i) => i)); shown = 0; box.innerHTML = '<span class="pf-q">?</span>'; left.textContent = `0/${ADS.length} ads shown`; };
      btn.addEventListener('click', () => {
        if (!deck.length) reset();
        const s = ADS[deck.pop()]; shown++;
        box.innerHTML = img(s.k, s.slogan);
        info.innerHTML = `<p class="pf-meta">${s.med}</p><h3 class="pf-name">“${s.slogan}”</h3>
          <div class="stance">${['Strongly disagree', 'Disagree', 'It depends', 'Agree', 'Strongly agree'].map(x => `<button class="st">${x}</button>`).join('')}</div>
          <p class="small" style="margin:0"><b>Campaign data:</b></p><ul class="small" style="margin:0 0 4px;padding-left:20px">${s.data.map(x => `<li>${x}</li>`).join('')}</ul>
          <ol class="pf-src"><li>Is the ad effective? Agree or disagree and give a reason.</li><li>Recommend two changes: <i>I suggest that… / It’s essential that…</i></li><li>Report two facts from the data with the correct verb.</li></ol><p class="pf-credit">Photo: ${credit(s.k)} · Wikimedia Commons · the ads and data are fictional</p>`;
        $$('.st', info).forEach(b => b.addEventListener('click', () => { $$('.st', info).forEach(x => x.classList.remove('on')); b.classList.add('on'); }));
        left.textContent = `${shown}/${ADS.length} ads shown`;
        confetti(15);
      });
      $('#pf-names', root).addEventListener('click', () => { if (typeof Wheel !== 'undefined') Wheel.open(); });
      const t = { s: 0, q: 0, e: 0 };
      $$('.tl-row button', root).forEach(b => b.addEventListener('click', () => {
        const k = b.dataset.t; t[k] = Math.max(0, t[k] + +b.dataset.d); $('#tl-' + k, root).textContent = t[k];
      }));
      reset();
    },
    notes: `
      <p class="when">0:29–0:37 · 8 min · production: agree or disagree that an ad is effective</p>
      <ul>
        <li><b>Model (1 min):</b> click <b>Show an ad</b> yourself, choose a stance, start the 1-minute timer and think aloud: “I disagree that this ad is effective. I recommend that the bank not use the word ‘worry’. It’s essential that the ad mention the fees. A large number of customers complained, and the majority of the viewers are teenagers. If I were the director, I would cut it.” Then speak for 30 seconds.</li>
        <li><b>Turns (6 min):</b> click <b>Wheel of names</b> to choose the student, then <b>Show an ad</b>. The student clicks their stance. <b>Step 1:</b> start the <b>1-minute preparation timer</b>. <b>Step 2:</b> start the <b>90-second speaking timer</b>: the student agrees or disagrees, recommends two changes with the subjunctive and reports two facts using quantifiers. Aim for 3–4 students.</li>
        <li><b>Auditors:</b> the rest of the class listens and clicks the tally buttons. After each turn, ask them to correct any agreement slip together (<i>“A number of customers has…” → have</i>).</li>
        <li><b>Feedback (1 min):</b> correct only key structures (base form after <i>that</i>, <i>were</i>, the verb after quantifiers and collective nouns). Give each student one positive comment.</li>
        <li><b>Short on time:</b> everyone prepares at the same time and two students speak; the rest write one subjunctive sentence in the chat (waterfall <kbd>W</kbd>).</li>
        <li>The ads, slogans and campaign data are fictional. Students may add their own opinions and knowledge.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>“I partly agree that the slogan is effective. It’s memorable, but I recommend that the bank not hide the fees. Two thirds of the budget was spent on billboards, and the number of new savers is only 8,000. If I were the CEO, I would put more money into social media. Everyone in the focus group remembered the slogan, so no one is ignoring it.”</li></ul>
      <h4>Materials</h4>
      <ul>${CREDITS_NOTE}</ul>`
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
            <li><label><input type="checkbox" data-hw="a"><span><b>Read and practice:</b> <a href="https://www.grammar-monster.com/glossary/subjunctive_mood.htm" target="_blank" rel="noopener">Grammar Monster: the subjunctive mood</a>. Then write 5 sentences giving advice about money with <i>suggest, recommend, insist</i> or <i>it’s essential that</i>.</span></label></li>
            <li><label><input type="checkbox" data-hw="b"><span><b>Read and practice:</b> <a href="https://www.grammarbook.com/grammar/subjectVerbAgree.asp" target="_blank" rel="noopener">Grammarbook: subject-verb agreement</a>. Then write 5 sentences about a bank statement or a budget using <i>a number of, the number of, each, none of</i> and <i>most of</i>.</span></label></li>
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
        <h4 style="justify-content:center;font-size:clamp(24px,3vw,36px);font-weight:900">Spend wisely, save smartly and see you at SMART ONLINE! 💰📈🐷</h4>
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
        <li><b>Vote:</b> one student reads each objective. Students tell you in the chat (or with 1, 2 or 3 fingers) if it is <i>Not yet</i>, <i>Almost</i> or <i>I’ve got it</i>. Click the button once for each vote; the bars show the class result. If many say “Not yet”, give one more example.</li>
        <li>Share 2–3 errors you noted on slides 7–9 and let the class correct them.</li>
        <li><b>Class feedback:</b> share the feedback link (the button opens the form) and give students one minute to answer.</li>
        <li>Show the two websites and send the links in the chat after class.</li>
      </ul>
      <h4>Materials</h4>
      <ul><li>The two websites and the class feedback link.</li></ul>`
  }
];
