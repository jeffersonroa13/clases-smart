'use strict';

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

/* Background: faint speech bubbles, quotation marks, envelopes and megaphones. */
const CHAT_TILE = `<svg xmlns="http://www.w3.org/2000/svg" width="420" height="320" viewBox="0 0 420 320" fill="none" stroke-linecap="round" stroke-linejoin="round">
<g stroke="#22577A" stroke-width="3" opacity=".11"><path d="M30 40 h70 a10 10 0 0 1 10 10 v30 a10 10 0 0 1 -10 10 h-40 l-16 14 v-14 h-14 a10 10 0 0 1 -10 -10 v-30 a10 10 0 0 1 10 -10z"/><path d="M300 230 h70 a10 10 0 0 1 10 10 v30 a10 10 0 0 1 -10 10 h-14 v14 l-16 -14 h-40 a10 10 0 0 1 -10 -10 v-30 a10 10 0 0 1 10 -10z"/></g>
<g stroke="#38A3A5" stroke-width="3" opacity=".13"><path d="M200 40 q-14 0 -14 14 v14 h14 v-14 M226 40 q-14 0 -14 14 v14 h14 v-14"/><path d="M110 240 q-14 0 -14 14 v14 h14 v-14 M136 240 q-14 0 -14 14 v14 h14 v-14"/></g>
<g stroke="#57CC99" stroke-width="3" opacity=".20"><rect x="300" y="50" width="56" height="38" rx="6"/><path d="M300 56 l28 20 l28 -20"/><rect x="30" y="170" width="56" height="38" rx="6"/><path d="M30 176 l28 20 l28 -20"/></g>
<g stroke="#22577A" stroke-width="3" opacity=".10"><path d="M180 170 l36 -16 v52 l-36 -16 z M180 170 h-14 v20 h14 M222 160 q10 10 0 40"/></g>
<g stroke="#38A3A5" stroke-width="3" opacity=".14"><circle cx="380" cy="150" r="9"/><circle cx="356" cy="168" r="5"/><circle cx="250" cy="290" r="8"/><circle cx="272" cy="272" r="4"/></g>
</svg>`;
const BUBBLELINE = `<svg xmlns="http://www.w3.org/2000/svg" width="360" height="40" viewBox="0 0 360 40" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M4 30 H150 M210 30 H356" stroke="#38A3A5" stroke-width="3.5"/><path d="M160 10 h40 a6 6 0 0 1 6 6 v10 a6 6 0 0 1 -6 6 h-26 l-10 8 v-8 h-4 a6 6 0 0 1 -6 -6 v-10 a6 6 0 0 1 6 -6z" stroke="#38A3A5" stroke-width="3" fill="#C7F9CC"/></svg>`;

