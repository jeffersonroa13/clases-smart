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

/* Home background: faint houses, brooms, buckets, plates, bubbles and plants. */
const HOME_TILE = `<svg xmlns="http://www.w3.org/2000/svg" width="420" height="320" viewBox="0 0 420 320" fill="none" stroke-linecap="round" stroke-linejoin="round">
<g stroke="#1E4E6E" stroke-width="3" opacity=".12"><path d="M30 70 l26 -22 26 22 M38 66 v30 h36 v-30 M52 96 v-16 h8 v16"/><path d="M300 250 l26 -22 26 22 M308 246 v30 h36 v-30 M322 276 v-16 h8 v16"/></g>
<g stroke="#3FACA2" stroke-width="3" opacity=".11"><path d="M200 30 l38 60 M232 80 l14 18 -22 4 -8 -14z"/><path d="M90 230 l38 60 M122 280 l14 18 -22 4 -8 -14z"/></g>
<g stroke="#3FACA2" stroke-width="3" opacity=".11"><path d="M330 60 h40 l-5 38 h-30z M334 60 q16 -22 32 0"/><circle cx="150" cy="150" r="22"/><circle cx="150" cy="150" r="12"/></g>
<g stroke="#3BA7A4" stroke-width="3" opacity=".16"><path d="M380 190 v34 M380 200 q-16 -4 -18 -18 q16 0 18 18 M380 210 q16 -4 18 -18 q-16 0 -18 18"/><path d="M30 170 v34 M30 180 q-16 -4 -18 -18 q16 0 18 18 M30 190 q16 -4 18 -18 q-16 0 -18 18"/></g>
<g stroke="#215577" stroke-width="3" opacity=".10"><circle cx="250" cy="170" r="9"/><circle cx="276" cy="150" r="5"/><circle cx="268" cy="192" r="4"/><circle cx="60" cy="290" r="8"/><circle cx="84" cy="272" r="4"/></g>
</svg>`;
const ROOF = `<svg xmlns="http://www.w3.org/2000/svg" width="360" height="40" viewBox="0 0 360 40" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M4 30 H110 l16 -20 16 20 H218 l16 -20 16 20 H356" stroke="#3BA7A4" stroke-width="3.5"/></svg>`;

