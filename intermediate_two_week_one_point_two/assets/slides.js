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

/* Family background: a faint pattern of houses, hearts, speech bubbles and trees. */
const FAM_TILE = `<svg xmlns="http://www.w3.org/2000/svg" width="440" height="340" viewBox="0 0 440 340" fill="none" stroke-linecap="round" stroke-linejoin="round">
<g stroke="#023047" stroke-width="3" opacity=".09"><path d="M30 100 l30 -26 30 26 v34 h-60z M52 134 v-18 h16 v18"/><path d="M270 292 l26 -22 26 22 v30 h-52z M288 322 v-16 h16 v16"/></g>
<g stroke="#FB8500" stroke-width="3" opacity=".16"><path d="M200 70 c-14 -18 -38 2 -18 22 l18 18 l18 -18 c20 -20 -4 -40 -18 -22z"/><path d="M380 210 c-9 -11 -23 1 -11 13 l11 11 l11 -11 c12 -12 -2 -24 -11 -13z"/><path d="M90 280 c-9 -11 -23 1 -11 13 l11 11 l11 -11 c12 -12 -2 -24 -11 -13z"/></g>
<g stroke="#219EBC" stroke-width="3" opacity=".15"><path d="M300 40 h70 a10 10 0 0 1 10 10 v30 a10 10 0 0 1 -10 10 h-40 l-16 14 v-14 h-14 a10 10 0 0 1 -10 -10 v-30 a10 10 0 0 1 10 -10z"/><path d="M60 190 h56 a8 8 0 0 1 8 8 v24 a8 8 0 0 1 -8 8 h-30 l-12 11 v-11 h-14 a8 8 0 0 1 -8 -8 v-24 a8 8 0 0 1 8 -8z"/></g>
<g stroke="#023047" stroke-width="3" opacity=".08"><circle cx="170" cy="215" r="20"/><path d="M170 235 v28 M170 245 l-14 -10 M170 245 l14 -10"/><circle cx="395" cy="120" r="14"/><path d="M395 134 v22 M395 142 l-10 -8 M395 142 l10 -8"/></g>
<g stroke="#FFB703" stroke-width="3" opacity=".26"><path d="M140 40 l5 11 12 1 -9 8 3 12 -11 -6 -11 6 3 -12 -9 -8 12 -1z"/><path d="M410 300 l4 9 10 1 -7 7 2 10 -9 -5 -9 5 2 -10 -7 -7 10 -1z"/></g>
</svg>`;
const KNOT = `<svg xmlns="http://www.w3.org/2000/svg" width="360" height="40" viewBox="0 0 360 40" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M4 22 H150 M210 22 H356" stroke="#8ECAE6" stroke-width="3.5"/><path d="M180 33 c-16 -10 -22 -20 -12 -26 c6 -3 11 0 12 5 c1 -5 6 -8 12 -5 c10 6 4 16 -12 26z" fill="#FB8500" stroke="none"/></svg>`;