(() => {
  const L = 'body.smart[data-lesson="basic_two_week_twelve_point_one"]';
  const dark = { warm: '#2A7F81', pres: '#3E9E74', prac: '#4DAE62', prod: '#3E9E74' };
  const css = `${L} { background-color: #FFFFFF; background-image: url("data:image/svg+xml,${encodeURIComponent(CHAT_TILE)}"); background-size: 420px 320px; }
${L} h1::after { content: ''; display: block; height: 30px; width: min(340px, 70%); margin: 8px auto 0; background: url("data:image/svg+xml,${encodeURIComponent(BUBBLELINE)}") center / contain no-repeat; }
${L} .so-hero h1::after { display: none; }
` + Object.entries(dark).map(([k, v]) => `${L}[data-section="${k}"] { --accent-dark: ${v}; }`).join('\n') + `
${L} .scoreboard b { color: var(--ink); }
${L} .formula { display: inline-block; background: #22577A; color: #fff; padding: 3px 14px; border-radius: 8px; font-weight: 800; margin: 2px 0 6px; }
${L} .tag { display: inline-block; background: #22577A; color: #fff; border-radius: 6px; padding: 1px 9px; font-weight: 800; font-size: 12.5px; letter-spacing: .04em; text-align: left; line-height: 1.35; }
${L} .pf-credit { font-size: 12px; color: var(--muted); margin: 0; }
${L} .fb-card { border: 3px dashed #38A3A5; background: #C7F9CC; text-align: center; display: grid; gap: 10px; justify-items: center; }
/* Slide 2: who said what */
${L} .sw-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 14px; }
${L} .sw-card { background: #fff; border: 3px solid #38A3A5; border-radius: 20px; box-shadow: 0 6px 0 #22577A; padding: 14px; display: grid; gap: 10px; justify-items: center; text-align: center; font: inherit; color: var(--ink); }
${L} .sw-play, ${L} .sw-show { width: 100%; justify-content: center; }
${L} .sw-av { font-size: 64px; line-height: 1; }
${L} .sw-name { font-weight: 800; font-size: 18px; color: #22577A; }
${L} .sw-name small { display: block; font-weight: 600; color: var(--muted); font-size: 13px; }
${L} .sw-bubble { position: relative; background: #C7F9CC; border: 2px solid #57CC99; border-radius: 16px; padding: 8px 12px; font-weight: 700; font-size: 16px; min-height: 3.3em; display: grid; place-items: center; width: 100%; }
${L} .sw-bubble::before { content: ''; position: absolute; top: -9px; left: 50%; width: 14px; height: 14px; background: #C7F9CC; border-left: 2px solid #57CC99; border-top: 2px solid #57CC99; transform: translateX(-50%) rotate(45deg); }
${L} .sw-card:not(.on) .sw-bubble { background: #F0FBF3; border-style: dashed; color: var(--muted); font-weight: 600; }
${L} .sw-card:not(.on) .sw-bubble::before { display: none; }
${L} .sw-card.on { animation: swin .3s; }
@keyframes swin { from { transform: scale(.94); } to { transform: none; } }
/* inline choices */
${L} .icq ol { margin: 0; padding: 0; list-style: none; display: grid; gap: 10px; counter-reset: q; }
${L} .icq li { counter-increment: q; font-size: 18.5px; font-weight: 600; line-height: 1.8; }
${L} .icq li::before { content: counter(q); display: inline-grid; place-items: center; width: 26px; height: 26px; border-radius: 50%; background: #22577A; color: #fff; font-size: 13px; font-weight: 800; margin-right: 8px; }
${L} .icq .qd { display: block; margin-left: 34px; color: #22577A; font-size: 17px; font-weight: 800; line-height: 1.4; }
${L} .icq .qd small { color: var(--muted); font-weight: 700; margin-right: 6px; }
${L} .ic-pair { display: inline-flex; gap: 4px; vertical-align: middle; margin: 0 2px; flex-wrap: wrap; }
${L} .ic-b { border: 2px solid #38A3A5; background: #E0FBE4; color: var(--ink); border-radius: 10px; padding: 1px 12px; font: inherit; font-weight: 800; cursor: pointer; }
${L} .ic-b:hover { transform: translateY(-2px); }
${L} .ic-b.good { background: #57CC99; border-color: #22577A; color: var(--ink); }
${L} .ic-b.bad { background: #FFE9A8; border-color: #E0A800; color: #6B4A00; text-decoration: line-through; }
${L} .tbl-rep td:first-child { font-weight: 700; }
${L} .tbl-rep .arrow { color: #22577A; font-weight: 900; }
/* Slide 4: reporting verbs */
${L} .rv-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; }
${L} .rv-card { background: #fff; border: 2px solid var(--line-strong); border-left: 8px solid #38A3A5; border-radius: 16px; padding: 10px 14px; display: grid; gap: 4px; box-shadow: 0 4px 0 var(--line-strong); align-content: start; }
${L} .rv-card:nth-child(3n+2) { border-left-color: #57CC99; }
${L} .rv-card:nth-child(3n) { border-left-color: #22577A; }
${L} .rv-card h4 { margin: 0; font-size: 22px; color: #22577A; }
${L} .rv-card .pt { margin: 0; font-weight: 800; font-size: 14px; color: #2A7F81; }
${L} .rv-card .ex { margin: 0; font-size: 15px; line-height: 1.4; }
/* Slide 6: flying cards */
${L} .fc-stage { position: relative; min-height: 250px; margin: 10px 0; overflow: hidden; padding: 6px; }
${L} .fc-card { background: #fff; border: 3px solid #22577A; border-radius: 20px; padding: 18px 22px; box-shadow: 0 6px 0 #163D57; display: grid; gap: 10px; animation: fc-in .45s ease-out; }
${L} .fc-card.out { animation: fc-out .6s ease-in forwards; }
${L} .fc-q { margin: 0; font-size: clamp(20px, 2.2vw, 28px); font-weight: 800; color: #22577A; }
${L} .fc-opt { border: 2px solid #38A3A5; background: #E0FBE4; color: var(--ink); border-radius: 14px; padding: 10px 16px; font: inherit; font-weight: 700; text-align: left; cursor: pointer; }
${L} .fc-opt b { display: inline-grid; place-items: center; width: 28px; height: 28px; border-radius: 50%; background: #22577A; color: #fff; margin-right: 10px; }
${L} .fc-opt.good { background: #57CC99; border-color: #22577A; color: var(--ink); }
${L} .fc-opt.bad { background: #FFD23F; border-color: #B38600; color: #3A2B00; }
${L} .fc-card.done .fc-opt { pointer-events: none; }
${L} .fc-why { margin: 0; font-weight: 600; color: var(--muted); min-height: 1.4em; }
${L} .fc-end { text-align: center; display: grid; gap: 8px; justify-items: center; animation: fc-in .45s ease-out; }
@keyframes fc-in { from { transform: translateY(40px) scale(.9); opacity: 0; } to { transform: none; opacity: 1; } }
@keyframes fc-out { to { transform: translate(120%, -60%) rotate(18deg); opacity: 0; } }
/* Slide 7: sentence builder */
${L} .bd-card { display: grid; gap: 12px; }
${L} .bd-say { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 12px; align-items: center; background: #F0FBF3; border: 2px solid var(--line-strong); border-radius: 16px; padding: 10px 14px; }
${L} .bd-av { font-size: 44px; line-height: 1; }
${L} .bd-quote { margin: 0; font-size: clamp(20px, 2.2vw, 28px); font-weight: 800; color: #22577A; }
${L} .bd-quote small { display: block; font-weight: 700; color: var(--muted); font-size: 14px; }
${L} .bd-slot { min-height: 64px; display: flex; flex-wrap: wrap; gap: 8px; align-items: center; padding: 10px; border: 3px dashed #38A3A5; border-radius: 14px; background: #fff; }
${L} .bd-slot.ok { border-style: solid; border-color: #57CC99; background: #E0FBE4; }
${L} .bd-slot.no { animation: soshake .3s; border-color: #E0A800; }
${L} .bd-pool { display: flex; flex-wrap: wrap; gap: 8px; min-height: 52px; }
${L} .bd-chip { border: 2px solid #38A3A5; background: #E0FBE4; color: var(--ink); border-radius: 12px; padding: 6px 14px; font: inherit; font-weight: 800; font-size: 18px; cursor: pointer; box-shadow: 0 3px 0 #22577A; }
${L} .bd-slot .bd-chip { background: #22577A; color: #fff; border-color: #22577A; box-shadow: none; }
${L} .bd-slot.ok .bd-chip { background: #57CC99; color: var(--ink); border-color: #38A3A5; }
${L} .bd-msg { min-height: 26px; font-weight: 800; color: #22577A; }
@keyframes soshake { 25% { transform: translateX(-5px); } 75% { transform: translateX(5px); } }
${L} .og-q { color: #22577A; font-weight: 800; }
/* Slide 9: scenes */
${L} .pf-stage { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 6fr); gap: 22px; align-items: start; }
${L} .pf-scene { border-radius: 22px; background: linear-gradient(160deg, #22577A, #38A3A5); color: #fff; border: 4px solid #fff; box-shadow: 0 8px 0 #9FD9B8; min-height: 260px; display: grid; place-items: center; text-align: center; padding: 18px; gap: 6px; align-content: center; }
${L} .pf-scene .pf-q { font-family: var(--title-font); font-weight: 700; font-size: 96px; color: #C7F9CC; line-height: 1; }
${L} .pf-scene .pf-em { font-size: 84px; line-height: 1; }
${L} .pf-scene h3 { margin: 0; font-size: clamp(24px, 2.8vw, 36px); color: #fff; }
${L} .pf-scene p { margin: 0; font-weight: 700; opacity: .95; }
${L} .pf-info { background: #C7F9CC; border-color: #57CC99; display: grid; gap: 8px; }
${L} .pf-name { margin: 0; font-size: clamp(22px, 2.4vw, 30px); color: #22577A; }
${L} .pf-lines { display: grid; gap: 6px; margin: 0; padding: 0; list-style: none; }
${L} .pf-lines li { background: #fff; border: 2px solid #57CC99; border-radius: 12px; padding: 5px 12px; font-weight: 700; font-size: 16.5px; }
${L} .pf-lines li small { color: #2A7F81; font-weight: 800; margin-right: 6px; }
${L} .tally { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; }
${L} .tally button { border: 2px solid #38A3A5; background: #E0FBE4; border-radius: 14px; padding: 8px 6px; font: inherit; font-weight: 800; cursor: pointer; display: grid; gap: 2px; justify-items: center; color: var(--ink); }
${L} .tally button b { font-size: 28px; color: #22577A; font-family: var(--title-font); }
${L} .tally button small { font-weight: 600; color: var(--muted); }
/* Slide 4: sort by pattern */
${L} .so-items { display: flex; flex-wrap: wrap; gap: 8px; min-height: 52px; }
${L} .so-chip { border: 2px solid #38A3A5; background: #fff; color: var(--ink); border-radius: 12px; padding: 7px 14px; font: inherit; font-weight: 700; font-size: 17px; cursor: pointer; box-shadow: 0 3px 0 #22577A; }
${L} .so-chip:hover { transform: translateY(-2px); }
${L} .so-chip.sel { background: #80ED99; border-color: #22577A; transform: translateY(-2px); }
${L} .so-bins { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; margin-top: 12px; }
${L} .so-bin { border: 3px dashed #57CC99; background: #F0FBF3; border-radius: 16px; padding: 10px; display: grid; gap: 6px; align-content: start; min-height: 150px; cursor: pointer; text-align: left; font: inherit; color: var(--ink); }
${L} .so-bin:hover { background: #C7F9CC; }
${L} .so-bin b { color: #22577A; font-size: 16px; }
${L} .so-bin small { color: var(--muted); font-weight: 600; }
${L} .so-bin.no { animation: soshake .3s; border-color: #FB8500; }
${L} .so-bin .so-in { background: #C7F9CC; border: 2px solid #57CC99; border-radius: 10px; padding: 4px 10px; font-weight: 700; font-size: 15.5px; }
@keyframes soshake { 25% { transform: translateX(-5px); } 75% { transform: translateX(5px); } }
${L} .so-msg { min-height: 24px; font-weight: 800; color: #22577A; margin: 6px 0 0; }
@media (max-width: 1000px) { ${L} .so-bins { grid-template-columns: 1fr; } ${L} .sw-grid, ${L} .rv-grid { grid-template-columns: 1fr 1fr; } ${L} .pf-stage { grid-template-columns: 1fr; } }
`;
  const st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);
})();

