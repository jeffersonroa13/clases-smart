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

/* Fitness background: a faint pattern of heartbeat lines, dumbbells, stopwatches and water drops. */
const FIT_TILE = `<svg xmlns="http://www.w3.org/2000/svg" width="420" height="320" viewBox="0 0 420 320" fill="none" stroke-linecap="round" stroke-linejoin="round">
<g stroke="#B60025" stroke-width="3" opacity=".11"><path d="M10 60 H70 l12 -26 18 52 16 -40 10 14 H190"/><path d="M230 262 H280 l10 -22 14 44 14 -34 8 12 H410"/></g>
<g stroke="#65006E" stroke-width="3" opacity=".10"><path d="M250 54 h54 M262 36 v36 M292 36 v36 M256 44 v20 M298 44 v20"/><path d="M40 196 h54 M52 178 v36 M82 178 v36 M46 186 v20 M88 186 v20"/></g>
<g stroke="#88004C" stroke-width="3" opacity=".10"><circle cx="346" cy="170" r="22"/><path d="M346 170 v-12 M346 170 l9 6 M338 140 h16 M346 140 v8"/><circle cx="150" cy="256" r="22"/><path d="M150 256 v-12 M150 256 l9 6 M142 226 h16 M150 226 v8"/></g>
<g stroke="#FF4643" stroke-width="3" opacity=".13"><path d="M170 120 q-14 22 0 34 q14 -12 0 -34z"/><path d="M380 300 q-10 16 0 24 q10 -8 0 -24z"/><path d="M20 292 q-10 16 0 24 q10 -8 0 -24z"/></g>
</svg>`;
const HEART = `<svg xmlns="http://www.w3.org/2000/svg" width="360" height="40" viewBox="0 0 360 40" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M4 22 H120 l10 -16 14 32 12 -26 8 10 H356" stroke="#FF4643" stroke-width="3.5"/></svg>`;