(() => {
  const L = 'body.smart[data-lesson="intermediate_two_week_one_point_two"]';
  const dark = { warm: '#176F86', pres: '#011F30', prac: '#B35C00', prod: '#8A5A00' };
  const css = `${L} { background-color: #FFFFFF; background-image: url("data:image/svg+xml,${encodeURIComponent(FAM_TILE)}"); background-size: 440px 340px; }
${L} h1::after { content: ''; display: block; height: 30px; width: min(340px, 70%); margin: 8px auto 0; background: url("data:image/svg+xml,${encodeURIComponent(KNOT)}") center / contain no-repeat; }
${L} .so-hero h1::after { display: none; }
` + Object.entries(dark).map(([k, v]) => `${L}[data-section="${k}"] { --accent-dark: ${v}; }`).join('\n') + `
${['prac', 'prod'].map(s => `${L}[data-section="${s}"] .btn:not(.ghost):not(.line), ${L}[data-section="${s}"] .tool:not(.ghost), ${L}[data-section="${s}"] .nav-btn.primary,
${L}[data-section="${s}"] .kicker-chip, ${L}[data-section="${s}"] .notes-body .when, ${L}[data-section="${s}"] .prow.top .num,
${L}[data-section="${s}"] .steps li.done::before, ${L}[data-section="${s}"] .mcard.sel .tagnum, ${L}[data-section="${s}"] .progress button.current > span,
${L}[data-section="${s}"] .tile-head .tile-n, ${L}[data-section="${s}"] .scoreboard b { color: var(--ink); text-shadow: none; }`).join('\n')}
${L} .scoreboard b { color: #fff; }
${L} .banner { width: 100%; height: 170px; border-radius: 18px; overflow: hidden; border: 3px solid #fff; box-shadow: 0 6px 0 #8ECAE6; max-width: 760px; margin: 4px auto 16px; }
${L} .banner img { width: 100%; height: 100%; object-fit: cover; object-position: center 30%; display: block; }
${L} .hero-strip { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 10px; margin-top: 16px; }
${L} .hero-strip img { width: 100%; aspect-ratio: 4 / 3; object-fit: cover; border-radius: 14px; border: 3px solid rgba(255,255,255,.85); display: block; }
${L} .ph-masonry { columns: 3 260px; column-gap: 14px; }
${L} .ph-card { break-inside: avoid; margin: 0 0 14px; border-radius: 18px; overflow: hidden; background: #fff; border: 2px solid var(--line-strong); box-shadow: 0 4px 0 var(--line-strong); }
${L} .ph-card img { display: block; width: 100%; height: auto; }
${L} .ph-body { padding: 8px 12px 10px; display: grid; gap: 6px; }
${L} .ph-body p { margin: 0; font-size: 15px; }
${L} .ph-tag { display: inline-block; justify-self: start; background: #023047; color: #fff; border-radius: 6px; padding: 1px 9px; font-weight: 800; font-size: 12.5px; letter-spacing: .03em; }
${L} .strip { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; }
${L} .strip figure { margin: 0; border-radius: 14px; overflow: hidden; background: #fff; border: 2px solid var(--line-strong); box-shadow: 0 4px 0 var(--line-strong); }
${L} .strip img { width: 100%; aspect-ratio: 4 / 3; object-fit: cover; display: block; }
${L} .strip .emo { width: 100%; aspect-ratio: 4 / 3; display: grid; place-items: center; font-size: 64px; background: #FFF1CC; }
${L} .strip figcaption { padding: 6px 10px 9px; font-weight: 800; font-size: 15px; color: #023047; line-height: 1.25; }
${L} .strip figcaption small { display: block; font-weight: 600; color: var(--muted); font-size: 12.5px; margin-top: 2px; }
${L} .tr-key { display: flex; flex-wrap: wrap; gap: 10px; justify-content: center; margin: 4px 0 10px; font-weight: 800; font-size: 14px; }
${L} .tr-key span { padding: 2px 12px; border-radius: 999px; border: 2px solid; }
${L} .tr-key .blood, ${L} .tr-node.blood { border-color: #219EBC; }
${L} .tr-key .step, ${L} .tr-node.step { border-color: #FB8500; }
${L} .tr-key .law, ${L} .tr-node.law { border-color: #023047; }
${L} .tr-tier { display: flex; flex-wrap: wrap; gap: 8px; justify-content: center; align-items: center; padding: 8px 0; position: relative; }
${L} .tr-tier + .tr-tier::before { content: ''; position: absolute; top: -4px; left: 50%; height: 10px; border-left: 3px solid #8ECAE6; }
${L} .tr-gen { flex-basis: 100%; text-align: center; font-size: 12.5px; letter-spacing: .08em; text-transform: uppercase; color: var(--muted); font-weight: 800; }
${L} .tr-node { border: 3px solid; border-radius: 14px; background: #fff; color: var(--ink); font: inherit; font-weight: 800; padding: 7px 14px; cursor: pointer; box-shadow: 0 3px 0 var(--line-strong); }
${L} .tr-node:hover { transform: translateY(-2px); }
${L} .tr-node.on { background: #023047; color: #fff; }
${L} .term-def { background: #FFF1CC; border: 2px solid #FB8500; border-radius: 14px; padding: 12px 16px; font-size: 17px; min-height: 28px; margin: 8px 0; }
${L} .mv-chips { display: flex; flex-wrap: wrap; gap: 8px; margin: 6px 0 10px; }
${L} .mv-chip { border: 2px solid #8ECAE6; background: #DCEFF8; color: var(--ink); border-radius: 999px; padding: 6px 16px; font: inherit; font-weight: 800; cursor: pointer; }
${L} .mv-chip:hover { transform: translateY(-2px); }
${L} .mv-chip.on { background: #023047; color: #fff; border-color: #023047; }
${L} .rule-card { border-left: 8px solid #023047; }
${L} .rule-card.r2 { border-left-color: #219EBC; }
${L} .rule-card.r3 { border-left-color: #FB8500; }
${L} .rule-card.r4 { border-left-color: #FFB703; }
${L} .formula { display: inline-block; background: #023047; color: #fff; padding: 3px 14px; border-radius: 8px; font-weight: 800; margin: 2px 0 6px; }
${L} .r2 .formula { background: #219EBC; }
${L} .r3 .formula { background: #FB8500; color: var(--ink); }
${L} .r4 .formula { background: #FFB703; color: var(--ink); }
${L} .ex { margin: 4px 0; font-size: 16.5px; }
${L} .ex b { color: #023047; }
${L} b.sn { display: inline-block; min-width: 28px; color: #fff; background: #023047; border-radius: 6px; padding: 0 6px; margin-right: 6px; font-size: 13px; text-align: center; }
${L} .gt-tabs { display: flex; gap: 10px; margin: 6px 0 0; }
${L} .gt-tab { font: inherit; font-weight: 800; font-size: 18px; padding: 10px 22px; border-radius: 14px 14px 0 0; border: 2px solid #CFE5F0; border-bottom: 0; background: #F1F9FD; color: var(--muted); cursor: pointer; display: inline-flex; align-items: center; gap: 8px; }
${L} .gt-tab.on { background: #023047; border-color: #023047; color: #fff; }
${L} .gt-tab.t2.on { background: #219EBC; border-color: #219EBC; }
${L} .gt-tab.t3.on { background: #FB8500; border-color: #FB8500; color: #2B1600; }
${L} .gt-panel { border: 3px solid #023047; border-radius: 0 16px 16px 16px; background: #fff; padding: 14px 22px; display: grid; gap: 8px; margin-bottom: 14px; }
${L} .gt-panel.g1 { border-color: #219EBC; } ${L} .gt-panel.g2 { border-color: #FB8500; }
${L} .gt-s { margin: 0; font-size: 24px; font-weight: 600; animation: gtin .4s both; }
${L} .gt-s b { background: #FFE08A; padding: 1px 8px; border-radius: 8px; color: #012233; }
@keyframes gtin { from { opacity: 0; transform: translateX(-18px); } to { opacity: 1; transform: none; } }
${L} .pt-grid3 { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; }
${L} .pt-grid2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }
${L} .so-chips { display: flex; flex-wrap: wrap; gap: 10px; margin: 8px 0 12px; }
${L} .so-chip { border: 2px solid #219EBC; background: #DCEFF8; color: var(--ink); border-radius: 14px; padding: 8px 16px; font: inherit; font-weight: 700; cursor: pointer; box-shadow: 0 3px 0 #176F86; text-align: left; }
${L} .so-chip.sel { background: #023047; color: #fff; border-color: #023047; transform: translateY(-2px); }
${L} .so-chip:disabled { opacity: .3; cursor: default; box-shadow: none; }
${L} .so-zones { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
${L} .so-zone { border: 3px dashed #FB8500; border-radius: 16px; background: #fff; padding: 12px; min-height: 140px; display: grid; gap: 6px; align-content: start; text-align: left; font: inherit; cursor: pointer; }
${L} .so-zone b { color: #023047; font-size: 17px; }
${L} .so-zone small { color: var(--muted); font-size: 12.5px; }
${L} .so-zone .got { display: grid; gap: 6px; }
${L} .so-zone .got span { background: #023047; color: #fff; border-radius: 10px; padding: 4px 10px; font-weight: 700; font-size: 14px; }
${L} .so-zone.shake { animation: soshake .3s; border-color: #FFB703; background: #FFF1CC; }
@keyframes soshake { 25% { transform: translateX(-5px); } 75% { transform: translateX(5px); } }
${L} .sp-list { display: grid; gap: 8px; margin: 8px 0; }
${L} .sp-item { text-align: left; border: 3px solid #8ECAE6; background: #E3F3FA; color: #023047; border-radius: 14px; padding: 10px 16px; font: inherit; font-weight: 700; font-size: 17px; cursor: pointer; display: grid; gap: 2px; transition: transform .15s; }
${L} .sp-item:hover { transform: translateX(4px); border-color: #219EBC; }
${L} .sp-item.sel { background: #FFB703; border-color: #023047; color: #023047; }
${L} .sp-item.good { background: #219EBC; border-color: #023047; color: #fff; }
${L} .sp-item.bad { background: #FB8500; border-color: #023047; color: #2B1600; }
${L} .sp-item.miss { background: #FFF1CC; border-color: #FB8500; border-style: dashed; color: #023047; }
${L} .sp-item.good small { color: #E3F3FA; } ${L} .sp-item.bad small, ${L} .sp-item.miss small { color: #023047; }
${L} .sp-item small { font-weight: 700; color: var(--muted); font-size: 14px; }
${L} .sb-list { display: grid; gap: 12px; }
${L} .sb-row { display: grid; grid-template-columns: 38px 1fr 48px; gap: 12px; align-items: center; padding: 12px 14px; transition: border-color .2s, background .2s; }
${L} .sb-num { width: 34px; height: 34px; border-radius: 10px; background: #DCEFF8; display: grid; place-items: center; font-weight: 800; color: #023047; }
${L} .sb-line { min-height: 36px; border-bottom: 3px solid var(--line-strong); font-size: 19px; font-weight: 700; padding: 4px 2px; margin-bottom: 8px; }
${L} .sb-tiles { display: flex; flex-wrap: wrap; gap: 8px; }
${L} .sb-tile { border: 2px solid var(--line-strong); background: #DCEFF8; color: var(--ink); border-radius: 10px; padding: 6px 14px; font: inherit; font-weight: 800; font-size: 16px; cursor: pointer; box-shadow: 0 3px 0 #8ECAE6; }
${L} .sb-tile:disabled { opacity: .25; cursor: default; box-shadow: none; }
${L} .sb-row.ok { background: #D8F0D8; border-color: #2E7D32; }
${L} .sb-row.ok .sb-line { border-bottom-color: #2E7D32; }
${L} .sb-row.bad { background: #FFE3C2; border-color: #FB8500; }
${L} .pf-stage { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 6fr); gap: 22px; align-items: start; }
${L} .pf-photo { position: relative; border-radius: 20px; overflow: hidden; background: #FFF1CC; border: 4px solid #fff; box-shadow: 0 8px 0 #8ECAE6; aspect-ratio: 4 / 3; display: grid; place-items: center; width: 100%; max-width: 500px; margin: 0 auto; }
${L} .pf-photo img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
${L} .pf-q { font-family: var(--title-font); font-weight: 700; font-size: 96px; color: #FB8500; }
${L} .pf-emoji { font-size: 90px; }
${L} .pf-info { background: #FFF1CC; border-color: #FFB703; display: grid; gap: 6px; }
${L} .pf-name { margin: 0; font-size: clamp(22px, 2.4vw, 30px); color: #023047; }
${L} .pf-credit { font-size: 12px; color: var(--muted); margin: 0; }
${L} .pf-src li { margin: 5px 0; }
${L} .fb-card { border: 3px dashed #023047; background: #DCEFF8; text-align: center; display: grid; gap: 10px; justify-items: center; }
${L} .dc .card { display: grid; gap: 6px; align-content: start; justify-items: start; }
${L} .pt-grid3.dc3 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
${L} .pt-grid3.dc3 .card:nth-child(3) { grid-column: 1 / -1; width: calc(50% - 7px); justify-self: center; }
${L} .dc-tag { font-family: var(--title-font); font-size: 22px; font-weight: 700; color: #023047; }
${L} .dc-m { margin: 0; font-size: 16px; }
${L} .flip-row { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; margin: 6px 0 10px; }
${L} .flip-row.f3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
${L} .flip { perspective: 800px; border: 0; background: none; padding: 0; cursor: pointer; font: inherit; }
${L} .flip-in { position: relative; display: block; aspect-ratio: 4 / 3; transition: transform .55s; transform-style: preserve-3d; }
${L} .flip.on .flip-in { transform: rotateY(180deg); }
${L} .flip-f, ${L} .flip-b { position: absolute; inset: 0; backface-visibility: hidden; border-radius: 16px; overflow: hidden; border: 3px solid #023047; box-shadow: 0 5px 0 #011F30; }
${L} .flip-f img { width: 100%; height: 100%; object-fit: cover; display: block; }
${L} .flip-f i { position: absolute; left: 0; right: 0; bottom: 0; background: rgba(2,48,71,.9); color: #fff; font-style: normal; font-weight: 800; padding: 6px; text-align: center; font-size: 18px; }
${L} .flip-b { transform: rotateY(180deg); background: #FFF1CC; display: grid; place-content: center; gap: 8px; padding: 14px; text-align: center; }
${L} .flip-b b { font-size: 19px; color: #023047; line-height: 1.25; }
${L} .flip-b small { font-size: 15px; font-weight: 700; color: #B35C00; font-style: italic; }
${L} .wm-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; margin: 6px 0 10px; }
${L} .wm-col { border: 3px solid #023047; border-radius: 18px; background: #fff; overflow: hidden; box-shadow: 0 5px 0 #8ECAE6; }
${L} .wm-col.w1 { border-color: #219EBC; } ${L} .wm-col.w2 { border-color: #FB8500; }
${L} .wm-head { position: relative; aspect-ratio: 16 / 7; }
${L} .wm-head img { width: 100%; height: 100%; object-fit: cover; display: block; }
${L} .wm-head b { position: absolute; left: 0; right: 0; bottom: 0; background: rgba(2,48,71,.88); color: #fff; padding: 6px 12px; font-size: 17px; }
${L} .wm-col .mv-chips { padding: 8px 10px; }
${L} .wm-def { margin: 0 10px 10px; min-height: 64px; font-size: 16px; padding: 8px 12px; }
${L} .pc-col { display: grid; gap: 12px; margin: 6px 0 10px; }
${L} .pc { display: grid; grid-template-columns: 180px 1fr; gap: 14px; background: #FFF9E8; border: 3px solid #FFB703; border-radius: 14px; padding: 10px; box-shadow: 0 4px 0 #8A5A00; max-width: 860px; width: 100%; }
${L} .pc.r { justify-self: end; grid-template-columns: 1fr 180px; }
${L} .pc.r .pc-photo { order: 2; }
${L} .pc-photo img { width: 100%; height: 100%; min-height: 110px; object-fit: cover; border-radius: 10px; display: block; }
${L} .pc-text b { color: #B35C00; font-family: var(--title-font); font-size: 20px; }
${L} .pc-text p { margin: 4px 0 0; font-size: 19px; }
${L} .pc[hidden] { display: none; }
${L} .pc.in { animation: bubin .4s ease-out; }
@keyframes bubin { from { transform: scale(.85) translateY(14px); opacity: 0; } to { transform: none; opacity: 1; } }
${L} .ev-tiles { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; margin: 8px 0 12px; }
${L} .ev-tile { border: 3px solid #fff; border-radius: 18px; color: #fff; font: inherit; cursor: pointer; display: grid; justify-items: center; padding: 10px 6px; box-shadow: 0 5px 0 rgba(0,0,0,.25); opacity: .72; }
${L} .ev-tile b { font-family: var(--title-font); font-size: 40px; line-height: 1; }
${L} .ev-tile span { font-weight: 800; font-size: 13px; letter-spacing: .06em; text-transform: uppercase; }
${L} .ev-tile.on { opacity: 1; transform: translateY(-4px); }
${L} .ev-tile.e0 { background: #023047; } ${L} .ev-tile.e1 { background: #219EBC; } ${L} .ev-tile.e2 { background: #FB8500; color: #2B1600; }
${L} .ev-panel { border: 3px solid #023047; border-radius: 16px; background: #fff; padding: 14px 22px; display: grid; gap: 8px; margin-bottom: 14px; }
${L} .ev-panel.e1 { border-color: #219EBC; } ${L} .ev-panel.e2 { border-color: #FB8500; }
${L} .case { display: flex; gap: 16px; align-items: center; background: #FFF1CC; border: 3px solid #FB8500; border-radius: 16px; padding: 12px 18px; margin: 6px 0 12px; }
${L} .case-emoji { font-size: 44px; white-space: nowrap; flex-shrink: 0; }
${L} .case p { margin: 4px 0 0; font-size: 19px; }
${L} .letter { display: grid; grid-template-columns: 220px 1fr; gap: 16px; background: #FFF9E8; border: 3px solid #FFB703; border-radius: 14px; padding: 12px; box-shadow: 0 4px 0 #8A5A00; margin: 6px 0 14px; }
${L} .letter-photo img { width: 100%; height: 100%; min-height: 130px; object-fit: cover; border-radius: 10px; display: block; }
${L} .letter-text b { font-family: var(--title-font); color: #B35C00; font-size: 20px; }
${L} .letter-text p { margin: 4px 0 0; font-size: 19px; }
${L} .sc-ref { display: grid; gap: 6px; max-width: 420px; margin: 10px auto; }
${L} .sc-top, ${L} .sc-bot { text-align: center; font-weight: 900; letter-spacing: .1em; color: #023047; }
${L} .sc-row { display: flex; justify-content: space-between; align-items: center; padding: 6px 14px; border-radius: 10px; background: linear-gradient(90deg, #023047, #219EBC); color: #fff; }
${L} .sc-row:nth-of-type(3) { background: #219EBC; } ${L} .sc-row:nth-of-type(4) { background: #FB8500; color: #2B1600; } ${L} .sc-row:nth-of-type(5) { background: #FFB703; color: #2B1600; } ${L} .sc-row:nth-of-type(6) { background: #FFE08A; color: #2B1600; }
${L} .sc-row small { font-weight: 700; opacity: .85; }
${L} .sc-arrow { display: flex; align-items: center; gap: 10px; font-weight: 900; font-size: 13px; letter-spacing: .1em; color: #023047; margin: 4px 0; }
${L} .sc-arrow i { flex: 1; height: 6px; border-radius: 3px; background: linear-gradient(90deg, #023047, #FFB703); }
${L} .so-zones.five { grid-template-columns: repeat(5, minmax(0, 1fr)); }
${L} .so-zones.five .so-zone { min-height: 110px; }
${L} .dr-list, ${L} .mt-list { display: grid; gap: 10px; margin: 8px 0; }
${L} .dr-row { background: #fff; border: 2px solid var(--line-strong); border-radius: 14px; padding: 10px 14px; display: grid; gap: 8px; }
${L} .dr-s { margin: 0; font-weight: 700; font-size: 17px; }
${L} .dr-opts { display: flex; flex-wrap: wrap; gap: 8px; }
${L} .dr-opt { border: 3px solid #8ECAE6; background: #E3F3FA; color: #023047; border-radius: 12px; padding: 8px 16px; font: inherit; font-weight: 700; cursor: pointer; }
${L} .dr-opt:hover { border-color: #219EBC; }
${L} .dr-opt.good { background: #219EBC; border-color: #023047; color: #fff; }
${L} .dr-opt.bad { background: #FB8500; border-color: #023047; color: #2B1600; }
${L} .cg-list { display: grid; gap: 10px; margin: 8px 0; }
${L} .cg-s { margin: 0; font-size: 19px; font-weight: 600; display: flex; flex-wrap: wrap; align-items: center; gap: 6px; background: #fff; border: 2px solid var(--line-strong); border-radius: 14px; padding: 8px 12px; }
${L} .cg-n { display: inline-grid; place-items: center; width: 28px; height: 28px; border-radius: 50%; background: #023047; color: #fff; font-weight: 800; margin-right: 4px; }
${L} .cg { font: inherit; font-weight: 800; font-size: 18px; border: 3px dashed #023047; background: #FFF1CC; color: #023047; border-radius: 10px; padding: 3px 12px; cursor: pointer; }
${L} .cg.good { background: #219EBC; border: 3px solid #023047; color: #fff; }
${L} .cg.bad { background: #FB8500; border: 3px solid #023047; color: #2B1600; }
${L} .cg-fix { font-weight: 800; color: #023047; margin-left: 4px; }
${L} .dice-row { display: flex; gap: 22px; justify-content: center; margin: 14px 0; flex-wrap: wrap; }
${L} .die { min-width: 240px; padding: 26px 24px; text-align: center; font-family: var(--title-font); font-weight: 700; font-size: 36px; color: #fff; background: #023047; border-radius: 26px; box-shadow: 0 8px 0 #011F30; }
${L} .die.d2 { background: #FFB703; color: #2B1600; box-shadow: 0 8px 0 #8A5A00; }
${L} .die.roll { animation: dieroll .5s ease-out; }
@keyframes dieroll { from { transform: rotate(-200deg) scale(.5); opacity: .2; } to { transform: none; opacity: 1; } }
${L} .dice-hint { text-align: center; background: #FFF1CC; border: 2px solid #FB8500; border-radius: 12px; padding: 10px; font-weight: 700; margin: 0 0 10px; color: #012233; }
${L} .pf-clue { background: #fff; border: 2px dashed #FB8500; border-radius: 12px; padding: 8px 12px; font-weight: 800; margin: 4px 0; }
${L} .fc-stage { position: relative; min-height: 250px; margin: 10px 0; overflow: hidden; padding: 6px; }
${L} .fc-card { background: #fff; border: 3px solid #023047; border-radius: 20px; padding: 18px 22px; box-shadow: 0 6px 0 #011F30; display: grid; gap: 10px; animation: fc-in .45s ease-out; }
${L} .fc-card.out { animation: fc-out .6s ease-in forwards; }
${L} .fc-q { margin: 0; font-size: clamp(20px, 2.2vw, 28px); font-weight: 800; color: #023047; }
${L} .fc-opt { border: 2px solid #219EBC; background: #DCEFF8; color: var(--ink); border-radius: 14px; padding: 10px 16px; font: inherit; font-weight: 700; text-align: left; cursor: pointer; }
${L} .fc-opt b { display: inline-grid; place-items: center; width: 28px; height: 28px; border-radius: 50%; background: #023047; color: #fff; margin-right: 10px; }
${L} .fc-opt.good { background: #219EBC; border-color: #023047; color: #fff; }
${L} .fc-opt.bad { background: #FB8500; border-color: #023047; color: #2B1600; }
${L} .fc-card.done .fc-opt { pointer-events: none; }
${L} .fc-why { margin: 0; font-weight: 600; color: var(--muted); min-height: 1.4em; }
${L} .fc-end { text-align: center; display: grid; gap: 8px; justify-items: center; animation: fc-in .45s ease-out; }
@keyframes fc-in { from { transform: translateY(40px) scale(.9); opacity: 0; } to { transform: none; opacity: 1; } }
@keyframes fc-out { to { transform: translate(120%, -60%) rotate(18deg); opacity: 0; } }
@media (max-width: 1000px) { ${L} .flip-row, ${L} .flip-row.f3, ${L} .wm-grid, ${L} .ev-tiles { grid-template-columns: 1fr 1fr; } ${L} .so-zones.five { grid-template-columns: 1fr 1fr; } ${L} .pc, ${L} .pc.r, ${L} .letter { grid-template-columns: 1fr; } ${L} .strip, ${L} .hero-strip, ${L} .pt-grid3, ${L} .pt-grid2, ${L} .so-zones { grid-template-columns: 1fr 1fr; } ${L} .pf-stage { grid-template-columns: 1fr; } }
`;
  const st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);
})();
const EXPLAINER_LABEL = 'Student';
const EXPLAINER_ICON = 'student';