const EXPLAINER_LABEL = 'Student';
const EXPLAINER_ICON = 'student';

const hl = w => `<span class="mk mk-key">${w}</span>`;
const shuffle = a => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(x => x[1]);

/* Objectives (as written by the teacher) with the grammar inside each card. */
const OBJECTIVES = [
  ['megaphone', 'Report requests other people have made', 'Grammar: reported speech: requests (asked / told + person + (not) to + verb)',
    '“Can you help me?” → She asked me to help her. · “Sit down!” → She told me to sit down.'],
  ['chats-circle', 'Practice reporting statements made by other people', 'Grammar: reported statements (said / told + past tense)',
    '“I like pizza.” → He said he liked pizza. · “I’m studying.” → She said she was studying.']
];

/* Link for the class feedback form. */
const FEEDBACK_URL = 'https://docs.google.com/forms/d/e/1FAIpQLScuz0ovf_TUslSzZCjXWaKK6EDWyrTCGSREfmb0o3rgUoAasA/viewform';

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
/* An item with the direct words above it: qd('Anna', '“Can you help me?”', 'sentence with {{a|b}}') */
const qd = (who, quote, sentence) => `<span class="qd"><small>${who}:</small>${quote}</span>${sentence}`;

/* ============================================================
   Audio: a short fictional voicemail (neural-voice recording in audio/LV.mp3;
   the browser voices are the fallback)
   ============================================================ */
const CLIPS = {
  LV: {
    title: 'Lucy’s voicemail', level: 'A2', length: '25 s', rate: .95,
    lines: [
      { s: 'Lucy', v: 'f3', t: 'Hi Dan, it’s Lucy. [[key|I’m waiting]] at the airport, and my phone is almost dead. [[key|My flight was late]], and [[key|I was sitting]] at the gate for two hours. [[key|Can you pick me up]] at six, please? [[key|Bring my coat]]. It’s cold here. And [[key|don’t forget]] the keys! [[key|I like]] our old car, so please drive it, not Dad’s new one. Thanks! Bye!' }
    ]
  },
  W1: { title: 'Ms. Green', level: 'A2', length: '3 s', rate: .95, lines: [{ s: 'Ms. Green', v: 'f4', t: 'Open your books, please.' }] },
  W2: { title: 'Mr. Lee', level: 'A2', length: '4 s', rate: .95, lines: [{ s: 'Mr. Lee', v: 'm2', t: 'I’m working on a big project.' }] },
  W3: { title: 'Dr. Ruiz', level: 'A2', length: '3 s', rate: .95, lines: [{ s: 'Dr. Ruiz', v: 'm', t: 'Drink more water.' }] },
  W4: { title: 'Mom', level: 'A2', length: '4 s', rate: .95, lines: [{ s: 'Mom', v: 'f3', t: 'Can you help me with dinner?' }] }
};
const FC = [
  { q: 'What did Lucy say about the airport?', o: { A: 'She said she was waiting at the airport.', B: 'She said she waits at the airport.', C: 'She said she is waiting at the airport.' }, a: 'A', why: '“I’m waiting” → she was waiting. Present continuous → past continuous.' },
  { q: 'What did Lucy say about her flight?', o: { A: 'She said her flight is late.', B: 'She said her flight was late.', C: 'She said her flight will be late.' }, a: 'B', why: '“My flight was late.” At this level a past tense stays in the past.' },
  { q: 'What did Lucy ask Dan to do?', o: { A: 'She asked him pick her up at six.', B: 'She asked him picks her up at six.', C: 'She asked him to pick her up at six.' }, a: 'C', why: '“Can you pick me up?” → asked him + to + verb.' },
  { q: 'What did Lucy tell Dan not to do?', o: { A: 'She told him not to forget the keys.', B: 'She told him don’t forget the keys.', C: 'She told him to not forgetting the keys.' }, a: 'A', why: '“Don’t forget the keys!” → told him + not to + verb.' }
];

/* Slide 2: who said what */
const WHO = [
  { av: '👩‍🏫', n: 'Ms. Green', r: 'the teacher', id: 'W1', v: 'f4', q: '“Open your books, please.”' },
  { av: '👨‍💼', n: 'Mr. Lee', r: 'your boss', id: 'W2', v: 'm2', q: '“I’m working on a big project.”' },
  { av: '🧑‍⚕️', n: 'Dr. Ruiz', r: 'the doctor', id: 'W3', v: 'm', q: '“Drink more water.”' },
  { av: '👩', n: 'Mom', r: 'at home', id: 'W4', v: 'f3', q: '“Can you help me with dinner?”' }
];

/* Slide 3: match the quote with the report */
const REQ_PAIRS = [
  ['Anna: <b>“Can you help me, please?”</b>', 'Anna asked me <b>to help</b> her.'],
  ['Tom: <b>“Could you close the door?”</b>', 'Tom asked me <b>to close</b> the door.'],
  ['Dad: <b>“Will you pass the salt?”</b>', 'Dad asked me <b>to pass</b> the salt.'],
  ['The teacher: <b>“Sit down!”</b>', 'The teacher told us <b>to sit</b> down.'],
  ['The teacher: <b>“Don’t talk!”</b>', 'The teacher told us <b>not to talk</b>.'],
  ['Mom: <b>“Please don’t be late.”</b>', 'Mom asked me <b>not to be</b> late.']
];

/* Slide 4: sort sentences by the pattern after the reporting verb */
const SORT_BINS = [
  ['verb + sentence', 'no person: say, reply, explain'],
  ['verb + person + sentence', 'tell, warn'],
  ['verb + person + to + verb', 'ask, tell, warn']
];
const SORT_ITEMS = [
  ['He <b>said</b> he was tired.', 0], ['She <b>replied</b> that she was busy.', 0], ['They <b>explained</b> that the bus was late.', 0],
  ['He <b>told me</b> he was hungry.', 1], ['She <b>warned us</b> that it was dangerous.', 1],
  ['He <b>asked me to</b> wait.', 2], ['The teacher <b>told us to</b> sit down.', 2], ['She <b>warned him not to</b> touch it.', 2]
];

/* Slide 4: reporting verbs */
const VERBS = [
  { v: 'say', p: 'say (that) + sentence', e: '“I’m tired.” → He <b>said</b> (that) he was tired.' },
  { v: 'tell', p: 'tell + person + (that) + sentence · tell + person + (not) to + verb', e: 'She <b>told me</b> (that) she was busy. · He <b>told us to</b> wait.' },
  { v: 'ask', p: 'ask + person + (not) to + verb', e: '“Can you open the door?” → She <b>asked me to</b> open the door.' },
  { v: 'explain', p: 'explain (that) + sentence', e: 'He <b>explained</b> that he was working late.' },
  { v: 'answer', p: 'answer (that) + sentence', e: 'I <b>answered</b> that I was fine.' },
  { v: 'reply', p: 'reply (that) + sentence', e: 'She <b>replied</b> that she was coming.' },
  { v: 'promise', p: 'promise (that) + sentence · promise to + verb', e: 'He <b>promised to</b> call me tonight.' },
  { v: 'warn', p: 'warn + person + (not) to + verb', e: 'The sign <b>warned us not to</b> touch the paint.' },
  { v: 'suggest', p: 'suggest + verb-ing', e: 'She <b>suggested going</b> to the park.' }
];