(() => {
  const L = 'body.smart[data-lesson="advanced_week_five_point_two"]';
  const dark = { warm: '#8A001B', pres: '#4E0055', prac: '#6A003B', prod: '#B60025' };
  const pairs = ['#65006E', '#88004C', '#B60025', '#FF4643', '#4E0055', '#6A003B'];
  const css = `${L} { background-color: #FFFFFF; background-image: url("data:image/svg+xml,${encodeURIComponent(FIT_TILE)}"); background-size: 420px 320px; }
${L} h1::after { content: ''; display: block; height: 30px; width: min(340px, 70%); margin: 8px auto 0; background: url("data:image/svg+xml,${encodeURIComponent(HEART)}") center / contain no-repeat; }
${L} .so-hero h1::after { display: none; }
` + Object.entries(dark).map(([k, v]) => `${L}[data-section="${k}"] { --accent-dark: ${v}; }`).join('\n') + `
${L}[data-section="prod"] .btn:not(.ghost):not(.line), ${L}[data-section="prod"] .tool:not(.ghost), ${L}[data-section="prod"] .nav-btn.primary,
${L}[data-section="prod"] .kicker-chip, ${L}[data-section="prod"] .notes-body .when, ${L}[data-section="prod"] .prow.top .num,
${L}[data-section="prod"] .steps li.done::before, ${L}[data-section="prod"] .mcard.sel .tagnum, ${L}[data-section="prod"] .progress button.current > span,
${L}[data-section="prod"] .tile-head .tile-n { color: var(--ink); text-shadow: none; }
${L} .scoreboard b { color: #fff; }
${L}[data-section="prod"] .scoreboard b { color: var(--ink); }
${L} .banner { width: 100%; height: 170px; border-radius: 18px; overflow: hidden; border: 3px solid #fff; box-shadow: 0 6px 0 #D9AFC0; max-width: 760px; margin: 4px auto 16px; }
${L} .banner img { width: 100%; height: 100%; object-fit: cover; object-position: center 30%; display: block; }
${L} .hero-strip { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 10px; margin-top: 16px; }
${L} .hero-strip img { width: 100%; aspect-ratio: 4 / 3; object-fit: cover; border-radius: 14px; border: 3px solid rgba(255,255,255,.85); display: block; }
${L} .ph-masonry { columns: 3 260px; column-gap: 14px; }
${L} .ph-card { break-inside: avoid; margin: 0 0 14px; border-radius: 18px; overflow: hidden; background: #fff; border: 2px solid var(--line-strong); box-shadow: 0 4px 0 var(--line-strong); }
${L} .ph-card img { display: block; width: 100%; height: auto; }
${L} .ph-body { padding: 8px 12px 10px; display: grid; gap: 6px; }
${L} .ph-body p { margin: 0; font-size: 15px; }
${L} .ph-tag { display: inline-block; justify-self: start; background: #65006E; color: #fff; border-radius: 6px; padding: 1px 9px; font-weight: 800; font-size: 12.5px; letter-spacing: .03em; }
${L} .strip { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; }
${L} .strip figure { margin: 0; border-radius: 14px; overflow: hidden; background: #fff; border: 2px solid var(--line-strong); box-shadow: 0 4px 0 var(--line-strong); }
${L} .strip img { width: 100%; aspect-ratio: 4 / 3; object-fit: cover; display: block; }
${L} .strip figcaption { padding: 6px 10px 9px; font-weight: 800; font-size: 15px; color: #65006E; line-height: 1.25; }
${L} .strip figcaption small { display: block; font-weight: 600; color: var(--muted); font-size: 12.5px; margin-top: 2px; }
${L} .mv-chips { display: flex; flex-wrap: wrap; gap: 8px; margin: 6px 0 10px; }
${L} .mv-chip { border: 2px solid #C9A0D4; background: #EBD9F0; color: var(--ink); border-radius: 999px; padding: 6px 16px; font: inherit; font-weight: 800; cursor: pointer; }
${L} .mv-chip:hover { transform: translateY(-2px); }
${L} .mv-chip.on { background: #65006E; color: #fff; border-color: #65006E; }
${L} .term-def { background: #F9D9DF; border: 2px solid #FF4643; border-radius: 14px; padding: 12px 16px; font-size: 17px; min-height: 28px; }
${L} .rule-card { border-left: 8px solid #65006E; }
${L} .rule-card.r2 { border-left-color: #88004C; }
${L} .rule-card.r3 { border-left-color: #B60025; }
${L} .rule-card.r4 { border-left-color: #FF4643; }
${L} .formula { display: inline-block; background: #65006E; color: #fff; padding: 3px 14px; border-radius: 8px; font-weight: 800; margin: 2px 0 6px; }
${L} .r2 .formula { background: #88004C; }
${L} .r3 .formula { background: #B60025; }
${L} .r4 .formula { background: #FF4643; color: var(--ink); }
${L} .ex { margin: 4px 0; font-size: 16.5px; }
${L} .ex b { color: #65006E; }
${L} b.sn { display: inline-block; min-width: 28px; color: #fff; background: #65006E; border-radius: 6px; padding: 0 6px; margin-right: 6px; font-size: 13px; text-align: center; }
${L} .pt-grid3 { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; }
${L} .pt-grid2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }
${L} .so-chips { display: flex; flex-wrap: wrap; gap: 10px; margin: 8px 0 12px; }
${L} .so-chip { border: 2px solid #88004C; background: #EBD9F0; color: var(--ink); border-radius: 14px; padding: 8px 16px; font: inherit; font-weight: 700; cursor: pointer; box-shadow: 0 3px 0 #6A003B; text-align: left; }
${L} .so-chip.sel { background: #65006E; color: #fff; border-color: #65006E; transform: translateY(-2px); }
${L} .so-chip:disabled { opacity: .3; cursor: default; box-shadow: none; }
${L} .so-zones { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
${L} .so-zone { border: 3px dashed #B60025; border-radius: 16px; background: #fff; padding: 12px; min-height: 140px; display: grid; gap: 6px; align-content: start; text-align: left; font: inherit; cursor: pointer; }
${L} .so-zone b { color: #65006E; font-size: 17px; }
${L} .so-zone small { color: var(--muted); font-size: 12.5px; }
${L} .so-zone .got { display: grid; gap: 6px; }
${L} .so-zone .got span { background: #65006E; color: #fff; border-radius: 10px; padding: 4px 10px; font-weight: 700; font-size: 14px; }
${L} .so-zone.shake { animation: soshake .3s; border-color: #FF4643; background: #F8C9D2; }
@keyframes soshake { 25% { transform: translateX(-5px); } 75% { transform: translateX(5px); } }
${L} .passage { display: block; line-height: 2.6; font-size: 18px; }
${L} .og-gap { display: inline-flex; vertical-align: middle; margin: 0 4px; }
${L} .og-gap input { width: 110px; text-align: center; }
${L} .pf-stage { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 6fr); gap: 22px; align-items: start; }
${L} .pf-photo { position: relative; border-radius: 20px; overflow: hidden; background: #F9D9DF; border: 4px solid #fff; box-shadow: 0 8px 0 #D9AFC0; aspect-ratio: 4 / 3; display: grid; place-items: center; width: 100%; max-width: 500px; margin: 0 auto; }
${L} .pf-photo img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
${L} .pf-q { font-family: var(--title-font); font-weight: 700; font-size: 96px; color: #B60025; }
${L} .pf-info { background: #F9D9DF; border-color: #FF4643; display: grid; gap: 6px; }
${L} .pf-name { margin: 0; font-size: clamp(22px, 2.4vw, 30px); color: #65006E; }
${L} .pf-credit { font-size: 12px; color: var(--muted); margin: 0; }
${L} .pf-src li { margin: 5px 0; }
${L} .fb-card { border: 3px dashed #65006E; background: #F9D9DF; text-align: center; display: grid; gap: 10px; justify-items: center; }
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
${L} .wu-stage { display: grid; grid-template-columns: minmax(0, 6fr) minmax(0, 5fr); gap: 20px; align-items: stretch; margin: 6px 0 14px; }
${L} .wu-photo { border-radius: 20px; overflow: hidden; border: 4px solid #fff; box-shadow: 0 8px 0 #D9AFC0; aspect-ratio: 4 / 3; background: #F9D9DF; }
${L} .wu-photo img { width: 100%; height: 100%; object-fit: cover; display: block; }
${L} .wu-photo.pop { animation: wupop .35s ease-out; }
@keyframes wupop { from { transform: scale(.94) rotate(-1.5deg); opacity: .3; } to { transform: none; opacity: 1; } }
${L} .wu-card { display: grid; gap: 14px; align-content: center; justify-items: start; border-left: 8px solid #65006E; }
${L} .wu-q { margin: 0; font-size: clamp(22px, 2.6vw, 34px); font-weight: 800; color: #4E0055; line-height: 1.25; }
${L} .wu-ans { background: #F9D9DF; border: 2px solid #FF4643; border-radius: 12px; padding: 10px 14px; margin: 0; font-size: 17px; }
${L} .wu-thumbs { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 10px; }
${L} .wu-th { border: 3px solid transparent; background: #fff; border-radius: 14px; padding: 0; overflow: hidden; cursor: pointer; font: inherit; box-shadow: 0 3px 0 #D9AFC0; opacity: .75; }
${L} .wu-th img { width: 100%; aspect-ratio: 4 / 3; object-fit: cover; display: block; }
${L} .wu-th span { display: block; padding: 4px 6px; font-weight: 800; font-size: 13px; color: #65006E; }
${L} .wu-th.on { border-color: #65006E; opacity: 1; transform: translateY(-3px); }
${L} .gt-tabs { display: flex; gap: 10px; margin: 6px 0 0; }
${L} .gt-tab { font: inherit; font-weight: 800; font-size: 18px; padding: 10px 22px; border-radius: 14px 14px 0 0; border: 2px solid #D9AFC0; border-bottom: 0; background: #FCF3F6; color: var(--muted); cursor: pointer; display: inline-flex; align-items: center; gap: 8px; }
${L} .gt-tab.on { background: #65006E; border-color: #65006E; color: #fff; }
${L} .gt-tab.t2.on { background: #88004C; border-color: #88004C; }
${L} .gt-tab.t3.on { background: #B60025; border-color: #B60025; }
${L} .gt-panel { border: 3px solid #65006E; border-radius: 0 16px 16px 16px; background: #fff; padding: 14px 22px; display: grid; gap: 8px; margin-bottom: 14px; }
${L} .gt-panel.g1 { border-color: #88004C; } ${L} .gt-panel.g2 { border-color: #B60025; }
${L} .gt-s { margin: 0; font-size: 24px; font-weight: 600; animation: gtin .4s both; }
${L} .gt-s b { background: #F8C9D2; padding: 1px 8px; border-radius: 8px; color: #2A0F2E; }
@keyframes gtin { from { opacity: 0; transform: translateX(-18px); } to { opacity: 1; transform: none; } }
${L} .flip-row { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; margin: 6px 0 10px; }
${L} .flip { perspective: 800px; border: 0; background: none; padding: 0; cursor: pointer; font: inherit; }
${L} .flip-in { position: relative; display: block; aspect-ratio: 4 / 3; transition: transform .55s; transform-style: preserve-3d; }
${L} .flip.on .flip-in { transform: rotateY(180deg); }
${L} .flip-f, ${L} .flip-b { position: absolute; inset: 0; backface-visibility: hidden; border-radius: 16px; overflow: hidden; border: 3px solid #65006E; box-shadow: 0 5px 0 #4E0055; }
${L} .flip-f img { width: 100%; height: 100%; object-fit: cover; display: block; }
${L} .flip-f i { position: absolute; left: 0; right: 0; bottom: 0; background: rgba(78,0,85,.88); color: #fff; font-style: normal; font-weight: 800; padding: 5px; text-align: center; }
${L} .flip-b { transform: rotateY(180deg); background: #F9D9DF; display: grid; place-content: center; gap: 6px; padding: 10px; text-align: center; }
${L} .flip-b b { font-size: 24px; color: #65006E; font-family: var(--title-font); }
${L} .flip-b small { font-size: 15px; font-weight: 700; color: var(--ink); }
${L} .vt-tabs { display: flex; flex-wrap: wrap; gap: 8px; }
${L} .vt-tab { font: inherit; font-weight: 800; padding: 8px 18px; border-radius: 12px; border: 2px solid #D9AFC0; background: #FCF3F6; color: var(--muted); cursor: pointer; }
${L} .vt-tab.on { background: #65006E; border-color: #65006E; color: #fff; }
${L} .scene { display: grid; grid-template-columns: minmax(0, 4fr) minmax(0, 6fr); gap: 20px; align-items: center; margin: 6px 0 10px; }
${L} .bub-col { display: grid; gap: 12px; align-content: center; min-height: 260px; }
${L} .bub { position: relative; max-width: 92%; background: #fff; border: 3px solid #65006E; border-radius: 22px; padding: 10px 16px; font-size: 19px; box-shadow: 0 4px 0 #D9AFC0; }
${L} .bub b { display: block; font-size: 13px; letter-spacing: .05em; text-transform: uppercase; color: #B60025; }
${L} .bub.r { justify-self: end; border-color: #B60025; background: #FCF3F6; }
${L} .bub.in { animation: bubin .4s ease-out; }
@keyframes bubin { from { transform: scale(.7) translateY(14px); opacity: 0; } to { transform: none; opacity: 1; } }
${L} .ev-tiles { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; margin: 8px 0 12px; }
${L} .ev-tile { border: 3px solid #fff; border-radius: 18px; color: #fff; font: inherit; cursor: pointer; display: grid; justify-items: center; padding: 10px 6px; box-shadow: 0 5px 0 rgba(0,0,0,.25); opacity: .72; }
${L} .ev-tile b { font-family: var(--title-font); font-size: 40px; line-height: 1; }
${L} .ev-tile span { font-weight: 800; font-size: 13px; letter-spacing: .06em; text-transform: uppercase; }
${L} .ev-tile.on { opacity: 1; transform: translateY(-4px); }
${L} .ev-tile.e0 { background: #65006E; } ${L} .ev-tile.e1 { background: #88004C; } ${L} .ev-tile.e2 { background: #B60025; } ${L} .ev-tile.e3 { background: #FF4643; color: #2A0F2E; }
${L} .ev-panel { border: 3px solid #65006E; border-radius: 16px; background: #fff; padding: 14px 22px; display: grid; gap: 8px; margin-bottom: 14px; }
${L} .ev-panel.e1 { border-color: #88004C; } ${L} .ev-panel.e2 { border-color: #B60025; } ${L} .ev-panel.e3 { border-color: #FF4643; }
${L} .ev-panel .gt-s b { background: #F8C9D2; padding: 1px 8px; border-radius: 8px; color: #2A0F2E; }
${L} .pad-sentence { text-align: center; font-size: clamp(22px, 2.6vw, 32px); font-weight: 800; color: #4E0055; background: #fff; border: 3px solid #65006E; border-radius: 18px; padding: 18px; margin: 8px 0 12px; min-height: 40px; }
${L} .pad-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; margin-bottom: 14px; }
${L} .pad { border: 0; border-radius: 16px; padding: 22px 8px; font: inherit; font-weight: 900; font-size: 22px; color: #fff; cursor: pointer; box-shadow: 0 6px 0 rgba(0,0,0,.28); }
${L} .pad:active { transform: translateY(3px); box-shadow: 0 3px 0 rgba(0,0,0,.28); }
${L} .pad.p0 { background: #65006E; } ${L} .pad.p1 { background: #88004C; } ${L} .pad.p2 { background: #B60025; } ${L} .pad.p3 { background: #FF4643; color: #2A0F2E; }
${L} .pad.good { outline: 6px solid #2E7D32; } ${L} .pad.bad { outline: 6px solid #2A0F2E; opacity: .5; }
${L} .fm-list { display: grid; gap: 10px; }
${L} .fm-row { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; background: #fff; border: 2px solid var(--line-strong); border-radius: 14px; padding: 8px 12px; }
${L} .fm-n { display: inline-grid; place-items: center; width: 28px; height: 28px; border-radius: 50%; background: #65006E; color: #fff; font-weight: 800; margin-right: 6px; }
${L} .fm-ch { border: 2px dashed transparent; background: transparent; font: inherit; font-size: 19px; font-weight: 600; padding: 4px 8px; border-radius: 10px; cursor: pointer; color: var(--ink); }
${L} .fm-ch:hover { border-color: #FF4643; background: #FCF3F6; }
${L} .fm-ch.good { background: #D8F0D8; border: 2px solid #2E7D32; text-decoration: line-through; }
${L} .fm-ch.bad { background: #F8C9D2; border-color: #B60025; }
${L} .fm-fix { font-weight: 800; color: #2E7D32; margin-left: 6px; }
${L} .dice-row { display: flex; gap: 22px; justify-content: center; margin: 14px 0; flex-wrap: wrap; }
${L} .die { min-width: 220px; padding: 30px 26px; text-align: center; font-family: var(--title-font); font-weight: 700; font-size: 44px; color: #fff; background: #65006E; border-radius: 26px; box-shadow: 0 8px 0 #4E0055; }
${L} .die.d2 { background: #B60025; box-shadow: 0 8px 0 #8A001B; }
${L} .die.roll { animation: dieroll .5s ease-out; }
@keyframes dieroll { from { transform: rotate(-200deg) scale(.5); opacity: .2; } to { transform: none; opacity: 1; } }
${L} .dice-hint { text-align: center; background: #F9D9DF; border: 2px solid #FF4643; border-radius: 12px; padding: 10px; font-weight: 700; margin: 0 0 10px; }
${L} .stance { display: flex; flex-wrap: wrap; gap: 6px; margin: 6px 0; }
${L} .st { border: 2px solid #88004C; background: #EBD9F0; color: var(--ink); border-radius: 999px; padding: 4px 12px; font: inherit; font-weight: 700; font-size: 13px; cursor: pointer; }
${L} .st.on { background: #65006E; color: #fff; border-color: #65006E; }
@media (max-width: 1000px) { ${L} .flip-row, ${L} .ev-tiles, ${L} .pad-grid { grid-template-columns: 1fr 1fr; } ${L} .scene { grid-template-columns: 1fr; } ${L} .wu-stage { grid-template-columns: 1fr; } ${L} .wu-thumbs { grid-template-columns: repeat(3, 1fr); } }
@media (max-width: 1000px) { ${L} .strip, ${L} .hero-strip, ${L} .pt-grid3, ${L} .pt-grid2, ${L} .so-zones { grid-template-columns: 1fr 1fr; } ${L} .pf-stage { grid-template-columns: 1fr; } }
`;
  const st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);
})();

