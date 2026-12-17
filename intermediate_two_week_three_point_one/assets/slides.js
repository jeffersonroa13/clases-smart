'use strict';

const SECTIONS = {
  warm: { name: 'Warm-up', color: '#219EBC', icon: 'fire' },
  pres: { name: 'Presentation', color: '#023047', icon: 'magnifying-glass' },
  prac: { name: 'Practice', color: '#FB8500', icon: 'pencil-simple-line' },
  prod: { name: 'Production', color: '#FFB703', icon: 'chats-teardrop' }
};

// Palette: Sky Blue #8ECAE6 · Blue Green #219EBC · Deep Space Blue #023047 · Amber Flame #FFB703 · Princeton Orange #FB8500
const THEME = {
  '--bg': '#FFFFFF',
  '--dots': '#DCEFF8',
  '--surface-2': '#F1F9FD',
  '--line': '#CFE5F0',
  '--line-strong': '#8ECAE6',
  '--muted': '#3F5E6E',
  '--ink': '#012233',
  '--sun': '#FFF1CC',
  '--key-bg': '#FFE08A',
  '--brand': '#023047',
  '--brand-dark': '#011F30',
  '--blob-2': '#FFB703',
  '--title-font': '"Fredoka", "Nunito", system-ui, sans-serif',
  '--title-weight': '600'
};

/* Background: a faint pattern of globes, speech bubbles, tea cups and suitcases. */
const WORLD_TILE = `<svg xmlns="http://www.w3.org/2000/svg" width="440" height="340" viewBox="0 0 440 340" fill="none" stroke-linecap="round" stroke-linejoin="round">
<g stroke="#023047" stroke-width="3" opacity=".09"><circle cx="70" cy="80" r="30"/><ellipse cx="70" cy="80" rx="13" ry="30"/><path d="M40 80 h60 M46 62 h48 M46 98 h48"/><circle cx="330" cy="270" r="26"/><ellipse cx="330" cy="270" rx="11" ry="26"/><path d="M304 270 h52"/></g>
<g stroke="#FB8500" stroke-width="3" opacity=".17"><path d="M250 60 h70 a10 10 0 0 1 10 10 v28 a10 10 0 0 1 -10 10 h-40 l-16 14 v-14 h-14 a10 10 0 0 1 -10 -10 v-28 a10 10 0 0 1 10 -10z"/><path d="M60 250 h56 a8 8 0 0 1 8 8 v22 a8 8 0 0 1 -8 8 h-12 v12 l-14 -12 h-30 a8 8 0 0 1 -8 -8 v-22 a8 8 0 0 1 8 -8z"/></g>
<g stroke="#219EBC" stroke-width="3" opacity=".16"><path d="M180 170 h46 v18 a23 23 0 0 1 -46 0z M226 176 h8 a8 8 0 0 1 0 16 h-8 M186 150 q4 -8 0 -14 M200 150 q4 -8 0 -14 M214 150 q4 -8 0 -14"/><path d="M370 80 h44 a6 6 0 0 1 6 6 v34 a6 6 0 0 1 -6 6 h-44 a6 6 0 0 1 -6 -6 v-34 a6 6 0 0 1 6 -6z M382 80 v-8 h20 v8"/></g>
<g stroke="#023047" stroke-width="3" opacity=".08"><path d="M20 170 l26 -20 l26 20 v26 h-52z"/><path d="M390 200 q-10 14 0 22 q10 -8 0 -22"/></g>
<g stroke="#FFB703" stroke-width="3" opacity=".28"><path d="M130 190 l5 11 12 1 -9 8 3 12 -11 -6 -11 6 3 -12 -9 -8 12 -1z"/><path d="M410 310 l4 9 10 1 -7 7 2 10 -9 -5 -9 5 2 -10 -7 -7 10 -1z"/></g>
</svg>`;
const GLOBELINE = `<svg xmlns="http://www.w3.org/2000/svg" width="360" height="40" viewBox="0 0 360 40" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M4 22 H152 M208 22 H356" stroke="#FB8500" stroke-width="3.5"/><circle cx="180" cy="20" r="14" stroke="#219EBC" stroke-width="3" fill="#FFF1CC"/><ellipse cx="180" cy="20" rx="6" ry="14" stroke="#219EBC" stroke-width="2.5"/><path d="M166 20 h28" stroke="#219EBC" stroke-width="2.5"/></svg>`;