/* Slide 7: sentence builder */
const BUILD = [
  { av: '👩‍🏫', who: 'The teacher', q: '“Please open your books.”', parts: ['The teacher', 'asked', 'us', 'to', 'open', 'our books'] },
  { av: '👩', who: 'Mom', q: '“Don’t play video games now.”', parts: ['Mom', 'told', 'me', 'not', 'to', 'play', 'video games'] },
  { av: '🧑‍⚕️', who: 'Dr. Ruiz', q: '“Drink more water.”', parts: ['The doctor', 'told', 'me', 'to', 'drink', 'more water'] },
  { av: '🧑', who: 'Tom', q: '“Could you lend me a pen?”', parts: ['Tom', 'asked', 'me', 'to', 'lend', 'him', 'a pen'] },
  { av: '👨‍💼', who: 'Mr. Lee', q: '“Don’t be late tomorrow.”', parts: ['My boss', 'told', 'me', 'not', 'to', 'be', 'late tomorrow'] },
  { av: '👧', who: 'Ana', q: '“Can you call me later, please?”', parts: ['Ana', 'asked', 'me', 'to', 'call', 'her', 'later'] }
];

/* Slide 8: gap story */
const NEWS = [
  ['Ana', '“I love my new job.”', 'Ana said she ___ her new job.', ['loved']],
  ['Marco', '“I live with my cousin.”', 'Marco said he ___ with his cousin.', ['lived']],
  ['Lena', '“I’m studying for an exam.”', 'Lena said she ___ for an exam.', ['was studying']],
  ['Pablo', '“I broke my arm.”', 'Pablo said he ___ his arm.', ['broke', 'had broken']],
  ['Carla', '“I was watching TV.”', 'Carla said she ___ TV.', ['was watching']],
  ['Sam', '“I’m tired.”', 'Sam said he ___ tired.', ['was']],
  ['Eva', '“We have a new dog.”', 'Eva said they ___ a new dog.', ['had']],
  ['Nick', '“My parents are traveling.”', 'Nick said his parents ___ .', ['were traveling', 'were travelling']]
];