/* ============================================================
   Audio: one short fictional radio interview (neural-voice recording in audio/BG.mp3;
   the browser voices are the fallback)
   ============================================================ */
const CLIPS = {
  BG: {
    title: 'Fit Talk', level: 'C1', length: '36 s', rate: .95,
    lines: [
      { s: 'Mark', v: 'm2', t: 'Welcome to Fit Talk. My guest, Lena, was training for a marathon when she tore a ligament in her knee last spring.' },
      { s: 'Lena', v: 'f3', t: 'That’s right. At first I acted [[key|as though]] nothing had happened. I kept training [[key|the way]] I always did, and [[key|whatever]] my physio said, I ignored it.' },
      { s: 'Mark', v: 'm2', t: 'It sounds [[key|like]] that was a difficult time. How did you feel?' },
      { s: 'Lena', v: 'f3', t: 'Frustrated. I felt [[key|as if]] I was letting everybody down. But now I rest [[key|whenever]] my body asks, and [[key|wherever]] I travel, I take my exercise bands. And [[key|whoever]] tells me to slow down is probably right!' }
    ]
  }
};

const FC = [
  { q: 'Lena took her injury seriously from the start.', o: { A: 'Probably true', B: 'Probably false', C: 'We can’t tell' }, a: 'B', why: 'She “acted as though nothing had happened” and ignored her physio.' },
  { q: 'Lena’s knee has completely healed.', o: { A: 'Probably true', B: 'Probably false', C: 'We can’t tell' }, a: 'C', why: 'She never says how her knee is now, only how her habits have changed.' },
  { q: 'Lena now accepts other people’s advice.', o: { A: 'Probably true', B: 'Probably false', C: 'We can’t tell' }, a: 'A', why: '“Whoever tells me to slow down is probably right!”' }
];

const EXPLAINER_LABEL = 'Student';
const EXPLAINER_ICON = 'student';

const hl = w => `<span class="mk mk-key">${w}</span>`;

const OBJECTIVES = [
  ['barbell', 'Discuss making lifestyle changes and practice useful expressions to talk about feelings or behavior'],
  ['heart', 'Illustrate your opinion about lifestyles and express how they affect health']
];

/* Link for the class feedback form. */
const FEEDBACK_URL = 'https://docs.google.com/forms/d/e/1FAIpQLScuz0ovf_TUslSzZCjXWaKK6EDWyrTCGSREfmb0o3rgUoAasA/viewform';

const resetBtn = (id, label = 'Reset answers') => `<div class="row"><button class="btn ghost" data-reset-choices="${id}">${ic('arrow-counter-clockwise')} ${label}</button></div>`;
const cueRow = (cue, model) => `<div class="prompt"><span class="cue">${cue}</span>${reveal('Model', `<p class="model">${model}</p>`, 'btn ghost')}</div>`;

/* ============================================================
   Photos: Wikimedia Commons, free licences
   ============================================================ */
const CR = {
  running: ['Julian Mason', 'CC BY 2.0'], kettlebell: ['Knuckles', 'CC BY-SA 3.0'], fruit: ['روتانا (Wikimedia Commons user)', 'CC BY 4.0'],
  xray: ['Himanshu Dudi', 'CC BY-SA 3.0'], ankle: ['Martin E. Walder and Micha L. Rieser', 'CC BY-SA 4.0'], sling: ['reivax', 'CC BY-SA 2.0'],
  injured: ['Anthony22', 'CC BY-SA 3.0'], soccer: ['Muthelok', 'CC BY-SA 4.0'], office: ['Crew', 'CC0'],
  desk: ['Shixart1985', 'CC BY 2.0'], yoga: ['Cohen Van der Velde', 'CC BY 2.0'], sleep: ['Edralis', 'CC BY-SA 3.0']
};
const credit = k => `${CR[k][0]} · ${CR[k][1]}`;
const img = (k, alt = '') => `<img src="assets/img/${k}.jpg" alt="${alt}">`;
const CREDITS_NOTE = `<li><b>Photo credits (Wikimedia Commons):</b> ${Object.keys(CR).map(k => `${k}: ${credit(k)}`).join(' · ')}.</li>`;

/* ============================================================
   Content data
   ============================================================ */