const hl = w => `<span class="mk mk-key">${w}</span>`;

const OBJECTIVES = [
  ['clock-counter-clockwise', 'Talk about past experiences using past modals and phrasal modals'],
  ['magnifying-glass', 'Discuss a situation using modals to express degrees of certainty, obligation, advice or opinion']
];

/* Link for the class feedback form. */
const FEEDBACK_URL = 'https://docs.google.com/forms/d/e/1FAIpQLScuz0ovf_TUslSzZCjXWaKK6EDWyrTCGSREfmb0o3rgUoAasA/viewform';

const shuffle = a => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(x => x[1]);

/* ============================================================
   Photos: Wikimedia Commons, free licences
   ============================================================ */
const CR = {
  grandparents: ['sylviebliss', 'CC0'], singlemom: ['Oscar del Pozo / European Commission Audiovisual Service', 'CC BY 4.0'],
  boardgame: ['Bill Branson (National Cancer Institute)', 'Public domain'], friends: ['PattayaPatrol', 'CC BY-SA 4.0'],
  extended: ['Ojedamd', 'CC BY-SA 3.0'], sisters: ['Emily Lamanna', 'CC BY-SA 4.0'],
  camper: ['CruiseAmerica', 'CC BY-SA 4.0'], grandpark: ['Shixart1985', 'CC BY 2.0'], hike: ['Altitonantis', 'CC0'],
  phone: ['epSos.de', 'CC BY 2.0'], emptytable: ['Oxfordian Kissuth', 'CC BY-SA 3.0'], flattire: ['Gerlach', 'Public domain'], birthday: ['Shixart1985', 'CC BY 2.0'],
  chess: ['Wilfredo Rodríguez', 'CC0'], boots: ['cogdogblog', 'CC BY 2.0'], messy: ['Dejan Krsmanovic', 'CC BY 2.0'], party: ['Sannidhishetty', 'CC BY-SA 4.0']
};
const credit = k => `${CR[k][0]} · ${CR[k][1]}`;
const img = (k, alt = '') => `<img src="assets/img/${k}.jpg" alt="${alt}">`;
const CREDITS_NOTE = `<li><b>Photo credits (Wikimedia Commons, free licences):</b> ${Object.keys(CR).map(k => `${k}: ${credit(k)}`).join(' · ')}. The photos are only illustrations.</li>`;