(() => {
  const L = 'body.smart[data-lesson="basic_two_week_ten"]';
  const dark = { warm: '#15384F', pres: '#215577', prac: '#163C55', prod: '#1E4E6E' };
  const css = `${L} { background-color: #FFFFFF; background-image: url("data:image/svg+xml,${encodeURIComponent(HOME_TILE)}"); background-size: 420px 320px; }
${L} h1::after { content: ''; display: block; height: 30px; width: min(340px, 70%); margin: 8px auto 0; background: url("data:image/svg+xml,${encodeURIComponent(ROOF)}") center / contain no-repeat; }
${L} .so-hero h1::after { display: none; }
` + Object.entries(dark).map(([k, v]) => `${L}[data-section="${k}"] { --accent-dark: ${v}; }`).join('\n') + `
${L}[data-section="prod"] .btn:not(.ghost):not(.line), ${L}[data-section="prod"] .tool:not(.ghost), ${L}[data-section="prod"] .nav-btn.primary,
${L}[data-section="prod"] .kicker-chip, ${L}[data-section="prod"] .notes-body .when, ${L}[data-section="prod"] .prow.top .num,
${L}[data-section="prod"] .steps li.done::before, ${L}[data-section="prod"] .mcard.sel .tagnum, ${L}[data-section="prod"] .progress button.current > span,
${L}[data-section="prod"] .tile-head .tile-n { color: var(--ink); text-shadow: none; }
${L} .scoreboard b { color: #fff; }
${L}[data-section="prod"] .scoreboard b { color: var(--ink); }
${L} .formula { display: inline-block; background: #3FACA2; color: #fff; padding: 3px 14px; border-radius: 8px; font-weight: 800; margin: 2px 0 6px; }
${L} .ex { margin: 4px 0; font-size: 16.5px; }
${L} .ex b { color: #215577; }
${L} .pt-grid3 { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; }
${L} .pt-grid2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }
${L} .rule-card { border-left: 8px solid #3FACA2; }
${L} .rule-card.r2 { border-left-color: #3BA7A4; }
${L} .rule-card.r3 { border-left-color: #80ED99; }
${L} .tag { display: inline-block; background: #3FACA2; color: #fff; border-radius: 6px; padding: 1px 9px; font-weight: 800; font-size: 12.5px; letter-spacing: .04em; }
${L} .pf-credit { font-size: 12px; color: var(--muted); margin: 0; }
${L} .fb-card { border: 3px dashed #3FACA2; background: #CBF9D0; text-align: center; display: grid; gap: 10px; justify-items: center; }
/* Slide 2: the house with lights off / on */
${L} .house { width: 100%; max-width: 820px; margin: 4px auto 10px; }
${L} .roof { height: 74px; background: #3FACA2; clip-path: polygon(50% 0, 100% 100%, 0 100%); margin: 0 -14px -6px; position: relative; display: grid; place-items: end center; padding-bottom: 8px; color: #fff; font-weight: 900; font-family: var(--title-font); font-size: 18px; }
${L} .rooms { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; background: #215577; padding: 8px; border-radius: 0 0 18px 18px; }
${L} .room { position: relative; border: 0; padding: 0; border-radius: 10px; overflow: hidden; aspect-ratio: 16 / 7.5; cursor: pointer; background: #112839; font: inherit; }
${L} .room img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; filter: brightness(.28) saturate(.6); transition: filter .35s; }
${L} .room.on img { filter: none; }
${L} .room .rn { position: absolute; left: 10px; bottom: 8px; background: rgba(255, 255, 255, .92); color: var(--ink); border-radius: 8px; padding: 2px 12px; font-weight: 900; font-size: 16px; }
${L} .room .bulb { position: absolute; right: 10px; top: 8px; font-size: 26px; color: #FFD23F; filter: drop-shadow(0 0 6px rgba(255, 210, 63, .8)); opacity: .55; transition: opacity .3s; }
${L} .room.on .bulb { opacity: 1; }
${L} .room:hover { outline: 3px solid #FFD23F; }
${L} .room-panel { width: 100%; max-width: 820px; margin: 0 auto 12px; background: #CBF9D0; border: 2px solid #3BA7A4; border-radius: 16px; padding: 12px 18px; min-height: 64px; display: grid; gap: 4px; }
${L} .room-panel b { color: #215577; }
/* Slide 3: label the photos */
${L} .vc-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; }
${L} .vc-card { position: relative; border: 3px solid #fff; padding: 0; border-radius: 16px; overflow: hidden; aspect-ratio: 16 / 10; cursor: pointer; background: #C1F8C7; box-shadow: 0 5px 0 #75E499; font: inherit; }
${L} .vc-card img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
${L} .vc-card .vc-n { position: absolute; left: 8px; top: 8px; width: 28px; height: 28px; border-radius: 50%; background: #215577; color: #fff; display: grid; place-items: center; font-weight: 900; }
${L} .vc-card .vc-lab { position: absolute; left: 0; right: 0; bottom: 0; padding: 6px 10px; background: rgba(21, 51, 143, .92); color: #fff; font-weight: 800; font-size: 15px; text-align: center; display: none; }
${L} .vc-card.ok .vc-lab { display: block; }
${L} .vc-card.ok { border-color: #3BA7A4; }
${L} .vc-card.shake { animation: soshake .3s; border-color: #FFB800; }
@keyframes soshake { 25% { transform: translateX(-5px); } 75% { transform: translateX(5px); } }
${L} .vc-chips { display: flex; flex-wrap: wrap; gap: 10px; margin: 12px 0; justify-content: center; }
${L} .vc-chip { border: 2px solid #3FACA2; background: #E0FBE4; color: var(--ink); border-radius: 14px; padding: 8px 16px; font: inherit; font-weight: 700; cursor: pointer; box-shadow: 0 3px 0 #215577; }
${L} .vc-chip b { color: #1E4E6E; }
${L} .vc-chip.sel { background: #3FACA2; color: #fff; transform: translateY(-2px); }
${L} .vc-chip.sel b { color: #FFD23F; }
${L} .vc-chip:disabled { opacity: .25; cursor: default; box-shadow: none; }
/* Slide 4: inline choices */
${L} .ic2 { display: inline-flex; gap: 4px; vertical-align: middle; margin: 0 3px; }
${L} .ic2 button { border: 2px solid #3FACA2; background: #E0FBE4; color: var(--ink); border-radius: 8px; padding: 0 10px; font: inherit; font-weight: 800; cursor: pointer; }
${L} .ic2 button.ok { background: #3BA7A4; border-color: #1E4E6E; color: #fff; }
${L} .ic2 button.bad { background: #FFE9A8; border-color: #FFB800; color: #6B4A00; text-decoration: line-through; }
${L} .ic2.done button:not(.ok) { display: none; }
${L} .cs { margin: 10px 0; font-size: 17px; line-height: 1.9; }
${L} .nat-row { display: grid; grid-template-columns: 1fr auto auto; gap: 8px; align-items: center; padding: 8px 12px; border-radius: 12px; border: 2px solid var(--line-strong); background: #fff; }
${L} .nat-row.ok { background: #DBFADF; border-color: #3BA7A4; }
${L} .nat-row.bad { background: #FFF1CC; border-color: #FFB800; }
${L} .nat-row b { font-size: 18px; }
${L} .nat-row small { grid-column: 1 / -1; color: var(--muted); }
${L} .nat-btn { border: 2px solid #3FACA2; background: #E0FBE4; border-radius: 10px; padding: 4px 14px; font: inherit; font-weight: 800; cursor: pointer; }
/* Slide 5: sticky notes */
${L} .stk { display: block; width: 100%; text-align: left; border: 0; font: inherit; font-weight: 800; font-size: 17px; padding: 12px 14px; margin: 8px 0; box-shadow: 0 4px 0 rgba(16, 40, 26, .22); background: #FFF3A8; color: var(--ink); transform: rotate(-1.2deg); border-radius: 4px; }
${L} .stk:nth-child(even) { transform: rotate(1.3deg); background: #D7FADB; }
${L} .stk:nth-child(3n) { background: #C2F8C8; }
${L} button.stk { cursor: pointer; }
${L} button.stk.fixed { background: #3BA7A4; color: #fff; transform: none; }
${L} button.stk.fine { background: #DBFADF; color: var(--muted); animation: soshake .3s; }
${L} .stk small { display: block; font-weight: 600; font-size: 13px; margin-top: 4px; }
${L} .stk-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 4px 16px; }
/* Slide 6: flying cards */
${L} .fc-stage { position: relative; min-height: 250px; margin: 10px 0; overflow: hidden; padding: 6px; }
${L} .fc-card { background: #fff; border: 3px solid #215577; border-radius: 20px; padding: 18px 22px; box-shadow: 0 6px 0 #163C55; display: grid; gap: 10px; animation: fc-in .45s ease-out; }
${L} .fc-card.out { animation: fc-out .6s ease-in forwards; }
${L} .fc-q { margin: 0; font-size: clamp(20px, 2.2vw, 28px); font-weight: 800; color: #215577; }
${L} .fc-opt { border: 2px solid #3FACA2; background: #E0FBE4; color: var(--ink); border-radius: 14px; padding: 10px 16px; font: inherit; font-weight: 700; text-align: left; cursor: pointer; }
${L} .fc-opt b { display: inline-grid; place-items: center; width: 28px; height: 28px; border-radius: 50%; background: #215577; color: #fff; margin-right: 10px; }
${L} .fc-opt.good { background: #3BA7A4; border-color: #1E4E6E; color: #fff; }
${L} .fc-opt.bad { background: #FFD23F; border-color: #B38600; color: #3A2B00; }
${L} .fc-card.done .fc-opt { pointer-events: none; }
${L} .fc-why { margin: 0; font-weight: 600; color: var(--muted); min-height: 1.4em; }
${L} .fc-end { text-align: center; display: grid; gap: 8px; justify-items: center; animation: fc-in .45s ease-out; }
@keyframes fc-in { from { transform: translateY(40px) scale(.9); opacity: 0; } to { transform: none; opacity: 1; } }
@keyframes fc-out { to { transform: translate(120%, -60%) rotate(18deg); opacity: 0; } }
/* Slide 7: robot */
${L} .rb-wrap { display: grid; grid-template-columns: minmax(0, 340px) minmax(0, 1fr); gap: 22px; align-items: start; }
${L} .rb-board { display: grid; grid-template-columns: repeat(5, 1fr); gap: 4px; background: #215577; padding: 6px; border-radius: 16px; max-width: 340px; }
${L} .rb-cell { aspect-ratio: 1; background: #EBFCEF; border-radius: 8px; display: grid; place-items: center; font-size: clamp(22px, 3vw, 34px); position: relative; }
${L} .rb-cell:nth-child(even) { background: #DBFADF; }
${L} .rb-bot { position: relative; display: grid; place-items: center; }
${L} .rb-bot b { position: absolute; right: -10px; top: -10px; font-size: 15px; color: #fff; background: #3FACA2; border-radius: 50%; width: 22px; height: 22px; display: grid; place-items: center; }
${L} .rb-bot.crash { animation: soshake .3s 2; }
${L} .rb-cmds { display: flex; flex-wrap: wrap; gap: 8px; }
${L} .rb-cmd { border: 2px solid #3FACA2; background: #E0FBE4; color: var(--ink); border-radius: 12px; padding: 8px 14px; font: inherit; font-weight: 800; cursor: pointer; box-shadow: 0 3px 0 #215577; }
${L} .rb-cmd:hover { transform: translateY(-2px); }
${L} .rb-prog { display: flex; flex-wrap: wrap; gap: 6px; min-height: 40px; padding: 8px; border: 3px dashed #3BA7A4; border-radius: 14px; background: #fff; }
${L} .rb-prog span { background: #215577; color: #fff; border-radius: 8px; padding: 2px 10px; font-weight: 700; font-size: 14px; }
${L} .rb-prog span.now { background: #FFD23F; color: var(--ink); }
${L} .rb-msg { min-height: 28px; font-weight: 800; font-size: 18px; color: #215577; }
${L} .rb-msg.bad { color: #B34700; }
${L} .rb-msg.good { color: #1E4E6E; }
${L} .rb-lv { display: flex; gap: 8px; }
${L} .rb-lv button { border: 2px solid #3FACA2; background: #fff; border-radius: 999px; padding: 4px 16px; font: inherit; font-weight: 800; cursor: pointer; }
${L} .rb-lv button.on { background: #3FACA2; color: #fff; }
/* Slide 8: slot machine */
${L} .sm { max-width: 760px; margin: 8px auto; background: #215577; border-radius: 24px; padding: 18px; display: grid; gap: 14px; box-shadow: 0 8px 0 #163C55; }
${L} .sm-reels { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
${L} .sm-reel { background: #fff; border-radius: 16px; border: 4px solid #FFD23F; min-height: 84px; display: grid; place-items: center; font-family: var(--title-font); font-weight: 700; font-size: clamp(24px, 3.2vw, 40px); color: #215577; text-align: center; padding: 8px; }
${L} .sm-reel.spin { color: #75E499; }
${L} .sm-row { display: flex; gap: 10px; justify-content: center; flex-wrap: wrap; align-items: center; }
${L} .sm-row .btn { min-width: 150px; }
${L} .sm-fb { min-height: 52px; background: #CBF9D0; border-radius: 14px; padding: 10px 14px; font-weight: 700; text-align: center; font-size: 18px; }
${L} .sm-fb.good { background: #C2F8C8; }
${L} .sm-fb.bad { background: #FFF1CC; }
/* Slide 9 */
${L} .pf-stage { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 6fr); gap: 22px; align-items: start; }
${L} .pf-photo { position: relative; border-radius: 20px; overflow: hidden; background: #CBF9D0; border: 4px solid #fff; box-shadow: 0 8px 0 #75E499; aspect-ratio: 4 / 3; display: grid; place-items: center; width: 100%; max-width: 480px; margin: 0 auto; }
${L} .pf-photo img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
${L} .pf-q { font-family: var(--title-font); font-weight: 700; font-size: 96px; color: #3FACA2; }
${L} .pf-info { background: #CBF9D0; border-color: #3BA7A4; display: grid; gap: 8px; }
${L} .pf-name { margin: 0; font-size: clamp(22px, 2.4vw, 30px); color: #215577; }
${L} .must { display: flex; flex-wrap: wrap; gap: 6px; }
${L} .must span { background: #3FACA2; color: #fff; border-radius: 999px; padding: 2px 12px; font-weight: 800; font-size: 14px; }
${L} .tally { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; }
${L} .tally button { border: 2px solid #3FACA2; background: #E0FBE4; border-radius: 14px; padding: 8px 6px; font: inherit; font-weight: 800; cursor: pointer; display: grid; gap: 2px; justify-items: center; color: var(--ink); }
${L} .tally button b { font-size: 28px; color: #215577; font-family: var(--title-font); }
${L} .tally button small { font-weight: 600; color: var(--muted); }
${L} .tally button.full { background: #3BA7A4; border-color: #1E4E6E; color: #fff; }
${L} .tally button.full b, ${L} .tally button.full small { color: #fff; }
@media (max-width: 1000px) { ${L} .pt-grid3, ${L} .pt-grid2, ${L} .vc-grid { grid-template-columns: 1fr 1fr; } ${L} .pf-stage, ${L} .rb-wrap, ${L} .stk-grid { grid-template-columns: 1fr; } }
`;
  const st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);
})();

const EXPLAINER_LABEL = 'Student';
const EXPLAINER_ICON = 'student';

const hl = w => `<span class="mk mk-key">${w}</span>`;