/* Slide 2: warm-up. */
const WARM = [
  { k: 'office', tag: '💻 Desk work', q: 'How does a desk job affect your body? What would you change?', a: 'Sitting for hours causes back pain and tiredness. Possible changes: stand up every hour, walk during calls, stretch at your desk.' },
  { k: 'sleep', tag: '😴 Sleep', q: 'How well do you sleep? Would you like to change your routine?', a: 'Most adults need seven to nine hours. Ideas: a regular bedtime, no screens in bed, less caffeine in the afternoon.' },
  { k: 'yoga', tag: '🧘 Stress', q: 'What do you do to relax when you feel stressed?', a: 'Yoga, meditation, walking, music or talking to a friend. Stress affects sleep, digestion and the heart.' },
  { k: 'fruit', tag: '🥗 Eating', q: 'Have you changed the way you eat in the last few years?', a: 'More fruit and vegetables, less sugar and fewer processed snacks. Small changes are easier to keep.' },
  { k: 'running', tag: '🏃 Exercise', q: 'What kind of exercise would you like to take up or give up?', a: 'Choose something you enjoy: running, cycling, swimming or team sports. A habit you enjoy is a habit you keep.' },
  { k: 'soccer', tag: '🤕 Injuries', q: 'Have you ever had a sports injury? How did you feel and behave afterwards?', a: 'Many people feel frustrated and impatient, and some return to training too soon. Rest and physiotherapy matter.' }
];
const warmMasonry = () => `<div class="ph-masonry">${WARM.map((c, i) => `<figure class="ph-card" style="--k:${i}">${img(c.k, c.tag)}<div class="ph-body"><span class="ph-tag">${c.tag}</span><p><b>${c.q}</b></p>${reveal('Ideas', `<p class="small">${c.a}</p>`, 'btn ghost')}</div></figure>`).join('')}</div>`;

/* Slide 3: vocabulary. */
const INJURIES = [
  ['xray', 'Fracture', 'a broken or cracked bone'], ['ankle', 'Sprain', 'a stretched or torn ligament, often the ankle'],
  ['sling', 'Dislocation', 'a bone forced out of its joint; the arm rests in a sling'], ['injured', 'Strain', 'an overstretched muscle (a pulled muscle)']
];
const TERMS = {
  inj: [['torn ligament', 'a ligament that has ripped, common in the knee'], ['tendonitis', 'pain from an inflamed tendon, such as tennis elbow'],
    ['concussion', 'a brain injury caused by a blow to the head'], ['bruise', 'a dark mark on the skin after a knock'], ['cramp', 'a sudden, painful tightening of a muscle'],
    ['shin splints', 'pain in the front of the lower leg from running']],
  rec: [['cast', 'a hard cover that keeps a broken bone still'], ['sling', 'a band that supports an injured arm'], ['crutches', 'sticks that help you walk with a leg injury'],
    ['physiotherapy', 'exercises and treatment to recover movement'], ['swelling', 'a part of the body getting bigger after an injury'], ['rehab', 'the process of getting fit again after an injury'],
    ['bounce back', 'to recover quickly'], ['sit out', 'to miss a game because of an injury']],
  feel: [['burnt out', 'exhausted by too much work or training'], ['run down', 'tired and not very healthy'], ['on edge', 'nervous and unable to relax'], ['wound up', 'tense and anxious'],
    ['laid-back', 'calm and relaxed'], ['drained', 'without any energy'], ['pumped', 'full of energy and excitement'], ['stressed out', 'very worried and tense'], ['sluggish', 'slow and without energy']],
  chg: [['take up', 'to start doing something regularly (take up yoga)'], ['cut back on', 'to reduce (cut back on sugar)'], ['give up', 'to stop a habit (give up smoking)'],
    ['work-life balance', 'a healthy balance between job and personal life'], ['sedentary lifestyle', 'a lifestyle with very little physical activity'], ['wind down', 'to relax after a busy time'],
    ['get back in shape', 'to become fit again'], ['stick to', 'to keep following a plan or routine']]
};
const chipRow = (id, list) => `<div class="mv-chips" id="${id}">${list.map(([t, d]) => `<button class="mv-chip" data-d="${d}">${t}</button>`).join('')}</div>`;

/* Slide 3: word sets. */
const VSETS = [['inj', '🩹 More injuries'], ['rec', '🦽 Recovery'], ['feel', '😮‍💨 Feelings and behavior'], ['chg', '🔄 Lifestyle changes']];

/* Slide 4: comic-style scene and photo descriptions. */
const BUBBLES = [
  ['Inés', 'Marco looks ' + hl('as if') + ' he is in pain. He is limping!'],
  ['Dani', 'He plays ' + hl('like') + ' a professional, but he talks ' + hl('as though') + ' he has never been injured. He skipped the warm-up again.'],
  ['Inés', 'He should stretch ' + hl('the way') + ' the physio showed him, ' + hl('as') + ' she recommended.'],
  ['Dani', 'It seems ' + hl('like') + ' everybody in the team has a sprain this season!']
];
const DESCRIBE = [
  ['soccer', '🤕 After a fall', 'The players look as though they are worried about their teammate. They are bending over him the way people do after a bad fall.'],
  ['office', '💻 At work', 'He works the way many people do: sitting for hours. He seems like he is very focused, but he will probably feel stiff later.'],
  ['sleep', '😴 Asleep', 'She sleeps as if she is exhausted. It looks like she needs a long rest, and she doesn’t care whoever is around.']
];

/* Slide 5: four-pad quiz. */
const PADS = [
  ['___ you are, you can do a five-minute stretch.', 'wherever'], ['I drink water ___ I feel tired.', 'whenever'], ['___ finishes the race first wins a medal.', 'whoever'],
  ['I will eat ___ the nutritionist suggests.', 'whatever'], ['___ I train, I sleep better.', 'whenever'], ['She helps ___ asks her for advice.', 'whoever']
];

/* Slide 7: find the mistake (chunks, index of the wrong chunk, correction). */
const HUNT = [
  [['You look', 'as', 'you need a good night’s sleep.'], 1, 'as if / as though'],
  [['Do the exercises', 'as if', 'your physio recommends.'], 1, 'as / the way'],
  [['Whoever', 'sport you choose,', 'always warm up first.'], 0, 'Whatever'],
  [['I stretch', 'whatever', 'I feel stiff.'], 1, 'whenever'],
  [['She takes her trainers', 'whoever', 'she travels.'], 1, 'wherever / whenever'],
  [['Stretch', 'the way as', 'your coach showed you.'], 1, 'the way / as (not both)'],
  [['He talks', 'like if', 'he knows everything.'], 1, 'as if / like'],
  [['Whatever', 'wants to join the run', 'is welcome.'], 0, 'Whoever']
];

/* Slide 8: dice. */
const DICE_W = [
  ['as if', 'You look / She acts / It feels as if…'], ['as though', 'He talks / They behave as though…'], ['as', 'Do it as your coach / doctor / app recommends.'], ['the way', 'Do it the way you / I / they usually do.'],
  ['like', 'It seems like… / You look like…'], ['whenever', 'Whenever I…, I… (use a comma)'], ['wherever', 'Wherever you…, you can…'], ['whoever', 'Whoever …, … (a person who)'], ['whatever', 'Whatever … you choose / happens, …']
];
const DICE_T = ['sleep', 'stress', 'desk work', 'eating', 'a sports injury', 'exercise'];