/* ============================================================
   Content data
   ============================================================ */
/* Slide 2: warm-up flip cards. */
const WARM = [
  { k: 'singlemom', cue: '🧹 Chores', q: 'What did you have to do at home when you were a child?', a: 'I had to wash the dishes every night.' },
  { k: 'boardgame', cue: '📜 Rules', q: 'Which family rule were you supposed to follow? Did you always follow it?', a: 'I was supposed to be home by nine.' },
  { k: 'sisters', cue: '👭 Siblings', q: 'Did you ever argue with a brother, sister or cousin? What should you have done?', a: 'I should have listened to her.' },
  { k: 'camper', cue: '🚐 Holidays', q: 'Think of a family trip. What went wrong?', a: 'We must have taken the wrong road!' },
  { k: 'grandparents', cue: '👵 Visits', q: 'Did you have to visit relatives when you didn’t want to? Why?', a: 'We had to visit Grandma every Sunday.' },
  { k: 'friends', cue: '🍷 Friends', q: 'Was there a time you needed to ask a friend for help?', a: 'I needed to move house, and my friends came.' }
];

/* Slide 3: vocabulary word map. */
const WORDS = [
  { k: 'singlemom', t: 'House rules', items: [['do the chores', 'do the tasks at home, like cleaning'], ['curfew', 'the time you must be home at night'], ['be grounded', 'not be allowed to go out, as a punishment'],
    ['allowance', 'money that parents give children regularly'], ['take turns', 'do something one person after another'], ['set the table', 'put plates and cutlery on the table'], ['look after', 'take care of someone']] },
  { k: 'sisters', t: 'Arguments and friendship', items: [['get along with', 'have a good relationship with'], ['fall out with', 'stop being friends after an argument'], ['make up with', 'become friends again after an argument'],
    ['let down', 'disappoint someone'], ['apologise', 'say sorry'], ['forgive', 'stop being angry with someone'], ['count on', 'trust someone to help you']] },
  { k: 'camper', t: 'Mistakes and regrets', items: [['regret', 'feel sorry about something you did or did not do'], ['make a mistake', 'do something wrong'], ['take the blame', 'accept that a problem is your fault'],
    ['miss out on', 'lose a chance to enjoy something'], ['turn out', 'end in a certain way'], ['on purpose', 'intentionally, not by accident'], ['wish', 'want a past situation to be different']] }
];

/* Slide 4: postcards, groups and two-door check. */
const POSTCARDS = [
  { k: 'grandparents', t: 'Gran was ill this weekend, so we ' + hl('had to look after') + ' her. I ' + hl('was supposed to study') + ' for my exam, but there was no time!' },
  { k: 'camper', t: 'We took the camper van to the coast. We ' + hl('didn’t have to cook') + ': we ate out every night. It was great!' },
  { k: 'friends', t: 'On Sunday my friends came over. I ' + hl('was supposed to be') + ' at Gran’s by six, but we talked until midnight.' }
];
const DOORS = [
  ['The school rule says: wear a uniform. You wore one.', ['I had to wear a uniform.', 'I didn’t have to wear a uniform.'], 0],
  ['Saturday school was not required. You stayed at home.', ['We had to go to school on Saturdays.', 'We didn’t have to go to school on Saturdays.'], 1],
  ['Mum expected you home by nine, but you arrived at eleven.', ['I was supposed to be home by nine.', 'I didn’t have to be home by nine.'], 0],
  ['Dad lost his job, so there was no other option: they sold the house.', ['My parents were supposed to sell the house.', 'My parents had to sell the house.'], 1],
  ['You were free to stay or to leave, and you stayed.', ['I didn’t have to stay.', 'I was supposed to stay.'], 0]
];

/* Slide 5: scale. */
const RUNGS = [['s', 'be supposed to', 'an expectation'], ['h', 'had to', 'no choice'], ['sh', 'should have', 'a good idea'], ['n', 'needed to', 'seemed necessary'], ['d', 'didn’t have to', 'complete choice']];
const SCALE = [
  ['We were supposed to arrive at six.', 's'], ['He had to pay a fine.', 'h'], ['You should have called me.', 'sh'],
  ['She thought she needed to lose weight.', 'n'], ['They didn’t have to pay: it was free.', 'd'], ['I shouldn’t have shouted at him.', 'sh']
];

/* Slide 6: certainty meter. */
const METER = [
  ['Someone must have eaten the cake.', 0], ['He might have forgotten the date.', 1], ['She can’t have heard us; she was asleep.', 2],
  ['They may have missed the bus.', 1], ['You must have been so tired after the trip.', 0], ['It can’t have been my brother: he was at school.', 2]
];
const METER_OPTS = ['Very sure it happened', 'Maybe', 'Very sure it didn’t happen'];

/* Slide 7: audio. */
const CLIPS = {
  GM: {
    title: 'Where is Grandma?', level: 'B2', length: '23 s', rate: .95,
    lines: [
      { s: 'Nora', v: 'f3', t: 'Have you heard from Grandma? She [[key|was supposed to]] call me at six.' },
      { s: 'Tom', v: 'm2', t: 'No. She [[key|must have forgotten]]. She [[key|had to]] take the bus to the clinic today, and you know how tired she gets.' },
      { s: 'Nora', v: 'f3', t: 'Maybe her phone is dead. She [[key|shouldn’t have left]] it at home last week either.' },
      { s: 'Tom', v: 'm2', t: 'Don’t worry. She [[key|might have gone]] to Aunt Rosa’s. She [[key|didn’t have to]] ask permission, but she always does!' }
    ]
  }
};
const FC = [
  { q: 'Why does Nora sound worried?', o: { A: 'Her grandmother missed an expected call.', B: 'She forgot to call her grandmother.', C: 'Her grandmother is angry with her.' }, a: 'A', why: 'Grandma “was supposed to call” at six, and she didn’t.' },
  { q: 'What does Tom think has probably happened?', o: { A: 'Grandma is in hospital.', B: 'Grandma forgot, or she is at Aunt Rosa’s.', C: 'Grandma lost her phone on the bus.' }, a: 'B', why: '“She must have forgotten… She might have gone to Aunt Rosa’s.”' },
  { q: 'What can we infer about Grandma’s character?', o: { A: 'She is polite and considerate.', B: 'She is angry and unpredictable.', C: 'She never visits her relatives.' }, a: 'A', why: 'She always asks permission, even when she doesn’t have to.' }
];

/* Slide 8: cycling gaps and dice. */
const CYCLE = [
  ['I ___ home by nine, but I stayed out until eleven.', ['was supposed to be', 'didn’t have to be', 'must have been'], 0],
  ['We ___ to school on Saturdays, so we slept late.', ['had to go', 'didn’t have to go', 'should have gone'], 1],
  ['My parents ___ their beach house because they had no money.', ['had to sell', 'didn’t have to sell', 'might have sold'], 0],
  ['You ___ so loudly. The baby was asleep!', ['shouldn’t have shouted', 'needed to shout', 'didn’t have to shout'], 0],
  ['Grandma isn’t answering. She ___ out.', ['must have gone', 'can’t have gone', 'was supposed to go'], 0],
  ['He ___ the news: he was on the phone with me all day.', ['must have heard', 'can’t have heard', 'had to hear'], 1],
  ['The cake is gone. The children ___ it, but we can’t be sure.', ['might have eaten', 'had to eat', 'can’t have eaten'], 0],
  ['It was a mistake. I ___ him the secret.', ['shouldn’t have told', 'was supposed to tell', 'needed to tell'], 0]
];
const DICE_W = [
  ['was supposed to', 'I was supposed to… but I…'], ['had to', 'I had to… because there was no choice.'], ['didn’t have to', 'I didn’t have to…, but I did.'], ['should have', 'I should have… but I didn’t.'],
  ['shouldn’t have', 'I shouldn’t have… It was a mistake.'], ['needed to', 'I thought I needed to…'], ['must have', 'Someone must have… (very sure)'], ['might have', 'They might have… (maybe)'], ['can’t have', 'He can’t have… (very sure it didn’t happen)']
];
const DICE_T = ['a missed birthday', 'a broken window', 'a late arrival', 'a lost phone', 'a family argument', 'a cancelled trip'];