const OBJECTIVES = [
  ['list-checks', 'Give and receive instructions', 'Grammar: imperatives and negative imperatives', '“Wash your hands.” · “Do not run.”'],
  ['lightbulb', 'Make recommendations to others', 'Grammar: imperatives (affirmative and negative)', '“Always wash your hands.” · “Don’t eat too fast.”'],
  ['link-simple', 'Use collocations', 'Collocations with household activities', '“make the bed” · “set the table” · “do homework”']
];

/* Link for the class feedback form. */
const FEEDBACK_URL = 'https://docs.google.com/forms/d/e/1FAIpQLScuz0ovf_TUslSzZCjXWaKK6EDWyrTCGSREfmb0o3rgUoAasA/viewform';

const shuffle = a => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(x => x[1]);

/* ============================================================
   Photos (Wikimedia Commons, free licences)
   ============================================================ */
const CR = {
  chop: ['Shixart1985', 'CC BY 2.0'], living: ['Shixart1985', 'CC BY 2.0'], bath: ['DiegoKR', 'CC BY-SA 4.0'], laundry_a: ['Olivia Walsh', 'CC BY-SA 4.0'],
  dishes: ['Shixart1985', 'CC BY 2.0'], washer: ['Dejan Krsmanovic', 'CC BY 2.0'], bed: ['Mossleegrange', 'CC BY-SA 4.0'], table_c: ['Charles Hutchins', 'CC BY 2.0'],
  bin: ['Editor5807', 'CC BY 3.0'], sweep: ['Beendy234', 'CC BY-SA 4.0'], plants: ['Shixart1985', 'CC BY 2.0'], window: ['Andrés Nieto Porras', 'CC BY-SA 2.0'],
  cat: ['Khuzaimie', 'CC BY-SA 4.0'], dog: ['Sardaka', 'CC BY-SA 4.0'], robotcat: ['W.carter', 'CC BY 4.0'], iron: ['Colin', 'CC BY-SA 3.0'],
  table_a: ['Dinner Series', 'CC BY 2.0'], mop_b: ['Punker1999', 'CC0'], cook: ['Shixart1985', 'CC BY 2.0'], vacuum: ['Jettmuss', 'CC0']
};
const credit = k => `${CR[k][0]} · ${CR[k][1]}`;
const photo = (k, alt = '') => `<img src="assets/img/${k}.jpg" alt="${alt}">`;
const creditList = keys => `<li><b>Photo credits (Wikimedia Commons):</b> ${keys.map(k => `${k.replace('_a', '').replace('_b', '').replace('_c', '')}: ${credit(k)}`).join(' · ')}.</li>`;

/* ============================================================
   Content
   ============================================================ */
/* Slide 2: rooms */
const ROOMS = [
  { k: 'chop', n: 'Kitchen', q: 'Who cooks in your home? What do you do in the kitchen?', alt: 'Hands cutting peppers in a kitchen' },
  { k: 'living', n: 'Living room', q: 'What do you do in the living room? Who cleans it?', alt: 'A living room with a sofa' },
  { k: 'bath', n: 'Bathroom', q: 'How often do you clean the bathroom? Do you like it?', alt: 'A bathroom sink' },
  { k: 'laundry_a', n: 'Laundry room', q: 'Who does the laundry in your home? When?', alt: 'A pile of laundry' }
];

/* Slide 3: label the photos */
const CHORES = [
  { k: 'dishes', v: 'do', rest: 'the dishes' },
  { k: 'washer', v: 'do', rest: 'the laundry' },
  { k: 'bed', v: 'make', rest: 'the bed' },
  { k: 'table_c', v: 'set', rest: 'the table' },
  { k: 'bin', v: 'take out', rest: 'the trash' },
  { k: 'sweep', v: 'sweep', rest: 'the floor' },
  { k: 'plants', v: 'water', rest: 'the plants' },
  { k: 'window', v: 'clean', rest: 'the windows' }
];

/* Slide 4: collocation choices */
const CGROUPS = [
  { t: 'At home', ic: 'house-line', items: [
    ['Please ', ['make', 'do'], 'make', ' the bed before breakfast.'],
    ['Could you ', ['do', 'set'], 'set', ' the table, please?'],
    ['I always ', ['make', 'do'], 'do', ' the dishes after dinner.']
  ] },
  { t: 'School and work', ic: 'backpack', items: [
    ['I ', ['do', 'make'], 'do', ' my homework every night.'],
    ['Always ', ['make', 'take'], 'take', ' notes in class.'],
    ['She wants to ', ['do', 'make'], 'make', ' money with her business.']
  ] },
  { t: 'Fun and life', ic: 'confetti', items: [
    ['We always ', ['have', 'take'], 'have', ' a good time at parties.'],
    ['Could you ', ['make', 'do'], 'do', ' me a favor?'],
    ['Wear a scarf. Don’t ', ['catch', 'take'], 'catch', ' a cold!'],
    ['Before a show we say: “', ['Hurt', 'Break'], 'Break', ' a leg!” (good luck)']
  ] }
];
const NATURAL = [
  ['do the bed', false, 'We say <b>make the bed</b>.'],
  ['take notes', true, 'Yes! <b>take notes</b> is natural.'],
  ['make a favor', false, 'We say <b>do a favor</b>.'],
  ['catch a cold', true, 'Yes! <b>catch a cold</b> is natural.']
];

/* Slide 5: notes and the hunt */
const NOTES_A = ['Put the groceries on the shelf.', 'Wash your hands when you arrive home.', 'Go straight and open the windows.'];
const NOTES_B = ['Do not run in this hall.', 'Do not open the wine until I come.', 'Do not eat hamburgers until lunch time.'];
const NOTES_C = ['Please set the table.', 'Don’t forget to take out the trash.', 'Call me when you finish.'];
const HUNT = [
  ['You wash your hands first.', 'Wash your hands first.', 'No “you”: the instruction starts with the verb.'],
  ['Put the plates on the table.', null],
  ['Not run in the kitchen.', 'Do not run in the kitchen.', 'The negative: Do not / Don’t + verb.'],
  ['Take out the trash, please.', null],
  ['Don’t to touch the stove.', 'Don’t touch the stove.', 'No “to” after Don’t.'],
  ['Do not open the window.', null]
];

/* Slide 6: audio */
const CLIPS = {
  HM: {
    title: 'The cake is a surprise', level: 'A2', length: '39 s', rate: .95,
    lines: [
      { s: 'Maya', v: 'f3', t: 'Hi Leo, it’s Maya. [[key|Do me a favor]], please. My friends arrive at seven, and the house is a mess.' },
      { s: 'Leo', v: 'm2', t: 'Okay, okay. What do I do first?' },
      { s: 'Maya', v: 'f3', t: '[[key|Take out]] the trash, and [[key|set the table]]. And [[key|don’t touch]] the cake in the fridge. It’s a surprise!' },
      { s: 'Leo', v: 'm2', t: 'A surprise? Is it for Dad’s birthday?' },
      { s: 'Maya', v: 'f3', t: 'Shh! [[key|Don’t tell]] anyone. Oh, and [[key|make your bed]]. [[key|Turn off]] your video game at six.' },
      { s: 'Leo', v: 'm2', t: 'Fine. [[key|Have a good time]] tonight. And [[key|break a leg]] with your speech!' },
      { s: 'Maya', v: 'f3', t: 'Thanks, Leo. I’m so nervous.' }
    ]
  }
};
const FC = [
  { q: 'What can we infer about the cake?', o: { A: 'It is a birthday surprise for someone.', B: 'It is a snack for Leo.', C: 'Maya made a mistake with it.' }, a: 'A', why: '“It’s a surprise! … Don’t tell anyone.”' },
  { q: 'How does Maya feel about tonight?', o: { A: 'Relaxed and happy.', B: 'Nervous and a little stressed.', C: 'Bored.' }, a: 'B', why: 'The house is a mess, and she says: “I’m so nervous.”' },
  { q: 'What is Leo probably doing now?', o: { A: 'Playing a video game.', B: 'Cooking dinner.', C: 'Sleeping.' }, a: 'A', why: 'Maya says: “Turn off your video game at six.”' }
];

/* Slide 7: robot levels (x, y from the top-left corner; d: 0 up, 1 right, 2 down, 3 left) */
const RB = [
  { start: { x: 0, y: 4, d: 0 }, goals: [{ x: 2, y: 2 }], obs: [{ x: 1, y: 2, e: '🐱', say: 'Oh no! Do not touch the cat!' }] },
  { start: { x: 0, y: 4, d: 0 }, goals: [{ x: 3, y: 3 }, { x: 3, y: 0 }], obs: [{ x: 1, y: 3, e: '🏺', say: 'Oh no! Do not touch the vase!' }, { x: 2, y: 1, e: '🐱', say: 'Oh no! Do not touch the cat!' }] },
  { start: { x: 2, y: 4, d: 0 }, goals: [{ x: 0, y: 0 }, { x: 4, y: 0 }], obs: [{ x: 2, y: 2, e: '🐱', say: 'Oh no! Do not touch the cat!' }, { x: 1, y: 1, e: '🏺', say: 'Oh no! Do not touch the vase!' }, { x: 3, y: 2, e: '🪴', say: 'Oh no! Do not touch the plant!' }] }
];
const RB_CMDS = [['F', 'Go straight'], ['L', 'Turn left'], ['R', 'Turn right'], ['P', 'Pick up the sock']];