(() => {
  const L = 'body.smart[data-lesson="intermediate_two_week_three_point_one"]';
  const dark = { warm: '#176F86', pres: '#011F30', prac: '#B35C00', prod: '#8A5A00' };
  const css = `${L} { background-color: #FFFFFF; background-image: url("data:image/svg+xml,${encodeURIComponent(WORLD_TILE)}"); background-size: 440px 340px; }
${L} h1::after { content: ''; display: block; height: 30px; width: min(340px, 70%); margin: 8px auto 0; background: url("data:image/svg+xml,${encodeURIComponent(GLOBELINE)}") center / contain no-repeat; }
${L} .so-hero h1::after { display: none; }
` + Object.entries(dark).map(([k, v]) => `${L}[data-section="${k}"] { --accent-dark: ${v}; }`).join('\n') + `
${['prac', 'prod'].map(s => `${L}[data-section="${s}"] .btn:not(.ghost):not(.line), ${L}[data-section="${s}"] .tool:not(.ghost), ${L}[data-section="${s}"] .nav-btn.primary,
${L}[data-section="${s}"] .kicker-chip, ${L}[data-section="${s}"] .notes-body .when, ${L}[data-section="${s}"] .prow.top .num,
${L}[data-section="${s}"] .steps li.done::before, ${L}[data-section="${s}"] .mcard.sel .tagnum, ${L}[data-section="${s}"] .progress button.current > span,
${L}[data-section="${s}"] .tile-head .tile-n, ${L}[data-section="${s}"] .scoreboard b { color: var(--ink); text-shadow: none; }`).join('\n')}
${L} .scoreboard b { color: #fff; }
${L} .hero-strip { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 10px; margin-top: 16px; }
${L} .hero-strip img { width: 100%; aspect-ratio: 4 / 3; object-fit: cover; border-radius: 14px; border: 3px solid rgba(255,255,255,.85); display: block; }
${L} .obj-g { display: inline-block; background: #023047; color: #fff; border-radius: 8px; padding: 3px 12px; font-weight: 800; font-size: 14.5px; text-align: left; line-height: 1.35; }
${L} .pf-credit { font-size: 12px; color: var(--muted); margin: 0; }
${L} .fb-card { border: 3px dashed #FB8500; background: #FFF1CC; text-align: center; display: grid; gap: 10px; justify-items: center; }
${L} .formula { display: inline-block; background: #023047; color: #fff; padding: 3px 14px; border-radius: 8px; font-weight: 800; margin: 2px 0 6px; }
/* inline choices */
${L} .icq ol { margin: 0; padding: 0; list-style: none; display: grid; gap: 10px; counter-reset: q; }
${L} .icq li { counter-increment: q; font-size: 18.5px; font-weight: 600; line-height: 1.8; }
${L} .icq li::before { content: counter(q); display: inline-grid; place-items: center; width: 26px; height: 26px; border-radius: 50%; background: #023047; color: #fff; font-size: 13px; font-weight: 800; margin-right: 8px; }
${L} .icq .qd { display: block; margin-left: 34px; color: #023047; font-size: 17px; font-weight: 800; line-height: 1.4; }
${L} .icq .qd small { color: var(--muted); font-weight: 700; margin-right: 6px; }
${L} .ic-pair { display: inline-flex; gap: 4px; vertical-align: middle; margin: 0 2px; flex-wrap: wrap; }
${L} .ic-b { border: 2px solid #219EBC; background: #DCEFF8; color: var(--ink); border-radius: 10px; padding: 1px 12px; font: inherit; font-weight: 800; cursor: pointer; }
${L} .ic-b:hover { transform: translateY(-2px); }
${L} .ic-b.good { background: #8ECAE6; border-color: #023047; color: var(--ink); }
${L} .ic-b.bad { background: #FFE08A; border-color: #FB8500; color: #6B3A00; text-decoration: line-through; }
/* Slide 4: find the mistake */
${L} .od-list { display: grid; gap: 12px; }
${L} .od-row { display: grid; gap: 8px; padding: 10px 14px; border: 2px solid var(--line-strong); border-radius: 16px; background: #fff; }
${L} .od-opts { display: grid; gap: 6px; }
${L} .od-opt { display: block; text-align: left; border: 2px solid #219EBC; background: #DCEFF8; color: var(--ink); border-radius: 12px; padding: 7px 14px; font: inherit; font-weight: 700; font-size: 17.5px; cursor: pointer; }
${L} .od-opt:hover { transform: translateY(-1px); }
${L} .od-opt.good { background: #FFE08A; border-color: #FB8500; text-decoration: line-through; color: #6B3A00; }
${L} .od-opt.bad { animation: soshake .3s; border-color: #FB8500; }
${L} .od-opt.ok { background: #8ECAE6; border-color: #023047; }
${L} .od-fb { margin: 0; font-weight: 700; color: #023047; min-height: 1.3em; font-size: 15.5px; }
/* Slide 5: spot the changes */
${L} .sp-list { display: grid; gap: 12px; }
${L} .sp-row { display: grid; gap: 6px; padding: 10px 14px; border: 2px solid var(--line-strong); border-radius: 16px; background: #fff; }
${L} .sp-q { margin: 0; font-weight: 800; color: #023047; font-size: 17px; }
${L} .sp-q small { font-weight: 700; color: var(--muted); margin-right: 6px; }
${L} .sp-sent { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; }
${L} .sp-w { border: 2px solid transparent; background: #F1F9FD; color: var(--ink); border-radius: 10px; padding: 3px 10px; font: inherit; font-weight: 700; font-size: 18px; cursor: pointer; }
${L} .sp-w:hover { border-color: #219EBC; }
${L} .sp-w.sel { background: #8ECAE6; border-color: #023047; }
${L} .sp-w.good { background: #8ECAE6; border-color: #023047; color: var(--ink); }
${L} .sp-w.bad { background: #FFE08A; border-color: #FB8500; text-decoration: line-through; }
${L} .sp-w.miss { border: 2px dashed #023047; background: #fff; }
${L} .sp-fb { margin: 0; font-size: 14.5px; font-weight: 700; color: var(--muted); min-height: 1.3em; }
/* Slide 6: sort the quotes */
${L} .so-items { display: flex; flex-wrap: wrap; gap: 8px; min-height: 52px; }
${L} .so-chip { border: 2px solid #219EBC; background: #fff; color: var(--ink); border-radius: 12px; padding: 7px 14px; font: inherit; font-weight: 700; font-size: 17px; cursor: pointer; box-shadow: 0 3px 0 #023047; }
${L} .so-chip:hover { transform: translateY(-2px); }
${L} .so-chip.sel { background: #FFE08A; border-color: #023047; transform: translateY(-2px); }
${L} .so-bins { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; margin-top: 12px; }
${L} .so-bin { border: 3px dashed #219EBC; background: #F1F9FD; border-radius: 16px; padding: 10px; display: grid; gap: 6px; align-content: start; min-height: 160px; cursor: pointer; text-align: left; font: inherit; color: var(--ink); }
${L} .so-bin:hover { background: #DCEFF8; }
${L} .so-bin b { color: #023047; font-size: 16.5px; }
${L} .so-bin small { color: var(--muted); font-weight: 600; }
${L} .so-bin.no { animation: soshake .3s; border-color: #FB8500; }
${L} .so-bin .so-in { background: #DCEFF8; border: 2px solid #219EBC; border-radius: 10px; padding: 4px 10px; font-weight: 700; font-size: 15px; }
${L} .so-bin .so-in small { display: block; color: #023047; font-weight: 700; }
${L} .so-msg { min-height: 24px; font-weight: 800; color: #023047; margin: 6px 0 0; }
/* big text for the talk questions (readable when the screen is shared) */
${L} .talk { padding: 22px 28px; border-width: 3px; border-color: #FB8500; background: #FFF9E6; }
${L} .talk h4 { font-size: 30px; margin: 0 0 8px; color: #023047; }
${L} .talk h4 svg, ${L} .talk h4 i { font-size: 34px; width: 34px; height: 34px; }
${L} .talk p.small { font-size: 26px; line-height: 1.5; font-weight: 600; color: var(--ink); margin: 0; }
${L} .talk p.small b, ${L} .talk p.small i { font-size: inherit; }
/* backshift cards */
${L} .bk-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; margin: 8px 0; }
${L} .bk-card { background: #fff; border: 2px solid var(--line-strong); border-radius: 16px; padding: 10px 12px 12px; display: grid; gap: 6px; box-shadow: 0 4px 0 var(--line-strong); }
${L} .bk-tag { justify-self: start; background: #023047; color: #fff; border-radius: 8px; padding: 2px 12px; font-weight: 800; font-size: 14.5px; }
${L} .bk-lbl { font-size: 12.5px; font-weight: 800; letter-spacing: .06em; text-transform: uppercase; color: var(--muted); margin: 2px 0 -2px; }
${L} .bk-say, ${L} .bk-rep { border-radius: 14px; padding: 8px 14px; font-size: 19px; font-weight: 700; line-height: 1.35; }
${L} .bk-say { background: #DCEFF8; border: 2px solid #8ECAE6; color: var(--ink); }
${L} .bk-rep { background: #FFF1CC; border: 2px solid #FFB703; color: var(--ink); }
${L} .bk-say b { background: #8ECAE6; border-radius: 6px; padding: 0 6px; }
${L} .bk-rep b { background: #FFB703; border-radius: 6px; padding: 0 6px; }
${L} .bk-arrow { text-align: center; font-weight: 900; color: #FB8500; font-size: 20px; line-height: 1; }
${L} .bk-mod { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 4px; }
${L} .bk-mod span { background: #fff; border: 2px solid #219EBC; border-radius: 12px; padding: 5px 14px; font-weight: 800; font-size: 17px; color: #023047; }
${L} .bk-mod span em { font-style: normal; color: #FB8500; margin: 0 6px; }
${L} .tbl-rep td:first-child { font-weight: 700; }
${L} .tbl-rep .arrow { color: #023047; font-weight: 900; }
${L} .ph-row { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; }
${L} .ph-row figure { margin: 0; border-radius: 16px; overflow: hidden; border: 3px solid #fff; box-shadow: 0 5px 0 #8ECAE6; background: #fff; }
${L} .ph-row img { width: 100%; aspect-ratio: 16 / 9; object-fit: cover; display: block; }
${L} .ph-row figcaption { padding: 5px 10px 7px; font-weight: 800; font-size: 14px; color: #023047; }
/* Slide 7: flying cards */
${L} .fc-stage { position: relative; min-height: 250px; margin: 10px 0; overflow: hidden; padding: 6px; }
${L} .fc-card { background: #fff; border: 3px solid #023047; border-radius: 20px; padding: 18px 22px; box-shadow: 0 6px 0 #011F30; display: grid; gap: 10px; animation: fc-in .45s ease-out; }
${L} .fc-card.out { animation: fc-out .6s ease-in forwards; }
${L} .fc-q { margin: 0; font-size: clamp(20px, 2.2vw, 28px); font-weight: 800; color: #023047; }
${L} .fc-opt { border: 2px solid #219EBC; background: #DCEFF8; color: var(--ink); border-radius: 14px; padding: 10px 16px; font: inherit; font-weight: 700; text-align: left; cursor: pointer; }
${L} .fc-opt b { display: inline-grid; place-items: center; width: 28px; height: 28px; border-radius: 50%; background: #023047; color: #fff; margin-right: 10px; }
${L} .fc-opt.good { background: #8ECAE6; border-color: #023047; color: var(--ink); }
${L} .fc-opt.bad { background: #FFB703; border-color: #B35C00; color: #3A2B00; }
${L} .fc-card.done .fc-opt { pointer-events: none; }
${L} .fc-why { margin: 0; font-weight: 600; color: var(--muted); min-height: 1.4em; }
${L} .fc-review { background: #fff; border: 3px solid #023047; border-radius: 20px; padding: 14px 20px; display: grid; gap: 10px; animation: fc-in .45s ease-out; }
${L} .fc-review h2 { margin: 0; text-align: center; color: #023047; }
${L} .fc-rv { list-style: none; margin: 0; padding: 0; display: grid; gap: 10px; }
${L} .fc-rv li { border: 2px solid var(--line-strong); border-radius: 14px; padding: 8px 14px; display: grid; gap: 4px; background: #F1F9FD; }
${L} .fc-rq { margin: 0; font-weight: 800; font-size: 19px; color: #023047; }
${L} .fc-ra { margin: 0; padding: 4px 12px; border-radius: 10px; font-weight: 700; font-size: 18px; border: 2px solid; }
${L} .fc-ra b { display: inline-grid; place-items: center; width: 26px; height: 26px; border-radius: 50%; background: #023047; color: #fff; margin-right: 8px; font-size: 14px; }
${L} .fc-ra span { float: right; font-size: 14px; font-weight: 800; }
${L} .fc-ra.good { background: #8ECAE6; border-color: #023047; color: var(--ink); }
${L} .fc-ra.bad { background: #FFE08A; border-color: #FB8500; color: #6B3A00; }
${L} .fc-rw { margin: 0; font-size: 15.5px; font-weight: 600; color: var(--muted); }
${L} .fc-end { text-align: center; display: grid; gap: 8px; justify-items: center; animation: fc-in .45s ease-out; }
@keyframes fc-in { from { transform: translateY(40px) scale(.9); opacity: 0; } to { transform: none; opacity: 1; } }
@keyframes fc-out { to { transform: translate(120%, -60%) rotate(18deg); opacity: 0; } }
/* Slide 8: sentence builder */
${L} .bd-card { display: grid; gap: 12px; }
${L} .bd-say { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 12px; align-items: center; background: #F1F9FD; border: 2px solid var(--line-strong); border-radius: 16px; padding: 10px 14px; }
${L} .bd-av { font-size: 40px; line-height: 1; }
${L} .bd-quote { margin: 0; font-size: clamp(20px, 2.2vw, 28px); font-weight: 800; color: #023047; }
${L} .bd-quote small { display: block; font-weight: 700; color: var(--muted); font-size: 14px; }
${L} .bd-slot { min-height: 64px; display: flex; flex-wrap: wrap; gap: 8px; align-items: center; padding: 10px; border: 3px dashed #219EBC; border-radius: 14px; background: #fff; }
${L} .bd-slot.ok { border-style: solid; border-color: #023047; background: #DCEFF8; }
${L} .bd-slot.no { animation: soshake .3s; border-color: #FB8500; }
${L} .bd-pool { display: flex; flex-wrap: wrap; gap: 8px; min-height: 52px; }
${L} .bd-chip { border: 2px solid #219EBC; background: #DCEFF8; color: var(--ink); border-radius: 12px; padding: 6px 14px; font: inherit; font-weight: 800; font-size: 18px; cursor: pointer; box-shadow: 0 3px 0 #023047; }
${L} .bd-slot .bd-chip { background: #023047; color: #fff; border-color: #023047; box-shadow: none; }
${L} .bd-slot.ok .bd-chip { background: #8ECAE6; color: var(--ink); border-color: #219EBC; }
${L} .bd-msg { min-height: 26px; font-weight: 800; color: #023047; }
@keyframes soshake { 25% { transform: translateX(-5px); } 75% { transform: translateX(5px); } }
${L} .og-q { color: #023047; font-weight: 800; }
/* Slide 10: country cards */
${L} .pf-stage { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 6fr); gap: 22px; align-items: start; }
${L} .pf-scene { border-radius: 22px; background: linear-gradient(160deg, #023047, #219EBC); color: #fff; border: 4px solid #fff; box-shadow: 0 8px 0 #8ECAE6; min-height: 260px; display: grid; place-items: center; text-align: center; padding: 18px; gap: 6px; align-content: center; }
${L} .pf-scene .pf-q { font-family: var(--title-font); font-weight: 700; font-size: 96px; color: #FFB703; line-height: 1; }
${L} .pf-scene .pf-em { font-size: 96px; line-height: 1; }
${L} .pf-scene h3 { margin: 0; font-size: clamp(26px, 3vw, 40px); color: #fff; }
${L} .pf-scene p { margin: 0; font-weight: 700; opacity: .95; }
${L} .pf-info { background: #FFF1CC; border-color: #FFB703; display: grid; gap: 8px; }
${L} .pf-name { margin: 0; font-size: clamp(22px, 2.4vw, 30px); color: #023047; }
${L} .pf-lines { display: grid; gap: 6px; margin: 0; padding: 0; list-style: none; }
${L} .pf-lines li { background: #fff; border: 2px solid #FFB703; border-radius: 12px; padding: 5px 12px; font-weight: 700; font-size: 16.5px; }
${L} .tally { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; }
${L} .tally button { border: 2px solid #219EBC; background: #DCEFF8; border-radius: 14px; padding: 8px 6px; font: inherit; font-weight: 800; cursor: pointer; display: grid; gap: 2px; justify-items: center; color: var(--ink); }
${L} .tally button b { font-size: 28px; color: #023047; font-family: var(--title-font); }
${L} .tally button small { font-weight: 600; color: var(--muted); }
@media (max-width: 1000px) { ${L} .bk-grid { grid-template-columns: 1fr; } ${L} .so-bins { grid-template-columns: 1fr; } ${L} .pf-stage, ${L} .ph-row { grid-template-columns: 1fr; } ${L} .hero-strip { grid-template-columns: 1fr 1fr; } }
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
  ['handshake', 'Use expressions about social situations using infinitive and gerund phrases', 'Grammar: infinitive phrases and gerunds',
    '“It’s rude to interrupt.” · “Interrupting is rude.”'],
  ['chats-circle', 'Talk about what other people say in regards to general facts using reported speech', 'Grammar: reported speech',
    '“The guide said (that) tipping isn’t customary.” · “She told me not to…”']
];

/* Link for the class feedback form. */
const FEEDBACK_URL = 'https://docs.google.com/forms/d/e/1FAIpQLScuz0ovf_TUslSzZCjXWaKK6EDWyrTCGSREfmb0o3rgUoAasA/viewform';

/* ============================================================
   Photos: Wikimedia Commons, free licences
   ============================================================ */
const CR = {
  shoes: ['Bernat Agullo', 'CC BY-SA 2.0'],
  sushi: ['Bodhi Peace', 'CC BY-SA 4.0'],
  waiter: ['Florian Plag', 'CC BY 2.0'],
  handshake: ['Rufino', 'CC BY-SA 2.0']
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
/* An item with the direct words above it. */
const qd = (who, quote, sentence) => `<span class="qd"><small>${who}:</small>${quote}</span>${sentence}`;

/* ============================================================
   Audio: a short fictional travel podcast (neural-voice recording in audio/TT.mp3;
   the browser voices are the fallback)
   ============================================================ */
const CLIPS = {
  TT: {
    title: 'Travel Talk', level: 'B1+', length: '45 s', rate: .95,
    lines: [
      { s: 'Mia', v: 'f3', t: 'Welcome back to Travel Talk. Yesterday I asked a Japan expert for her best tips.' },
      { s: 'Tom', v: 'm2', t: 'Great! What did she tell you?' },
      { s: 'Mia', v: 'f3', t: 'She [[key|told me that tipping isn’t customary]] in Japan. She [[key|said that slurping]] noodles shows you enjoy them, and she explained that [[key|it’s polite to take off]] your shoes at the door.' },
      { s: 'Tom', v: 'm2', t: 'Anything we shouldn’t do?' },
      { s: 'Mia', v: 'f3', t: 'Yes! She [[key|told me not to stick]] my chopsticks upright in my rice. She said that [[key|doing that is considered]] very rude. And she asked me [[key|if I knew]] why. I didn’t!' },
      { s: 'Tom', v: 'm2', t: 'Interesting. Did she say anything about greetings?' },
      { s: 'Mia', v: 'f3', t: 'She said that [[key|bowing is]] a common greeting, but a handshake is fine for visitors.' }
    ]
  }
};
const FC = [
  { q: 'What did the expert say about tipping?', o: { A: 'She said that tipping isn’t customary in Japan.', B: 'She told tipping is customary in Japan.', C: 'She said that tipping were common in Japan.' }, a: 'A', why: '“Tipping isn’t customary in Japan.” A general fact stays in the present.' },
  { q: 'What did she tell Mia not to do?', o: { A: 'She told her to stick her chopsticks in the rice.', B: 'She told her not to stick her chopsticks upright in the rice.', C: 'She told her don’t stick her chopsticks in the rice.' }, a: 'B', why: 'told + person + not to + verb.' },
  { q: 'According to the expert, which statement is true?', o: { A: 'Keeping your shoes on in a home is polite.', B: 'Taking off your shoes at the door is polite.', C: 'Shoes are not mentioned.' }, a: 'B', why: '“It’s polite to take off your shoes at the door.”' },
  { q: 'How did Mia answer the expert’s question about the chopsticks?', o: { A: 'She knew the reason.', B: 'She didn’t know the reason.', C: 'She didn’t answer.' }, a: 'B', why: 'The expert asked if she knew why. Mia says: “I didn’t!”' }
];

/* Slide 3: vocabulary (my choice: social situations) */
const SOCIAL = [
  ['etiquette', 'the rules for polite behavior in a society or group'],
  ['customary', 'usual in a place or situation because of tradition'],
  ['considered rude', 'most people in a culture think it is impolite'],
  ['appropriate', 'right or suitable for a situation'],
  ['acceptable', 'good enough; allowed by most people'],
  ['offensive', 'causing someone to feel upset or insulted'],
  ['make a good impression', 'make people think well of you when they first meet you'],
  ['break the ice', 'say or do something so that people feel relaxed at the start']
];
const SOCIAL_EX = [
  'Business etiquette in Japan is very formal.', 'It’s customary to bring a gift when you visit a home in Korea.', 'Using your phone during a meal is considered rude in many places.',
  'Casual clothes are not appropriate for a wedding.', 'Arriving a few minutes late is acceptable in some cultures.', 'Some jokes can be offensive to people from other cultures.',
  'Shake hands firmly to make a good impression.', 'A little small talk about the weather can break the ice.'
];

/* Slide 5 reveal: backshift cards [tense change, direct speech, reported speech] (<b> = the word that changes) */
const BACKSHIFT = [
  ['am / is / are  →  was / were', 'I <b>am</b> a reporter.', 'She said she <b>was</b> a reporter.'],
  ['simple present  →  simple past', 'I <b>don’t like</b> sushi.', 'He said he <b>didn’t like</b> sushi.'],
  ['present continuous  →  past continuous', 'We <b>are watching</b> TV.', 'They said they <b>were watching</b> TV.'],
  ['present perfect  →  past perfect', 'I <b>have spent</b> a lot of money.', 'She said she <b>had spent</b> a lot of money.'],
  ['simple past  →  past perfect', 'I <b>visited</b> Rio.', 'He said he <b>had visited</b> Rio.'],
  ['past continuous  →  past perfect continuous', 'I <b>was running</b> in the park.', 'He said he <b>had been running</b> in the park.'],
  ['am going to  →  was going to', 'I <b>am going to</b> travel.', 'She said she <b>was going to</b> travel.'],
  ['will  →  would', 'I <b>will</b> call you.', 'He said he <b>would</b> call me.']
];
const MODALS = [['can', 'could'], ['may', 'might / could'], ['must', 'must / had to'], ['could · might · would · should', 'no change']];

/* Slide 4: find the mistake (the last item of each group is the mistake; order is shuffled on screen) */
const ODD = [
  { s: ['It’s a good idea to bring a small gift.', 'Bringing a small gift is a good idea.', 'Bring a small gift is a good idea.'], why: 'A gerund phrase starts the sentence: <i>Bringing a small gift is a good idea.</i>' },
  { s: ['It’s considered impolite to arrive without calling.', 'Arriving without calling is considered impolite.', 'To arriving without calling is considered impolite.'], why: 'Use the gerund alone: <i>Arriving</i> (not <i>To arriving</i>).' },
  { s: ['It’s rude not to say thank you.', 'Not saying thank you is rude.', 'It’s rude to not saying thank you.'], why: 'The negative is <i>not to say</i> or <i>Not saying</i>.' },
  { s: ['It’s customary for guests to take off their shoes.', 'It’s difficult for her to save money.', 'It’s customary for guests taking off their shoes.'], why: 'After <i>for + person</i> we use <i>to + verb</i>: <i>for guests to take off</i>.' },
  { s: ['Sam is always happy to visit his family.', 'They are delighted to buy desserts.', 'It’s always happy to visit his family.'], why: 'Feeling adjectives (happy, glad, delighted) need a person: <i>Sam is happy to visit…</i>' }
];

/* Slide 5: spot the changes (indexes of the words that changed) */
const SPOT = [
  { who: 'Guide', q: '“I am a travel reporter.”', r: ['She', 'said', 'she', 'was', 'a', 'travel', 'reporter.'], ch: [2, 3] },
  { who: 'Host', q: '“I don’t like sushi.”', r: ['He', 'said', 'he', 'didn’t', 'like', 'sushi.'], ch: [2, 3] },
  { who: 'Friends', q: '“We are watching TV.”', r: ['They', 'said', 'they', 'were', 'watching', 'TV.'], ch: [2, 3] },
  { who: 'Anna', q: '“I have spent a lot of money.”', r: ['Anna', 'said', 'she', 'had', 'spent', 'a', 'lot', 'of', 'money.'], ch: [2, 3] },
  { who: 'Tom', q: '“I visited Rio last year.”', r: ['Tom', 'said', 'he', 'had', 'visited', 'Rio', 'the', 'year', 'before.'], ch: [2, 3, 6, 7, 8] },
  { who: 'Luis', q: '“I will call you.”', r: ['Luis', 'said', 'he', 'would', 'call', 'me.'], ch: [2, 3, 5] }
];

/* Slide 6: sort the quotes by how we report them: [quote, bin, report] */
const SORT_BINS = [
  ['Keep the verb', 'a fact that is still true'],
  ['to + verb', 'a command'],
  ['if + statement order', 'a yes / no question']
];
const SORT_ITEMS = [
  ['“Water boils at 100 degrees Celsius.”', 0, 'She said (that) water boils at 100 degrees Celsius.'],
  ['“Babies have around 100 more bones than adults.”', 0, 'He said (that) babies have around 100 more bones than adults.'],
  ['“Don’t buy tickets in peak season.”', 1, 'The reporter said not to buy tickets in peak season.'],
  ['“Call me in case of an emergency.”', 1, 'She told me to call her in case of an emergency.'],
  ['“Sit down and listen.”', 1, 'The teacher told us to sit down and listen.'],
  ['“Did you know about the layoffs?”', 2, 'They asked people if they knew about the layoffs.'],
  ['“Can you speak Spanish?”', 2, 'She asked me if I could speak Spanish.'],
  ['“Do you like sushi?”', 2, 'He asked me if I liked sushi.']
];

/* Slide 8: sentence builder (rewrite with the other structure) */
const BUILD = [
  { av: '🗣️', q: 'It’s rude to interrupt people.', ask: 'Start with a gerund:', parts: ['Interrupting', 'people', 'is', 'rude'] },
  { av: '🎁', q: 'Bringing a gift is a good idea.', ask: 'Start with “It’s…”:', parts: ['It’s', 'a good idea', 'to', 'bring', 'a gift'] },
  { av: '🙏', q: 'It’s impolite not to say thank you.', ask: 'Start with “Not…”:', parts: ['Not', 'saying', 'thank you', 'is', 'impolite'] },
  { av: '⏰', q: 'Arriving late is considered rude.', ask: 'Start with “It’s…”:', parts: ['It’s', 'considered', 'rude', 'to', 'arrive', 'late'] },
  { av: '👟', q: 'Guests take off their shoes.', ask: 'Say it with “It’s customary…”:', parts: ['It’s', 'customary', 'for', 'guests', 'to', 'take off', 'their shoes'] },
  { av: '💵', q: 'Tipping is expected in the U.S.', ask: 'Start with “It’s…”:', parts: ['It’s', 'expected', 'to', 'tip', 'in the U.S.'] }
];

/* Slide 9: newsroom gap-fill */
const NEWS = [
  ['She', '“I am a reporter.”', 'She said (that) she ___ a reporter.', ['was']],
  ['He', '“I don’t like sushi.”', 'He said (that) he ___ sushi.', ['didn’t like', 'did not like']],
  ['They', '“We are watching TV.”', 'They said (that) they ___ TV.', ['were watching']],
  ['She', '“I have been to Rio before.”', 'She said (that) she ___ to Rio before.', ['had been']],
  ['He', '“I will call you.”', 'He said (that) he ___ me.', ['would call']],
  ['Reporter', '“Don’t buy tickets in peak season.”', 'The reporter said ___ tickets in peak season.', ['not to buy']],
  ['They', '“Did you know about the layoffs?”', 'They asked people ___ about the layoffs.', ['if they knew', 'whether they knew']],
  ['Doctor', '“Babies have more bones than adults.”', 'The doctor said (that) babies ___ more bones than adults.', ['have']]
];

/* Slide 10: country cards (general tips; customs vary) */
const COUNTRIES = [
  { em: '🇯🇵', t: 'Japan', lines: ['“Tipping isn’t customary.”', '“Take off your shoes at the door.”', '“Slurping noodles shows you like them.”', '“Don’t stick your chopsticks upright in your rice.”'] },
  { em: '🇲🇽', t: 'Mexico', lines: ['“Friends often greet each other with a kiss on the cheek.”', '“Arriving a little late to a party is normal.”', '“Bring a small gift when someone invites you home.”', '“Try to accept the food your host offers.”'] },
  { em: '🇫🇷', t: 'France', lines: ['“Say bonjour when you enter a shop.”', '“Don’t start eating before everyone is served.”', '“Bring flowers or chocolates to a dinner at someone’s home.”', '“Talking loudly in a restaurant is considered rude.”'] },
  { em: '🇺🇸', t: 'The U.S.', lines: ['“A tip of 15 to 20 percent is expected in restaurants.”', '“Small talk with strangers is common.”', '“Don’t ask people how much money they make.”', '“Making eye contact shows you are listening.”'] },
  { em: '🇮🇳', t: 'India', lines: ['“Greet people with namaste.”', '“Use your right hand to eat and to give things.”', '“Take off your shoes before entering a temple.”', '“Don’t point your feet at people.”'] },
  { em: '🇩🇪', t: 'Germany', lines: ['“Being on time is very important.”', '“Shake hands when you meet someone.”', '“Don’t cross the street on a red light.”', '“Looking people in the eye when you toast is polite.”'] },
  { em: '🇰🇷', t: 'South Korea', lines: ['“Use both hands when you give something to an older person.”', '“Take off your shoes when you enter a home.”', '“Wait for the oldest person to start eating.”', '“Pouring drinks for others is polite.”'] }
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
        <div class="so-class"><span>Intermediate 2 · Week 3.1</span><span class="topic">What do you know about…?</span></div>
        <div class="hero-strip">${['handshake', 'shoes', 'sushi', 'waiter'].map(k => img(k, '')).join('')}</div>
      </div>
      <h3 style="margin:6px 0 0">${ic('target')} Today’s objectives</h3>
      <div class="grid-2">
        ${OBJECTIVES.map(([icon, t, g, ex]) => `<div class="card center objective-one"><div class="icon-badge" style="margin:0 auto 14px">${ic(icon)}</div><p>${t}</p><p class="small" style="margin:10px 0 0"><span class="obj-g">${g}</span></p><p style="margin:8px 0 0;font-size:17px;font-weight:600;color:var(--muted);line-height:1.4"><i>${ex}</i></p></div>`).join('')}
      </div>`,
    notes: `
      <p class="when">0:00–0:02 · 2 min · a 45-minute class</p>
      <ul>
        <li>Welcome students to SMART ONLINE. Spin the wheel (<kbd>R</kbd>): one student reads each objective, including the grammar and the examples.</li>
        <li>Hook: “Look at the four photos. What do they have in common?” (customs and etiquette) Take two quick answers. Don’t explain any grammar.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>A handshake, shoes at a door, sushi with chopsticks, a waiter: greetings, manners, restaurants and tipping. Cameras on, “Hello!” in the chat.</li></ul>
      <h4>Materials</h4>
      <ul>${CREDITS_NOTE}</ul>`
  },

  /* ---------------- 2 ---------------- */
  {
    section: 'warm', start: 2, dur: 3, title: 'Warm-up: polite or rude?',
    body: () => `
      <h1>Polite or <em>rude?</em></h1>
      <p class="lead big"><b>Customs are different around the world.</b> Decide if each behavior is <b>polite / normal</b> or <b>rude / unusual</b> there, then click to check.</p>
      ${choices('pr', [
        { t: '🇯🇵 Slurping your noodles in Japan.', a: 'A', fb: '<b>Polite / normal.</b> Slurping shows that you are enjoying the noodles.' },
        { t: '🇺🇸 Not leaving a tip at a restaurant in the U.S.', a: 'B', fb: '<b>Rude.</b> A tip of 15 to 20 percent is expected because servers earn much of their money from tips.' },
        { t: '🇯🇵 Wearing your shoes inside someone’s home in Japan.', a: 'B', fb: '<b>Rude.</b> People take off their shoes at the entrance.' },
        { t: '🇫🇷 Saying “bonjour” when you walk into a small shop in France.', a: 'A', fb: '<b>Polite / normal.</b> A greeting is expected when you enter.' },
        { t: '🇰🇷 Giving something to an older person with both hands in South Korea.', a: 'A', fb: '<b>Polite / normal.</b> Using both hands shows respect.' },
        { t: '🇩🇪 Arriving 30 minutes late to a dinner invitation in Germany.', a: 'B', fb: '<b>Rude.</b> Being on time is very important there.' }
      ], ['polite / normal', 'rude / unusual'])}
      <div class="row"><button class="btn ghost" data-reset-choices="pr">${ic('arrow-counter-clockwise')} Reset answers</button></div>
      <div class="card talk"><h4>${ic('chat-circle-dots')} Quick talk</h4><p class="small">Which custom surprised you most? What is polite in your country that might surprise a visitor? Type one example in the chat.</p></div>`,
    notes: `
      <p class="when">0:02–0:05 · 3 min · warm-up: customs around the world (no grammar explanation)</p>
      <ul>
        <li>Read each custom aloud. Students type A (polite / normal) or B (rude / unusual) in the chat (waterfall <kbd>W</kbd>), then click the majority answer. Read the explanation aloud.</li>
        <li>Spin the wheel for the quick talk. Don’t correct grammar. Listen for <i>It’s rude to…</i> or <i>…is polite</i>: they come back on slide 4.</li>
        <li>These are general tips: customs vary by region, age and person. Remind students not to stereotype.</li>
      </ul>
      <h4>Answers</h4>
      <ul><li>1 polite / normal · 2 rude · 3 rude · 4 polite / normal · 5 polite / normal · 6 rude.</li></ul>`
  },

  /* ---------------- 3 ---------------- */
  {
    section: 'pres', start: 5, dur: 3, title: 'Vocabulary: expressions for social situations',
    body: () => `
      <h1>Talking about <em>etiquette</em></h1>
      <p class="lead big"><b>Match each expression with its meaning.</b> Number on the left, letter on the right: “3 is B!”</p>
      ${match('soc', SOCIAL.map(([w, d]) => [`<b>${w}</b>`, d]), { left: 'Expression', right: 'Meaning' })}
      ${reveal('Show an example for each expression', `<div class="card tint"><ol class="small" style="margin:0;padding-left:22px;display:grid;gap:4px">${SOCIAL.map(([w], i) => `<li><b>${w}</b>: <i>${SOCIAL_EX[i]}</i></li>`).join('')}</ol></div>`, 'btn ghost')}
      <div class="card talk"><h4>${ic('chat-circle-dots')} Quick talk</h4><p class="small">Which expression would you use to describe a custom in your country? When do you <b>break the ice</b>? How do you <b>make a good impression</b> at a job interview?</p></div>`,
    notes: `
      <p class="when">0:05–0:08 · 3 min · vocabulary: social situations</p>
      <ul>
        <li><b>Match (2 min):</b> students call out matches (number + letter) in the chat or aloud. Beat the clock as a team.</li>
        <li><b>Examples (30 s):</b> click <b>Show an example</b> and read three aloud. Point out that <i>considered rude</i> and <i>customary</i> appear on slide 4.</li>
        <li><b>Talk (30 s):</b> spin the wheel for the quick question.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul>${SOCIAL.map(([w, d]) => `<li><b>${w}</b>: ${d}.</li>`).join('')}</ul>`
  },

  /* ---------------- 4 ---------------- */
  {
    section: 'pres', start: 8, dur: 6, title: 'Discover: two ways to say it',
    body: () => `
      <h1>Two ways to <em>say it</em></h1>
      <p class="lead big"><b>Social customs can be described in different ways.</b> In each group, two sentences are correct and one has a <b>mistake</b>. Click the mistake.</p>
      <div class="ph-row">
        <figure>${img('shoes', 'Shoes at the entrance of a home in Japan')}<figcaption>Customs at home</figcaption></figure>
        <figure>${img('sushi', 'Sushi with chopsticks')}<figcaption>Customs at the table</figcaption></figure>
        <figure>${img('handshake', 'A handshake')}<figcaption>Customs when we meet</figcaption></figure>
      </div>
      <div class="card" id="od">
        <div class="row"><span class="scoreboard">First try <b id="od-n">0/${ODD.length}</b></span><button class="btn ghost" id="od-reset">${ic('arrow-counter-clockwise')} Reset</button></div>
        <div class="od-list" style="margin-top:10px">${ODD.map((g, i) => `<div class="od-row" data-i="${i}"><div class="od-opts"></div><p class="od-fb"></p></div>`).join('')}</div>
      </div>
      <div class="card talk"><h4>${ic('lightbulb')} Think and talk</h4><p class="small">Look at the correct sentences. Do the infinitive and gerund sentences mean the same? What starts each sentence? Where does <i>not</i> go? What does <i>for guests</i> add? Why can’t we say “It’s happy to visit”? Don’t answer yet: click <b>Show what we discovered</b>.</p></div>
      ${reveal('Show what we discovered', `<div class="card tint discovery"><h4>${ic('lightbulb')} What we discovered: infinitive and gerund phrases</h4>
        <p class="small" style="margin:0 0 8px">We use <b>It + be + adjective / noun + infinitive phrase</b> to comment on behavior. The same idea can start with a <b>gerund phrase</b> (verb + <i>-ing</i>).</p>
        <div class="table-wrap"><table class="tbl-rep">
          <tr><th>Infinitive phrase</th><th>Gerund phrase</th></tr>
          <tr><td>It’s a good idea <b>to bring</b> a gift.</td><td><b>Bringing</b> a gift is a good idea.</td></tr>
          <tr><td>It’s considered impolite <b>to arrive</b> without calling.</td><td><b>Arriving</b> without calling is considered impolite.</td></tr>
          <tr><td>It’s rude <b>not to say</b> thank you.</td><td><b>Not saying</b> thank you is rude.</td></tr>
        </table></div>
        <div class="grid-2" style="margin-top:8px">
          <div class="card rule-card"><h4>${ic('minus-circle')} Negatives</h4><p class="small" style="margin:0"><b>not + infinitive</b> or <b>not + gerund</b>: <i>It’s rude <b>not to say</b> thank you. · <b>Not saying</b> thank you is rude.</i></p></div>
          <div class="card rule-card r2"><h4>${ic('users')} for + person</h4><p class="small" style="margin:0">Add <b>for + person</b> before the infinitive: <i>It’s customary <b>for guests to</b> take off their shoes. · It’s difficult <b>for her to</b> save money.</i></p></div>
        </div>
        <p class="note"><b>Feeling adjectives</b> (<i>happy, glad, sad, delighted</i>) don’t work with <i>It’s + adjective + infinitive</i>. Say who has the feeling: <i>Sam is <b>happy to visit</b> his family.</i> <b>Useful adjectives and nouns:</b> <i>rude, polite, impolite, customary, common, acceptable, appropriate, expected, a good idea, a mistake, a tradition.</i> A gerund phrase as a subject takes a <b>singular</b> verb: <i>Tipping <b>is</b> expected.</i></p>
      </div>`)}
      <p class="pf-credit" style="text-align:center">Photos: ${credit('shoes')} · ${credit('sushi')} · ${credit('handshake')} · Wikimedia Commons</p>`,
    mount: root => {
      const rows = $$('.od-row', root), nEl = $('#od-n', root);
      let first = 0;
      const build = () => {
        first = 0; nEl.textContent = `0/${ODD.length}`;
        rows.forEach(r => {
          const g = ODD[+r.dataset.i]; r.dataset.tries = '0'; delete r.dataset.done;
          $('.od-fb', r).textContent = '';
          const box = $('.od-opts', r); box.innerHTML = '';
          shuffle(g.s.map((t, k) => ({ t, bad: k === g.s.length - 1 }))).forEach(o => {
            const bt = document.createElement('button');
            bt.className = 'od-opt'; bt.textContent = o.t;
            bt.addEventListener('click', () => {
              if (r.dataset.done) return;
              if (o.bad) {
                bt.classList.add('good'); r.dataset.done = '1';
                if (r.dataset.tries === '0') { first++; nEl.textContent = `${first}/${ODD.length}`; if (first === ODD.length) confetti(30); }
                $('.od-fb', r).innerHTML = 'Yes! ' + g.why;
              } else {
                r.dataset.tries = String(+r.dataset.tries + 1);
                bt.classList.remove('bad'); void bt.offsetWidth; bt.classList.add('bad');
                $('.od-fb', r).textContent = 'This one is correct. Look for the mistake.';
              }
            });
            box.appendChild(bt);
          });
        });
      };
      $('#od-reset', root).addEventListener('click', build);
      build();
    },
    notes: `
      <p class="when">0:08–0:14 · 6 min · presentation (inductive): infinitive and gerund phrases</p>
      <ul>
        <li><b>Notice (2.5 min):</b> a find-the-mistake game: in each group of three, students click the sentence with the mistake. Wrong clicks shake; the mistake turns yellow with a short reason. Don’t explain yet; ask “What is wrong with it?”</li>
        <li><b>Think and talk (1.5 min):</b> in pairs (breakout) or the chat. Collect ideas <b>without</b> confirming: same meaning, a gerund at the start, <i>not</i> before the verb, <i>for</i> + person, a person subject with feelings.</li>
        <li><b>Discover (1.5 min):</b> click <b>Show what we discovered</b>. Stress the two structures (<i>It’s… to…</i> and <i>Verb-ing… is…</i>), negatives, <i>for + person</i>, and the feeling-adjective exception.</li>
        <li><b>Check (30 s):</b> spin the wheel: “Say <i>It’s polite to greet people</i> with a gerund.” (Greeting people is polite.) · “Say <i>Not tipping is rude</i> with <i>It’s</i>.” (It’s rude not to tip.)</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Mistakes: <i>Bring a small gift is a good idea</i> · <i>To arriving without calling…</i> · <i>to not saying</i> · <i>customary for guests taking</i> · <i>It’s always happy to visit</i>. Typical errors: <i>It’s rude to not say</i> (common in speech, but use <i>not to</i>), <i>Bring a gift is a good idea</i>, <i>It’s glad to see you</i>.</li></ul>
      <h4>Materials</h4>
      <ul>${CREDITS_NOTE}</ul>`
  },

  /* ---------------- 5 ---------------- */
  {
    section: 'pres', start: 14, dur: 6, title: 'Discover: what did they say?',
    body: () => `
      <h1>What did they <em>say?</em></h1>
      <p class="lead big"><b>Last week, different people told you something.</b> Now you tell someone else. Compare each quote with the report and <b>click the words that changed</b> (verbs, pronouns and time words).</p>
      <div class="card" id="sp">
        <div class="row"><span class="scoreboard">Correct <b id="sp-n">0/${SPOT.length}</b></span><button class="btn" id="sp-check">${ic('check')} Check</button><button class="btn ghost" id="sp-reset">${ic('arrow-counter-clockwise')} Reset</button></div>
        <div class="sp-list" style="margin-top:10px">${SPOT.map((x, i) => `<div class="sp-row" data-i="${i}"><p class="sp-q"><small>${x.who}:</small>${x.q}</p><div class="sp-sent">${x.r.map((w, k) => `<button class="sp-w" data-k="${k}">${w}</button>`).join('')}</div><p class="sp-fb"></p></div>`).join('')}</div>
      </div>
      <div class="card talk"><h4>${ic('lightbulb')} Think and talk</h4><p class="small">Look at each pair. What happens to the verb when we report? What happens to <i>I</i> and <i>you</i>? What happens to time words like <i>next year</i> and <i>last year</i>? When do we say <i>told</i> and when <i>said</i>? Don’t answer yet: click <b>Show what we discovered</b>.</p></div>
      ${reveal('Show what we discovered', `<div class="card tint discovery"><h4>${ic('lightbulb')} What we discovered: reported statements and backshift</h4>
        <p class="small" style="margin:0 0 8px">When we report what someone said in the past, we move the verb <b>one step back</b>. This is called <b>backshift</b>.</p>
        <div class="bk-grid">${BACKSHIFT.map(([t, d, r]) => `<div class="bk-card"><span class="bk-tag">${t}</span><p class="bk-lbl">They said</p><div class="bk-say">“${d}”</div><div class="bk-arrow">↓</div><p class="bk-lbl">We report</p><div class="bk-rep">${r}</div></div>`).join('')}</div>
        <div class="grid-2" style="margin-top:8px">
          <div class="card rule-card"><h4>${ic('chat-teardrop-text')} say or tell?</h4><p class="small" style="margin:0"><b>tell</b> needs a person (specific listeners): <i>She <b>told us</b> (that) we have to stay home.</i> · <b>say</b> has no person: <i>The president <b>said</b> (that) the government had helped small businesses.</i></p></div>
          <div class="card rule-card r2"><h4>${ic('clock')} Other changes</h4><p class="small" style="margin:0"><b>Pronouns:</b> <i>I → he / she</i>, <i>you → me / him</i>. <b>Time:</b> <i>now → then / at that moment</i>, <i>last year → the year before</i>, <i>next year → the following year</i>.</p></div>
        </div>
        <h4 style="margin:10px 0 0">${ic('arrows-left-right')} Modals (brief)</h4>
        <div class="bk-mod">${MODALS.map(([x, y]) => `<span>${x}<em>→</em>${y}</span>`).join('')}</div>
      </div>`)}`,
    mount: root => {
      const nEl = $('#sp-n', root), rows = $$('.sp-row', root);
      rows.forEach(r => $$('.sp-w', r).forEach(w => w.addEventListener('click', () => { if (!r.dataset.done) w.classList.toggle('sel'); })));
      $('#sp-check', root).addEventListener('click', () => {
        let ok = 0;
        rows.forEach(r => {
          const x = SPOT[+r.dataset.i]; let all = true;
          $$('.sp-w', r).forEach(w => {
            const k = +w.dataset.k, sel = w.classList.contains('sel'), want = x.ch.includes(k);
            w.classList.remove('sel', 'good', 'bad', 'miss');
            if (sel && want) w.classList.add('good'); else if (sel) { w.classList.add('bad'); all = false; } else if (want) { w.classList.add('miss'); all = false; }
          });
          r.dataset.done = '1';
          if (all) ok++;
          $('.sp-fb', r).textContent = (all ? 'Yes! ' : 'Look again. ') + 'Changed: ' + x.ch.map(k => x.r[k]).join(', ');
        });
        nEl.textContent = `${ok}/${SPOT.length}`;
        if (ok === SPOT.length) confetti(30);
      });
      $('#sp-reset', root).addEventListener('click', () => {
        nEl.textContent = `0/${SPOT.length}`;
        rows.forEach(r => { delete r.dataset.done; $$('.sp-w', r).forEach(w => w.classList.remove('sel', 'good', 'bad', 'miss')); $('.sp-fb', r).textContent = ''; });
      });
    },
    notes: `
      <p class="when">0:14–0:20 · 6 min · presentation (inductive): reported statements and backshift</p>
      <ul>
        <li><b>Notice (2.5 min):</b> a spot-the-changes game: students compare each quote with its report and click the words that changed, then click <b>Check</b>. Blue = right, yellow = not a change, dashed = missed. Don’t explain yet; ask “Which words changed? Why?”</li>
        <li><b>Think and talk (1.5 min):</b> collect ideas <b>without</b> confirming: the verb goes one step back; pronouns and time words change; <i>told</i> + person, <i>said</i> without a person.</li>
        <li><b>Discover (1.5 min):</b> click <b>Show what we discovered</b>. Go down the table row by row. Then <i>say</i> vs <i>tell</i>, the pronoun and time changes, and the modals (brief: <i>can → could</i>, <i>may → might / could</i>, <i>must → must / had to</i>, the others don’t change).</li>
        <li><b>Check (30 s):</b> spin the wheel: “‘I’m tired.’ → report it.” (She said she was tired.) · “‘We have finished.’” (They said they had finished.) · “‘I can swim.’” (He said he could swim.)</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Changed words: 1 she, was · 2 he, didn’t · 3 they, were · 4 she, had · 5 he, had, the, year, before · 6 he, would, me. Typical errors: <i>She said she is…</i> (no backshift for a past event), <i>He told that…</i> (missing person), <i>He said me…</i>.</li></ul>`
  },

  /* ---------------- 6 ---------------- */
  {
    section: 'pres', start: 20, dur: 4, title: 'Discover: facts, commands and questions',
    body: () => `
      <h1>Facts, commands <em>and questions</em></h1>
      <p class="lead big"><b>People also report facts, orders and questions.</b> Sort each quote by how we report it. Think: does the verb always change?</p>
      <div class="card" id="so">
        <div class="row"><span class="scoreboard">Sorted <b id="so-n">0/${SORT_ITEMS.length}</b></span><button class="btn ghost" id="so-reset">${ic('arrow-counter-clockwise')} Reset</button></div>
        <p class="small" style="margin:6px 0 8px"><b>Sort the quotes.</b> Click a quote, then click the box that shows how we report it.</p>
        <div class="so-items" id="so-items"></div>
        <p class="so-msg" id="so-msg"></p>
        <div class="so-bins">${SORT_BINS.map(([t, h], k) => `<button class="so-bin" data-k="${k}"><b>${t}</b><small>${h}</small></button>`).join('')}</div>
      </div>
      <div class="card talk"><h4>${ic('lightbulb')} Think and talk</h4><p class="small">Look at the reported sentences inside the boxes. Which ones did <b>not</b> change the verb? Why? What do we use to report a command? What do we use to report a yes / no question? Is there a question word order in the reported question? Don’t answer yet: click <b>Show what we discovered</b>.</p></div>
      ${reveal('Show what we discovered', `<div class="card tint discovery"><h4>${ic('lightbulb')} What we discovered: general facts, commands and questions</h4>
        <div class="grid-2">
          <div class="card rule-card"><h4>${ic('globe-hemisphere-west')} General facts</h4><p class="small" style="margin:0">A fact that is <b>always true</b> keeps its tense (no backshift). <i>“Babies have around 100 more bones than adults,” he said. → He said (that) babies <b>have</b> around 100 more bones than adults.</i></p></div>
          <div class="card rule-card r2"><h4>${ic('megaphone')} Commands</h4><p class="small" style="margin:0">Use an <b>infinitive</b> and change the pronoun. <i>“Call me.” → She told me <b>to call her</b>.</i> Negative: <i>“Don’t buy tickets.” → The reporter said <b>not to buy</b> tickets.</i></p></div>
        </div>
        <div class="card rule-card r3" style="margin-top:8px"><h4>${ic('question')} Yes / no questions</h4><p class="small" style="margin:0">Use <b>if</b> (or <b>whether</b>), keep <b>statement word order</b> (no <i>do / did</i>) and move the verb back. <i>“Did you know about the layoffs?” → They asked people <b>if they knew</b> about the layoffs.</i></p></div>
        <p class="note">Facts that are still true: <i>The expert told me that tipping isn’t customary in Japan.</i> We keep the present because it is <b>still true</b>. Backshift is possible, but the present sounds more natural.</p>
      </div>`)}`,
    mount: root => {
      const box = $('#so', root), items = $('#so-items', root), msg = $('#so-msg', root), nEl = $('#so-n', root);
      let sel = null, ok = 0;
      const build = () => {
        ok = 0; sel = null; nEl.textContent = `0/${SORT_ITEMS.length}`; msg.textContent = '';
        items.innerHTML = '';
        $$('.so-bin', box).forEach(b => $$('.so-in', b).forEach(x => x.remove()));
        shuffle(SORT_ITEMS.map((it, k) => ({ t: it[0], b: it[1], r: it[2] }))).forEach(it => {
          const c = document.createElement('button');
          c.className = 'so-chip'; c.textContent = it.t; c.dataset.b = it.b; c.dataset.r = it.r;
          c.addEventListener('click', () => { $$('.so-chip', items).forEach(x => x.classList.remove('sel')); sel = c; c.classList.add('sel'); msg.textContent = ''; });
          items.appendChild(c);
        });
      };
      $$('.so-bin', box).forEach(bin => bin.addEventListener('click', () => {
        if (!sel) { msg.textContent = 'First click a quote.'; return; }
        if (+sel.dataset.b === +bin.dataset.k) {
          const d = document.createElement('span'); d.className = 'so-in';
          d.innerHTML = `<small>${sel.textContent}</small>${sel.dataset.r}`; bin.appendChild(d);
          sel.remove(); sel = null; ok++; nEl.textContent = `${ok}/${SORT_ITEMS.length}`; msg.textContent = '';
          if (ok === SORT_ITEMS.length) { msg.textContent = 'All sorted! Now look at each report.'; confetti(30); }
        } else {
          bin.classList.remove('no'); void bin.offsetWidth; bin.classList.add('no');
          msg.textContent = 'Not this box. Is it a fact, a command or a question?';
        }
      }));
      $('#so-reset', root).addEventListener('click', build);
      build();
    },
    notes: `
      <p class="when">0:20–0:24 · 4 min · presentation (inductive): general facts, commands and questions</p>
      <ul>
        <li><b>Notice (1.5 min):</b> a sorting game: students click a quote, then the box that shows how we report it. The report appears in the box. For the facts ask: “Is it still true today? Does the verb need to change?”</li>
        <li><b>Think and talk (1 min):</b> collect ideas <b>without</b> confirming.</li>
        <li><b>Discover (1.5 min):</b> click <b>Show what we discovered</b>: general facts keep the present; commands use an infinitive (and <i>not to</i>); yes / no questions use <i>if</i> with statement order.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Keep the verb: the water and babies facts · to + verb: the tickets, emergency and sit-down commands · if + statement order: the layoffs, Spanish and sushi questions. Typical errors: <i>asked me did I…</i>, <i>told me call her</i>, <i>said me not to…</i>. Note: <i>boiled</i> and <i>had</i> are heard, but sound as if the fact is no longer true.</li></ul>`
  },

  /* ---------------- 7 ---------------- */
  {
    section: 'pres', start: 24, dur: 3, title: 'Listen: Travel Talk',
    body: () => `
      <h1>Travel <em>Talk</em></h1>
      <p class="lead big"><b>Mia reports a Japan expert’s tips.</b> Listen. Then choose the correct way to <b>report</b> what the expert said, or answer the question.</p>
      ${player('TT')}
      <div class="row"><span class="scoreboard">Card <b id="fc-n">1/4</b></span><button class="btn ghost" id="fc-reset">${ic('arrow-counter-clockwise')} Restart</button></div>
      <div class="fc-stage" id="fc-stage"></div>
      ${reveal('Show the script', `<div class="card tint"><p>${CLIPS.TT.lines.map(l => `<b>${l.s}:</b> ${l.t.replace(MARK_RE, '<span class="mk mk-key">$2</span>')}`).join('<br>')}</p><p class="small muted">Find: reported statements, a reported command, a reported question and two gerund phrases.</p></div>`, 'btn ghost')}`,
    mount: root => {
      const stage = $('#fc-stage', root), nEl = $('#fc-n', root);
      let i = 0, ok = 0, picks = [];
      const show = () => {
        nEl.textContent = `${Math.min(i + 1, FC.length)}/${FC.length}`;
        if (i >= FC.length) {
          stage.innerHTML = `<div class="card fc-review"><h2>${ok}/${FC.length} correct</h2>
            <ol class="fc-rv">${FC.map((c, n) => { const pk = picks[n], good = pk === c.a; return `<li class="${good ? 'g' : 'b'}"><p class="fc-rq">${n + 1}. ${c.q}</p>
              <p class="fc-ra ${good ? 'good' : 'bad'}"><b>${pk}</b> ${c.o[pk]} <span>${good ? '\u2713 correct' : '\u2717 your answer'}</span></p>
              ${good ? '' : `<p class="fc-ra good"><b>${c.a}</b> ${c.o[c.a]} <span>\u2713 correct answer</span></p>`}
              <p class="fc-rw">${c.why}</p></li>`; }).join('')}</ol>
            <p class="muted" style="margin:0">Now read the script and find the reported speech.</p></div>`;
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
          picks[i] = btn.dataset.k;
          card.classList.add('done');
          $('.fc-why', card).textContent = (good ? 'Correct! ' : 'Not quite. ') + c.why;
          setTimeout(() => { card.classList.add('out'); setTimeout(() => { i++; show(); }, 550); }, 2200);
        }));
      };
      $('#fc-reset', root).addEventListener('click', () => { i = 0; ok = 0; picks = []; show(); });
      show();
    },
    notes: `
      <p class="when">0:24–0:27 · 3 min · listening: a short travel podcast (about 45 seconds)</p>
      <ul>
        <li><b>First listening:</b> gist. Ask: “What is the podcast about? Which country? Which tips?”</li>
        <li><b>Second listening:</b> students answer each flying card (A / B / C) and say which words helped them. After the answer the card flies away and the next one comes. At the end the screen lists every question with the answer each student chose (blue = correct, yellow = your answer when wrong) and a short reason: use it to review as a class.</li>
        <li>Show the script and ask students to find the reported speech and the gerund phrases (highlighted).</li>
        <li>The clip is short and fictional (natural neural voices, recorded as audio/TT.mp3). If it does not play, read the script aloud.</li>
      </ul>
      <h4>Script</h4>
      <ul>${CLIPS.TT.lines.map(l => `<li><b>${l.s}:</b> ${l.t.replace(MARK_RE, '$2')}</li>`).join('')}</ul>
      <h4>Expected responses</h4>
      <ul><li>1-A (tipping isn’t customary) · 2-B (told her not to stick her chopsticks upright) · 3-B (taking off your shoes at the door is polite) · 4-B (Mia didn’t know why).</li></ul>
      <h4>Materials</h4>
      <ul><li>Audio plays from audio/TT.mp3. Use headphones or share the computer sound in the video call.</li></ul>`
  },

  /* ---------------- 8 ---------------- */
  {
    section: 'prac', start: 27, dur: 4, title: 'Practice: say it the other way',
    body: () => `
      <h1>Say it the <em>other way</em></h1>
      <p class="lead big"><b>Rewrite each sentence with the other structure.</b> Click the pieces in the right order. Use infinitive phrases with <i>It’s…</i> and gerund phrases at the start.</p>
      <div class="row"><span class="scoreboard">Sentence <b id="bd-n">1/${BUILD.length}</b></span><span class="scoreboard">Correct <b id="bd-ok">0</b></span><button class="btn ghost" id="bd-reset">${ic('arrow-counter-clockwise')} Restart</button></div>
      <div class="card bd-card" id="bd"></div>`,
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
        box.innerHTML = `<div class="bd-say"><span class="bd-av">${it.av}</span><p class="bd-quote"><small>${it.ask}</small>${it.q}</p></div>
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
          } else { slot.classList.remove('no'); void slot.offsetWidth; slot.classList.add('no'); msg.textContent = 'Not quite. Check how the sentence starts and where “not” and “to” go.'; }
        });
        $('#bd-clear', box).addEventListener('click', () => { if (done) return; chosen = []; slot.classList.remove('no'); msg.textContent = ''; draw(); });
        $('#bd-next', box).addEventListener('click', () => { i++; render(); });
      };
      $('#bd-reset', root).addEventListener('click', () => { i = 0; ok = 0; render(); });
      render();
    },
    notes: `
      <p class="when">0:27–0:31 · 4 min · controlled practice: infinitive and gerund phrases</p>
      <ul>
        <li>Read the sentence aloud. Spin the wheel: the student says the new sentence first, then clicks the pieces in order. Click <b>Check</b>.</li>
        <li>If wrong, ask: “Does it start with <i>It’s</i> or with a gerund? Where does <i>not</i> go? Where is <i>for</i>?”</li>
        <li>After the last sentence, students say all six aloud without looking.</li>
      </ul>
      <h4>Answers</h4>
      <ul>${BUILD.map(b => `<li>${b.q} → ${b.parts.join(' ')}.</li>`).join('')}</ul>`
  },

  /* ---------------- 9 ---------------- */
  {
    section: 'prac', start: 31, dur: 4, title: 'Practice: the newsroom',
    body: () => `
      <h1>In the <em>newsroom</em></h1>
      <p class="lead big"><b>You are a reporter.</b> Report each quote. Write the missing words in the gap. Think: backshift, a general fact, a command or a question?</p>
      ${opengap('news', NEWS.map(([w, q, s]) => `<p><span class="og-q">${w}: ${q}</span><br>${s}</p>`).join(''), NEWS.map(n => ({ a: n[3] })))}`,
    notes: `
      <p class="when">0:31–0:35 · 4 min · controlled practice: reported speech</p>
      <ul>
        <li>Students read the quote and type the missing words in the gap (or answer aloud: spin the wheel for each sentence). Click <b>Check answers</b>.</li>
        <li>For each wrong answer ask: “Is it a statement, a command or a question? Is the fact still true? What tense did the person use?”</li>
        <li>Accept <i>did not like</i> and <i>whether they knew</i>.</li>
      </ul>
      <h4>Answers</h4>
      <ul><li>was · didn’t like · were watching · had been · would call · not to buy · if they knew · have.</li></ul>`
  },

  /* ---------------- 10 ---------------- */
  {
    section: 'prod', start: 35, dur: 7, title: 'Production: what do you know about…?',
    body: () => `
      <h1>What do you <em>know about…?</em></h1>
      <p class="lead big"><b>Tell a friend who is going to visit what a travel expert said.</b> Use <b>two infinitive or gerund phrases</b> and <b>two reported speech sentences</b>. Then say <b>which tip surprises you</b>.</p>
      <div class="pf-stage">
        <div class="pf-left">
          <div class="pf-scene" id="pf-scene"><span class="pf-q">?</span><p>Click <b>Draw a country</b></p></div>
          <div class="row" style="justify-content:center;margin-top:14px">
            <button class="btn" id="pf-show">${ic('globe-hemisphere-west')} Draw a country</button>
            <button class="btn line" id="pf-names">${ic('users-three')} Wheel of names</button>
          </div>
          <p class="small muted" style="text-align:center;margin-top:6px" id="pf-left">0/${COUNTRIES.length} countries drawn</p>
        </div>
        <div class="pf-right" style="display:grid;gap:14px">
          <div class="card pf-info" id="pf-info"><h3 class="pf-name">Your country</h3><p class="small muted">Draw a country to see four tips from a travel expert.</p></div>
          ${timerDemo(60, '1 · Prepare (1 min)', 'Read the four tips. Choose how to report each one')}
          ${timerDemo(90, '2 · Speak (1 min 30 s)', '“The expert told me that… · It’s rude to… · Not doing X is…”')}
        </div>
      </div>
      <div class="grid-2">
        <div class="card"><h4>${ic('chat-circle-dots')} Useful language</h4><p class="small">
          <b>Infinitive phrases:</b> It’s customary / polite / rude / expected / a good idea <b>to</b> + verb · It’s rude <b>not to</b> + verb · It’s customary <b>for</b> people <b>to</b>…<br>
          <b>Gerund phrases:</b> <b>Tipping</b> is expected. · <b>Not saying</b> thank you is rude. · <b>Arriving</b> late is considered impolite.<br>
          <b>Reported speech:</b> The expert <b>told me (that)</b>… · She <b>said (that)</b>… · She <b>told me (not) to</b>… · She <b>asked if</b>…<br>
          <b>Facts that are still true</b> keep the present: <i>She said tipping isn’t customary.</i></p></div>
        <div class="card"><h4>${ic('magnifying-glass')} Listeners: count what you hear</h4>
          <div class="tally">
            <button data-t="i"><b>0</b><small>Infinitive / gerund phrases</small></button>
            <button data-t="r"><b>0</b><small>Reported speech sentences</small></button>
            <button data-t="e"><b>0</b><small>Mistakes to fix together</small></button>
          </div></div>
      </div>`,
    mount: root => {
      const sc = $('#pf-scene', root), info = $('#pf-info', root), btn = $('#pf-show', root), left = $('#pf-left', root);
      let deck = [], shown = 0;
      const reset = () => { deck = shuffle(COUNTRIES.map((_, i) => i)); shown = 0; sc.innerHTML = '<span class="pf-q">?</span><p>Click <b>Draw a country</b></p>'; left.textContent = `0/${COUNTRIES.length} countries drawn`; };
      btn.addEventListener('click', () => {
        if (!deck.length) reset();
        const c = COUNTRIES[deck.pop()]; shown++;
        sc.innerHTML = `<span class="pf-em">${c.em}</span><h3>${c.t}</h3><p>A travel expert gives you four tips</p>`;
        info.innerHTML = `<h3 class="pf-name">${c.em} ${c.t}</h3><p class="small" style="margin:0"><b>The expert said:</b></p>
          <ul class="pf-lines">${c.lines.map(t => `<li>${t}</li>`).join('')}</ul>
          <p class="small" style="margin:0">Report two or more tips to a friend. Then say which one surprises you. <i>These are general tips: customs vary.</i></p>`;
        left.textContent = `${shown}/${COUNTRIES.length} countries drawn`;
        confetti(15);
      });
      $('#pf-names', root).addEventListener('click', () => { if (typeof Wheel !== 'undefined') Wheel.open(); });
      $$('.tally button', root).forEach(b => b.addEventListener('click', () => { const n = $('b', b); n.textContent = +n.textContent + 1; }));
      reset();
    },
    notes: `
      <p class="when">0:35–0:42 · 7 min · production: report an expert’s tips about social customs</p>
      <ul>
        <li><b>Model (1 min):</b> click <b>Draw a country</b> yourself and think aloud: “For Japan, the expert told me that tipping isn’t customary. She said it’s polite to take off your shoes at the door, and not sticking chopsticks upright in your rice is important. Slurping noodles surprised me: she said it shows you like the food!”</li>
        <li><b>Turns (5 min):</b> click <b>Wheel of names</b>, then <b>Draw a country</b>. <b>Step 1:</b> start the <b>1-minute preparation timer</b>. <b>Step 2:</b> start the <b>90-second speaking timer</b>: the student reports the tips (<i>told me that, said that, told me (not) to</i>), uses two infinitive or gerund phrases, and says which tip surprises them. Aim for 3 students.</li>
        <li><b>Listeners:</b> the rest of the class clicks the counters. After each turn, ask: “Which sentence was perfect? Which one needs a fix?”</li>
        <li><b>Feedback (1 min):</b> correct only the key language (<i>It’s… to…</i>, <i>-ing</i> as a subject, <i>not to</i>, <i>told + person</i>, backshift or no backshift for facts). Give each student one positive comment.</li>
        <li><b>Short on time:</b> everyone prepares together; two students speak; the rest write two sentences about their own country in the chat (waterfall <kbd>W</kbd>).</li>
        <li>The tips are general: customs vary by region, age and person. Students may also talk about their own country.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>“For the U.S., the expert told me that a tip of 15 to 20 percent is expected in restaurants. Not leaving a tip is considered rude. She said it’s common to make small talk with strangers, and she told me not to ask people how much money they make. Small talk with strangers surprised me.”</li></ul>`
  },

  /* ---------------- 11 ---------------- */
  {
    section: 'prod', start: 42, dur: 3, title: 'Exit ticket, homework & class feedback',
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
            <li><label><input type="checkbox" data-hw="a"><span><b>Read and practice:</b> <a href="https://www.perfect-english-grammar.com/gerunds-and-infinitives.html" target="_blank" rel="noopener">Perfect English Grammar: gerunds and infinitives</a>. Then write 5 sentences about customs in your country with <i>It’s… to…</i> and a gerund at the start.</span></label></li>
            <li><label><input type="checkbox" data-hw="b"><span><b>Read and practice:</b> <a href="https://www.perfect-english-grammar.com/reported-speech.html" target="_blank" rel="noopener">Perfect English Grammar: reported speech</a>. Then report 5 things people told you this week, with at least one command and one question.</span></label></li>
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
        <h4 style="justify-content:center;font-size:clamp(24px,3vw,36px);font-weight:900">Now you know about it! See you at SMART ONLINE! 🌍🤝</h4>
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
      <p class="when">0:42–0:45 · 3 min</p>
      <ul>
        <li><b>Vote:</b> one student reads each objective. Students tell you in the chat (or with thumbs up or down) if it is <i>Not yet</i>, <i>Almost</i> or <i>I’ve got it</i>. Click the button once for each vote; the bars show the class result.</li>
        <li>Share 2–3 errors you noted on slides 8–10 (for example “It’s rude to not say…” or “She said me…”) and let the class correct them.</li>
        <li><b>Class feedback:</b> share the feedback link (the button opens the form) and give students one minute to answer.</li>
        <li><b>Homework:</b> show the two websites. Remind students to write the sentences.</li>
      </ul>
      <h4>Materials</h4>
      <ul><li>The two websites and the class feedback link. There is no file to download.</li></ul>`
  }
];