/* Slide 9: mystery cards. */
const MYSTERIES = [
  { k: 'phone', t: 'Grandma didn’t answer her phone all afternoon.', clue: 'Clue: her phone was on the kitchen table, and the front door was open.' },
  { k: 'emptytable', t: 'Nobody came to the family’s Sunday lunch.', clue: 'Clue: nobody sent a message, and it rained all morning.' },
  { k: 'flattire', t: 'The family’s car broke down on the way to the beach.', clue: 'Clue: nobody checked the tyres before leaving.' },
  { k: 'birthday', t: 'Your sister didn’t speak to you for a week after your birthday party.', clue: 'Clue: she left the party early and didn’t say goodbye.' },
  { k: 'chess', t: 'Game night ended in a big argument.', clue: 'Clue: someone moved a piece when nobody was looking.' },
  { k: 'boots', t: 'Your friends cancelled the hike at the last minute.', clue: 'Clue: the weather forecast said sunshine all weekend.' },
  { k: 'messy', t: 'Mum came home late and found that the children had cooked dinner.', clue: 'Clue: the kitchen is a complete mess.' },
  { k: 'party', t: 'A friend didn’t invite you to the party.', clue: 'Clue: you cancelled on her last time.' }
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
        <div class="so-class"><span>Intermediate 2 · Week 1.2</span><span class="topic">Friends, family and beyond</span></div>
        <div class="hero-strip">${['extended', 'grandparents', 'boardgame', 'hike'].map(k => img(k, '')).join('')}</div>
      </div>
      <h3 style="margin:6px 0 0">${ic('target')} Today’s objectives</h3>
      <div class="grid-2">
        ${OBJECTIVES.map(([icon, t]) => `<div class="card center objective-one"><div class="icon-badge" style="margin:0 auto 14px">${ic(icon)}</div><p>${t}</p></div>`).join('')}
      </div>
      <h3 style="margin:14px 0 0">${ic('text-aa')} Grammar we will use</h3>
      <div class="grid-2">
        <div class="card center"><p style="margin:0;font-size:24px;font-weight:800;color:var(--ink)">past modals</p></div>
        <div class="card center"><p style="margin:0;font-size:24px;font-weight:800;color:var(--ink)">phrasal modals of obligation</p></div>
      </div>`,
    notes: `
      <p class="when">0:00–0:02 · 2 min · a 40-minute class</p>
      <ul>
        <li>Welcome students to SMART ONLINE. Spin the wheel (<kbd>R</kbd>): one student reads each objective.</li>
        <li>Hook: “Think about your childhood. What was one rule at home?” Take two quick answers. Don’t explain any grammar.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Natural answers: “I had to go to bed at nine.” Cameras on, “Hello!” in the chat.</li></ul>
      <h4>Materials</h4>
      <ul>${CREDITS_NOTE}</ul>`
  },

  /* ---------------- 2 ---------------- */
  {
    section: 'warm', start: 2, dur: 2, title: 'Warm-up: family memories',
    body: () => `
      <h1>Family <em>memories</em></h1>
      <p class="lead big"><b>Choose a card, think of your answer, then click the card to read the question.</b> Use your own experience.</p>
      <div class="flip-row f3">${WARM.map(c => `<button class="flip" aria-label="${c.cue}"><span class="flip-in"><span class="flip-f">${img(c.k, c.cue)}<i>${c.cue}</i></span><span class="flip-b"><b>${c.q}</b><small>Example: ${c.a}</small></span></span></button>`).join('')}</div>
      <p class="pf-credit" style="text-align:center">Photos: Wikimedia Commons, free licences (credits in the teacher notes).</p>
      ${picker('warm', { label: 'Who answers?' })}`,
    mount: root => { $$('.flip', root).forEach(f => f.addEventListener('click', () => f.classList.toggle('on'))); },
    notes: `
      <p class="when">0:02–0:04 · 2 min · warm-up: talk about past experiences (no grammar explanation)</p>
      <ul>
        <li>Spin the wheel: the student chooses a card, says the topic and answers. Click the card to read the question and the example.</li>
        <li>Don’t correct grammar. Note the structures you hear (<i>had to, was supposed to, should have</i>); they come back on slides 4, 5 and 6.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Personal stories about chores, rules, siblings, holidays, visits and friends. Accept any answer.</li></ul>
      <h4>Materials</h4>
      <ul>${CREDITS_NOTE}</ul>`
  },

  /* ---------------- 3 ---------------- */
  {
    section: 'pres', start: 4, dur: 3, title: 'Vocabulary: house rules, arguments and mistakes',
    body: () => `
      <h1>Rules, arguments <em>and mistakes</em></h1>
      <p class="lead big"><b>Click a word to see what it means in the box under its list.</b></p>
      <div class="wm-grid">${WORDS.map((c, i) => `<div class="wm-col w${i}"><div class="wm-head">${img(c.k, c.t)}<b>${c.t}</b></div><div class="mv-chips">${c.items.map(([t, d]) => `<button class="mv-chip" data-d="${d}">${t}</button>`).join('')}</div><div class="term-def wm-def">${ic('hand-pointing')} Click a word.</div></div>`).join('')}</div>
      <p class="pf-credit" style="text-align:center">Photos: Wikimedia Commons, free licences (credits in the teacher notes).</p>`,
    mount: root => {
      $$('.wm-col', root).forEach(col => {
        const def = $('.wm-def', col);
        $$('.mv-chip', col).forEach(b => b.addEventListener('click', () => {
          $$('.mv-chip', col).forEach(x => x.classList.remove('on')); b.classList.add('on');
          def.innerHTML = `<b>${b.textContent}</b>: ${b.dataset.d}`;
        }));
      });
    },
    notes: `
      <p class="when">0:04–0:07 · 3 min · presentation: vocabulary</p>
      <ul>
        <li><b>House rules (1 min):</b> click the chips and read the meanings. Ask: “Did you have a curfew? Were you ever grounded?”</li>
        <li><b>Arguments and friendship (1 min):</b> ask: “Who do you get along with best? Did you ever fall out with a friend, and make up?”</li>
        <li><b>Mistakes and regrets (1 min):</b> ask for one regret: “Do you regret anything you said or did?”</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Students use the words: “My curfew was ten o’clock.” “I fell out with my cousin but we made up.” “I regret not studying more.”</li></ul>
      <h4>Materials</h4>
      <ul>${CREDITS_NOTE}</ul>`
  },

  /* ---------------- 4 ---------------- */
  {
    section: 'pres', start: 7, dur: 4, title: 'Discover: expectations, choices and no choices',
    body: () => `
      <h1>Postcards <em>from the weekend</em></h1>
      <p class="lead big"><b>Sam writes to his cousin Ana.</b> Click <b>Next postcard</b> and read. What do you notice about the highlighted words?</p>
      <div class="pc-col" id="pc-col">${POSTCARDS.map((p, i) => `<div class="pc ${i % 2 ? 'r' : ''}" hidden><div class="pc-photo">${img(p.k, '')}</div><div class="pc-text"><b>Dear Ana,</b><p>${p.t}</p></div></div>`).join('')}</div>
      <div class="row" style="justify-content:center"><button class="btn" id="pc-next">${ic('envelope-simple')} Next postcard</button><button class="btn ghost" id="pc-reset">${ic('arrow-counter-clockwise')} Restart</button></div>

      <p class="lead big" style="margin-top:18px"><b>Click each group and read the examples.</b> What is different in each group?</p>
      <div class="gt-tabs" id="gt-tabs">
        <button class="gt-tab on" data-g="0">${ic('users-three')} Group A</button>
        <button class="gt-tab t2" data-g="1">${ic('users-three')} Group B</button>
        <button class="gt-tab t3" data-g="2">${ic('users-three')} Group C</button>
      </div>
      <div class="gt-panel" id="gt-panel"></div>
      <div class="card"><h4>${ic('lightbulb')} Think and talk</h4><p class="small">In which group was there <b>no choice</b>? In which group was there an <b>expectation</b>, and maybe the person didn’t do it? In which group was there <b>no need</b> to do it? What form of the verb follows? Don’t answer yet: click <b>Show what we discovered</b>.</p></div>
      ${reveal('Show what we discovered', `<div class="card tint discovery"><h4>${ic('lightbulb')} What we discovered: was supposed to, had to and didn’t have to</h4>
        <div class="pt-grid3 dc dc3">
          <div class="card rule-card"><span class="dc-tag">an expectation</span><span class="formula">was / were supposed to + verb</span><p class="dc-m">A general expectation: it was required or prohibited, but maybe it didn’t happen.</p><p class="ex">I <b>was supposed to talk</b> to my professor.</p></div>
          <div class="card rule-card r2"><span class="dc-tag">no choice</span><span class="formula">had to + verb</span><p class="dc-m">There was no choice about doing the action.</p><p class="ex">My parents <b>had to sell</b> our beach house.</p></div>
          <div class="card rule-card r3"><span class="dc-tag">complete choice</span><span class="formula">didn’t have to + verb</span><p class="dc-m">It was not necessary: there was a free choice.</p><p class="ex">We <b>didn’t have to go</b> to school on Saturdays.</p></div>
        </div>
        <p class="note">Watch out: <b>didn’t have to</b> means “it wasn’t necessary”, not “it was forbidden”. We use the <b>base form</b> after all three: <i>had to wear</i>, not <s>had to wore</s>.</p>
      </div>`)}
      <h3>Now choose the door: click the sentence that fits</h3>
      <div class="row"><span class="scoreboard">Right <b id="dr-score">0/${DOORS.length}</b></span><button class="btn ghost" id="dr-reset">${ic('arrow-counter-clockwise')} Reset</button></div>
      <div class="dr-list" id="dr-list"></div>`,
    mount: root => {
      const pcs = $$('.pc', root); let n = 0;
      $('#pc-next', root).addEventListener('click', () => { if (n < pcs.length) { pcs[n].hidden = false; pcs[n].classList.add('in'); n++; } });
      $('#pc-reset', root).addEventListener('click', () => { n = 0; pcs.forEach(b => { b.hidden = true; b.classList.remove('in'); }); });
      const GT = [
        ['I <b>was supposed to talk</b> to my professor after class.', 'I <b>was supposed to be studying</b> this weekend.', 'My brother <b>was supposed to wash</b> the dishes.'],
        ['My parents <b>had to sell</b> our beach house.', 'I <b>had to wear</b> a school uniform when I was a child.', 'We <b>had to leave</b> early because of the storm.'],
        ['I <b>didn’t have to go</b> with my friends, but I did.', 'We <b>didn’t have to go</b> to school on Saturdays.', 'She <b>didn’t have to cook</b>: we ordered pizza.']
      ];
      const gp = $('#gt-panel', root), tabs = $$('.gt-tab', root);
      const showG = i => {
        tabs.forEach((t, k) => t.classList.toggle('on', k === i));
        gp.className = 'gt-panel g' + i;
        gp.innerHTML = GT[i].map((t, k) => `<p class="gt-s" style="animation-delay:${k * 0.12}s">${t}</p>`).join('');
      };
      tabs.forEach((t, i) => t.addEventListener('click', () => showG(i)));
      showG(0);
      const list = $('#dr-list', root), score = $('#dr-score', root);
      let right = 0;
      const build = () => {
        right = 0; score.textContent = `0/${DOORS.length}`;
        list.innerHTML = DOORS.map(([s, opts, a], r) => `<div class="dr-row" data-r="${r}"><p class="dr-s">${r + 1}. ${s}</p><div class="dr-opts">${opts.map((o, k) => `<button class="dr-opt" data-k="${k}">${o}</button>`).join('')}</div></div>`).join('');
        $$('.dr-row', list).forEach(row => {
          const a = DOORS[+row.dataset.r][2];
          $$('.dr-opt', row).forEach(b => b.addEventListener('click', () => {
            if (row.dataset.done) return; row.dataset.done = 1;
            const ok = +b.dataset.k === a;
            b.classList.add(ok ? 'good' : 'bad');
            if (!ok) $$('.dr-opt', row)[a].classList.add('good'); else score.textContent = `${++right}/${DOORS.length}`;
            if (right === DOORS.length) confetti(40);
          }));
        });
      };
      $('#dr-reset', root).addEventListener('click', build);
      build();
    },
    notes: `
      <p class="when">0:07–0:11 · 4 min · presentation (inductive): was supposed to, had to and didn’t have to</p>
      <ul>
        <li><b>Situation (1 min):</b> click <b>Next postcard</b> three times. Ask: “What do you notice about the highlighted words? What follows them?” Don’t explain yet.</li>
        <li><b>Notice (1 min):</b> click the Group A, B and C tabs. Students discuss in pairs (breakout) or in the chat. Collect ideas <b>without</b> confirming.</li>
        <li><b>Discover (1 min):</b> click <b>Show what we discovered</b>. Stress: expectation / no choice / no need, and the base form after each.</li>
        <li><b>Doors (1 min):</b> spin the wheel; the student reads the situation and clicks the sentence that fits. The right answer turns green.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>A: expectation (maybe not done) · B: no choice · C: no necessity, a free choice. Doors: 1 had to wear · 2 didn’t have to go · 3 was supposed to be · 4 had to sell · 5 didn’t have to stay. Typical errors: <i>didn’t had to</i>, <i>had to wore</i>, using <i>didn’t have to</i> for “forbidden”.</li></ul>
      <h4>Materials</h4>
      <ul>${CREDITS_NOTE}</ul>`
  },

  /* ---------------- 5 ---------------- */
  {
    section: 'pres', start: 11, dur: 4, title: 'Discover: looking back at decisions',
    body: () => `
      <h1>A letter <em>to Abby</em></h1>
      <div class="letter"><div class="letter-photo">${img('sisters', 'Two sisters')}</div>
        <div class="letter-text"><b>Dear Abby,</b>
          <p>Last week I argued with my sister. I ${hl('shouldn’t have shouted')} at her. I thought I ${hl('needed to win')} the argument, but I was wrong. I ${hl('should have listened')} first. What can I do now?</p></div></div>
      <p class="lead big"><b>Look at the examples in each group.</b> What does each group say about the past?</p>
      <div class="pt-grid2">
        <div class="card rule-card"><h4>${ic('users-three')} Group A</h4>
          <p class="ex">I ${hl('should have stayed')} home and studied.</p>
          <p class="ex">I ${hl('should have gone')} to bed earlier.</p>
          <p class="ex">George ${hl('shouldn’t have painted')} the wall.</p></div>
        <div class="card rule-card r2"><h4>${ic('users-three')} Group B</h4>
          <p class="ex">I thought I ${hl('needed to have')} more outfits for school.</p>
          <p class="ex">I ${hl('needed to make')} an appointment with my doctor.</p>
          <p class="ex">We ${hl('needed to leave')} early, but we left late.</p></div>
      </div>
      <div class="card"><h4>${ic('lightbulb')} Think and talk</h4><p class="small">Which group gives an <b>opinion</b> about a good or bad idea? Which group says something <b>seemed necessary</b>? In Group A, do we know if the person did it? What form follows <i>should have</i> and <i>needed to</i>? Don’t answer yet: click <b>Show what we discovered</b>.</p></div>
      ${reveal('Show what we discovered', `<div class="card tint discovery"><h4>${ic('lightbulb')} What we discovered: should have and needed to</h4>
        <div class="pt-grid2 dc">
          <div class="card rule-card"><span class="dc-tag">a good idea</span><span class="formula">should (not) have + past participle</span><p class="dc-m">A good idea or the correct action in a situation; it was or was not done.</p><p class="ex">I <b>should have stayed</b> home.</p></div>
          <div class="card rule-card r2"><span class="dc-tag">seemed necessary</span><span class="formula">needed to + infinitive</span><p class="dc-m">An action considered necessary or unnecessary; unlike <i>had to</i>, there is a choice.</p><p class="ex">I <b>needed to make</b> an appointment.</p></div>
        </div>
        <div class="sc-ref"><div class="sc-top">MANDATORY</div>${RUNGS.map(([, n, d]) => `<div class="sc-row"><b>${n}</b><small>${d}</small></div>`).join('')}<div class="sc-bot">OPTIONAL</div></div>
        <p class="note">All five forms on one scale, from the most obligatory to the most optional.</p>
      </div>`)}
      <h3>Now place each sentence on the scale: click a sentence, then click its step</h3>
      <div class="row"><span class="scoreboard">Placed <b id="sc-score">0/${SCALE.length}</b></span><button class="btn ghost" id="sc-reset">${ic('arrow-counter-clockwise')} Reset</button></div>
      <div class="so-chips" id="sc-chips"></div>
      <div class="sc-arrow"><span>MANDATORY</span><i></i><span>OPTIONAL</span></div>
      <div class="so-zones five" id="sc-zones"></div>`,
    mount: root => {
      const chipsEl = $('#sc-chips', root), zonesEl = $('#sc-zones', root), score = $('#sc-score', root);
      let sel = null, done = 0;
      const build = () => {
        sel = null; done = 0; score.textContent = `0/${SCALE.length}`;
        chipsEl.innerHTML = shuffle(SCALE).map(([t, z]) => `<button class="so-chip" data-z="${z}">${t}</button>`).join('');
        zonesEl.innerHTML = RUNGS.map(([z, name, sub]) => `<button class="so-zone" data-z="${z}"><b>${name}</b><small>${sub}</small><span class="got"></span></button>`).join('');
        $$('.so-chip', chipsEl).forEach(c => c.addEventListener('click', () => {
          if (c.disabled) return;
          $$('.so-chip', chipsEl).forEach(x => x.classList.remove('sel')); c.classList.add('sel'); sel = c;
        }));
        $$('.so-zone', zonesEl).forEach(z => z.addEventListener('click', () => {
          if (!sel) return;
          if (sel.dataset.z === z.dataset.z) {
            const sp = document.createElement('span'); sp.textContent = sel.textContent; $('.got', z).appendChild(sp);
            sel.disabled = true; sel.classList.remove('sel'); sel = null; score.textContent = `${++done}/${SCALE.length}`;
            if (done === SCALE.length) confetti(40);
          } else { z.classList.add('shake'); setTimeout(() => z.classList.remove('shake'), 350); }
        }));
      };
      $('#sc-reset', root).addEventListener('click', build);
      build();
    },
    notes: `
      <p class="when">0:11–0:15 · 4 min · presentation (inductive): should have and needed to</p>
      <ul>
        <li><b>Situation (1 min):</b> read Abby’s letter aloud. Ask: “What is the writer’s regret? What do you notice about the highlighted words?” Don’t explain yet.</li>
        <li><b>Notice (1 min):</b> groups A and B. Students discuss in pairs (breakout) or in the chat. Collect ideas <b>without</b> confirming.</li>
        <li><b>Discover (1 min):</b> click <b>Show what we discovered</b>. Show the scale from mandatory to optional (<i>be supposed to, had to, should have, needed to, didn’t have to</i>).</li>
        <li><b>Scale (1 min):</b> spin the wheel; the student reads a sentence and clicks its step on the scale. A wrong step shakes.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>A: opinion about a past action (good or bad idea) · B: seemed necessary, with a choice. Scale: supposed to – arrive at six · had to – pay a fine · should have – call me / shouldn’t have shouted · needed to – lose weight · didn’t have to – pay. Typical errors: <i>should have went</i>, <i>should of</i>, <i>needed to went</i>.</li></ul>
      <h4>Materials</h4>
      <ul>${CREDITS_NOTE}</ul>`
  },

  /* ---------------- 6 ---------------- */
  {
    section: 'pres', start: 15, dur: 5, title: 'Discover: guesses, mistakes and opinions',
    body: () => `
      <h1>Mysteries <em>at home</em></h1>
      <div class="case"><div class="case-emoji">🎂🔍</div><div><b>Case: the family’s chocolate cake has disappeared!</b>
        <p>Dad ${hl('can’t have eaten')} it: he’s on a diet. The kids ${hl('might have taken')} it to school. Someone ${hl('must have left')} the window open: the cat ${hl('could have jumped')} in.</p></div></div>
      <p class="lead big"><b>Click each tile and read the examples.</b> What do these modals tell us about the speaker?</p>
      <div class="ev-tiles three" id="ev-tiles">${['A', 'B', 'C'].map((g, i) => `<button class="ev-tile e${i}${i ? '' : ' on'}" data-g="${i}"><b>${g}</b><span>Group</span></button>`).join('')}</div>
      <div class="ev-panel" id="ev-panel"></div>
      <div class="card"><h4>${ic('lightbulb')} Think and talk</h4><p class="small">In which group is the speaker <b>very sure</b>? In which group is the speaker <b>not sure</b>? Which group gives an <b>opinion or advice</b> about the past? What form follows the modals? Don’t answer yet: click <b>Show what we discovered</b>.</p></div>
      ${reveal('Show what we discovered', `<div class="card tint discovery"><h4>${ic('lightbulb')} What we discovered: modals with multiple uses</h4>
        <div class="table-wrap"><table>
          <tr><th>Meaning</th><th>Modals + have + past participle</th><th>Example</th></tr>
          <tr><td><b>very sure it happened</b></td><td><b>must have</b></td><td><i>She <b>must have gone</b> to the supermarket.</i></td></tr>
          <tr><td><b>very sure it didn’t happen</b></td><td><b>can’t have</b></td><td><i>He <b>can’t have forgotten</b>.</i></td></tr>
          <tr><td><b>possible, not sure</b></td><td><b>could / may / might (not) have</b></td><td><i>My stepfather <b>may have missed</b> the bus.</i></td></tr>
          <tr><td><b>opinion or advice</b> about the past</td><td><b>should (not) have</b></td><td><i>George <b>shouldn’t have painted</b> the wall.</i></td></tr>
        </table></div>
        <p class="note">The same modal can have more than one use: <i>should</i> also gives advice about the <b>present</b> (<i>My grandfather should be more careful when he cooks</i>). For a negative certainty, use <b>can’t have</b>, not <s>mustn’t have</s>.</p>
      </div>`)}
      <h3>Now rate the certainty: click one answer for each sentence</h3>
      <div class="row"><span class="scoreboard">Right <b id="mt-score">0/${METER.length}</b></span><button class="btn ghost" id="mt-reset">${ic('arrow-counter-clockwise')} Reset</button></div>
      <div class="mt-list" id="mt-list"></div>`,
    mount: root => {
      const EG = [
        ['I was calling my aunt but she didn’t answer. She <b>must have gone</b> to the supermarket.', 'He <b>can’t have forgotten</b>: he wrote it down.', 'The lights are off. They <b>must have left</b>.'],
        ['My grandma <b>could have won</b> the lottery. She only missed a number.', 'My stepfather <b>may have missed</b> the bus. He woke up late.', 'They <b>might not have heard</b> the news.'],
        ['George <b>shouldn’t have painted</b> the wall. Now my mom is really mad at him.', 'You <b>shouldn’t have lied</b> to us.', 'My grandfather <b>should be</b> more careful when he cooks.']
      ];
      const ep = $('#ev-panel', root), tiles = $$('.ev-tile', root);
      const showE = i => {
        tiles.forEach((t, k) => t.classList.toggle('on', k === i));
        ep.className = 'ev-panel e' + i;
        ep.innerHTML = EG[i].map((t, k) => `<p class="gt-s" style="animation-delay:${k * 0.12}s">${t}</p>`).join('');
      };
      tiles.forEach((t, i) => t.addEventListener('click', () => showE(i)));
      showE(0);
      const list = $('#mt-list', root), score = $('#mt-score', root);
      let right = 0;
      const build = () => {
        right = 0; score.textContent = `0/${METER.length}`;
        list.innerHTML = METER.map(([s], r) => `<div class="dr-row" data-r="${r}"><p class="dr-s">${r + 1}. ${s}</p><div class="dr-opts">${METER_OPTS.map((o, k) => `<button class="dr-opt" data-k="${k}">${o}</button>`).join('')}</div></div>`).join('');
        $$('.dr-row', list).forEach(row => {
          const a = METER[+row.dataset.r][1];
          $$('.dr-opt', row).forEach(b => b.addEventListener('click', () => {
            if (row.dataset.done) return; row.dataset.done = 1;
            const ok = +b.dataset.k === a;
            b.classList.add(ok ? 'good' : 'bad');
            if (!ok) $$('.dr-opt', row)[a].classList.add('good'); else score.textContent = `${++right}/${METER.length}`;
            if (right === METER.length) confetti(40);
          }));
        });
      };
      $('#mt-reset', root).addEventListener('click', build);
      build();
    },
    notes: `
      <p class="when">0:15–0:20 · 5 min · presentation (inductive): modals with multiple uses</p>
      <ul>
        <li><b>Situation (1 min):</b> read the case aloud. Ask: “Who ate the cake? How sure are you?” Don’t explain yet.</li>
        <li><b>Notice (1 min 30 s):</b> click tiles A, B and C one by one. Students discuss in pairs (breakout) or in the chat how sure the speaker is. Collect ideas <b>without</b> confirming.</li>
        <li><b>Discover (1 min):</b> click <b>Show what we discovered</b>. Link with slides 4 and 5: <i>should have</i> was an opinion about a past action.</li>
        <li><b>Certainty (1 min 30 s):</b> spin the wheel; the student reads a sentence and clicks how sure the speaker is. The right answer turns green.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>A: very sure (must / can’t) · B: not sure (could, may, might) · C: opinion or advice (shouldn’t have; should be for the present). Certainty: must have – very sure it happened · might – maybe · can’t have – very sure it didn’t · may – maybe · must have – very sure · can’t have – very sure it didn’t. Typical errors: <i>mustn’t have</i> for certainty, <i>must of</i>, the base form after <i>have</i>.</li></ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 7 ---------------- */
  {
    section: 'pres', start: 20, dur: 3, title: 'Listen: Where is Grandma?',
    body: () => `
      <h1>Where is <em>Grandma?</em></h1>
      <p class="lead big"><b>Nora and Tom are talking about their grandmother.</b> Listen and read between the lines: the questions ask what we can <b>infer</b>.</p>
      ${player('GM')}
      <div class="row"><span class="scoreboard">Card <b id="fc-n">1/3</b></span><button class="btn ghost" id="fc-reset">${ic('arrow-counter-clockwise')} Restart</button></div>
      <div class="fc-stage" id="fc-stage"></div>
      ${reveal('Show the script', `<div class="card tint"><p>${CLIPS.GM.lines.map(l => `<b>${l.s}:</b> ${l.t.replace(MARK_RE, '<span class="mk mk-key">$2</span>')}`).join('<br>')}</p></div>`, 'btn ghost')}`,
    mount: root => {
      const stage = $('#fc-stage', root), nEl = $('#fc-n', root);
      let i = 0, ok = 0;
      const show = () => {
        nEl.textContent = `${Math.min(i + 1, FC.length)}/${FC.length}`;
        if (i >= FC.length) {
          stage.innerHTML = `<div class="card fc-end"><h2>${ok}/${FC.length} correct</h2><p class="muted">Now read the script and find the past modals.</p></div>`;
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
      <p class="when">0:20–0:23 · 3 min · listening for inference: a short conversation (about 25 seconds)</p>
      <ul>
        <li><b>First listening:</b> gist. Ask: “Who are they talking about? What is the problem?”</li>
        <li><b>Second listening:</b> students answer each flying card (A / B / C) and say which words helped them. These are <b>inference</b> questions. After the answer the card flies away and the next one comes.</li>
        <li>Show the script and ask students to find the past modals (<i>was supposed to, must have forgotten, had to, shouldn’t have left, might have gone, didn’t have to</i>) and say what each one means.</li>
        <li>The clip is short and fictional (natural neural voices, recorded as audio/GM.mp3). If it does not play, read the script aloud.</li>
      </ul>
      <h4>Script</h4>
      <ul><li><b>Nora:</b> Have you heard from Grandma? She was supposed to call me at six.</li>
      <li><b>Tom:</b> No. She must have forgotten. She had to take the bus to the clinic today, and you know how tired she gets.</li>
      <li><b>Nora:</b> Maybe her phone is dead. She shouldn’t have left it at home last week either.</li>
      <li><b>Tom:</b> Don’t worry. She might have gone to Aunt Rosa’s. She didn’t have to ask permission, but she always does!</li></ul>
      <h4>Expected responses</h4>
      <ul><li>1-A (Grandma missed an expected call) · 2-B (Tom guesses she forgot or is at Aunt Rosa’s) · 3-A (she is polite and considerate).</li></ul>
      <h4>Materials</h4>
      <ul><li>Audio plays from audio/GM.mp3. Use headphones or share the computer sound in the video call.</li></ul>`
  },

  /* ---------------- 8 ---------------- */
  {
    section: 'prac', start: 23, dur: 6, title: 'Practice: choose, then roll',
    body: () => `
      <h1>Choose, <em>then roll</em></h1>
      <p class="lead big"><b>1) Click each gap to change the answer</b> until the sentence is right. Then click <b>Check</b>.</p>
      <div class="row"><span class="scoreboard">Right <b id="cg-score">0/${CYCLE.length}</b></span><button class="btn" id="cg-check">${ic('check-circle')} Check</button><button class="btn ghost" id="cg-reset">${ic('arrow-counter-clockwise')} Reset</button></div>
      <div class="cg-list" id="cg-list"></div>
      <p class="lead big" style="margin-top:20px"><b>2) Roll the dice.</b> Say one sentence about the situation with the form on the dice. Need help? Click <b>Hint</b>.</p>
      <div class="dice-row">
        <div class="die" id="die-w">?</div>
        <div class="die d2" id="die-t">?</div>
      </div>
      <p class="dice-hint" id="dice-hint" hidden></p>
      <div class="row" style="justify-content:center"><button class="btn" id="dice-roll">${ic('dice-five')} Roll</button><button class="btn ghost" id="dice-hint-btn">${ic('lightbulb')} Hint</button></div>
      ${picker('prac', { label: 'Who answers?' })}`,
    mount: root => {
      const list = $('#cg-list', root), score = $('#cg-score', root);
      const build = () => {
        score.textContent = `0/${CYCLE.length}`; delete list.dataset.done;
        list.innerHTML = CYCLE.map(([s, opts, a], r) => { const i0 = (a + 1) % opts.length; return `<p class="cg-s" data-r="${r}"><span class="cg-n">${r + 1}</span>${s.replace('___', `<button class="cg" data-i="${i0}">${opts[i0]}</button>`)}</p>`; }).join('');
        $$('.cg', list).forEach(b => b.addEventListener('click', () => {
          if (list.dataset.done) return;
          const r = +b.closest('.cg-s').dataset.r, opts = CYCLE[r][1];
          const i = (+b.dataset.i + 1) % opts.length; b.dataset.i = i; b.textContent = opts[i];
        }));
      };
      $('#cg-check', root).addEventListener('click', () => {
        if (list.dataset.done) return; list.dataset.done = 1; let right = 0;
        $$('.cg', list).forEach(b => {
          const r = +b.closest('.cg-s').dataset.r, a = CYCLE[r][2], ok = +b.dataset.i === a;
          b.classList.add(ok ? 'good' : 'bad');
          if (ok) right++; else b.insertAdjacentHTML('afterend', `<span class="cg-fix">→ ${CYCLE[r][1][a]}</span>`);
        });
        score.textContent = `${right}/${CYCLE.length}`;
        if (right === CYCLE.length) confetti(40);
      });
      $('#cg-reset', root).addEventListener('click', build);
      build();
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
      <p class="when">0:23–0:29 · 6 min · practice: controlled (choose) and semi-controlled (roll)</p>
      <ul>
        <li><b>Choose (3 min):</b> spin the wheel; the student reads a sentence and clicks the gap until it shows the form they choose. Do all eight, then click <b>Check</b>: right gaps turn blue, wrong gaps turn orange and show the correction. Ask: “Why not the other options?”</li>
        <li><b>Roll (3 min):</b> spin the wheel for the student and click <b>Roll</b>. The student says one sentence about the situation with the form on the die (for example <i>should have</i> + <i>a family argument</i>: “I should have apologised.”). Click <b>Hint</b> if they need a frame.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Choose: 1 was supposed to be · 2 didn’t have to go · 3 had to sell · 4 shouldn’t have shouted · 5 must have gone · 6 can’t have heard · 7 might have eaten · 8 shouldn’t have told. Roll: any correct, meaningful sentence. Typical errors: <i>didn’t had to</i>, <i>should have went</i>, <i>must of</i>, <i>mustn’t have</i> for certainty.</li></ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 9 ---------------- */
  {
    section: 'prod', start: 29, dur: 8, title: 'Production: what happened?',
    body: () => `
      <h1>What <em>happened?</em></h1>
      <p class="lead big"><b>One student at a time.</b> 1) Show a mystery. 2) Prepare your ideas. 3) Speak: <b>guess</b> what happened, say what people <b>should (not) have done</b>, and tell about a <b>similar experience</b> of yours.</p>
      <div class="pf-stage">
        <div class="pf-left">
          <div class="pf-photo" id="pf-photo"><span class="pf-q">?</span></div>
          <div class="row" style="justify-content:center;margin-top:14px">
            <button class="btn" id="pf-show">${ic('image')} Show a mystery</button>
            <button class="btn line" id="pf-clue">${ic('magnifying-glass')} Reveal a clue</button>
            <button class="btn line" id="pf-names">${ic('users-three')} Wheel of names</button>
          </div>
          <p class="small muted" style="text-align:center;margin-top:6px" id="pf-left">0/${MYSTERIES.length} mysteries shown</p>
        </div>
        <div class="pf-right" style="display:grid;gap:14px">
          <div class="card pf-info" id="pf-info"><h3 class="pf-name">Your mystery</h3><p class="small muted">Click <b>Show a mystery</b> to see a photo and three prompts.</p></div>
          ${timerDemo(60, '1 · Prepare your ideas (1 min)', 'Make notes: your guesses, your advice, your own experience')}
          ${timerDemo(90, '2 · Speak (1 min 30 s)', 'Use must have / might have / can’t have, should(n’t) have, and had to / was supposed to / didn’t have to')}
        </div>
      </div>
      <div class="card"><h4>${ic('chat-circle-dots')} Useful language</h4><p class="small">
        <b>Guess:</b> She must have… (very sure) · He might / could have… (maybe) · They can’t have… (very sure it didn’t happen)<br>
        <b>Opinion and advice:</b> He should have… · She shouldn’t have… · In my opinion, they should have…<br>
        <b>Your experience:</b> Once I had to… · I was supposed to… but… · I didn’t have to…, but I… · I thought I needed to…</p></div>`,
    mount: root => {
      const box = $('#pf-photo', root), info = $('#pf-info', root), btn = $('#pf-show', root), left = $('#pf-left', root);
      let deck = [], shown = 0, cur = null;
      const reset = () => { deck = shuffle(MYSTERIES.map((_, i) => i)); shown = 0; cur = null; box.innerHTML = '<span class="pf-q">?</span>'; left.textContent = `0/${MYSTERIES.length} mysteries shown`; };
      btn.addEventListener('click', () => {
        if (!deck.length) reset();
        const s = MYSTERIES[deck.pop()]; shown++; cur = s;
        box.innerHTML = img(s.k, '');
        info.innerHTML = `<h3 class="pf-name">${s.t}</h3><p class="pf-clue" id="pf-cluetxt" hidden>${s.clue}</p><ol class="pf-src"><li>Guess what happened: <i>must have, might have, can’t have</i>.</li><li>Say what people <i>should</i> or <i>shouldn’t have</i> done.</li><li>Tell a similar experience: <i>had to, was supposed to, didn’t have to</i>.</li></ol><p class="pf-credit">Photo: ${credit(s.k)} · Wikimedia Commons</p>`;
        left.textContent = `${shown}/${MYSTERIES.length} mysteries shown`;
        confetti(15);
      });
      $('#pf-clue', root).addEventListener('click', () => { const c = $('#pf-cluetxt', root); if (c) c.hidden = false; });
      $('#pf-names', root).addEventListener('click', () => { if (typeof Wheel !== 'undefined') Wheel.open(); });
      reset();
    },
    notes: `
      <p class="when">0:29–0:37 · 8 min · production: what happened? (individual speaking)</p>
      <ul>
        <li><b>Model (1 min):</b> click <b>Show a mystery</b> yourself, start the 1-minute timer and think aloud: “Grandma didn’t answer all afternoon. She must have gone out, but she can’t have gone far: her phone is on the table. She might have gone to a neighbour’s. She shouldn’t have left it at home. Once I had to…”. Then speak for 30 seconds.</li>
        <li><b>Turns (6 min):</b> click <b>Wheel of names</b> to choose the student, then <b>Show a mystery</b>. <b>Step 1:</b> start the <b>1-minute preparation timer</b>. <b>Step 2:</b> start the <b>90-second speaking timer</b>: the student guesses, gives advice and tells a similar experience. Click <b>Reveal a clue</b> halfway so the student can change a guess. Aim for 3–4 students.</li>
        <li><b>Feedback (1 min):</b> correct only the key structures (<i>have + past participle</i> after the modal, <i>didn’t have to</i> vs <i>shouldn’t</i>). Give each student one positive comment.</li>
        <li><b>Short on time:</b> everyone prepares at the same time and two students speak; the rest write one guess with <i>might have</i> in the chat (waterfall <kbd>W</kbd>).</li>
        <li>The mysteries are invented prompts: students may add personal knowledge and opinions.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>“Grandma must have gone out, but she can’t have gone far because her phone is here. She might have gone to a neighbour’s. She should have taken her phone. Once I was supposed to call my grandma, but I forgot. I had to apologise!”</li></ul>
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
            <li><label><input type="checkbox" data-hw="a"><span><b>Practice online:</b> <a href="https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/modals-deductions-about-past" target="_blank" rel="noopener">British Council: Modals: deductions about the past</a>. Read the explanation and do the exercises.</span></label></li>
            <li><label><input type="checkbox" data-hw="b"><span><b>Practice online:</b> <a href="https://human.libretexts.org/Bookshelves/Languages/English_as_a_Second_Language/ESL_Grammar_The_Way_You_Like_It_(Bissonnette)/02%3A_Book_2/2.05%3A_Modal_Verbs/2.5.12%3A_Past_Modal_Exercise" target="_blank" rel="noopener">LibreTexts: Past modal exercise</a>. Then write 6 sentences about your family with <i>had to, was supposed to, should have</i> and <i>must have</i>.</span></label></li>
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
        <h4 style="justify-content:center;font-size:clamp(24px,3vw,36px);font-weight:900">Enjoy your family and friends, and see you at SMART ONLINE! 👨‍👩‍👧‍👦💬</h4>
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
        <li>Share 2–3 errors you noted on slides 8 and 9 and let the class correct them.</li>
        <li><b>Class feedback:</b> share the feedback link (the button opens the form) and give students one minute to answer.</li>
        <li>Show the two websites and send the links in the chat after class.</li>
      </ul>
      <h4>Materials</h4>
      <ul><li>The two websites and the class feedback link.</li></ul>`
  }
];