/* Slide 8: collocation slot machine */
const SM_VERBS = ['do', 'make', 'take', 'have', 'catch', 'set', 'break'];
const SM_GOOD = [
  ['do', 'homework', 'I do homework after school.'], ['do', 'a favor', 'Could you do me a favor?'], ['do', 'the dishes', 'We do the dishes after dinner.'], ['do', 'the laundry', 'I do the laundry on Sundays.'],
  ['make', 'the bed', 'Make the bed every morning.'], ['make', 'money', 'She wants to make money.'], ['make', 'dinner', 'Dad makes dinner on Fridays.'], ['make', 'a mistake', 'Everybody makes mistakes.'],
  ['take', 'notes', 'Take notes in class.'], ['take', 'a shower', 'I take a shower at night.'], ['take', 'a photo', 'Take a photo of the cake!'],
  ['have', 'a good time', 'Have a good time at the party!'], ['have', 'breakfast', 'I have breakfast at seven.'],
  ['catch', 'a cold', 'Don’t catch a cold!'], ['catch', 'the bus', 'I catch the bus at eight.'],
  ['set', 'the table', 'Please set the table.'], ['set', 'an alarm', 'Set an alarm for six.'],
  ['break', 'a leg', 'Break a leg tonight!']
];
const SM_NOUNS = [...new Set(SM_GOOD.map(g => g[1]))];
/* Clearly odd pairs only (so that “have” and other flexible verbs never produce a doubtful answer). */
const SM_ODD = [['do', 'the bed'], ['do', 'a cold'], ['do', 'a good time'], ['do', 'money'], ['do', 'a photo'], ['make', 'homework'], ['make', 'a favor'], ['make', 'a cold'], ['make', 'the dishes'], ['make', 'the laundry'], ['make', 'a good time'], ['take', 'a favor'], ['take', 'the bed'], ['take', 'a cold'], ['take', 'a good time'], ['catch', 'homework'], ['catch', 'a favor'], ['catch', 'the table'], ['catch', 'a good time'], ['set', 'homework'], ['set', 'a cold'], ['break', 'homework'], ['break', 'a cold'], ['make', 'a leg'], ['do', 'a leg']];