/* Slide 9: statements. */
const STATEMENTS = [
  { k: 'sleep', t: 'Sleep is more important than exercise.', prompts: ['Take a position and give your main reason.', 'Describe how people feel or behave after a bad night: <i>as if, as though, like</i>.', 'Say how it affects health: <i>whenever, whatever, whoever</i>.'] },
  { k: 'desk', t: 'Companies should be responsible for their employees’ health.', prompts: ['Take a position and give your main reason.', 'Describe how people look or feel after a long day at a desk: <i>as if, as though, like</i>.', 'Say what people can do to move more: <i>whenever, wherever, whatever</i>.'] },
  { k: 'yoga', t: 'Stress is the biggest health problem today.', prompts: ['Take a position and give your main reason.', 'Describe someone who is stressed: <i>acts as if, seems like, talks the way</i>.', 'Say what helps you relax: <i>whenever, wherever, whatever</i>.'] },
  { k: 'fruit', t: 'Eating healthy is too expensive.', prompts: ['Take a position and give your main reason.', 'Describe the way people eat when they are in a hurry: <i>as if, the way, like</i>.', 'Say what you would cut back on or give up: <i>whatever, whenever, whoever</i>.'] },
  { k: 'running', t: 'Everybody should take up a sport.', prompts: ['Take a position and give your main reason.', 'Describe a beginner and an expert: <i>runs the way, trains as if, plays like</i>.', 'Say when and where you train: <i>whenever, wherever, whatever</i>.'] },
  { k: 'soccer', t: 'Athletes should play through the pain.', prompts: ['Take a position and give your main reason.', 'Describe how an injured athlete feels or behaves: <i>acts as though, looks as if, seems like</i>.', 'Say what a good recovery needs: <i>whenever, whatever, whoever</i>.'] }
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
        <div class="so-class"><span>Advanced · Week 5.2</span><span class="topic">Health and fitness</span></div>
        <div class="hero-strip">${['running', 'yoga', 'fruit', 'kettlebell'].map(k => img(k, '')).join('')}</div>
      </div>
      <h3 style="margin:6px 0 0">${ic('target')} Today’s objectives</h3>
      <div class="grid-2">
        ${OBJECTIVES.map(([icon, t]) => `<div class="card center objective-one"><div class="icon-badge" style="margin:0 auto 14px">${ic(icon)}</div><p>${t}</p></div>`).join('')}
      </div>
      <h3 style="margin:14px 0 0">${ic('text-aa')} Grammar we will use</h3>
      <div class="grid-2">
        <div class="card center"><p style="margin:0;font-size:26px;font-weight:800;color:var(--ink)"><b>as if · as though · as · the way · like</b></p></div>
        <div class="card center"><p style="margin:0;font-size:26px;font-weight:800;color:var(--ink)"><b>whenever · wherever · whoever · whatever</b></p></div>
      </div>`,
    notes: `
      <p class="when">0:00–0:02 · 2 min · a 40-minute class</p>
      <ul>
        <li>Welcome students to SMART ONLINE. Spin the wheel (<kbd>R</kbd>): one student reads each objective.</li>
        <li>Hook: “Think of one thing you would like to change in your lifestyle. How do you feel when you don’t do it?” Take two quick answers. Don’t explain any grammar.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Natural answers about habits: “I’d like to sleep more.” “I feel tired and wound up.” Cameras on, “Hello!” in the chat.</li></ul>
      <h4>Materials</h4>
      <ul>${CREDITS_NOTE}</ul>`
  },

  /* ---------------- 2 ---------------- */
  {
    section: 'warm', start: 2, dur: 3, title: 'Warm-up: lifestyles and health',
    body: () => `
      <h1>Habits and <em>health</em></h1>
      <p class="lead big"><b>Click a photo to see the question.</b> What would you change in your own lifestyle? Click <b>Ideas</b> to compare.</p>
      <div class="wu-stage">
        <div class="wu-photo" id="wu-photo"></div>
        <div class="card wu-card" id="wu-card"></div>
      </div>
      <div class="wu-thumbs" id="wu-thumbs">${WARM.map((c, i) => `<button class="wu-th" data-i="${i}" aria-label="${c.tag}">${img(c.k, c.tag)}<span>${c.tag}</span></button>`).join('')}</div>
      <p class="pf-credit" style="text-align:center">Photos: Wikimedia Commons, free licences (credits in the teacher notes).</p>
      ${picker('warm', { label: 'Who answers?' })}`,
    mount: root => {
      const photo = $('#wu-photo', root), card = $('#wu-card', root), ths = $$('.wu-th', root);
      const show = i => {
        const c = WARM[i];
        ths.forEach((t, k) => t.classList.toggle('on', k === i));
        photo.innerHTML = img(c.k, c.tag); photo.classList.remove('pop'); void photo.offsetWidth; photo.classList.add('pop');
        card.innerHTML = `<span class="ph-tag">${c.tag}</span><p class="wu-q">${c.q}</p><button class="btn ghost" id="wu-ideas">${ic('eye')} Ideas</button><p class="small wu-ans" id="wu-ans" hidden>${c.a}</p>`;
        $('#wu-ideas', card).addEventListener('click', () => { $('#wu-ans', card).hidden = false; });
      };
      ths.forEach((t, i) => t.addEventListener('click', () => show(i)));
      show(0);
    },
    notes: `
      <p class="when">0:02–0:05 · 3 min · warm-up: discuss lifestyle changes (no grammar explanation)</p>
      <ul>
        <li>Spin the wheel: the student clicks a photo and answers the question. Ask a follow-up: “How does that affect your health?”</li>
        <li>Click <b>Ideas</b> to compare. Ask: “Do you agree? Is it the same in your country?”</li>
        <li>Don’t correct grammar. Note any comparisons you hear (<i>like, as if, the way</i>); they come back on slide 4.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Desk work · sleep · stress · eating habits · exercise · sports injuries. The ideas are general: accept personal examples and opinions.</li></ul>
      <h4>Materials</h4>
      <ul>${CREDITS_NOTE}</ul>`
  },

  /* ---------------- 3 ---------------- */
  {
    section: 'pres', start: 5, dur: 3, title: 'Vocabulary: sports injuries, feelings and lifestyle changes',
    body: () => `
      <h1>Injuries, feelings <em>and habits</em></h1>
      <h3>🤕 Sports injuries · click a card to flip it</h3>
      <div class="flip-row">${INJURIES.map(([k, n, d]) => `<button class="flip" aria-label="${n}"><span class="flip-in"><span class="flip-f">${img(k, n)}<i>Which injury?</i></span><span class="flip-b"><b>${n}</b><small>${d}</small></span></span></button>`).join('')}</div>
      <h3>🗂️ Choose a set, then click a word</h3>
      <div class="vt-tabs" id="vt-tabs">${VSETS.map(([id, label], i) => `<button class="vt-tab${i ? '' : ' on'}" data-s="${id}">${label}</button>`).join('')}</div>
      <div id="vt-chips"></div>
      <div class="term-def" id="tm-def">${ic('hand-pointing')} Click a word to see what it means.</div>
      <p class="pf-credit" style="text-align:center">Photos: Wikimedia Commons, free licences (credits in the teacher notes).</p>`,
    mount: root => {
      const def = $('#tm-def', root), box = $('#vt-chips', root), tabs = $$('.vt-tab', root);
      $$('.flip', root).forEach(f => f.addEventListener('click', () => f.classList.toggle('on')));
      const draw = id => {
        tabs.forEach(t => t.classList.toggle('on', t.dataset.s === id));
        box.innerHTML = chipRow('t-' + id, TERMS[id]);
        $$('.mv-chip', box).forEach(b => b.addEventListener('click', () => {
          $$('.mv-chip', box).forEach(x => x.classList.remove('on')); b.classList.add('on');
          def.innerHTML = `<b>${b.textContent}</b>: ${b.dataset.d}`;
        }));
        def.innerHTML = `${ic('hand-pointing')} Click a word to see what it means.`;
      };
      tabs.forEach(t => t.addEventListener('click', () => draw(t.dataset.s)));
      draw('inj');
    },
    notes: `
      <p class="when">0:05–0:08 · 3 min · presentation: vocabulary</p>
      <ul>
        <li><b>Injury cards (1 min):</b> students guess the injury from the photo, then click the card to flip it: fracture, sprain, dislocation, strain. Ask: “Which is the most painful? Which is the most common in sport?”</li>
        <li><b>Word sets (2 min):</b> click a set (injuries, recovery, feelings and behavior, lifestyle changes), then each chip to read the meaning. Ask for one personal sentence: “Have you ever felt burnt out? Would you like to cut back on something?”</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Students use the words in context: “I sprained my ankle playing football.” “I wore a cast for six weeks.” “I feel run down in winter.” “I want to take up swimming.”</li></ul>
      <h4>Materials</h4>
      <ul>${CREDITS_NOTE}</ul>`
  },

  /* ---------------- 4 ---------------- */
  {
    section: 'pres', start: 8, dur: 5, title: 'Discover: how things look, feel and are done',
    body: () => `
      <h1>After <em>the match</em></h1>
      <p class="lead big"><b>Dani and Inés are talking about their friend Marco.</b> Click <b>Next bubble</b> and read what they say. What do you notice about the highlighted words?</p>
      <div class="scene">
        <div class="wu-photo">${img('injured', 'An injured football player')}</div>
        <div class="bub-col" id="bub-col">${BUBBLES.map(([s, t], i) => `<div class="bub ${i % 2 ? 'r' : 'l'}" hidden><b>${s}</b>${t}</div>`).join('')}</div>
      </div>
      <div class="row" style="justify-content:center"><button class="btn" id="bub-next">${ic('chat-circle')} Next bubble</button><button class="btn ghost" id="bub-reset">${ic('arrow-counter-clockwise')} Restart</button></div>

      <p class="lead big" style="margin-top:18px"><b>Look at the examples in each group.</b> What does each group express? What comes <b>after</b> the highlighted words?</p>
      <div class="gt-tabs" id="gt-tabs">
        <button class="gt-tab on" data-g="0">${ic('users-three')} Group A</button>
        <button class="gt-tab t2" data-g="1">${ic('users-three')} Group B</button>
        <button class="gt-tab t3" data-g="2">${ic('users-three')} Group C</button>
      </div>
      <div class="gt-panel" id="gt-panel"></div>
      <div class="card"><h4>${ic('lightbulb')} Think and talk</h4><p class="small">Which group describes an <b>impression</b> (something that may not be true)? Which group says <b>how</b> something is done? What comes after the highlighted words: a noun or a clause (subject + verb)? In Group C, which words could we use instead? Don’t answer yet: click <b>Show what we discovered</b>.</p></div>
      ${reveal('Show what we discovered', `<div class="card tint discovery"><h4>${ic('lightbulb')} What we discovered: as if, as though, as, the way and like</h4>
        <div class="table-wrap"><table>
          <tr><th>Word</th><th>Use</th><th>Example</th></tr>
          <tr><td><b>as if / as though</b></td><td>an <b>impression</b> or comparison with a situation that may not be true; often after <i>act, behave, feel, look, seem, sound, talk</i></td><td><i>You look <b>as though</b> you haven’t slept.</i></td></tr>
          <tr><td><b>as / the way</b></td><td>the <b>manner</b>: how something is done or compared</td><td><i>Stretch <b>the way</b> your coach showed you.</i></td></tr>
          <tr><td><b>like</b></td><td>informal: replaces <i>as if, as though, as</i> and <i>the way</i></td><td><i>It seems <b>like</b> everybody is on a diet.</i></td></tr>
        </table></div>
        <p class="note">After these words we use a <b>clause</b> (subject + verb). <b>As if</b> and <b>as though</b> mean the same. With a noun, <i>like</i> is always correct (<i>He plays like a professional</i>); before a clause it is informal, so in formal writing prefer <i>as if</i> or <i>as</i>.</p>
      </div>`)}
      <h3>Now describe it: say one sentence about each photo</h3>
      <div class="pt-grid3">${DESCRIBE.map(([k, tag, a]) => `<figure class="ph-card">${img(k, tag)}<div class="ph-body"><span class="ph-tag">${tag}</span><p class="small">How does the person look or feel? How do they behave?</p>${reveal('Model', `<p class="small">${a}</p>`, 'btn ghost')}</div></figure>`).join('')}</div>
      ${picker('desc', { label: 'Who answers?' })}`,
    mount: root => {
      const bubs = $$('.bub', root); let n = 0;
      $('#bub-next', root).addEventListener('click', () => { if (n < bubs.length) { bubs[n].hidden = false; bubs[n].classList.add('in'); n++; } });
      $('#bub-reset', root).addEventListener('click', () => { n = 0; bubs.forEach(b => { b.hidden = true; b.classList.remove('in'); }); });
      const GT = [
        ['You look <b>as though</b> you haven’t slept for days.', 'She trains <b>as if</b> she is preparing for the Olympics.', 'My brother talks <b>as if</b> he knows everything about fitness.'],
        ['Do the exercises <b>as</b> your physio recommends.', 'Stretch <b>the way</b> your coach showed you.', 'She runs <b>the way</b> her father does.'],
        ['It seems <b>like</b> everybody is on a diet.', 'You look <b>like</b> you need a rest.', 'She acts <b>like</b> she isn’t tired.']
      ];
      const gp = $('#gt-panel', root), tabs = $$('.gt-tab', root);
      const showG = i => {
        tabs.forEach((t, k) => t.classList.toggle('on', k === i));
        gp.className = 'gt-panel g' + i;
        gp.innerHTML = GT[i].map((t, k) => `<p class="gt-s" style="animation-delay:${k * 0.12}s">${t}</p>`).join('');
      };
      tabs.forEach((t, i) => t.addEventListener('click', () => showG(i)));
      showG(0);
    },
    notes: `
      <p class="when">0:08–0:13 · 5 min · presentation (inductive): as if, as though, as, the way and like</p>
      <ul>
        <li><b>Situation (1 min):</b> click <b>Next bubble</b> to read what Dani and Inés say about Marco. Ask: “What do you notice about the highlighted words? What follows them?” Don’t explain yet.</li>
        <li><b>Notice (1 min 30 s):</b> click the Group A, B and C tabs. Students discuss in pairs (breakout) or in the chat. Collect ideas <b>without</b> confirming.</li>
        <li><b>Discover (1 min):</b> click <b>Show what we discovered</b>. Stress: <i>as if / as though</i> = impression; <i>as / the way</i> = manner; <i>like</i> = informal replacement; a clause follows.</li>
        <li><b>Describe (1 min 30 s):</b> spin the wheel; the student says one sentence about a photo using one of the new words, then clicks <b>Model</b> to compare.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>A: impression, clause follows · B: manner, clause follows · C: informal, the same meanings as A and B. Typical errors: <i>as</i> instead of <i>as if</i> (“You look as you are tired”), <i>like</i> before a clause in formal writing, “as” + noun (<i>He plays as a professional</i> means he is one).</li></ul>
      <h4>Materials</h4>
      <ul>${CREDITS_NOTE}</ul>`
  },

  /* ---------------- 5 ---------------- */
  {
    section: 'pres', start: 13, dur: 5, title: 'Discover: habits, places, people and choices',
    body: () => `
      <h1>Healthy habits, <em>day by day</em></h1>
      <div class="banner">${img('running', 'A runner on a road')}</div>
      <p class="lead big"><b>Click each tile and read the examples.</b> What does each highlighted word mean? What could we say instead?</p>
      <div class="ev-tiles" id="ev-tiles">${['A', 'B', 'C', 'D'].map((g, i) => `<button class="ev-tile e${i}${i ? '' : ' on'}" data-g="${i}"><b>${g}</b><span>Group</span></button>`).join('')}</div>
      <div class="ev-panel" id="ev-panel"></div>
      <div class="card"><h4>${ic('lightbulb')} Think and talk</h4><p class="small">What does each highlighted word refer to: a <b>time</b>, a <b>place</b>, a <b>person</b> or a <b>thing</b>? Can you replace it with <i>at any time, in any place, any person who, anything that</i>? What idea do the four words share (<i>it doesn’t matter…</i>)? Don’t answer yet: click <b>Show what we discovered</b>.</p></div>
      ${reveal('Show what we discovered', `<div class="card tint discovery"><h4>${ic('lightbulb')} What we discovered: whenever, wherever, whoever and whatever</h4>
        <div class="table-wrap"><table>
          <tr><th>Word</th><th>Meaning</th><th>Same idea with…</th><th>Example</th></tr>
          <tr><td><b>whenever</b></td><td>at any time · every time that</td><td>no matter when</td><td><i><b>Whenever</b> I feel stressed, I run.</i></td></tr>
          <tr><td><b>wherever</b></td><td>in any place · to any place</td><td>no matter where</td><td><i>She takes her bottle <b>wherever</b> she goes.</i></td></tr>
          <tr><td><b>whoever</b></td><td>any person who</td><td>no matter who</td><td><i><b>Whoever</b> trains regularly sleeps better.</i></td></tr>
          <tr><td><b>whatever</b></td><td>anything that · it doesn’t matter what</td><td>no matter what</td><td><i><b>Whatever</b> sport you choose, warm up.</i></td></tr>
        </table></div>
        <p class="note">They can start a sentence (followed by a comma) or come in the middle. <b>Whoever</b> and <b>whatever</b> can be the subject (<i>whoever trains…</i>) or the object (<i>whatever you choose…</i>).</p>
      </div>`)}
      <h3>Now press the right pad</h3>
      <div class="row"><span class="scoreboard">Score <b id="pad-score">0/${PADS.length}</b></span><button class="btn ghost" id="pad-reset">${ic('arrow-counter-clockwise')} Restart</button></div>
      <div class="pad-sentence" id="pad-sentence"></div>
      <div class="pad-grid" id="pad-grid">${['whenever', 'wherever', 'whoever', 'whatever'].map((w, i) => `<button class="pad p${i}" data-w="${w}">${w}</button>`).join('')}</div>`,
    mount: root => {
      const EG = [
        ['I go for a run <b>whenever</b> I feel stressed.', 'You can stretch <b>whenever</b> you have a free minute.', '<b>Whenever</b> he trains too hard, he gets cramps.'],
        ['<b>Wherever</b> you live, you can find a park to walk in.', 'She takes her water bottle <b>wherever</b> she goes.', '<b>Wherever</b> I travel, I look for a gym.'],
        ['<b>Whoever</b> trains regularly sleeps better.', '<b>Whoever</b> wants to join the class is welcome.', 'Ask <b>whoever</b> is at the front desk.'],
        ['<b>Whatever</b> sport you choose, warm up first.', 'Eat <b>whatever</b> makes you feel energetic.', '<b>Whatever</b> happens, don’t skip your rest day.']
      ];
      const ep = $('#ev-panel', root), tiles = $$('.ev-tile', root);
      const showE = i => {
        tiles.forEach((t, k) => t.classList.toggle('on', k === i));
        ep.className = 'ev-panel e' + i;
        ep.innerHTML = EG[i].map((t, k) => `<p class="gt-s" style="animation-delay:${k * 0.12}s">${t}</p>`).join('');
      };
      tiles.forEach((t, i) => t.addEventListener('click', () => showE(i)));
      showE(0);
      const sEl = $('#pad-sentence', root), score = $('#pad-score', root), pads = $$('.pad', root);
      let i = 0, ok = 0, locked = false;
      const next = () => {
        locked = false; pads.forEach(p => p.classList.remove('good', 'bad'));
        if (i >= PADS.length) { sEl.innerHTML = `<b>${ok}/${PADS.length}</b> correct`; if (ok === PADS.length) confetti(40); return; }
        sEl.textContent = PADS[i][0];
      };
      pads.forEach(p => p.addEventListener('click', () => {
        if (locked || i >= PADS.length) return; locked = true;
        const good = p.dataset.w === PADS[i][1];
        p.classList.add(good ? 'good' : 'bad');
        if (!good) pads.find(x => x.dataset.w === PADS[i][1]).classList.add('good'); else ok++;
        score.textContent = `${ok}/${PADS.length}`;
        setTimeout(() => { i++; next(); }, 1300);
      }));
      $('#pad-reset', root).addEventListener('click', () => { i = 0; ok = 0; score.textContent = `0/${PADS.length}`; next(); });
      next();
    },
    notes: `
      <p class="when">0:13–0:18 · 5 min · presentation (inductive): whenever, wherever, whoever and whatever</p>
      <ul>
        <li><b>Notice (2 min):</b> click tiles A, B, C and D one by one. Students discuss in pairs (breakout) or in the chat: what does each word refer to? Can they replace it with “at any time / in any place / any person who / anything that”? Collect ideas <b>without</b> confirming.</li>
        <li><b>Discover (1 min 30 s):</b> click <b>Show what we discovered</b>. Link with slide 4: these words also introduce a clause.</li>
        <li><b>Pads (1 min 30 s):</b> spin the wheel; the student reads the sentence aloud and presses the right pad. A wrong answer turns red and the right pad turns green; the next sentence comes automatically.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>A: time · B: place · C: person · D: thing. Pads: wherever · whenever · whoever · whatever · whenever · whoever. Typical errors: “whatever” for a person, “whoever” with a noun (<i>whoever sport</i>), confusing <i>whenever</i> with <i>when</i> (not “it doesn’t matter”).</li></ul>
      <h4>Materials</h4>
      <ul>${CREDITS_NOTE}</ul>`
  },

  /* ---------------- 6 ---------------- */
  {
    section: 'pres', start: 18, dur: 3, title: 'Listen: Fit Talk',
    body: () => `
      <h1>Fit <em>Talk</em></h1>
      <p class="lead big"><b>Mark interviews Lena, a runner.</b> Listen and read between the lines: decide if each statement is <b>probably true</b>, <b>probably false</b>, or if <b>we can’t tell</b>.</p>
      ${player('BG')}
      <div class="row"><span class="scoreboard">Card <b id="fc-n">1/3</b></span><button class="btn ghost" id="fc-reset">${ic('arrow-counter-clockwise')} Restart</button></div>
      <div class="fc-stage" id="fc-stage"></div>
      ${reveal('Show the script', `<div class="card tint"><p>${CLIPS.BG.lines.map(l => `<b>${l.s}:</b> ${l.t.replace(MARK_RE, '<span class="mk mk-key">$2</span>')}`).join('<br>')}</p></div>`, 'btn ghost')}`,
    mount: root => {
      const stage = $('#fc-stage', root), nEl = $('#fc-n', root);
      let i = 0, ok = 0;
      const show = () => {
        nEl.textContent = `${Math.min(i + 1, FC.length)}/${FC.length}`;
        if (i >= FC.length) {
          stage.innerHTML = `<div class="card fc-end"><h2>${ok}/${FC.length} correct</h2><p class="muted">Now read the script and find the expressions from today.</p></div>`;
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
      <p class="when">0:18–0:21 · 3 min · listening for inference: a short radio interview (about 35 seconds)</p>
      <ul>
        <li><b>First listening:</b> gist. Ask: “What happened to Lena? Why is she different now?”</li>
        <li><b>Second listening:</b> students decide if each flying card is <i>probably true</i> (A), <i>probably false</i> (B) or <i>we can’t tell</i> (C), and say which words helped them. These are <b>inference</b> questions. After the answer the card flies away and the next one comes.</li>
        <li>Show the script and ask students to find today’s words (<i>as though, the way, whatever, like, as if, whenever, wherever, whoever</i>).</li>
        <li>The clip is short and fictional (natural neural voices, recorded as audio/BG.mp3). If it does not play, read the script aloud.</li>
      </ul>
      <h4>Script</h4>
      <ul><li><b>Mark:</b> Welcome to Fit Talk. My guest, Lena, was training for a marathon when she tore a ligament in her knee last spring.</li>
      <li><b>Lena:</b> That’s right. At first I acted as though nothing had happened. I kept training the way I always did, and whatever my physio said, I ignored it.</li>
      <li><b>Mark:</b> It sounds like that was a difficult time. How did you feel?</li>
      <li><b>Lena:</b> Frustrated. I felt as if I was letting everybody down. But now I rest whenever my body asks, and wherever I travel, I take my exercise bands. And whoever tells me to slow down is probably right!</li></ul>
      <h4>Expected responses</h4>
      <ul><li>1-B (probably false: she acted as though nothing had happened) · 2-C (we can’t tell: she doesn’t say if the knee has healed) · 3-A (probably true: she now accepts advice).</li></ul>
      <h4>Materials</h4>
      <ul><li>Audio plays from audio/BG.mp3. Use headphones or share the computer sound in the video call.</li></ul>`
  },

  /* ---------------- 7 ---------------- */
  {
    section: 'prac', start: 21, dur: 4, title: 'Controlled practice: find the mistake',
    body: () => `
      <h1>Find the <em>mistake</em></h1>
      <p class="lead big"><b>Each sentence has one wrong word or phrase.</b> Click it. If you are right, you will see the correction.</p>
      <div class="row"><span class="scoreboard">Found <b id="fm-score">0/${HUNT.length}</b></span><button class="btn ghost" id="fm-reset">${ic('arrow-counter-clockwise')} Reset</button></div>
      <div class="fm-list" id="fm-list"></div>`,
    mount: root => {
      const list = $('#fm-list', root), score = $('#fm-score', root);
      let found = 0;
      const build = () => {
        found = 0; score.textContent = `0/${HUNT.length}`;
        list.innerHTML = HUNT.map(([ch, bad], r) => `<div class="fm-row" data-r="${r}"><span class="fm-n">${r + 1}</span>${ch.map((c, k) => `<button class="fm-ch" data-k="${k}">${c}</button>`).join(' ')}<span class="fm-fix" hidden></span></div>`).join('');
        $$('.fm-row', list).forEach(row => {
          const [, bad, fix] = HUNT[+row.dataset.r];
          $$('.fm-ch', row).forEach(b => b.addEventListener('click', () => {
            if (row.dataset.done) return;
            if (+b.dataset.k === bad) {
              row.dataset.done = 1; b.classList.add('good');
              const f = $('.fm-fix', row); f.hidden = false; f.textContent = '→ ' + fix;
              score.textContent = `${++found}/${HUNT.length}`;
              if (found === HUNT.length) confetti(40);
            } else { b.classList.add('bad'); setTimeout(() => b.classList.remove('bad'), 500); }
          }));
        });
      };
      $('#fm-reset', root).addEventListener('click', build);
      build();
    },
    notes: `
      <p class="when">0:21–0:25 · 4 min · controlled practice: as if, as though, as, the way, like, whenever, wherever, whoever and whatever</p>
      <ul>
        <li><b>Think (30 s):</b> everyone reads silently. No answers yet.</li>
        <li><b>Student turns:</b> spin the wheel; the student reads a sentence, says which part is wrong and why (“<i>whatever</i> is for things; we need <i>whoever</i> for a person”), then clicks it. The correction appears.</li>
        <li>For each answer ask: “Impression or manner? Time, place, person or thing?”</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>1 as → as if / as though · 2 as if → as / the way · 3 Whoever → Whatever · 4 whatever → whenever · 5 whoever → wherever / whenever · 6 the way as → the way / as · 7 like if → as if / like · 8 Whatever → Whoever.</li></ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 8 ---------------- */
  {
    section: 'prac', start: 25, dur: 4, title: 'Semi-controlled practice: roll the words',
    body: () => `
      <h1>Roll the <em>words</em></h1>
      <p class="lead big"><b>Click Roll.</b> Say one true or realistic sentence about the topic using the word on the dice. Need help? Click <b>Hint</b>.</p>
      <div class="dice-row">
        <div class="die" id="die-w">?</div>
        <div class="die d2" id="die-t">?</div>
      </div>
      <p class="dice-hint" id="dice-hint" hidden></p>
      <div class="row" style="justify-content:center"><button class="btn" id="dice-roll">${ic('dice-five')} Roll</button><button class="btn ghost" id="dice-hint-btn">${ic('lightbulb')} Hint</button></div>
      <div class="card tint"><h4>${ic('chat-circle-dots')} Now about you</h4><p class="small">Make it personal: <i>Whenever I feel tired, I…</i> · <i>I sometimes behave as if…</i> · <i>Wherever I go, I…</i></p></div>
      ${picker('dice', { label: 'Who answers?' })}`,
    mount: root => {
      const w = $('#die-w', root), t = $('#die-t', root), hint = $('#dice-hint', root);
      let cur = null;
      $('#dice-roll', root).addEventListener('click', () => {
        const a = DICE_W[Math.floor(Math.random() * DICE_W.length)], b = DICE_T[Math.floor(Math.random() * DICE_T.length)];
        cur = a; hint.hidden = true;
        [w, t].forEach(d => { d.classList.remove('roll'); void d.offsetWidth; d.classList.add('roll'); });
        w.textContent = a[0]; t.textContent = b;
      });
      $('#dice-hint-btn', root).addEventListener('click', () => { if (cur) { hint.hidden = false; hint.textContent = cur[1]; } });
    },
    notes: `
      <p class="when">0:25–0:29 · 4 min · semi-controlled practice: free sentences with today’s words</p>
      <ul>
        <li>Spin the wheel to choose the student, then click <b>Roll</b>. The student says one sentence using the word and the topic (for example <i>whenever</i> + <i>sleep</i>: “Whenever I sleep badly, I feel run down.”).</li>
        <li>If they need help, click <b>Hint</b> for a sentence frame. Ask the class: “Is it correct? Could we use another word?”</li>
        <li>Finish with “Now about you”: two or three students say a personal sentence.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Any correct, meaningful sentence. Typical errors: “as if” with a noun (<i>as if a doctor</i> needs a clause), “whatever” for a person, “like” before a clause in formal writing, no comma after an opening <i>whenever / wherever / whatever</i> clause.</li></ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 9 ---------------- */
  {
    section: 'prod', start: 29, dur: 8, title: 'Production: agree or disagree?',
    body: () => `
      <h1>Agree <em>or disagree?</em></h1>
      <p class="lead big"><b>One student at a time.</b> 1) Show a statement and choose where you stand. 2) Prepare your ideas. 3) Speak: <b>give your opinion</b>, describe how people feel or behave, and <b>say how it affects health</b>. Use today’s words.</p>
      <div class="pf-stage">
        <div class="pf-left">
          <div class="pf-photo" id="pf-photo"><span class="pf-q">?</span></div>
          <div class="row" style="justify-content:center;margin-top:14px">
            <button class="btn" id="pf-show">${ic('image')} Show a statement</button>
            <button class="btn line" id="pf-names">${ic('users-three')} Wheel of names</button>
          </div>
          <p class="small muted" style="text-align:center;margin-top:6px" id="pf-left">0/${STATEMENTS.length} statements shown</p>
        </div>
        <div class="pf-right" style="display:grid;gap:14px">
          <div class="card pf-info" id="pf-info"><h3 class="pf-name">Your statement</h3><p class="small muted">Click <b>Show a statement</b> to see a photo and three prompts.</p></div>
          ${timerDemo(60, '1 · Prepare your ideas (1 min)', 'Make notes: your position, feelings or behavior, effect on health')}
          ${timerDemo(90, '2 · Speak (1 min 30 s)', 'Use at least one of as if / as though / the way / like and one of whenever / wherever / whoever / whatever')}
        </div>
      </div>
      <div class="card"><h4>${ic('chat-circle-dots')} Useful language</h4><p class="small">
        <b>Position:</b> I strongly agree / disagree because… · I’m partly convinced… · It depends on…<br>
        <b>Feelings and behavior:</b> He acts as if… · She looks as though… · It seems like… · People behave the way… · burnt out / wound up / sluggish<br>
        <b>Open choices:</b> Whenever I… · Wherever you are… · Whoever… · Whatever you choose…<br>
        <b>Effect on health:</b> It is bad / good for your… · It leads to… · Cutting back on… / taking up… makes a difference</p></div>`,
    mount: root => {
      const box = $('#pf-photo', root), info = $('#pf-info', root), btn = $('#pf-show', root), left = $('#pf-left', root);
      let deck = [], shown = 0;
      const shuffle = a => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(x => x[1]);
      const reset = () => { deck = shuffle(STATEMENTS.map((_, i) => i)); shown = 0; box.innerHTML = '<span class="pf-q">?</span>'; left.textContent = `0/${STATEMENTS.length} statements shown`; };
      btn.addEventListener('click', () => {
        if (!deck.length) reset();
        const s = STATEMENTS[deck.pop()]; shown++;
        box.innerHTML = img(s.k, s.t);
        info.innerHTML = `<h3 class="pf-name">“${s.t}”</h3>
          <div class="stance" id="stance">${['Strongly disagree', 'Disagree', 'It depends', 'Agree', 'Strongly agree'].map((x, i) => `<button class="st st${i}">${x}</button>`).join('')}</div>
          <ol class="pf-src">${s.prompts.map(x => `<li>${x}</li>`).join('')}</ol><p class="pf-credit">Photo: ${credit(s.k)} · Wikimedia Commons</p>`;
        $$('.st', info).forEach(b => b.addEventListener('click', () => { $$('.st', info).forEach(x => x.classList.remove('on')); b.classList.add('on'); }));
        left.textContent = `${shown}/${STATEMENTS.length} statements shown`;
        confetti(15);
      });
      $('#pf-names', root).addEventListener('click', () => { if (typeof Wheel !== 'undefined') Wheel.open(); });
      reset();
    },
    notes: `
      <p class="when">0:29–0:37 · 8 min · production: agree or disagree (individual speaking)</p>
      <ul>
        <li><b>Model (1 min):</b> click <b>Show a statement</b> yourself, choose a stance, start the 1-minute timer and think aloud: “I agree that sleep matters most. After a bad night, people look as if they are sleepwalking. Whenever I sleep badly, I feel run down. Whatever you eat, you can’t replace sleep…”. Then speak for 30 seconds.</li>
        <li><b>Turns (6 min):</b> click <b>Wheel of names</b> to choose the student, then <b>Show a statement</b>. The student clicks their stance. <b>Step 1:</b> start the <b>1-minute preparation timer</b>. <b>Step 2:</b> start the <b>90-second speaking timer</b>: the student gives and defends an opinion, describes how people feel or behave and says how it affects health, using one word from each grammar group. Aim for 3–4 students.</li>
        <li><b>Feedback (1 min):</b> correct only the key structures (a clause after <i>as if / the way</i>, <i>whoever</i> for people, <i>whatever</i> for things). Give each student one positive comment. Ask another student to say if they agree.</li>
        <li><b>Short on time:</b> everyone prepares at the same time and two students speak; the rest click a stance in the chat and write one sentence with <i>whenever</i> (waterfall <kbd>W</kbd>).</li>
        <li>The statements are opinions, not facts: the student may add personal knowledge and opinions.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>“I partly agree. After a long day at a desk, people look as if they have no energy. Whenever I sit for hours, my back hurts. Wherever you work, you can stand up and stretch. Whatever the company says, I think it is also the worker’s responsibility.”</li></ul>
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
            <li><label><input type="checkbox" data-hw="a"><span><b>Practice online:</b> <a href="https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2-grammar/using-as-like" target="_blank" rel="noopener">British Council: Using ‘as’ and ‘like’</a>. Read the explanation and do the exercises.</span></label></li>
            <li><label><input type="checkbox" data-hw="b"><span><b>Practice online:</b> <a href="https://7esl.com/practice/grammar/whatever-whichever-whenever-wherever-however-whoever-test/" target="_blank" rel="noopener">7ESL: Whatever, whenever, wherever, whoever quiz</a>. Then write 6 sentences about your lifestyle and health using today’s words.</span></label></li>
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
        <h4 style="justify-content:center;font-size:clamp(24px,3vw,36px);font-weight:900">Keep moving, sleep well and see you at SMART ONLINE! 🏃🧘💪</h4>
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