/* Slide 9: scenes */
const SCENES = [
  { em: '🧑‍⚕️', t: 'At the doctor’s office', who: 'Dr. Ruiz', lines: [['statement', '“You have a cold.”'], ['request', '“Take this medicine, please.”'], ['command', '“Don’t go to work.”'], ['statement', '“Many people are catching it this week.”']] },
  { em: '👩‍🏫', t: 'In class', who: 'Ms. Green', lines: [['statement', '“I have a surprise quiz.”'], ['request', '“Could you open your books, please?”'], ['command', '“Don’t use your phones.”'], ['statement', '“We are starting a new unit.”']] },
  { em: '👨‍💼', t: 'At the office', who: 'Mr. Lee', lines: [['statement', '“I’m working on a big project.”'], ['request', '“Can you send me the report?”'], ['command', '“Don’t be late for the meeting.”'], ['statement', '“The client called this morning.”']] },
  { em: '👩', t: 'At home', who: 'Mom', lines: [['statement', '“I’m cooking dinner.”'], ['request', '“Can you set the table?”'], ['command', '“Don’t touch the cake.”'], ['statement', '“Your brother was sleeping when I arrived.”']] },
  { em: '🛎️', t: 'At the hotel', who: 'The receptionist', lines: [['statement', '“The elevator is not working.”'], ['request', '“Could you wait in the lobby, please?”'], ['command', '“Don’t leave your bags here.”'], ['statement', '“Your room was ready at noon.”']] },
  { em: '🏃', t: 'At soccer practice', who: 'The coach', lines: [['statement', '“I like your energy.”'], ['command', '“Run two laps.”'], ['command', '“Don’t stop.”'], ['statement', '“The other team was winning at half time.”']] }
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
        <div class="so-class"><span>Basic 2 · Week 12.1</span><span class="topic">He told me that…</span></div>
        <p style="font-size:64px;margin:10px 0 0;line-height:1;letter-spacing:.1em">👩‍🏫 💬 🧑‍⚕️ 💬 👩</p>
      </div>
      <h3 style="margin:6px 0 0">${ic('target')} Today’s objectives</h3>
      <div class="grid-2">
        ${OBJECTIVES.map(([icon, t, g, ex], i) => `<div class="card center objective-one"><div class="icon-badge" style="margin:0 auto 14px">${ic(icon)}</div><h4>${i + 1}</h4><p>${t}</p><p class="small" style="margin:10px 0 0"><span class="tag">${g}</span></p><p style="margin:8px 0 0;font-size:16px;font-weight:600;color:var(--muted);line-height:1.5"><i>${ex}</i></p></div>`).join('')}
      </div>`,
    notes: `
      <p class="when">0:00–0:02 · 2 min · a 40-minute class</p>
      <ul>
        <li>Welcome students to SMART ONLINE. Spin the wheel (<kbd>R</kbd>): one student reads each objective, including the grammar and the examples.</li>
        <li>Hook: “Think about today. Did someone ask you to do something? What did they say?” Take two quick answers. Don’t explain any grammar yet.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Simple answers: “My boss asked me to send an email.” · “My mom said I was late.” Cameras on, “Hello!” in the chat.</li></ul>
      <h4>Materials</h4>
      <ul><li>None. Students only need the video call and the chat.</li></ul>`
  },

  /* ---------------- 2 ---------------- */
  {
    section: 'warm', start: 2, dur: 2, title: 'Warm-up: who said what?',
    body: () => `
      <h1>Who said <em>what?</em></h1>
      <p class="lead big"><b>Click Listen to hear what each person said to you today.</b> Then tell the class in your own words: what do they want you to do? Click <b>Show the text</b> to check.</p>
      <div class="sw-grid">${WHO.map((w, i) => `<div class="sw-card" data-i="${i}"><span class="sw-av">${w.av}</span><span class="sw-name">${w.n}<small>${w.r}</small></span><button class="btn sw-play" data-i="${i}">${ic('speaker-high')} Listen</button><span class="sw-bubble">Listen first…</span><button class="btn ghost sw-show" data-i="${i}">${ic('eye')} Show the text</button></div>`).join('')}</div>
      <div class="row"><button class="btn ghost" id="sw-reset">${ic('arrow-counter-clockwise')} Hide all</button></div>
      <div class="card"><h4>${ic('chat-circle-dots')} Quick talk</h4><p class="small">Think of the last time someone asked you to do something. <b>Who</b> was it? <b>What</b> did the person say? Type it in the chat.</p></div>
      ${picker('warm', { label: 'Who answers?' })}`,
    mount: root => {
      const play = w => {
        stopAudio();
        const txt = w.q.replace(/[“”]/g, '');
        const a = new Audio(`audio/${w.id}.mp3`);
        a.addEventListener('error', () => Speech.say(txt, w.v));
        a.play().catch(() => Speech.say(txt, w.v));
      };
      $$('.sw-play', root).forEach(b => b.addEventListener('click', () => play(WHO[+b.dataset.i])));
      $$('.sw-show', root).forEach(b => b.addEventListener('click', () => {
        const c = b.closest('.sw-card');
        c.classList.add('on'); $('.sw-bubble', c).textContent = WHO[+b.dataset.i].q;
      }));
      $('#sw-reset', root).addEventListener('click', () => $$('.sw-card', root).forEach(c => { c.classList.remove('on'); $('.sw-bubble', c).textContent = 'Listen first…'; }));
    },
    notes: `
      <p class="when">0:02–0:04 · 2 min · warm-up: say what people ask you to do (no grammar explanation)</p>
      <ul>
        <li>Click <b>Listen</b> on each person (share the computer sound in Meet; click again to replay). A student says in their own words what the person wants, then click <b>Show the text</b> to check. If the audio does not play, click Show the text and read it aloud. Accept any way of saying it (<i>She wants us to… · She said… · She told us…</i>).</li>
        <li>Spin the wheel for the quick talk. Don’t correct grammar. Listen for <i>asked me to…</i> and <i>told me…</i>: they come back on slide 3.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>“Ms. Green wants us to open our books.” · “My boss is busy with a project.” · “The doctor said I need to drink water.” · “My mom wants help with dinner.”</li></ul>`
  },

  /* ---------------- 3 ---------------- */
  {
    section: 'pres', start: 4, dur: 5, title: 'Discover: what did she ask?',
    body: () => `
      <h1>What did <em>they ask?</em></h1>
      <p class="lead big"><b>Match what each person said with how we report it.</b> Click a number, then a letter. Look at the words after <i>asked me</i> and <i>told us</i>.</p>
      ${match('rq', REQ_PAIRS, { left: 'What they said', right: 'What we report' })}
      <div class="card"><h4>${ic('lightbulb')} Think and talk</h4><p class="small">What happened to <i>can, could, will</i> and <i>please</i>? What word comes before the verb? How do we say “don’t” in the reported sentence? When do we use <b>asked</b> and when <b>told</b>? Don’t answer yet: click <b>Show what we discovered</b>.</p></div>
      ${reveal('Show what we discovered', `<div class="card tint discovery"><h4>${ic('lightbulb')} What we discovered: reported requests and commands</h4>
        <div class="grid-2">
          <div class="card rule-card"><h4>${ic('hand-heart')} What is a request?</h4><p class="small" style="margin:0">A <b>request</b> is a polite way to ask someone to do something. We often use <b>modal verbs</b>: <i>Can you…? Could you…? Will you…? Would you…?</i> and <i>please</i>.</p><p class="ex" style="margin:6px 0 0"><i>Can you help me? · Could you open the window, please? · Will you pass the salt?</i></p></div>
          <div class="card rule-card r2"><h4>${ic('megaphone')} What is a command?</h4><p class="small" style="margin:0">A <b>command</b> tells someone what to do. It has no modal verb: we use the <b>imperative</b> (the base verb). Negative: <b>Don’t</b> + verb.</p><p class="ex" style="margin:6px 0 0"><i>Sit down! · Open your books. · Don’t talk! · Don’t be late.</i></p></div>
        </div>
        <div class="table-wrap"><table class="tbl-rep">
          <tr><th>What they said</th><th></th><th>What we report</th></tr>
          <tr><td>“Can you help me?”</td><td class="arrow">→</td><td>She <b>asked me to help</b> her.</td></tr>
          <tr><td>“Could you open the window, please?”</td><td class="arrow">→</td><td>He <b>asked me to open</b> the window.</td></tr>
          <tr><td>“Sit down!”</td><td class="arrow">→</td><td>The teacher <b>told us to sit</b> down.</td></tr>
          <tr><td>“Don’t talk!”</td><td class="arrow">→</td><td>The teacher <b>told us not to talk</b>.</td></tr>
          <tr><td>“Please don’t be late.”</td><td class="arrow">→</td><td>Mom <b>asked me not to be</b> late.</td></tr>
        </table></div>
        <p class="formula">asked / told + person + (not) to + base verb</p>
        <p class="note"><b>ask</b> for a request (polite) · <b>tell</b> for a command (an order or an instruction). We drop <i>can, could, will, please</i> and <i>Don’t</i>. The people change too: <i>me → him / her</i>, <i>my → his / her</i>.</p>
      </div>`)}
      ${picker('req', { label: 'Who answers?' })}`,
    notes: `
      <p class="when">0:04–0:09 · 5 min · presentation (inductive): reported requests and commands</p>
      <ul>
        <li><b>Notice (2 min):</b> a matching game: students click a quote (number), then its reported sentence (letter). Wrong pairs flash red. Don’t explain yet; ask “Why do these two go together?”</li>
        <li><b>Think and talk (1 min):</b> in pairs (breakout) or the chat. Collect ideas <b>without</b> confirming.</li>
        <li><b>Discover (1.5 min):</b> click <b>Show what we discovered</b>. Read the two boxes: what a <b>request</b> is (modals + please) and what a <b>command</b> is (imperative). Then the table and the formula: <i>asked / told + person + (not) to + base verb</i>.</li>
        <li><b>Check (30 s):</b> spin the wheel: “‘Could you help me?’ — report it.” (She asked me to help her.) · “‘Don’t run!’ — report it.” (She told me not to run.)</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Answers: to help · to close · to pass · to sit · not to talk · not to be. Typical errors: <i>asked me help</i>, <i>told me don’t talk</i>, <i>asked me to not talk</i> (understandable, but we teach <i>not to</i>), <i>asked me to closing</i>.</li></ul>`
  },

  /* ---------------- 4 ---------------- */
  {
    section: 'pres', start: 9, dur: 3, title: 'Reporting verbs',
    body: () => `
      <h1>Reporting <em>verbs</em></h1>
      <p class="lead big"><b>These are the most common verbs for reporting.</b> Look at the pattern after each verb. Then sort the example sentences by their pattern.</p>
      <div class="rv-grid">${VERBS.map(v => `<div class="rv-card"><h4>${v.v}</h4><p class="pt">${v.p}</p><p class="ex">${v.e}</p></div>`).join('')}</div>
      <div class="card" id="so">
        <div class="row"><span class="scoreboard">Sorted <b id="so-n">0/${SORT_ITEMS.length}</b></span><button class="btn ghost" id="so-reset">${ic('arrow-counter-clockwise')} Reset</button></div>
        <p class="small" style="margin:6px 0 8px"><b>Sort the sentences.</b> Click a sentence, then click the box with the same pattern after the verb.</p>
        <div class="so-items" id="so-items"></div>
        <p class="so-msg" id="so-msg"></p>
        <div class="so-bins">${SORT_BINS.map(([t, h], k) => `<button class="so-bin" data-k="${k}"><b>${t}</b><small>${h}</small></button>`).join('')}</div>
      </div>
      ${reveal('Show the tip', `<div class="card tint"><p class="small" style="margin:0"><b>say</b> + sentence (no person): <i>He said he was tired.</i> · <b>tell</b> + <u>person</u>: <i>He told me he was tired.</i> · <b>ask</b> = a request: <i>He asked me to wait.</i> Never <i>said me</i>.</p></div>`, 'btn ghost')}
      ${picker('rv', { label: 'Who answers?' })}`,
    mount: root => {
      const box = $('#so', root), items = $('#so-items', root), msg = $('#so-msg', root), nEl = $('#so-n', root);
      let sel = null, ok = 0;
      const build = () => {
        ok = 0; sel = null; nEl.textContent = `0/${SORT_ITEMS.length}`; msg.textContent = '';
        items.innerHTML = '';
        $$('.so-bin', box).forEach(b => $$('.so-in', b).forEach(x => x.remove()));
        shuffle(SORT_ITEMS.map((it, k) => ({ t: it[0], b: it[1], k }))).forEach(it => {
          const c = document.createElement('button');
          c.className = 'so-chip'; c.innerHTML = it.t; c.dataset.b = it.b;
          c.addEventListener('click', () => { $$('.so-chip', items).forEach(x => x.classList.remove('sel')); sel = c; c.classList.add('sel'); msg.textContent = ''; });
          items.appendChild(c);
        });
      };
      $$('.so-bin', box).forEach(bin => bin.addEventListener('click', () => {
        if (!sel) { msg.textContent = 'First click a sentence.'; return; }
        if (+sel.dataset.b === +bin.dataset.k) {
          const d = document.createElement('span'); d.className = 'so-in'; d.innerHTML = sel.innerHTML; bin.appendChild(d);
          sel.remove(); sel = null; ok++; nEl.textContent = `${ok}/${SORT_ITEMS.length}`; msg.textContent = '';
          if (ok === SORT_ITEMS.length) { msg.textContent = 'All sorted! Look at the word after the verb.'; confetti(30); }
        } else {
          bin.classList.remove('no'); void bin.offsetWidth; bin.classList.add('no');
          msg.textContent = 'Not that pattern. Is there a person after the verb? Is there “to”?';
        }
      }));
      $('#so-reset', root).addEventListener('click', build);
      build();
    },
    notes: `
      <p class="when">0:09–0:12 · 3 min · presentation: the reporting verbs list</p>
      <ul>
        <li><b>Read (1 min):</b> students take turns reading a verb and its example (spin the wheel). Point out the pattern: some verbs take a <b>sentence</b> (<i>say, explain, answer, reply</i>), some a <b>person + to + verb</b> (<i>ask, tell, warn</i>), and <i>promise</i> and <i>suggest</i> have their own patterns.</li>
        <li><b>Sort (1.5 min):</b> a sorting game. Students click a sentence, then the box with the same pattern after the verb. Wrong boxes shake. Let the class explain why.</li>
        <li><b>Tip (30 s):</b> click <b>Show the tip</b>: <i>say</i> has no person, <i>tell</i> needs a person.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>verb + sentence: said, replied, explained · verb + person + sentence: told me, warned us · verb + person + to + verb: asked me to, told us to, warned him not to. Typical errors: <i>said me</i>, <i>told that he was…</i> (needs a person), <i>asked to me do</i>.</li></ul>`
  },

  /* ---------------- 5 ---------------- */
  {
    section: 'pres', start: 12, dur: 6, title: 'Discover: what did they say yesterday?',
    body: () => `
      <h1>What did they <em>say?</em></h1>
      <p class="lead big"><b>Six friends told you their news yesterday.</b> Now you tell another person. Click the correct form. Look at the verb: did it change?</p>
      ${icq('st', [
        qd('Ana', '“I like my new job.”', 'Ana said she {{liked|likes}} her new job.'),
        qd('Tom', '“I’m studying English.”', 'Tom said he {{was studying|is studying}} English.'),
        qd('Sara', '“We live in Miami.”', 'Sara said they {{lived|live}} in Miami.'),
        qd('Leo', '“My brother is playing soccer.”', 'Leo said his brother {{was playing|plays}} soccer.'),
        qd('Mia', '“I visited my grandma.”', 'Mia said she {{visited|visits}} her grandma.'),
        qd('Ben', '“I was watching TV.”', 'Ben said he {{was watching|is watching}} TV.')])}
      <div class="card"><h4>${ic('lightbulb')} Think and talk</h4><p class="small">Compare the words in the quote with the reported sentence. Which verbs changed? Which stayed the same? What happened to <i>I, we</i> and <i>my</i>? Why do you think the verb changed? Don’t answer yet: click <b>Show what we discovered</b>.</p></div>
      ${reveal('Show what we discovered', `<div class="card tint discovery"><h4>${ic('lightbulb')} What we discovered: reported statements</h4>
        <p class="small" style="margin:0 0 8px">Someone spoke in the <b>past</b>, so we move the verb <b>one step back</b> into the past. This is called <b>backshift</b>. We use it when we tell another person what someone said earlier.</p>
        <div class="table-wrap"><table class="tbl-rep">
          <tr><th>What they said</th><th>Tense</th><th>What we report</th></tr>
          <tr><td>“I <b>like</b> my new job.”</td><td>present simple</td><td>She said she <b>liked</b> her new job. <small class="muted">(past simple)</small></td></tr>
          <tr><td>“I <b>am studying</b> English.”</td><td>present continuous</td><td>He said he <b>was studying</b> English. <small class="muted">(past continuous)</small></td></tr>
          <tr><td>“I <b>visited</b> my grandma.”</td><td>past simple</td><td>She said she <b>visited</b> her grandma. <small class="muted">(stays the same at this level)</small></td></tr>
          <tr><td>“I <b>was watching</b> TV.”</td><td>past continuous</td><td>He said he <b>was watching</b> TV. <small class="muted">(stays the same at this level)</small></td></tr>
        </table></div>
        <p class="formula">said (that) + person + past tense</p>
        <div class="grid-2" style="margin-top:8px">
          <div class="card rule-card"><h4>${ic('arrows-left-right')} The people change</h4><p class="small" style="margin:0">“<b>I</b> like <b>my</b> job.” → She said <b>she</b> liked <b>her</b> job. · “<b>We</b> live here.” → They said <b>they</b> lived there.</p></div>
          <div class="card rule-card r2"><h4>${ic('chat-teardrop-text')} Usage tips</h4><p class="small" style="margin:0"><b>that</b> is optional: <i>She said (that) she was tired.</i> · <b>say</b> has no person; <b>tell</b> needs one: <i>She told me (that) she was tired.</i> Past tenses stay the same now; you will learn the past perfect later.</p></div>
        </div>
      </div>`)}
      ${picker('stm', { label: 'Who answers?' })}`,
    mount: root => mountIcq(root),
    notes: `
      <p class="when">0:12–0:18 · 6 min · presentation (inductive): reported statements and backshift</p>
      <ul>
        <li><b>Notice (2.5 min):</b> students read each quote and click the correct reported sentence. Don’t explain yet; ask “Why that one?”</li>
        <li><b>Think and talk (1.5 min):</b> collect ideas <b>without</b> confirming: <i>like → liked</i>, <i>am studying → was studying</i>, the past tenses did not change, <i>I → she</i>.</li>
        <li><b>Discover (1.5 min):</b> click <b>Show what we discovered</b>. Explain <b>backshift</b>: the person spoke in the past, so the verb goes one step back. Present simple → past simple. Present continuous → past continuous. Past simple and past continuous stay the same (in formal English they become the past perfect, which comes at the next level).</li>
        <li><b>Check (30 s):</b> spin the wheel: “‘I work in a bank.’ — report it.” (He said he worked in a bank.) · “‘I’m reading a book.’” (She said she was reading a book.)</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Answers: liked · was studying · lived · was playing · visited · was watching. Typical errors: <i>She said she likes</i> (no change), <i>She said she was like</i>, <i>He said me that…</i>, <i>she said I was…</i> (the person does not change).</li></ul>`
  },

  /* ---------------- 6 ---------------- */
  {
    section: 'pres', start: 18, dur: 3, title: 'Listen: Lucy’s voicemail',
    body: () => `
      <h1>Lucy’s <em>voicemail</em></h1>
      <p class="lead big"><b>Lucy leaves a message for her brother Dan.</b> Listen. Then choose the correct way to <b>report</b> what she said and asked.</p>
      ${player('LV')}
      <div class="row"><span class="scoreboard">Card <b id="fc-n">1/4</b></span><button class="btn ghost" id="fc-reset">${ic('arrow-counter-clockwise')} Restart</button></div>
      <div class="fc-stage" id="fc-stage"></div>
      ${reveal('Show the script', `<div class="card tint"><p>${CLIPS.LV.lines.map(l => `<b>${l.s}:</b> ${l.t.replace(MARK_RE, '<span class="mk mk-key">$2</span>')}`).join('<br>')}</p></div>`, 'btn ghost')}`,
    mount: root => {
      const stage = $('#fc-stage', root), nEl = $('#fc-n', root);
      let i = 0, ok = 0;
      const show = () => {
        nEl.textContent = `${Math.min(i + 1, FC.length)}/${FC.length}`;
        if (i >= FC.length) {
          stage.innerHTML = `<div class="card fc-end"><h2>${ok}/${FC.length} correct</h2><p class="muted">Now read the script and find Lucy’s statements and requests.</p></div>`;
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
      <p class="when">0:18–0:21 · 3 min · listening and reporting: a short voicemail (about 25 seconds)</p>
      <ul>
        <li><b>First listening:</b> gist. Ask: “Where is Lucy? What does she want Dan to do?”</li>
        <li><b>Second listening:</b> students answer each flying card (A / B / C). The cards ask how Dan could <b>report</b> Lucy’s words to his mom. After the answer the card flies away and the next one comes.</li>
        <li>Show the script and ask students to find the statements and the requests (highlighted).</li>
        <li>The clip is short and fictional (natural neural voice, recorded as audio/LV.mp3). If it does not play, read the script aloud.</li>
      </ul>
      <h4>Script</h4>
      <ul><li><b>Lucy:</b> ${CLIPS.LV.lines[0].t.replace(MARK_RE, '$2')}</li></ul>
      <h4>Expected responses</h4>
      <ul><li>1-A (she was waiting) · 2-B (her flight was late) · 3-C (asked him to pick her up) · 4-A (told him not to forget the keys).</li></ul>
      <h4>Materials</h4>
      <ul><li>Audio plays from audio/LV.mp3. Use headphones or share the computer sound in the video call.</li></ul>`
  },

  /* ---------------- 7 ---------------- */
  {
    section: 'prac', start: 21, dur: 4, title: 'Practice: build the reported request',
    body: () => `
      <h1>Build the <em>sentence</em></h1>
      <p class="lead big"><b>Read what the person said.</b> Click the pieces in the right order to report it. Use <b>asked</b> for requests and <b>told</b> for commands.</p>
      <div class="row"><span class="scoreboard">Sentence <b id="bd-n">1/${BUILD.length}</b></span><span class="scoreboard">Correct <b id="bd-ok">0</b></span><button class="btn ghost" id="bd-reset">${ic('arrow-counter-clockwise')} Restart</button></div>
      <div class="card bd-card" id="bd"></div>
      ${picker('bd', { label: 'Who answers?' })}`,
    mount: root => {
      const box = $('#bd', root), nEl = $('#bd-n', root), okEl = $('#bd-ok', root);
      let i = 0, ok = 0;
      const render = () => {
        nEl.textContent = `${Math.min(i + 1, BUILD.length)}/${BUILD.length}`; okEl.textContent = ok;
        if (i >= BUILD.length) {
          box.innerHTML = `<div class="fc-end"><h2>${ok}/${BUILD.length} correct</h2><p class="muted">Now say your sentences aloud, without looking.</p></div>`;
          if (ok === BUILD.length) confetti(40);
          return;
        }
        const it = BUILD[i];
        let pool = shuffle(it.parts.map((p, k) => ({ p, k })));
        if (pool.every((x, k) => x.k === k)) pool = pool.reverse();
        let chosen = [], done = false, counted = false;
        box.innerHTML = `<div class="bd-say"><span class="bd-av">${it.av}</span><p class="bd-quote"><small>${it.who} said:</small>${it.q}</p></div>
          <div class="bd-slot" id="bd-slot"></div><div class="bd-pool" id="bd-pool"></div>
          <div class="row"><button class="btn" id="bd-check">${ic('check')} Check</button><button class="btn ghost" id="bd-clear">${ic('backspace')} Clear</button><button class="btn" id="bd-next" hidden>${ic('arrow-right')} Next</button></div>
          <p class="bd-msg" id="bd-msg"></p>`;
        const slot = $('#bd-slot', box), poolEl = $('#bd-pool', box), msg = $('#bd-msg', box);
        const draw = () => {
          slot.innerHTML = chosen.map(x => `<button class="bd-chip" data-k="${x.k}">${x.p}</button>`).join('');
          poolEl.innerHTML = pool.filter(x => !chosen.includes(x)).map(x => `<button class="bd-chip" data-k="${x.k}">${x.p}</button>`).join('');
          $$('.bd-chip', slot).forEach((b, n) => b.addEventListener('click', () => { if (done) return; chosen.splice(n, 1); slot.classList.remove('no'); draw(); }));
          $$('.bd-chip', poolEl).forEach(b => b.addEventListener('click', () => { if (done) return; chosen.push(pool.find(x => x.k === +b.dataset.k)); draw(); }));
        };
        draw();
        $('#bd-check', box).addEventListener('click', () => {
          if (done) return;
          if (chosen.length && chosen.map(x => x.p).join(' ') === it.parts.join(' ')) {
            done = true; slot.classList.add('ok'); msg.textContent = 'Correct! ' + it.parts.join(' ') + '.';
            if (!counted) { ok++; counted = true; okEl.textContent = ok; }
            $('#bd-next', box).hidden = false; confetti(15);
          } else { slot.classList.remove('no'); void slot.offsetWidth; slot.classList.add('no'); msg.textContent = 'Not quite. Check the verb (asked / told) and the words after the person.'; }
        });
        $('#bd-clear', box).addEventListener('click', () => { if (done) return; chosen = []; slot.classList.remove('no'); msg.textContent = ''; draw(); });
        $('#bd-next', box).addEventListener('click', () => { i++; render(); });
      };
      $('#bd-reset', root).addEventListener('click', () => { i = 0; ok = 0; render(); });
      render();
    },
    notes: `
      <p class="when">0:21–0:25 · 4 min · controlled practice: reported requests and commands</p>
      <ul>
        <li>Read the quote aloud. Spin the wheel: the student says the reported sentence first, then clicks the pieces in order (or tells you which to click). Click <b>Check</b>.</li>
        <li>If wrong, ask: “Is it a request or a command? Which verb, <i>asked</i> or <i>told</i>? Where does <i>to</i> go?”</li>
        <li>After the last sentence, students say all six aloud without looking.</li>
      </ul>
      <h4>Answers</h4>
      <ul>${BUILD.map(b => `<li>${b.q} → ${b.parts.join(' ')}.</li>`).join('')}</ul>`
  },

  /* ---------------- 8 ---------------- */
  {
    section: 'prac', start: 25, dur: 4, title: 'Practice: the group chat news',
    body: () => `
      <h1>Tell the <em>news</em></h1>
      <p class="lead big"><b>Your friends sent you their news.</b> Now you tell your mom. Write the <b>verb</b> in the gap in the past. Use one or two words.</p>
      ${opengap('news', NEWS.map(([w, q, s]) => `<p><span class="og-q">${w}: ${q}</span><br>${s}</p>`).join(''), NEWS.map(n => ({ a: n[3] })))}
      ${picker('news', { label: 'Who answers?' })}`,
    notes: `
      <p class="when">0:25–0:29 · 4 min · controlled practice: reported statements</p>
      <ul>
        <li>Students read the quote and type the verb in the gap (or answer aloud: spin the wheel for each sentence). Click <b>Check answers</b>.</li>
        <li>For each wrong answer, ask: “What tense did the person use? Is it present or past? What do we do with a present tense when we report?”</li>
        <li>Accept <i>had broken</i> in sentence 4 (you may mention it is the past perfect, for later). Accept <i>travelling</i> and <i>traveling</i>, but we use the American spelling.</li>
      </ul>
      <h4>Answers</h4>
      <ul><li>loved · lived · was studying · broke · was watching · was · had · were traveling.</li></ul>`
  },

  /* ---------------- 9 ---------------- */
  {
    section: 'prod', start: 29, dur: 8, title: 'Production: tell a friend what they said',
    body: () => `
      <h1>What did <em>they say?</em></h1>
      <p class="lead big"><b>One student at a time.</b> 1) Draw a scene. 2) Prepare. 3) Speak: <b>tell a friend</b> what the person said and asked you to do. Use <b>said</b>, <b>told</b> and <b>asked</b>. The class listens and counts.</p>
      <div class="pf-stage">
        <div class="pf-left">
          <div class="pf-scene" id="pf-scene"><span class="pf-q">?</span><p>Click <b>Draw a scene</b></p></div>
          <div class="row" style="justify-content:center;margin-top:14px">
            <button class="btn" id="pf-show">${ic('cards')} Draw a scene</button>
            <button class="btn line" id="pf-names">${ic('users-three')} Wheel of names</button>
          </div>
          <p class="small muted" style="text-align:center;margin-top:6px" id="pf-left">0/${SCENES.length} scenes drawn</p>
        </div>
        <div class="pf-right" style="display:grid;gap:14px">
          <div class="card pf-info" id="pf-info"><h3 class="pf-name">Your scene</h3><p class="small muted">Draw a scene to see what the person said to you.</p></div>
          ${timerDemo(60, '1 · Prepare (1 min)', 'Read the four lines. Decide: asked, told or said?')}
          ${timerDemo(90, '2 · Speak (1 min 30 s)', 'Tell your friend: “The … told me to… He said he…”')}
        </div>
      </div>
      <div class="grid-2">
        <div class="card"><h4>${ic('chat-circle-dots')} Useful language</h4><p class="small">
          <b>Requests:</b> He / She <b>asked me to</b> + verb · <b>asked me not to</b> + verb<br>
          <b>Commands:</b> He / She <b>told me to</b> + verb · <b>told me not to</b> + verb<br>
          <b>Statements:</b> He / She <b>said (that)</b> + past tense · <b>told me (that)</b> + past tense<br>
          <b>Other verbs:</b> explained · replied · promised · warned · suggested</p></div>
        <div class="card"><h4>${ic('magnifying-glass')} Listeners: count what you hear</h4>
          <div class="tally">
            <button data-t="r"><b>0</b><small>Requests and commands</small></button>
            <button data-t="s"><b>0</b><small>Statements with the past</small></button>
            <button data-t="e"><b>0</b><small>Mistakes to fix together</small></button>
          </div></div>
      </div>`,
    mount: root => {
      const sc = $('#pf-scene', root), info = $('#pf-info', root), btn = $('#pf-show', root), left = $('#pf-left', root);
      let deck = [], shown = 0;
      const reset = () => { deck = shuffle(SCENES.map((_, i) => i)); shown = 0; sc.innerHTML = '<span class="pf-q">?</span><p>Click <b>Draw a scene</b></p>'; left.textContent = `0/${SCENES.length} scenes drawn`; };
      btn.addEventListener('click', () => {
        if (!deck.length) reset();
        const s = SCENES[deck.pop()]; shown++;
        sc.innerHTML = `<span class="pf-em">${s.em}</span><h3>${s.t}</h3><p>${s.who} talks to you</p>`;
        info.innerHTML = `<h3 class="pf-name">${s.t}</h3><p class="small" style="margin:0"><b>${s.who}</b> said to you:</p>
          <ul class="pf-lines">${s.lines.map(([k, t]) => `<li><small>${k}</small>${t}</li>`).join('')}</ul>
          <p class="small" style="margin:0">Tell a friend what ${s.who.toLowerCase().startsWith('the ') ? s.who.toLowerCase() : s.who} said and asked.</p>`;
        left.textContent = `${shown}/${SCENES.length} scenes drawn`;
        confetti(15);
      });
      $('#pf-names', root).addEventListener('click', () => { if (typeof Wheel !== 'undefined') Wheel.open(); });
      $$('.tally button', root).forEach(b => b.addEventListener('click', () => { const n = $('b', b); n.textContent = +n.textContent + 1; }));
      reset();
    },
    notes: `
      <p class="when">0:29–0:37 · 8 min · production: report what other people said and asked</p>
      <ul>
        <li><b>Model (1 min):</b> click <b>Draw a scene</b> yourself and think aloud: “At the doctor’s, Dr. Ruiz said I had a cold. She told me to take the medicine, and she asked me not to go to work. She said many people were catching it that week.” Then the students try.</li>
        <li><b>Turns (6 min):</b> click <b>Wheel of names</b> to choose the student, then <b>Draw a scene</b>. <b>Step 1:</b> start the <b>1-minute preparation timer</b>. <b>Step 2:</b> start the <b>90-second speaking timer</b>: the student tells a friend what the person said (statements with <i>said</i> and the past tense) and asked or told them to do. Aim for 3–4 students.</li>
        <li><b>Listeners:</b> the rest of the class clicks the counters: requests and commands reported correctly, statements reported correctly, and mistakes to fix together. After each turn, ask: “Which sentence was perfect?”</li>
        <li><b>Feedback (1 min):</b> correct only the key points (<i>asked / told + person + to</i>, <i>not to</i>, and the past tense). Give each student one positive comment.</li>
        <li><b>Short on time:</b> everyone prepares at the same time and two students speak; the rest write two reported sentences in the chat (waterfall <kbd>W</kbd>).</li>
        <li>The scenes are fictional. If a student finishes early: “Use another reporting verb: <i>explained, promised, warned</i>.”</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>“At the office, Mr. Lee said he was working on a big project. He asked me to send him the report, and he told me not to be late for the meeting. He said the client called that morning.” · “At the hotel, the receptionist said the elevator was not working. She asked me to wait in the lobby, and she told me not to leave my bags there.”</li></ul>`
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
            <li><label><input type="checkbox" data-hw="a"><span><b>Read and practice:</b> <a href="https://www.perfect-english-grammar.com/reported-speech.html" target="_blank" rel="noopener">Perfect English Grammar: reported speech</a>. Then do <a href="https://www.perfect-english-grammar.com/reported-speech-exercise-1.html" target="_blank" rel="noopener">Exercise 1</a>.</span></label></li>
            <li><label><input type="checkbox" data-hw="b"><span><b>Write 5 sentences:</b> think of five things people said or asked you this week. Report them with <i>said, told</i> and <i>asked</i>. (<a href="https://dictionary.cambridge.org/grammar/british-grammar/reported-speech" target="_blank" rel="noopener">Cambridge Dictionary: reported speech</a> can help.)</span></label></li>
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
        <h4 style="justify-content:center;font-size:clamp(24px,3vw,36px);font-weight:900">She told me to say goodbye. See you at SMART ONLINE! 👋💬</h4>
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
        <li><b>Vote:</b> one student reads each objective. Students tell you in the chat (or with thumbs up or down) if it is <i>Not yet</i>, <i>Almost</i> or <i>I’ve got it</i>. Click the button once for each vote; the bars show the class result.</li>
        <li>Share 2–3 errors you noted on slides 7–9 (for example “said me” or “asked me help”) and let the class correct them.</li>
        <li><b>Class feedback:</b> share the feedback link (the button opens the form) and give students one minute to answer.</li>
        <li><b>Homework:</b> show the two websites. Remind students to write 5 sentences with <i>said, told</i> and <i>asked</i>.</li>
      </ul>
      <h4>Materials</h4>
      <ul><li>The websites and the class feedback link. There is no file to download.</li></ul>`
  }
];

/* Palette (all Basic 2 classes): Baltic Blue #22577A · Tropical Teal #38A3A5 · Emerald #57CC99 · Light Green #80ED99 · Tea Green #C7F9CC */
(() => {
  const L = 'body.smart[data-lesson="basic_two_week_twelve_point_one"]';
  const css = `${L} .btn:not(.ghost):not(.line), ${L} .tool:not(.ghost), ${L} .nav-btn.primary, ${L} .kicker-chip,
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