/* Slide 9: house-sitter missions */
const MISSIONS = [
  { k: 'cat', t: 'The cat', ctx: 'Your cousin will look after your cat for the weekend. Tell your cousin what to do, and what not to do.', must: ['do me a favor', 'feed the cat'] },
  { k: 'dog', t: 'The dog', ctx: 'A friend will walk your dog every day. Give instructions for the walk and for the house.', must: ['have a good time', 'walk the dog'] },
  { k: 'robotcat', t: 'The robot', ctx: 'Your little brother is home alone and your robot vacuum has a problem. Tell him how to use it safely.', must: ['take notes', 'turn on / turn off'] },
  { k: 'iron', t: 'The big interview', ctx: 'Your flatmate has a job interview tomorrow. Give recommendations to get ready.', must: ['break a leg', 'iron your shirt'] },
  { k: 'table_a', t: 'The dinner party', ctx: 'Your guests arrive at eight. Tell your helper how to get the dining room ready.', must: ['set the table', 'make dinner'] },
  { k: 'mop_b', t: 'The floor', ctx: 'Your sister has to clean the kitchen floor before the party. Give her instructions.', must: ['do a favor', 'mop the floor'] },
  { k: 'cook', t: 'The kitchen', ctx: 'Your friend is going to cook in your kitchen. Tell your friend what to do and what not to touch.', must: ['make dinner', 'do the dishes'] },
  { k: 'vacuum', t: 'The cleaner', ctx: 'A new cleaner starts today. Give the cleaner instructions for each room.', must: ['make the bed', 'take out the trash'] }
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
        <div class="so-class"><span>Basic 2 · Week 10</span><span class="topic">Do it now</span></div>
      </div>
      <h3 style="margin:6px 0 0">${ic('target')} Today’s objectives</h3>
      <div class="grid-3">
        ${OBJECTIVES.map(([icon, t, g, ex], i) => `<div class="card center objective-one"><div class="icon-badge" style="margin:0 auto 14px">${ic(icon)}</div><h4>${i + 1}</h4><p>${t}</p><p class="small" style="margin:10px 0 0"><span class="tag">${g}</span></p><p style="margin:8px 0 0;font-size:17px;font-weight:600;color:var(--muted);line-height:1.4"><i>${ex}</i></p></div>`).join('')}
      </div>`,
    notes: `
      <p class="when">0:00–0:02 · 2 min · a 40-minute class</p>
      <ul>
        <li>Welcome students to SMART ONLINE. Spin the wheel (<kbd>R</kbd>): three students read one objective each.</li>
        <li>Hook: “Who does the housework in your home?” Take two quick answers. Don’t explain any grammar yet.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Simple answers: “My mom cooks.” · “I wash the dishes.” Cameras on, “Hello!” in the chat.</li></ul>
      <h4>Materials</h4>
      <ul><li>None. Students only need the video call and the chat.</li></ul>`
  },

  /* ---------------- 2 ---------------- */
  {
    section: 'warm', start: 2, dur: 3, title: 'Warm-up: turn on the lights',
    body: () => `
      <h1>Turn on <em>the lights</em></h1>
      <p class="lead big"><b>Click a room to turn on the light.</b> Then answer the question. Use simple sentences: <i>I… · My mom… · We…</i></p>
      <div class="house">
        <div class="roof">Our house</div>
        <div class="rooms">${ROOMS.map((r, i) => `<button class="room" data-i="${i}" aria-label="${r.n}">${photo(r.k, r.alt)}<span class="bulb">${ic('lightbulb', 'fill')}</span><span class="rn">${r.n}</span></button>`).join('')}</div>
      </div>
      <div class="room-panel" id="room-panel"><b>Which room first?</b><span class="small muted">Click a room (it is dark now).</span></div>
      <p class="pf-credit" style="text-align:center">Photos: Wikimedia Commons, free licences (credits in the teacher notes).</p>
      ${picker('warm', { label: 'Who answers?' })}`,
    mount: root => {
      const panel = $('#room-panel', root);
      $$('.room', root).forEach(b => b.addEventListener('click', () => {
        const r = ROOMS[+b.dataset.i];
        $$('.room', root).forEach(x => x.classList.remove('cur'));
        b.classList.add('on', 'cur');
        panel.innerHTML = `<b>${ic('lightbulb', 'fill')} ${r.n}</b><span style="font-size:18px;font-weight:700">${r.q}</span>`;
      }));
    },
    notes: `
      <p class="when">0:02–0:05 · 3 min · warm-up: housework talk (no grammar explanation)</p>
      <ul>
        <li>Spin the wheel: the student chooses a dark room. Click it: the light comes on and the question appears. Accept short answers.</li>
        <li>Don’t correct yet. Note any chore words you hear (<i>cook, clean, wash…</i>); they appear on slide 3.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>“My mom cooks.” · “I watch TV in the living room.” · “I clean the bathroom on Saturday.” · “My brother does the laundry.”</li></ul>
      <h4>Materials</h4>
      <ul>${creditList(['chop', 'living', 'bath', 'laundry_a'])}</ul>`
  },

  /* ---------------- 3 ---------------- */
  {
    section: 'pres', start: 5, dur: 3, title: 'Collocations with household activities',
    body: () => `
      <h1>Chores <em>at home</em></h1>
      <p class="lead big"><b>Click a phrase, then click its photo.</b> Match the 8 household activities.</p>
      <div class="vc-chips" id="vc-chips">${shuffle(CHORES.map((c, i) => i)).map(i => `<button class="vc-chip" data-i="${i}"><b>${CHORES[i].v}</b> ${CHORES[i].rest}</button>`).join('')}</div>
      <div class="vc-grid" id="vc-grid">${CHORES.map((c, i) => `<button class="vc-card" data-i="${i}" aria-label="Photo ${i + 1}">${photo(c.k, 'Photo ' + (i + 1))}<span class="vc-n">${i + 1}</span><span class="vc-lab">${c.v} ${c.rest}</span></button>`).join('')}</div>
      <div class="row" style="justify-content:center"><span class="scoreboard">Matched <b id="vc-n">0/${CHORES.length}</b></span><button class="btn ghost" id="vc-reset">${ic('arrow-counter-clockwise')} Start again</button></div>
      <p class="pf-credit" style="text-align:center;margin-top:6px">Photos: Wikimedia Commons, free licences (credits in the teacher notes).</p>`,
    mount: root => {
      let sel = null, ok = 0;
      const cards = $$('.vc-card', root), chips = $$('.vc-chip', root), n = $('#vc-n', root);
      chips.forEach(c => c.addEventListener('click', () => { chips.forEach(x => x.classList.remove('sel')); sel = c; c.classList.add('sel'); }));
      cards.forEach(card => card.addEventListener('click', () => {
        if (!sel || card.classList.contains('ok')) return;
        if (sel.dataset.i === card.dataset.i) {
          card.classList.add('ok'); sel.disabled = true; sel.classList.remove('sel'); sel = null; ok++;
          n.textContent = `${ok}/${CHORES.length}`;
          if (ok === CHORES.length) confetti(50);
        } else { card.classList.add('shake'); setTimeout(() => card.classList.remove('shake'), 350); }
      }));
      $('#vc-reset', root).addEventListener('click', () => { cards.forEach(c => c.classList.remove('ok')); chips.forEach(c => { c.disabled = false; c.classList.remove('sel'); }); sel = null; ok = 0; n.textContent = `0/${CHORES.length}`; });
    },
    notes: `
      <p class="when">0:05–0:08 · 3 min · vocabulary: household activities (first look at verb + noun pairs)</p>
      <ul>
        <li>Spin the wheel: the student clicks a phrase, says it aloud, and clicks the photo. A wrong match shakes the photo.</li>
        <li>When all eight are matched, ask: “Which one do you do every day? Which one do you never do?”</li>
        <li>Notice the verbs in <b>bold</b> (<i>do, make, set, take out, sweep, water, clean</i>). Don’t explain yet: students will notice that some verbs come back on the next slide.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>1 do the dishes · 2 do the laundry · 3 make the bed · 4 set the table · 5 take out the trash · 6 sweep the floor · 7 water the plants · 8 clean the windows.</li></ul>
      <h4>Materials</h4>
      <ul>${creditList(['dishes', 'washer', 'bed', 'table_c', 'bin', 'sweep', 'plants', 'window'])}</ul>`
  },

  /* ---------------- 4 ---------------- */
  {
    section: 'pres', start: 8, dur: 5, title: 'Discover: which verb sounds natural?',
    body: () => `
      <h1>Which verb <em>sounds natural?</em></h1>
      <p class="lead big"><b>Read each sentence and click the verb that sounds natural.</b> If you are not sure, try the other one.</p>
      <div class="pt-grid3">
        ${CGROUPS.map((g, gi) => `<div class="card rule-card ${['', 'r2', 'r3'][gi]}"><h4>${ic(g.ic)} ${g.t}</h4>
          ${g.items.map((it, ii) => `<p class="cs">${it[0]}<span class="ic2" data-a="${it[2]}">${(ii % 2 ? it[1].slice().reverse() : it[1]).map(o => `<button type="button" data-o="${o}">${o}</button>`).join('')}</span>${it[3]}</p>`).join('')}
        </div>`).join('')}
      </div>
      <div class="row"><span class="scoreboard">Natural <b id="cg-n">0/${CGROUPS.reduce((a, g) => a + g.items.length, 0)}</b></span></div>
      <div class="card"><h4>${ic('lightbulb')} Think and talk</h4>
        <p class="small">1) Why do we say <i>make the bed</i> but <i>do the dishes</i>? Is there a rule?<br>2) Can we change the verb? Try: <i>do the bed</i>. Does it sound natural?<br>3) Do you have word pairs like these in your language? Are they the same in English? Don’t answer yet: click <b>Show what we discovered</b>.</p></div>
      ${reveal('Show what we discovered', `<div class="card tint discovery"><h4>${ic('lightbulb')} What we discovered: collocations</h4>
        <p style="margin:0 0 8px"><b>Collocations</b> are words that go together. They sound natural to people who speak the language.</p>
        <div class="table-wrap"><table>
          <tr><th>Verb</th><th>Often goes with…</th></tr>
          <tr><td><b>do</b></td><td>homework · a favor · the dishes · the laundry</td></tr>
          <tr><td><b>make</b></td><td>the bed · money · dinner</td></tr>
          <tr><td><b>take</b></td><td>notes · a shower · a photo</td></tr>
          <tr><td><b>have · catch · set · break</b></td><td>a good time · a cold · the table · a leg (good luck!)</td></tr>
        </table></div>
        <p class="note">Learn the <b>pair</b>, not only the word. We can’t change the verb: <s>do the bed</s> · <s>make homework</s> · <s>do a cold</s>. The pairs are not always the same in your language.</p>
      </div>`)}
      <h3 style="margin:18px 0 6px">${ic('check-circle')} Quick check: natural or odd?</h3>
      <div style="display:grid;gap:8px;max-width:760px">
        ${NATURAL.map((n, i) => `<div class="nat-row" data-i="${i}"><b>${n[0]}</b><button class="nat-btn" data-v="1">Natural</button><button class="nat-btn" data-v="0">Odd</button><small hidden>${n[2]}</small></div>`).join('')}
      </div>`,
    mount: root => {
      let ok = 0; const total = CGROUPS.reduce((a, g) => a + g.items.length, 0), n = $('#cg-n', root);
      $$('.ic2', root).forEach(span => $$('button', span).forEach(b => b.addEventListener('click', () => {
        if (span.classList.contains('done')) return;
        if (b.dataset.o === span.dataset.a) {
          b.classList.add('ok'); span.classList.add('done'); ok++; n.textContent = `${ok}/${total}`;
          if (ok === total) confetti(50);
        } else { b.classList.add('bad'); b.disabled = true; }
      })));
      $$('.nat-row', root).forEach(row => $$('.nat-btn', row).forEach(b => b.addEventListener('click', () => {
        const it = NATURAL[+row.dataset.i], good = (b.dataset.v === '1') === it[1];
        row.classList.add(good ? 'ok' : 'bad'); $('small', row).hidden = false;
        $$('.nat-btn', row).forEach(x => x.disabled = true);
        if (good) confetti(10);
      })));
    },
    notes: `
      <p class="when">0:08–0:13 · 5 min · presentation (inductive): collocations</p>
      <ul>
        <li><b>Notice (2 min):</b> students read the three boxes and click the verb that sounds natural. Spin the wheel for each sentence. If they click the wrong verb it turns yellow and they try the other one. Don’t explain the rule.</li>
        <li><b>Think and talk (1 min 30 s):</b> ask the three questions in pairs or in the chat. Encourage comparison with their own language (many pairs are different in Spanish).</li>
        <li><b>Show what we discovered (30 s):</b> click the button. Read the table and the tip: learn the pair, not only the word.</li>
        <li><b>Quick check (1 min):</b> “natural or odd?” Students click, then read the answer.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>make the bed · set the table · do the dishes · do homework · take notes · make money · have a good time · do a favor · catch a cold · break a leg. Check: do the bed = odd (make the bed) · take notes = natural · make a favor = odd (do a favor) · catch a cold = natural.</li></ul>
      <h4>Materials</h4>
      <ul><li>None. <i>Break a leg</i> is an idiom that means “good luck” (for a show, a speech or an exam).</li></ul>`
  },

  /* ---------------- 5 ---------------- */
  {
    section: 'pres', start: 13, dur: 6, title: 'Discover: notes around the house',
    body: () => `
      <h1>Notes <em>around the house</em></h1>
      <p class="lead big"><b>Read the notes in each box.</b> Look at the first word of every note. What do you notice?</p>
      <div class="pt-grid3">
        <div class="card rule-card"><h4>${ic('note-pencil')} On the fridge</h4>${NOTES_A.map(t => `<span class="stk">${t}</span>`).join('')}</div>
        <div class="card rule-card r2"><h4>${ic('door')} On the door</h4>${NOTES_B.map(t => `<span class="stk">${t}</span>`).join('')}</div>
        <div class="card rule-card r3"><h4>${ic('chat-teardrop-text')} In a phone message</h4>${NOTES_C.map(t => `<span class="stk">${t}</span>`).join('')}</div>
      </div>
      <div class="card"><h4>${ic('lightbulb')} Think and talk</h4>
        <p class="small">1) Who are the notes for? Do you see a subject (<i>I, you, he…</i>)?<br>2) What kind of word is the first word of each note?<br>3) How do we say “don’t do it”? 4) Which notes are orders, warnings or recommendations? Don’t answer yet: click <b>Show what we discovered</b>.</p></div>
      ${reveal('Show what we discovered', `<div class="card tint discovery"><h4>${ic('lightbulb')} What we discovered: the imperative</h4>
        <div class="table-wrap"><table>
          <tr><th>Form</th><th>How we make it</th><th>Example</th></tr>
          <tr><td><b>Affirmative</b></td><td>the verb (no subject)</td><td><i><b>Wash</b> your hands. · <b>Go</b> straight.</i></td></tr>
          <tr><td><b>Negative</b></td><td><b>Do not</b> / <b>Don’t</b> + verb</td><td><i><b>Do not run</b> in this hall. · <b>Don’t touch</b> the stove.</i></td></tr>
          <tr><td><b>Be polite</b></td><td>add <b>please</b></td><td><i><b>Please</b> set the table.</i></td></tr>
        </table></div>
        <p class="note">We use the imperative to give <b>instructions</b> (<i>Put the groceries on the shelf.</i>), <b>warnings</b> (<i>Do not run.</i>) and <b>recommendations</b> (<i>Always wash your hands. Don’t eat too fast.</i>). The subject is always “you”, so we don’t say it.</p>
      </div>`)}
      <h3 style="margin:18px 0 4px">${ic('magnifying-glass')} Find the 3 notes with a mistake</h3>
      <p class="small muted" style="margin:0 0 6px">Click a note you think is wrong. It changes to the correct note. <span class="scoreboard">Found <b id="hu-n">0/3</b></span></p>
      <div class="stk-grid" id="hu">${HUNT.map((h, i) => `<button class="stk" data-i="${i}">${h[0]}</button>`).join('')}</div>`,
    mount: root => {
      let found = 0; const n = $('#hu-n', root);
      $$('#hu .stk', root).forEach(b => b.addEventListener('click', () => {
        const h = HUNT[+b.dataset.i];
        if (b.classList.contains('fixed')) return;
        if (h[1]) {
          b.classList.add('fixed'); b.innerHTML = `${h[1]}<small>${h[2]}</small>`; found++; n.textContent = `${found}/3`;
          if (found === 3) confetti(50);
        } else { b.classList.add('fine'); setTimeout(() => b.classList.remove('fine'), 350); }
      }));
    },
    notes: `
      <p class="when">0:13–0:19 · 6 min · presentation (inductive): imperatives and negative imperatives</p>
      <ul>
        <li><b>Notice (2 min):</b> read the notes aloud (spin the wheel for each box). Ask: “Is there a word like <i>I</i> or <i>you</i>?” Students look at the first word of each note.</li>
        <li><b>Think and talk (2 min):</b> ask the four questions in the chat or in pairs. Expected: no subject · the first word is a verb · negative = <i>Do not</i> / <i>Don’t</i> + verb.</li>
        <li><b>Show what we discovered (1 min):</b> click the button. Read the table. Point out: the subject is always <i>you</i>; <i>please</i> makes it polite; recommendations use the same form (<i>Always…, Don’t…</i>).</li>
        <li><b>Check (1 min):</b> “Find the 3 notes with a mistake”. Wrong notes change to the correct version; correct ones shake.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>No subject · the first word is a verb (<i>put, wash, go, set, call</i>) · negative: <i>Do not run</i> · mistakes: “You wash your hands first.” → Wash your hands first. · “Not run in the kitchen.” → Do not run in the kitchen. · “Don’t to touch the stove.” → Don’t touch the stove.</li></ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 6 ---------------- */
  {
    section: 'pres', start: 19, dur: 3, title: 'Listen: the cake is a surprise',
    body: () => `
      <h1>The cake <em>is a surprise</em></h1>
      <p class="lead big"><b>Maya calls her brother Leo.</b> Listen and read between the lines: the questions ask what we can <b>infer</b>.</p>
      ${player('HM')}
      <div class="row"><span class="scoreboard">Card <b id="fc-n">1/3</b></span><button class="btn ghost" id="fc-reset">${ic('arrow-counter-clockwise')} Restart</button></div>
      <div class="fc-stage" id="fc-stage"></div>
      ${reveal('Show the script', `<div class="card tint"><p>${CLIPS.HM.lines.map(l => `<b>${l.s}:</b> ${l.t.replace(MARK_RE, '<span class="mk mk-key">$2</span>')}`).join('<br>')}</p></div>`, 'btn ghost')}`,
    mount: root => {
      const stage = $('#fc-stage', root), nEl = $('#fc-n', root);
      let i = 0, ok = 0;
      const show = () => {
        nEl.textContent = `${Math.min(i + 1, FC.length)}/${FC.length}`;
        if (i >= FC.length) {
          stage.innerHTML = `<div class="card fc-end"><h2>${ok}/${FC.length} correct</h2><p class="muted">Now read the script and find the instructions Maya gives.</p></div>`;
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
      <p class="when">0:19–0:22 · 3 min · listening for inference: a short phone call (about 40 seconds)</p>
      <ul>
        <li><b>First listening:</b> gist. Ask: “Who is talking? What does Maya want Leo to do?”</li>
        <li><b>Second listening:</b> students answer each flying card (A / B / C) and say which words helped them. These are <b>inference</b> questions. After the answer the card flies away and the next one comes.</li>
        <li>Show the script and ask students to find the instructions (<i>Take out the trash, set the table, make your bed, turn off your video game</i>), the warning (<i>don’t touch the cake, don’t tell anyone</i>) and the collocations (<i>do me a favor, have a good time, break a leg</i>).</li>
        <li>The clip is short and fictional (natural neural voices, recorded as audio/HM.mp3). If it does not play, read the script aloud.</li>
      </ul>
      <h4>Script</h4>
      <ul><li><b>Maya:</b> Hi Leo, it’s Maya. Do me a favor, please. My friends arrive at seven, and the house is a mess.</li>
      <li><b>Leo:</b> Okay, okay. What do I do first?</li>
      <li><b>Maya:</b> Take out the trash, and set the table. And don’t touch the cake in the fridge. It’s a surprise!</li>
      <li><b>Leo:</b> A surprise? Is it for Dad’s birthday?</li>
      <li><b>Maya:</b> Shh! Don’t tell anyone. Oh, and make your bed. Turn off your video game at six.</li>
      <li><b>Leo:</b> Fine. Have a good time tonight. And break a leg with your speech!</li>
      <li><b>Maya:</b> Thanks, Leo. I’m so nervous.</li></ul>
      <h4>Expected responses</h4>
      <ul><li>1-A (a surprise cake for someone’s birthday) · 2-B (nervous: she has a speech) · 3-A (Leo is playing a video game).</li></ul>
      <h4>Materials</h4>
      <ul><li>Audio plays from audio/HM.mp3. Use headphones or share the computer sound in the video call.</li></ul>`
  },

  /* ---------------- 7 ---------------- */
  {
    section: 'prac', start: 22, dur: 4, title: 'Practice: give instructions to the robot',
    body: () => `
      <h1>Give instructions <em>to the robot</em></h1>
      <p class="lead big"><b>One student gives the instructions aloud:</b> “Go straight. Turn right. Pick up the sock.” <b>Another student clicks them.</b> Pick up every sock, and <b>do not touch</b> the furniture or the pets.</p>
      <div class="rb-lv" id="rb-lv"></div>
      <div class="rb-wrap" style="margin-top:12px">
        <div><div class="rb-board" id="rb-board"></div><p class="small muted" style="margin:6px 0 0">🤖 = robot (the arrow shows where it looks) · 🧦 = sock</p></div>
        <div style="display:grid;gap:12px">
          <div><b>Instructions</b><div class="rb-cmds" id="rb-cmds" style="margin-top:6px">${RB_CMDS.map(([k, t]) => `<button class="rb-cmd" data-c="${k}">${t}</button>`).join('')}</div></div>
          <div><b>Your program</b><div class="rb-prog" id="rb-prog"></div></div>
          <div class="row"><button class="btn" id="rb-run">${ic('play')} Run</button><button class="btn line" id="rb-undo">${ic('arrow-u-up-left')} Undo</button><button class="btn ghost" id="rb-clear">${ic('trash')} Clear</button></div>
          <div class="rb-msg" id="rb-msg">Build the program, then click Run.</div>
        </div>
      </div>`,
    mount: root => {
      const DIRS = [[0, -1], [1, 0], [0, 1], [-1, 0]], ARR = ['▲', '▶', '▼', '◀'], NAME = { F: 'Go straight', L: 'Turn left', R: 'Turn right', P: 'Pick up the sock' };
      let lv = 0, prog = [], running = false;
      const board = $('#rb-board', root), progEl = $('#rb-prog', root), msg = $('#rb-msg', root), lvEl = $('#rb-lv', root);
      const say = (t, c = '') => { msg.textContent = t; msg.className = 'rb-msg ' + c; };
      const draw = (st, crash) => {
        const lvl = RB[lv]; let h = '';
        for (let y = 0; y < 5; y++) for (let x = 0; x < 5; x++) {
          const o = lvl.obs.find(q => q.x === x && q.y === y), g = lvl.goals.some(q => q.x === x && q.y === y) && !st.got.has(x + ',' + y);
          let c = o ? o.e : (g ? '🧦' : '');
          if (st.x === x && st.y === y) c = `<span class="rb-bot${crash ? ' crash' : ''}">🤖<b>${ARR[st.d]}</b></span>`;
          h += `<div class="rb-cell">${c}</div>`;
        }
        board.innerHTML = h;
      };
      const fresh = () => ({ ...RB[lv].start, got: new Set() });
      const drawProg = (now = -1) => { progEl.innerHTML = prog.map((c, i) => `<span class="${i === now ? 'now' : ''}">${i + 1}. ${NAME[c]}</span>`).join('') || '<small class="muted">Click the instructions to add them.</small>'; };
      const setLv = i => { lv = i; prog = []; $$('button', lvEl).forEach((b, k) => b.classList.toggle('on', k === i)); draw(fresh()); drawProg(); say('Build the program, then click Run.'); };
      lvEl.innerHTML = RB.map((_, i) => `<button>Level ${i + 1}</button>`).join('');
      $$('button', lvEl).forEach((b, i) => b.addEventListener('click', () => { if (!running) setLv(i); }));
      $$('.rb-cmd', root).forEach(b => b.addEventListener('click', () => { if (!running && prog.length < 24) { prog.push(b.dataset.c); drawProg(); } }));
      $('#rb-undo', root).addEventListener('click', () => { if (!running) { prog.pop(); drawProg(); } });
      $('#rb-clear', root).addEventListener('click', () => { if (!running) { prog = []; drawProg(); draw(fresh()); say('Build the program, then click Run.'); } });
      $('#rb-run', root).addEventListener('click', async () => {
        if (running || !prog.length) return; running = true;
        const lvl = RB[lv], st = fresh(); draw(st); say('The robot is working…');
        let fail = null;
        for (let i = 0; i < prog.length && !fail; i++) {
          await sleep(520); drawProg(i);
          const c = prog[i];
          if (c === 'L') st.d = (st.d + 3) % 4;
          else if (c === 'R') st.d = (st.d + 1) % 4;
          else if (c === 'F') {
            const nx = st.x + DIRS[st.d][0], ny = st.y + DIRS[st.d][1], o = lvl.obs.find(q => q.x === nx && q.y === ny);
            if (nx < 0 || ny < 0 || nx > 4 || ny > 4) fail = 'Ouch! Do not hit the wall!';
            else if (o) fail = o.say;
            else { st.x = nx; st.y = ny; }
          } else if (c === 'P') {
            const k = st.x + ',' + st.y;
            if (lvl.goals.some(q => q.x === st.x && q.y === st.y) && !st.got.has(k)) st.got.add(k); else fail = 'There is no sock here!';
          }
          draw(st, !!fail);
        }
        await sleep(300); drawProg();
        if (fail) say(fail + ' Try again.', 'bad');
        else if (st.got.size === lvl.goals.length) { say('Great instructions! The robot picked up every sock.', 'good'); confetti(60); }
        else say(`The robot picked up ${st.got.size} of ${lvl.goals.length} socks. Change your instructions.`, 'bad');
        running = false;
        setTimeout(() => { if (!running) draw(fresh()); }, 1600);
      });
      setLv(0);
    },
    notes: `
      <p class="when">0:22–0:26 · 4 min · controlled practice: give and receive instructions (imperatives)</p>
      <ul>
        <li><b>How it works:</b> Student A looks at the board and <b>gives the instructions aloud</b> (“Go straight. Go straight. Turn right…”). Student B <b>receives them</b> and clicks the matching buttons. Then click <b>Run</b> and watch the robot.</li>
        <li><b>Level 1</b> (1 min 30 s): one sock, one cat in the way. <b>Level 2</b> (1 min 30 s): two socks. <b>Level 3</b> (1 min): two socks and three obstacles. Swap roles between levels (spin the wheel).</li>
        <li>When the robot hits something, the message uses a <b>negative imperative</b>: “Do not touch the cat!” Ask the class to repeat it.</li>
        <li><b>Extension:</b> students say a warning for each obstacle (“Don’t touch the vase!”).</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Level 1: Go straight ×3, Turn right, Go straight ×2, Turn right, Go straight, Pick up the sock. · Level 2: Turn right, Go straight ×3, Turn left, Go straight, Pick up the sock, Go straight ×3, Pick up the sock. · Level 3: Go straight, Turn left, Go straight ×2, Turn right, Go straight ×3, Pick up the sock, Turn right, Go straight ×4, Pick up the sock. Other correct routes are possible.</li></ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 8 ---------------- */
  {
    section: 'prac', start: 26, dur: 4, title: 'Practice: the collocation machine',
    body: () => `
      <h1>The collocation <em>machine</em></h1>
      <p class="lead big"><b>Pull the lever.</b> The machine makes a pair of words. Is it <b>natural</b> or <b>odd</b>? Decide, then say a sentence with the pair.</p>
      <div class="sm">
        <div class="sm-reels"><div class="sm-reel" id="sm-v">do</div><div class="sm-reel" id="sm-n">homework</div></div>
        <div class="sm-row"><button class="btn" id="sm-pull">${ic('arrow-fat-line-down')} Pull the lever</button>
          <button class="btn line" id="sm-nat" disabled>${ic('check')} Natural</button><button class="btn line" id="sm-odd" disabled>${ic('x')} Odd</button></div>
        <div class="sm-fb" id="sm-fb">Click <b>Pull the lever</b> to start.</div>
        <div class="row" style="justify-content:center"><span class="scoreboard">Score <b id="sm-sc">0/0</b></span><button class="btn ghost" id="sm-reset">${ic('arrow-counter-clockwise')} Reset score</button></div>
      </div>`,
    mount: root => {
      const vEl = $('#sm-v', root), nEl = $('#sm-n', root), fb = $('#sm-fb', root), sc = $('#sm-sc', root);
      const pull = $('#sm-pull', root), nat = $('#sm-nat', root), odd = $('#sm-odd', root);
      const isGood = (v, n) => SM_GOOD.some(g => g[0] === v && g[1] === n);
      let cur = null, good = 0, total = 0, busy = false;
      const rnd = a => a[Math.floor(Math.random() * a.length)];
      pull.addEventListener('click', async () => {
        if (busy) return; busy = true; nat.disabled = odd.disabled = true;
        fb.className = 'sm-fb'; fb.textContent = '…';
        vEl.classList.add('spin'); nEl.classList.add('spin');
        let v, n;
        if (Math.random() < .5) { const g = rnd(SM_GOOD); v = g[0]; n = g[1]; }
        else { const o = rnd(SM_ODD); v = o[0]; n = o[1]; }
        for (let i = 0; i < 12; i++) { vEl.textContent = rnd(SM_VERBS); nEl.textContent = rnd(SM_NOUNS); await sleep(80); }
        vEl.textContent = v; nEl.textContent = n; vEl.classList.remove('spin'); nEl.classList.remove('spin');
        cur = { v, n, g: isGood(v, n) }; fb.textContent = 'Natural or odd?'; nat.disabled = odd.disabled = false; busy = false;
      });
      const answer = said => {
        if (!cur) return; nat.disabled = odd.disabled = true; total++;
        const right = said === cur.g; if (right) good++;
        sc.textContent = `${good}/${total}`;
        if (cur.g) { const ex = SM_GOOD.find(g => g[0] === cur.v && g[1] === cur.n)[2]; fb.className = 'sm-fb ' + (right ? 'good' : 'bad'); fb.innerHTML = `${right ? '✔' : '✖'} It is natural: <b>${cur.v} ${cur.n}</b><br><i>${ex}</i>`; }
        else { const fix = SM_GOOD.filter(g => g[1] === cur.n).map(g => g[0]); fb.className = 'sm-fb ' + (right ? 'good' : 'bad'); fb.innerHTML = `${right ? '✔' : '✖'} Odd: we don’t say <s>${cur.v} ${cur.n}</s><br>We say <b>${fix[0]} ${cur.n}</b>`; }
        if (right) confetti(12);
        cur = null;
      };
      nat.addEventListener('click', () => answer(true)); odd.addEventListener('click', () => answer(false));
      $('#sm-reset', root).addEventListener('click', () => { good = total = 0; sc.textContent = '0/0'; fb.className = 'sm-fb'; fb.innerHTML = 'Click <b>Pull the lever</b> to start.'; });
    },
    notes: `
      <p class="when">0:26–0:30 · 4 min · controlled practice: collocations</p>
      <ul>
        <li>Spin the wheel for each turn. The student pulls the lever (the two reels spin), decides <b>Natural</b> or <b>Odd</b> and clicks. The machine shows the correct pair and an example sentence.</li>
        <li>After each pair the student says <b>one sentence</b> with it (an imperative if possible: “Take notes in class.”). The class says if it is true for them.</li>
        <li>About half of the pairs are natural and half are odd. For odd pairs, ask the class for the natural verb before showing the answer.</li>
        <li>Play 6–8 rounds. Keep the score on the screen.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Natural: do homework, do a favor, do the dishes, make the bed, make money, make dinner, take notes, take a shower, have a good time, have breakfast, catch a cold, catch the bus, set the table, set an alarm, break a leg. Odd examples: make homework (do homework) · do the bed (make the bed) · catch money (make money).</li></ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 9 ---------------- */
  {
    section: 'prod', start: 30, dur: 7, title: 'Production: leave instructions for the house-sitter',
    body: () => `
      <h1>Instructions <em>for the house-sitter</em></h1>
      <p class="lead big"><b>One student at a time.</b> 1) Show a mission. 2) <b>Giver:</b> prepare your instructions. 3) <b>Giver:</b> speak. <b>Receiver:</b> listen and repeat the instructions back (“OK! Feed the cat. Don’t…”).</p>
      <div class="pf-stage">
        <div class="pf-left">
          <div class="pf-photo" id="pf-photo"><span class="pf-q">?</span></div>
          <div class="row" style="justify-content:center;margin-top:14px">
            <button class="btn" id="pf-show">${ic('envelope-simple')} Show a mission</button>
            <button class="btn line" id="pf-names">${ic('users-three')} Wheel of names</button>
          </div>
          <p class="small muted" style="text-align:center;margin-top:6px" id="pf-left">0/${MISSIONS.length} missions shown</p>
        </div>
        <div class="pf-right" style="display:grid;gap:14px">
          <div class="card pf-info" id="pf-info"><h3 class="pf-name">Your mission</h3><p class="small muted">Click <b>Show a mission</b> to see a picture and your task.</p></div>
          ${timerDemo(60, '1 · Prepare your instructions (1 min)', 'Giver: make notes. Receiver: get ready to listen')}
          ${timerDemo(90, '2 · Speak (1 min 30 s)', 'Giver: speak. Receiver: repeat the instructions back')}
          <div class="card"><h4>${ic('list-checks')} Listener’s scorecard: click for each one you hear</h4>
            <div class="tally" id="tally"><button data-k="0"><b>0</b><small>instructions<br>(Wash…)</small></button><button data-k="1"><b>0</b><small>“Don’t…”<br>sentences</small></button><button data-k="2"><b>0</b><small>collocations<br>(make the bed)</small></button></div></div>
        </div>
      </div>
      <div class="card"><h4>${ic('chat-circle-dots')} Useful language</h4><p class="small">
        <b>Instructions:</b> Feed the cat at eight. · Turn off the lights. · Please set the table. · Take out the trash.<br>
        <b>Don’t:</b> Don’t touch the stove. · Do not open the window. · Don’t forget to lock the door.<br>
        <b>Recommendations:</b> Always wash your hands. · Try the soup. · Have a good time!</p></div>`,
    mount: root => {
      const box = $('#pf-photo', root), info = $('#pf-info', root), btn = $('#pf-show', root), left = $('#pf-left', root), tally = $$('#tally button', root);
      let deck = [], shown = 0;
      const targets = [3, 2, 1];
      const resetTally = () => tally.forEach(b => { b.dataset.n = 0; $('b', b).textContent = 0; b.classList.remove('full'); });
      tally.forEach((b, i) => b.addEventListener('click', () => {
        const n = (+b.dataset.n || 0) + 1; b.dataset.n = n; $('b', b).textContent = n;
        if (n >= targets[i]) { if (!b.classList.contains('full')) confetti(12); b.classList.add('full'); }
      }));
      const reset = () => { deck = shuffle(MISSIONS.map((_, i) => i)); shown = 0; box.innerHTML = '<span class="pf-q">?</span>'; left.textContent = `0/${MISSIONS.length} missions shown`; resetTally(); };
      btn.addEventListener('click', () => {
        if (!deck.length) reset();
        const m = MISSIONS[deck.pop()]; shown++; resetTally();
        box.innerHTML = photo(m.k, m.t);
        info.innerHTML = `<h3 class="pf-name">${m.t}</h3><p style="margin:0;font-size:17px">${m.ctx}</p><p style="margin:0;font-size:15px"><b>Include:</b> 3 instructions · 2 sentences with <b>Don’t</b> / <b>Do not</b> · these collocations:</p><div class="must">${m.must.map(x => `<span>${x}</span>`).join('')}</div><p class="pf-credit">Photo: ${credit(m.k)} · Wikimedia Commons</p>`;
        left.textContent = `${shown}/${MISSIONS.length} missions shown`;
        confetti(15);
      });
      $('#pf-names', root).addEventListener('click', () => { if (typeof Wheel !== 'undefined') Wheel.open(); });
      reset();
    },
    notes: `
      <p class="when">0:30–0:37 · 7 min · production: leave instructions for the house-sitter (give and receive instructions, with a partner)</p>
      <ul>
        <li><b>Model (1 min):</b> click <b>Show a mission</b> yourself. Think aloud for 20 seconds, then give three instructions and two “Don’t” sentences. Include one collocation from the card.</li>
        <li><b>Turns (5 min):</b> click <b>Wheel of names</b> twice: the first student is the <b>Giver</b>, the second is the <b>Receiver</b>. <b>Step 1:</b> start the <b>1-minute preparation timer</b> (the Giver makes notes). <b>Step 2:</b> start the <b>1 min 30 s speaking timer</b>: the Giver gives the instructions; the Receiver <b>listens and repeats them back</b> (“OK! Feed the cat. Don’t open the door.”). The rest of the class is the <b>listener</b> and clicks the scorecard (3 instructions, 2 “Don’t” sentences, 1 collocation). Aim for 2–3 pairs; the card colours turn green when the goal is reached.</li>
        <li><b>Feedback (1 min):</b> correct only key points (no subject in the imperative, <i>Do not / Don’t</i> + verb, the collocation verbs). Give each pair one positive comment.</li>
        <li><b>Short on time:</b> two pairs only; everyone else writes two instructions in the chat (waterfall <kbd>W</kbd>).</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>“Do me a favor, please. Feed the cat at eight. Give him water. Don’t give him chocolate. Do not open the window. Have a good time!” · Receiver: “OK! Feed the cat at eight. Don’t open the window.”</li></ul>
      <h4>Materials</h4>
      <ul>${creditList(['cat', 'dog', 'robotcat', 'iron', 'table_a', 'mop_b', 'cook', 'vacuum'])}</ul>`
  },

  /* ---------------- 10 ---------------- */
  {
    section: 'prod', start: 37, dur: 3, title: 'Exit ticket, homework & class feedback',
    body: () => `
      <h1>Exit ticket, <em>homework & feedback</em></h1>
      <div class="grid-2">
        <div class="card" style="display:grid;gap:12px">
          <h4>${ic('target')} Today’s objectives: can you do it? Vote!</h4>
          ${OBJECTIVES.map(([icon, t], i) => `<div class="obj-vote" data-objvote="${i}">
            <p><span class="icon-badge">${ic(icon)}</span><span>${t}</span></p>
            <div class="obj-vote-btns">${VOTES.map(([e, label], k) => `<button data-v="${k}" title="Add a vote"><span>${e}</span><small>${label}</small><b>0</b><i class="obj-vote-bar"></i></button>`).join('')}</div>
          </div>`).join('')}
          <div class="row"><button class="btn ghost" data-act="votes-reset">${ic('arrow-counter-clockwise')} Reset votes</button><span class="small muted">Click a button to add one vote.</span></div>
        </div>
        <div style="display:grid;gap:14px;align-content:start">
          <div class="card" style="display:grid;gap:12px;align-content:start">
            <h4>${ic('house-line')} Homework</h4>
            <ul class="check-list">
              <li><label><input type="checkbox" data-hw="a"><span><b>Practice online:</b> <a href="https://7esl.com/practice/grammar/imperative-sentences-test/" target="_blank" rel="noopener">7ESL: Imperative sentences practice</a>. Do the quiz.</span></label></li>
              <li><label><input type="checkbox" data-hw="b"><span><b>Practice online:</b> <a href="https://www.cambridgeenglish.org/learning-english/activities-for-learners/b2v052-take-make-and-do" target="_blank" rel="noopener">Cambridge English: Take, make and do</a>. Do the activity, then write 5 sentences with collocations about your home.</span></label></li>
            </ul>
          </div>
          <div class="card fb-card" style="padding:20px 20px">
            <h4 style="justify-content:center;font-size:clamp(18px,2vw,24px)">${ic('chat-teardrop-text')} Class feedback</h4>
            <p style="margin:0;font-size:16px">Your opinion helps us improve. It takes one minute!</p>
            <a class="btn" href="${FEEDBACK_URL}" target="_blank" rel="noopener">${ic('arrow-square-out')} Give your feedback</a>
          </div>
        </div>
      </div>
      <div class="card tint" style="text-align:center;padding:30px 32px">
        <p style="font-size:clamp(22px,2.6vw,30px);font-weight:800;color:var(--ink);margin-bottom:10px">Thank you for participating in this class!</p>
        <h4 style="justify-content:center;font-size:clamp(22px,2.8vw,34px);font-weight:900">Do it now: make your bed tomorrow morning! See you at SMART ONLINE!</h4>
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
        <li><b>Vote:</b> spin the wheel; three students read one objective each. Students tell you in the chat (or with 1, 2 or 3 fingers) if it is <i>Not yet</i>, <i>Almost</i> or <i>I’ve got it</i>. Click the button once for each vote; the bars show the class result. If many say “Not yet”, give one more example.</li>
        <li>Share 2–3 errors you noted on slides 7–9 (for example “You wash…” or “make homework”) and let the class correct them.</li>
        <li><b>Class feedback:</b> share the feedback link (the button opens the form) and give students one minute to answer.</li>
        <li><b>Homework:</b> show the two websites. The Cambridge English activity is a little harder (B1–B2): tell students to do what they can and to write the 5 sentences.</li>
      </ul>
      <h4>Materials</h4>
      <ul><li>The two websites and the class feedback link. There is no file to download.</li></ul>`
  }
];

/* Palette (all Basic 2 classes): Baltic Blue #22577A · Tropical Teal #38A3A5 · Emerald #57CC99 · Light Green #80ED99 · Tea Green #C7F9CC */
(() => {
  const L = 'body.smart[data-lesson="basic_two_week_ten"]';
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
