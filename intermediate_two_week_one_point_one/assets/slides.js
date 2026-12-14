'use strict';

const CLIPS = {};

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
  const L = 'body.smart[data-lesson="intermediate_two_week_one_point_one"]';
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
@media (max-width: 1000px) { ${L} .strip, ${L} .hero-strip, ${L} .pt-grid3, ${L} .pt-grid2, ${L} .so-zones { grid-template-columns: 1fr 1fr; } ${L} .pf-stage { grid-template-columns: 1fr; } }
`;
  const st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);
})();

const EXPLAINER_LABEL = 'Student';
const EXPLAINER_ICON = 'student';

const hl = w => `<span class="mk mk-key">${w}</span>`;

const OBJECTIVES = [
  ['smiley', 'Describe personalities and lifestyles of others using gerunds'],
  ['users-three', 'Discuss problems or advantages of being with a particular kind of family using noun clauses after be']
];

/* Link for the class feedback form. */
const FEEDBACK_URL = 'https://docs.google.com/forms/d/e/1FAIpQLScuz0ovf_TUslSzZCjXWaKK6EDWyrTCGSREfmb0o3rgUoAasA/viewform';

const cueRow = (cue, model) => `<div class="prompt"><span class="cue">${cue}</span>${reveal('Model', `<p class="model">${model}</p>`, 'btn ghost')}</div>`;
const shuffle = a => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(x => x[1]);

/* ============================================================
   Photos: Wikimedia Commons, free licences
   ============================================================ */
const CR = {
  grandparents: ['sylviebliss', 'CC0'], singlemom: ['Oscar del Pozo / European Commission Audiovisual Service', 'CC BY 4.0'],
  boardgame: ['Bill Branson (National Cancer Institute)', 'Public domain'], friends: ['PattayaPatrol', 'CC BY-SA 4.0'],
  extended: ['Ojedamd', 'CC BY-SA 3.0'], sisters: ['Emily Lamanna', 'CC BY-SA 4.0'],
  camper: ['CruiseAmerica', 'CC BY-SA 4.0'], grandpark: ['Shixart1985', 'CC BY 2.0'], hike: ['Altitonantis', 'CC0']
};
const credit = k => `${CR[k][0]} · ${CR[k][1]}`;
const img = (k, alt = '') => `<img src="assets/img/${k}.jpg" alt="${alt}">`;
const CREDITS_NOTE = `<li><b>Photo credits (Wikimedia Commons, free licences):</b> ${Object.keys(CR).map(k => `${k}: ${credit(k)}`).join(' · ')}. The photos are only illustrations.</li>`;

/* ============================================================
   Content data
   ============================================================ */
/* Slide 2: warm-up. */
const WARM = [
  { k: 'grandparents', tag: '👵 Grandparents', q: 'What are these people like? What do you think they enjoy doing?', a: 'They look warm and patient. They probably enjoy spending time with their grandchildren.' },
  { k: 'friends', tag: '🍷 Friends', q: 'Can friends be “family”? What kind of people do you see here?', a: 'Friends can feel like family. These people seem to enjoy chatting and having a good time together.' },
  { k: 'extended', tag: '👨‍👩‍👧‍👦 A big family', q: 'How many generations can you see? Would you like to belong to a family this big?', a: 'Grandparents, parents, aunts, uncles and cousins. In a family like this, someone is always around.' },
  { k: 'singlemom', tag: '⚽ A single parent', q: 'What do you think life is like for this family? What are they doing?', a: 'They look like they are having fun at home. Raising children alone can be tiring but very rewarding.' },
  { k: 'boardgame', tag: '🎲 Family time', q: 'What does this family enjoy doing together? Do you do this at home?', a: 'They seem to love playing games together. Many families keep a game night every week.' },
  { k: 'hike', tag: '🥾 Beyond the family', q: 'Do you prefer going out with friends or staying at home with family?', a: 'These friends seem to be into walking in nature. Some people feel like going out every weekend.' }
];
const warmMasonry = () => `<div class="ph-masonry">${WARM.map((c, i) => `<figure class="ph-card" style="--k:${i}">${img(c.k, c.tag)}<div class="ph-body"><span class="ph-tag">${c.tag}</span><p><b>${c.q}</b></p>${reveal('Model answer', `<p class="small">${c.a}</p>`, 'btn ghost')}</div></figure>`).join('')}</div>`;

/* Slide 3: vocabulary. */
const TREE = [
  ['Older generation', [['grandparents', 'blood', 'the parents of your mother or father']]],
  ['Parents’ generation', [['aunt / uncle', 'blood', 'the sister or brother of your mother or father'], ['stepmother / stepfather', 'step', 'the new wife or husband of your mother or father'], ['mother-in-law / father-in-law', 'law', 'the parents of your husband or wife']]],
  ['Your generation', [['sibling', 'blood', 'a brother or a sister'], ['half-sister / half-brother', 'step', 'a sibling who shares only one parent with you'], ['stepsister / stepbrother', 'step', 'the child of your stepmother or stepfather'], ['cousin', 'blood', 'the child of your aunt or uncle'], ['sister-in-law / brother-in-law', 'law', 'the sister or brother of your husband or wife, or the husband or wife of your sibling']]],
  ['Younger generation', [['niece / nephew', 'blood', 'the daughter or son of your brother or sister'], ['grandchild', 'blood', 'the child of your son or daughter'], ['daughter-in-law / son-in-law', 'law', 'the wife or husband of your son or daughter']]]
];
const treeHtml = () => `<div class="tr-key"><span class="blood">blood relatives</span><span class="step">step and half family</span><span class="law">in-laws</span></div>` +
  TREE.map(([g, nodes]) => `<div class="tr-tier"><div class="tr-gen">${g}</div>${nodes.map(([n, k, d]) => `<button class="tr-node ${k}" data-d="${d}">${n}</button>`).join('')}</div>`).join('');

const TYPES = [
  { k: 'boardgame', t: 'Nuclear family', d: 'two parents and their children living together' },
  { k: 'extended', t: 'Extended family', d: 'parents, children and other relatives: grandparents, aunts, uncles, cousins' },
  { k: 'singlemom', t: 'Single-parent family', d: 'one parent raises the children alone' },
  { k: 'grandpark', t: 'Grandparent family', d: 'grandparents raise their grandchildren' },
  { e: '👨‍👩‍👧‍👦➕', t: 'Reconstituted (blended) family', d: 'two partners bring children from earlier relationships into one home' },
  { e: '👫🐶', t: 'Childless family', d: 'a couple who live without children, by choice or not' },
  { k: 'friends', t: 'Unconventional family', d: 'a family that does not follow the traditional model: same-sex parents, “chosen family”, friends sharing a home' }
];
const FAM_ACTS = [
  ['play board games', 'We play board games every Friday night.'], ['have a barbecue', 'My uncle has a barbecue every summer.'], ['go hiking', 'Our whole family goes hiking in spring.'],
  ['cook together', 'I love cooking together with my grandma.'], ['watch movies together', 'On Saturdays we watch movies together on the sofa.'], ['celebrate birthdays', 'We celebrate birthdays with a big lunch.'],
  ['go on holiday', 'Every August we go on holiday to the coast.'], ['visit the grandparents', 'We visit the grandparents every other Sunday.'], ['do the chores', 'Everyone does the chores on Saturday morning.'],
  ['have Sunday lunch', 'My in-laws have Sunday lunch at our house.'], ['take family photos', 'We take family photos at every reunion.'], ['go for a walk', 'After dinner we go for a walk together.']
];
const actRow = FAM_ACTS.map(([t, d]) => `<button class="mv-chip" data-d="${d}">${t}</button>`).join('');

/* Slide 4: gerunds. */
const SPOT = [
  ['My cousin enjoys to play video games.', false, 'My cousin enjoys playing video games.'],
  ['We had a good time playing cards.', true, ''],
  ['I have trouble to share a room with my brother.', false, 'I have trouble sharing a room with my brother.'],
  ['My parents insist on paying for dinner.', true, ''],
  ['I feel like to go out tonight.', false, 'I feel like going out tonight.'],
  ['She had a tough time living with her stepbrother.', true, ''],
  ['He avoids to argue with his dad.', false, 'He avoids arguing with his dad.'],
  ['I’m into going out with friends.', true, '']
];

/* Slide 5: gerund or infinitive. */
const SORT_ZONES = [['g', 'verb + -ing (gerund)', 'the next verb ends in -ing'], ['i', 'verb + to + verb (infinitive)', 'the next verb has to']];
const SORT = [
  ['We finished ___ dinner at nine.', 'g'], ['My parents decided ___ to a smaller house.', 'i'], ['Would you mind ___ the table?', 'g'],
  ['I hope ___ my cousins in July.', 'i'], ['She keeps ___ about her ex.', 'g'], ['He wants ___ a family reunion.', 'i'],
  ['They enjoy ___ cards.', 'g'], ['We plan ___ in June.', 'i'], ['I avoid ___ about money.', 'g'], ['She managed ___ calm.', 'i']
];

/* Slide 7: gerund or infinitive gap-fill. */
const GAPS = [
  { t: 'My sister enjoys ___ with her in-laws.', opts: ['talking', 'to talk'], a: 'talking' },
  { t: 'We decided ___ a family reunion.', opts: ['organising', 'to organise'], a: 'to organise' },
  { t: 'Would you mind ___ me with the dishes?', opts: ['helping', 'to help'], a: 'helping' },
  { t: 'I have trouble ___ time for my cousins.', opts: ['finding', 'to find'], a: 'finding' },
  { t: 'My parents insist on ___ for everyone.', opts: ['paying', 'to pay'], a: 'paying' },
  { t: 'We had a good time ___ board games.', opts: ['playing', 'to play'], a: 'playing' },
  { t: 'She hopes ___ her stepbrother this summer.', opts: ['seeing', 'to see'], a: 'to see' },
  { t: 'I feel like ___ out tonight.', opts: ['going', 'to go'], a: 'going' },
  { t: 'He keeps ___ me about my love life.', opts: ['asking', 'to ask'], a: 'asking' },
  { t: 'Remember ___ your grandma tonight!', opts: ['calling', 'to call'], a: 'to call' }
];

/* Slide 8: build the sentence. */
const BUILD = [
  'The upside of being the youngest is that everyone looks after you.',
  'The hard part about living with in-laws is how you share the kitchen.',
  'One advantage of being an only child is that you get all the attention.',
  'The biggest question for step families is whether everyone feels welcome.',
  'The downside of being the oldest is that you must set an example.',
  'The best part of having cousins is what we do together at Christmas.'
];

/* Slide 9: production topics. */
const SUBJECTS = [
  { k: 'extended', t: 'Growing up in an extended family', prompts: ['People: who lives or meets in this family? What are they like? What do they enjoy, avoid or keep doing? (gerunds)', 'Problems or advantages: <i>The upside of being in a big family is that…</i> · <i>The hard part about sharing a home is how…</i>', 'Would you choose this kind of family? Why?'] },
  { k: 'singlemom', t: 'Being raised by a single parent', prompts: ['People: describe a single parent you know. What is their lifestyle like? What do they have a tough time doing?', 'Problems or advantages: <i>The downside of being a single parent is that…</i> · <i>One advantage is that…</i>', 'Would you choose this kind of family? Why?'] },
  { k: 'grandparents', t: 'Living with your grandparents', prompts: ['People: what are grandparents like? What do they insist on doing? What are they into?', 'Problems or advantages: <i>The upside of living with grandparents is that…</i> · <i>The hard part is whether…</i>', 'Would you choose this kind of family? Why?'] },
  { k: 'boardgame', t: 'Being part of a nuclear family', prompts: ['People: describe your parents and siblings. What do they enjoy? What do you have fun doing together?', 'Problems or advantages: <i>The best part of a small family is that…</i> · <i>The downside is that…</i>', 'Would you choose this kind of family? Why?'] },
  { k: 'sisters', t: 'Being the youngest, the oldest or an only child', prompts: ['People: how do you describe the personality of an oldest, a youngest or an only child? What do they keep doing?', 'Problems or advantages: <i>The downside of being an only child is that…</i> · <i>One complicated thing about being the oldest is how…</i>', 'Which one would you choose to be? Why?'] },
  { k: 'camper', t: 'Joining a blended family', prompts: ['People: describe a stepparent or stepbrother. What can be a tough time? What do they feel like doing together?', 'Problems or advantages: <i>The hard part about living with a stepfamily is that…</i> · <i>The upside of a bigger family is that…</i>', 'Would you choose this kind of family? Why?'] },
  { k: 'friends', t: 'Friends as your “chosen family”', prompts: ['People: describe a friend who feels like family. What do you enjoy doing together? What do you avoid talking about?', 'Problems or advantages: <i>The upside of choosing your family is that…</i> · <i>The problem is that…</i>', 'Can friends be as important as family? Why?'] },
  { e: '👫🐶', t: 'A childless couple', prompts: ['People: describe a couple without children. What is their lifestyle like? What do they love doing?', 'Problems or advantages: <i>The upside of living without children is that…</i> · <i>The downside is that…</i>', 'Would you choose this lifestyle? Why?'] }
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
        <div class="so-class"><span>Intermediate 2 · Week 1.1</span><span class="topic">Friends, family and beyond</span></div>
        <div class="hero-strip">${['extended', 'grandparents', 'boardgame', 'hike'].map(k => img(k, '')).join('')}</div>
      </div>
      <h3 style="margin:6px 0 0">${ic('target')} Today’s objectives</h3>
      <div class="grid-2">
        ${OBJECTIVES.map(([icon, t]) => `<div class="card center"><div class="icon-badge" style="margin:0 auto 14px">${ic(icon)}</div><p>${t}</p></div>`).join('')}
      </div>`,
    notes: `
      <p class="when">0:00–0:02 · 2 min · a 40-minute class</p>
      <ul>
        <li>Welcome students to SMART ONLINE. Spin the wheel (<kbd>R</kbd>): one student reads each objective.</li>
        <li>Hook: “Who do you spend most time with: family or friends? What is that person like?” Take two quick answers. Don’t explain any grammar.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Natural answers about people close to them: “My sister, she is very funny.” Cameras on, “Hello!” in the chat.</li></ul>
      <h4>Materials</h4>
      <ul>${CREDITS_NOTE}</ul>`
  },

  /* ---------------- 2 ---------------- */
  {
    section: 'warm', start: 2, dur: 2, title: 'Warm-up: people and lifestyles',
    body: () => `
      <h1>People <em>around us</em></h1>
      <p class="lead big"><b>Look at the photos and answer the questions.</b> What are the people like? What do they enjoy doing? Click <b>Model answer</b> to compare.</p>
      ${warmMasonry()}
      <p class="pf-credit" style="text-align:center">Photos: Wikimedia Commons, free licences (credits in the teacher notes).</p>
      ${picker('warm', { label: 'Who answers?' })}`,
    notes: `
      <p class="when">0:02–0:04 · 2 min · warm-up: describe people and lifestyles (no grammar explanation)</p>
      <ul>
        <li>Spin the wheel: the student chooses a photo and answers the question. Ask a follow-up: “What is their personality like?”</li>
        <li>Click <b>Model answer</b> to compare. The model uses <i>enjoy / love / be into / have fun + -ing</i>, but don’t explain it yet.</li>
        <li>Don’t correct grammar. Note any gerunds you hear; they come back on slides 4 and 5.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Descriptions with adjectives (kind, patient, funny, busy) and activities (playing games, going out). Accept personal opinions.</li></ul>
      <h4>Materials</h4>
      <ul>${CREDITS_NOTE}</ul>`
  },

  /* ---------------- 3 ---------------- */
  {
    section: 'pres', start: 4, dur: 3, title: 'Vocabulary: family tree, types of families and family activities',
    body: () => `
      <h1>Families and <em>beyond</em></h1>
      <h3>👪 Family tree · click a relative!</h3>
      ${treeHtml()}
      <div class="term-def" id="tm-def">${ic('hand-pointing')} Click a word to see what it means.</div>
      <h3>🏡 Types of families</h3>
      <div class="strip">${TYPES.map(t => `<figure>${t.k ? img(t.k, t.t) : `<div class="emo">${t.e}</div>`}<figcaption>${t.t}<small>${t.d}</small></figcaption></figure>`).join('')}</div>
      <h3>🎲 Activities to do with the family · click a phrase!</h3>
      <div class="mv-chips" id="t-act">${actRow}</div>
      <p class="pf-credit" style="text-align:center">Photos: Wikimedia Commons, free licences (credits in the teacher notes).</p>`,
    mount: root => {
      const def = $('#tm-def', root);
      $$('.tr-node', root).forEach(b => b.addEventListener('click', () => {
        $$('.tr-node, .mv-chip', root).forEach(x => x.classList.remove('on')); b.classList.add('on');
        def.innerHTML = `<b>${b.textContent}</b>: ${b.dataset.d}`;
      }));
      $$('.mv-chip', root).forEach(b => b.addEventListener('click', () => {
        $$('.tr-node, .mv-chip', root).forEach(x => x.classList.remove('on')); b.classList.add('on');
        def.innerHTML = `<b>${b.textContent}</b>: ${b.dataset.d}`;
      }));
    },
    notes: `
      <p class="when">0:04–0:07 · 3 min · presentation: vocabulary</p>
      <ul>
        <li><b>Family tree (1 min):</b> click each relative to read the meaning. Colours: teal = blood relatives, orange = step and half family, dark blue = in-laws. Ask: “Who is your sister-in-law? Do you have a stepbrother or a half-sister?”</li>
        <li><b>Types of families (1 min):</b> read the seven types aloud. Ask: “Which type is the most common in your country? Which one is changing?”</li>
        <li><b>Activities (1 min):</b> click each phrase to see an example sentence. Ask for one real example: “What do you do with your family every weekend?”</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Students use the words in context: “My mother-in-law lives with us.” “I come from an extended family.” “We have a barbecue every summer.”</li></ul>
      <h4>Materials</h4>
      <ul>${CREDITS_NOTE}</ul>`
  },

  /* ---------------- 4 ---------------- */
  {
    section: 'pres', start: 7, dur: 4, title: 'Discover: how people talk about family life',
    body: () => `
      <h1>Family life, <em>in their words</em></h1>
      <p class="lead big"><b>Mia and Leo are talking about their families.</b> Click <b>Next message</b> and read their chat. What do you notice about the highlighted words?</p>
      ${chat('fam', [
        { s: 'Mia', t: 'I really enjoy [[key|spending]] Sundays with my grandparents.' },
        { s: 'Leo', t: 'Lucky you! I avoid [[key|going]] to big family dinners. I can’t stand [[key|listening]] to the same stories!' },
        { s: 'Mia', t: 'My brother keeps [[key|asking]] about my love life, and my mum insists on [[key|helping]] me with everything.' },
        { s: 'Leo', t: 'I’m into [[key|going out]] with friends, but we have a tough time [[key|finding]] a free evening.' },
        { s: 'Mia', t: 'I feel like [[key|having]] a quiet weekend. Then we will have a good time [[key|cooking]] together!' }
      ], { right: 'Leo', avatars: { Mia: 'heart', Leo: 'users-three' }, title: 'Mia and Leo', compact: true })}

      <p class="lead big" style="margin-top:20px"><b>Look at the examples in each group.</b> What do they have in common? What comes <b>after</b> each verb or expression?</p>
      <div class="gt-tabs" id="gt-tabs">
        <button class="gt-tab on" data-g="0">${ic('users-three')} Group A</button>
        <button class="gt-tab t2" data-g="1">${ic('users-three')} Group B</button>
        <button class="gt-tab t3" data-g="2">${ic('users-three')} Group C</button>
      </div>
      <div class="gt-panel" id="gt-panel"></div>
      <div class="card"><h4>${ic('lightbulb')} Think and talk</h4><p class="small">What form of the verb comes after each verb or expression? In Group B, what word comes <b>before</b> the <i>-ing</i> form (<i>on, into, like</i>)? In Group C, is there any word between the expression and the <i>-ing</i> form (<i>to, in, at</i>)? Don’t answer yet: click <b>Show what we discovered</b>.</p></div>
      ${reveal('Show what we discovered', `<div class="card tint discovery"><h4>${ic('lightbulb')} What we discovered: verbs and expressions + -ing (gerunds)</h4>
        <div class="table-wrap"><table>
          <tr><th>Pattern</th><th>Examples</th></tr>
          <tr><td><b>verb + -ing</b></td><td><i>enjoy, avoid, mind, keep, finish, can’t stand, miss, imagine, consider</i><br>My aunt <b>enjoys cooking</b> for the family.</td></tr>
          <tr><td><b>verb / adjective + preposition + -ing</b></td><td><i>insist on, be into, look forward to, be good at, be tired of</i><br>Dad <b>insists on paying</b>. My sister <b>is into doing</b> yoga.</td></tr>
          <tr><td><b>feel like + -ing</b> (= want to, informal)</td><td>I <b>feel like going</b> out tonight.</td></tr>
          <tr><td><b>have trouble / difficulty / a tough (hard) time + -ing</b></td><td>We <b>have trouble finding</b> time. (no <i>to</i>, no <i>in</i>)</td></tr>
          <tr><td><b>have fun / a good (great) time + -ing</b></td><td>They <b>had a good time playing</b> cards. (no <i>to</i>)</td></tr>
        </table></div>
        <p class="note"><b>After a preposition we always use the -ing form.</b> Common mistakes: <s>I enjoy to cook</s> → <i>I enjoy cooking</i> · <s>I have trouble to find</s> → <i>I have trouble finding</i>. To describe people: <i>My uncle is the kind of person who enjoys…, avoids…, can’t stand…, is into…</i></p>
      </div>`)}
      <h3>Now spot the mistakes: click the incorrect sentences, then check</h3>
      <div class="row"><span class="scoreboard">Right <b id="sp-score">0/${SPOT.length}</b></span><button class="btn" id="sp-check">${ic('check-circle')} Check</button><button class="btn ghost" id="sp-reset">${ic('arrow-counter-clockwise')} Reset</button></div>
      <div class="sp-list" id="sp-list"></div>`,
    mount: root => {
      const GT = [
        ['My aunt <b>enjoys cooking</b> for the whole family.', 'My brother <b>avoids arguing</b> with our dad.', 'My cousin <b>keeps borrowing</b> my clothes.', 'I <b>can’t stand waiting</b> for slow people.'],
        ['Dad <b>insists on paying</b> for everyone.', 'My sister <b>is into doing</b> yoga.', 'I <b>feel like going</b> out tonight.'],
        ['We <b>have trouble finding</b> a time to meet.', 'She <b>had a tough time living</b> with her stepbrother.', 'They <b>had a good time playing</b> cards.', 'We <b>have fun cooking</b> together.']
      ];
      const gp = $('#gt-panel', root), tabs = $$('.gt-tab', root);
      const showG = i => {
        tabs.forEach((t, k) => t.classList.toggle('on', k === i));
        gp.className = 'gt-panel g' + i;
        gp.innerHTML = GT[i].map((t, k) => `<p class="gt-s" style="animation-delay:${k * 0.12}s">${t}</p>`).join('');
      };
      tabs.forEach((t, i) => t.addEventListener('click', () => showG(i)));
      showG(0);
      const list = $('#sp-list', root), score = $('#sp-score', root);
      const build = () => {
        score.textContent = `0/${SPOT.length}`;
        list.innerHTML = SPOT.map(([t], i) => `<button class="sp-item" data-i="${i}">${t}</button>`).join('');
        $$('.sp-item', list).forEach(b => b.addEventListener('click', () => { if (!list.dataset.done) b.classList.toggle('sel'); }));
        delete list.dataset.done;
      };
      $('#sp-check', root).addEventListener('click', () => {
        if (list.dataset.done) return;
        list.dataset.done = 1; let right = 0;
        $$('.sp-item', list).forEach(b => {
          const [, ok, fix] = SPOT[+b.dataset.i], sel = b.classList.contains('sel');
          b.classList.remove('sel');
          if (ok) { if (sel) { b.classList.add('bad'); b.insertAdjacentHTML('beforeend', '<small>This one is correct.</small>'); } else { b.classList.add('good'); right++; } }
          else { b.classList.add(sel ? 'good' : 'miss'); b.insertAdjacentHTML('beforeend', `<small>${fix}</small>`); if (sel) right++; }
        });
        score.textContent = `${right}/${SPOT.length}`;
        if (right === SPOT.length) confetti(40);
      });
      $('#sp-reset', root).addEventListener('click', build);
      build();
    },
    notes: `
      <p class="when">0:07–0:11 · 4 min · presentation (inductive): gerunds after verbs and expressions</p>
      <ul>
        <li><b>Situation (1 min):</b> click <b>Next message</b> to read the chat between Mia and Leo, then <b>Highlight today’s words</b>. Ask: “What do you notice about the verbs after <i>enjoy, avoid, insist on, have a tough time</i>?” Don’t explain yet.</li>
        <li><b>Notice (1 min):</b> groups A, B and C. Students discuss in pairs (breakout) or in the chat. Collect ideas <b>without</b> confirming.</li>
        <li><b>Discover (1 min):</b> click <b>Show what we discovered</b>. Stress: after a preposition, always <i>-ing</i>; <i>have trouble / fun</i> need no <i>to</i> or <i>in</i>. Use the last line to describe people (objective 1).</li>
        <li><b>Spot the mistakes (1 min):</b> spin the wheel; students choose the incorrect sentences and click <b>Check</b>. Wrong ones show the correction.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Group A: verb + -ing · B: preposition + -ing · C: expression + -ing, no <i>to</i>. Incorrect sentences: 1, 3, 5 and 7 (<i>enjoys playing, have trouble sharing, feel like going out, avoids arguing</i>). Typical errors: “I enjoy to cook”, “I have trouble to find”, “I had fun to play”.</li></ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 5 ---------------- */
  {
    section: 'pres', start: 11, dur: 4, title: 'Discover: habits, plans and memories',
    body: () => `
      <h1>Habits, plans <em>and memories</em></h1>
      <div class="banner">${img('hike', 'Friends walking together')}</div>
      <p class="lead big"><b>Look at the examples in each group.</b> What follows each verb? What do you notice?</p>
      <div class="pt-grid3">
        <div class="card rule-card"><h4>${ic('users-three')} Group A</h4>
          <p class="ex">My sister ${hl('enjoys planning')} family trips.</p>
          <p class="ex">I ${hl('avoid talking')} about money at dinner.</p>
          <p class="ex">Would you ${hl('mind passing')} the salt?</p>
          <p class="ex">He ${hl('keeps calling')} his stepmom “Mrs Lee”.</p>
          <p class="ex">We ${hl('finished cooking')} at six.</p></div>
        <div class="card rule-card r2"><h4>${ic('users-three')} Group B</h4>
          <p class="ex">We ${hl('want to organise')} a family reunion.</p>
          <p class="ex">My parents ${hl('decided to move')} in with my grandma.</p>
          <p class="ex">I ${hl('hope to visit')} my cousins in July.</p>
          <p class="ex">She ${hl('planned to surprise')} her in-laws.</p>
          <p class="ex">He ${hl('managed to stay')} calm at dinner.</p></div>
        <div class="card rule-card r3"><h4>${ic('users-three')} Group C</h4>
          <p class="ex">We ${hl('like having')} dinner together.</p>
          <p class="ex">We ${hl('like to have')} dinner together.</p>
          <p class="ex">I ${hl('remember meeting')} my stepdad for the first time.</p>
          <p class="ex">${hl('Remember to call')} your grandma!</p></div>
      </div>
      <div class="card"><h4>${ic('lightbulb')} Think and talk</h4><p class="small">What pattern follows the verbs in Group A? And in Group B? In Group C, is the meaning the same in <i>like having / like to have</i>? And in <i>remember meeting / remember to call</i>? Don’t answer yet: click <b>Show what we discovered</b>.</p></div>
      ${reveal('Show what we discovered', `<div class="card tint discovery"><h4>${ic('lightbulb')} What we discovered: gerund or infinitive?</h4>
        <div class="table-wrap"><table>
          <tr><th>Verb pattern</th><th>Common verbs</th><th>Example</th></tr>
          <tr><td><b>verb + -ing</b> only</td><td><b>enjoy, avoid, mind, keep, finish</b> · can’t stand, miss, imagine, consider, suggest</td><td><i>He avoids <b>talking</b> about it.</i></td></tr>
          <tr><td><b>verb + to + verb</b> only</td><td><b>want, decide, hope, plan, manage</b> · need, afford, refuse, promise, agree</td><td><i>We decided <b>to move</b>.</i></td></tr>
          <tr><td>either form, <b>same meaning</b></td><td>like, love, hate, prefer, start, begin, continue</td><td><i>We like <b>having</b> / <b>to have</b> dinner together.</i></td></tr>
          <tr><td>either form, <b>different meaning</b></td><td>remember, forget, stop, try</td><td><i>I remember <b>meeting</b> him (a memory)</i> · <i>Remember <b>to call</b> her (a task)</i></td></tr>
        </table></div>
        <p class="note">A 10-verb starter list: <b>enjoy, avoid, mind, keep, finish + want, decide, hope, plan, manage</b>. <i>Stop talking</i> = end the action; <i>stop to talk</i> = stop in order to talk. <i>Would like / would love</i> are followed by <b>to</b>: <i>I’d love to visit you.</i></p>
      </div>`)}
      <h3>Now sort: click a sentence, then click its box</h3>
      <div class="row"><span class="scoreboard">Sorted <b id="so-score">0/${SORT.length}</b></span><button class="btn ghost" id="so-reset">${ic('arrow-counter-clockwise')} Reset</button></div>
      <div class="so-chips" id="so-chips"></div>
      <div class="so-zones" id="so-zones"></div>`,
    mount: root => {
      const chipsEl = $('#so-chips', root), zonesEl = $('#so-zones', root), score = $('#so-score', root);
      let sel = null, done = 0;
      const build = () => {
        sel = null; done = 0; score.textContent = `0/${SORT.length}`;
        chipsEl.innerHTML = shuffle(SORT).map(([t, z]) => `<button class="so-chip" data-z="${z}">${t}</button>`).join('');
        zonesEl.innerHTML = SORT_ZONES.map(([z, name, sub]) => `<button class="so-zone" data-z="${z}"><b>${name}</b><small>${sub}</small><span class="got"></span></button>`).join('');
        $$('.so-chip', chipsEl).forEach(c => c.addEventListener('click', () => {
          if (c.disabled) return;
          $$('.so-chip', chipsEl).forEach(x => x.classList.remove('sel')); c.classList.add('sel'); sel = c;
        }));
        $$('.so-zone', zonesEl).forEach(z => z.addEventListener('click', () => {
          if (!sel) return;
          if (sel.dataset.z === z.dataset.z) {
            const sp = document.createElement('span'); sp.textContent = sel.textContent; $('.got', z).appendChild(sp);
            sel.disabled = true; sel.classList.remove('sel'); sel = null; score.textContent = `${++done}/${SORT.length}`;
            if (done === SORT.length) confetti(40);
          } else { z.classList.add('shake'); setTimeout(() => z.classList.remove('shake'), 350); }
        }));
      };
      $('#so-reset', root).addEventListener('click', build);
      build();
    },
    notes: `
      <p class="when">0:11–0:15 · 4 min · presentation (inductive): verbs followed by gerunds and infinitives</p>
      <ul>
        <li><b>Notice (1 min 30 s):</b> look at the three groups. Students discuss in pairs (breakout) or in the chat: what follows each verb? Is <i>like having / like to have</i> the same? And <i>remember meeting / remember to call</i>? Collect ideas <b>without</b> confirming.</li>
        <li><b>Discover (1 min 30 s):</b> click <b>Show what we discovered</b>. Give the 10 starter verbs and the two groups with both forms. Link with slide 4: <i>enjoy, avoid, keep</i> are the same verbs.</li>
        <li><b>Sort (1 min):</b> spin the wheel; the student reads a sentence, says “-ing” or “to + verb”, clicks the sentence and then its box. A wrong box shakes.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>A: verb + -ing · B: verb + to + verb · like having = like to have (same) · remember meeting ≠ remember to call (a memory vs a task). Sorting: -ing – finished, mind, keeps, enjoy, avoid · to + verb – decided, hope, wants, plan, managed. Typical errors: “I enjoy to cook”, “She decided moving”, “I want going”.</li></ul>
      <h4>Materials</h4>
      <ul>${CREDITS_NOTE}</ul>`
  },

  /* ---------------- 6 ---------------- */
  {
    section: 'pres', start: 15, dur: 5, title: 'Discover: the good and the hard sides of families',
    body: () => `
      <h1>The good and the <em>not so good</em></h1>
      <p class="lead big"><b>Every family has good and hard sides.</b> Look at the examples in each group. What do you notice about the highlighted parts?</p>
      <div class="pt-grid2">
        <div class="card rule-card"><h4>${ic('users-three')} Group A</h4>
          <p class="ex">The downside of being an only child is ${hl('that you can feel lonely')}.</p>
          <p class="ex">One advantage about being the youngest sibling is ${hl('that someone always helps you')}.</p>
          <p class="ex">The upside of being a young parent is ${hl('that you have lots of energy')}.</p>
          <p class="ex">The hard part about living with your stepfamily is ${hl('that everyone has different rules')}.</p></div>
        <div class="card rule-card r2"><h4>${ic('users-three')} Group B</h4>
          <p class="ex">One complicated thing about being the oldest brother is ${hl('how you set an example')}.</p>
          <p class="ex">The big question for blended families is ${hl('whether everybody accepts the new rules')}.</p>
          <p class="ex">The best part of living near your grandparents is ${hl('what you learn from them')}.</p>
          <p class="ex">A worry about being in a large family is ${hl('who pays for everything')}.</p></div>
      </div>
      <div class="card"><h4>${ic('lightbulb')} Think and talk</h4><p class="small">What word introduces the highlighted part in Group A? And in Group B? After that word, is the word order like a <b>statement</b> (subject + verb) or like a <b>question</b>? What comes before <i>is</i> (<i>of / about + being / living</i>)? Don’t answer yet: click <b>Show what we discovered</b>.</p></div>
      ${reveal('Show what we discovered', `<div class="card tint discovery"><h4>${ic('lightbulb')} What we discovered: noun clauses after be</h4>
        <span class="formula">the upside / downside / advantage / hard part / complicated thing + of / about + being / living / having … + is + noun clause</span>
        <div class="table-wrap"><table>
          <tr><th>The noun clause begins with…</th><th>Meaning</th><th>Example</th></tr>
          <tr><td><b>that</b> + subject + verb</td><td>a fact or idea</td><td><i>The downside is <b>that you feel lonely</b>.</i> (in speech, <i>that</i> can be left out)</td></tr>
          <tr><td><b>how / what / who / why / where</b> + subject + verb</td><td>a question word becomes part of the sentence</td><td><i>The hard part is <b>how you share the kitchen</b>.</i></td></tr>
          <tr><td><b>whether</b> (or <b>if</b>) + subject + verb</td><td>a yes / no question</td><td><i>The question is <b>whether everybody feels welcome</b>.</i></td></tr>
        </table></div>
        <p class="note">The noun clause is <b>part of the sentence</b>, so it has statement word order: <s>The question is where will we live</s> → <i>The question is where we will live</i>. The first part uses a gerund (<i>of being, about living</i>), the same -ing form we studied today.</p>
      </div>`)}
      <h3>Your turn: finish each idea with a noun clause</h3>
      <div class="prompt-set">
        ${cueRow('The downside of being an only child is …', 'The downside of being an only child is that you can feel lonely sometimes.')}
        ${cueRow('The upside of being the oldest sibling is …', 'The upside of being the oldest sibling is that you are often more independent.')}
        ${cueRow('The hard part about living with your grandparents is …', 'The hard part about living with your grandparents is how you keep your privacy.')}
      </div>
      ${picker('nc', { label: 'Who answers?' })}`,
    notes: `
      <p class="when">0:15–0:20 · 5 min · presentation (inductive): noun clauses after be</p>
      <ul>
        <li><b>Notice (1 min 30 s):</b> read the examples aloud, then students discuss in pairs (breakout) or in the chat what introduces the clause and the word order. Collect ideas <b>without</b> confirming.</li>
        <li><b>Discover (1 min):</b> click <b>Show what we discovered</b>. Give the formula and the three introducers: <i>that</i>, a question word, <i>whether / if</i>. Stress statement word order.</li>
        <li><b>Your turn (1 min 30 s):</b> spin the wheel; the student finishes the idea aloud, then click <b>Model</b> to compare. Accept any logical idea.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>A: <i>that</i> + subject + verb · B: how / whether / what / who + subject + verb · statement word order. Typical errors: “is how do you share”, “is that to feel lonely”, “the downside of be an only child”, “the question is if will we move”.</li></ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 7 ---------------- */
  {
    section: 'prac', start: 20, dur: 4, title: 'Controlled practice: gerund or infinitive',
    body: () => `
      <h1>Choose the <em>right form</em></h1>
      <p class="lead big"><b>Complete the sentences. Click the right option for each gap.</b></p>
      ${gapfill('cp', GAPS, { buttons: true })}`,
    notes: `
      <p class="when">0:20–0:24 · 4 min · controlled practice: verbs and expressions + gerund or infinitive</p>
      <ul>
        <li><b>Think (30 s):</b> everyone reads silently and decides. No answers yet.</li>
        <li><b>Student turns:</b> spin the wheel; the student says the whole sentence and explains the choice (“<i>insist on</i> is a preposition, so <i>-ing</i>”). Click the option.</li>
        <li>For each answer ask: “Is there a preposition? Is it <i>have trouble</i> or <i>decide</i>?”</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>talking · to organise · helping · finding · paying · playing · to see · going · asking · to call. Common errors: “enjoys to talk”, “decided organising”, “insist on to pay”, “have trouble to find”.</li></ul>
      <h4>Materials</h4>
      <ul><li>None: the answer buttons are visible when sharing the screen.</li></ul>`
  },

  /* ---------------- 8 ---------------- */
  {
    section: 'prac', start: 24, dur: 5, title: 'Semi-controlled practice: build and complete noun clauses',
    body: () => `
      <h1>Build the <em>sentence</em></h1>
      <h3>1. Click the words in the right order</h3>
      <div class="row"><span class="scoreboard">Built <b id="sb-score">0/${BUILD.length}</b></span><button class="btn ghost" id="sb-reset">${ic('arrow-counter-clockwise')} Reset</button></div>
      <div id="sb-list" class="sb-list"></div>
      <h3>2. Now you: complete each idea about the family</h3>
      <div class="prompt-set">
        ${cueRow('The upside of being a grandparent …', 'The upside of being a grandparent is that you can spoil your grandchildren.')}
        ${cueRow('The hard part about living with flatmates …', 'The hard part about living with flatmates is how you share the chores.')}
        ${cueRow('The downside of being a young parent …', 'The downside of being a young parent is that you have less free time.')}
        ${cueRow('One complicated thing about having a big family …', 'One complicated thing about having a big family is whether everyone can meet on the same day.')}
      </div>`,
    mount: root => {
      const list = $('#sb-list', root), score = $('#sb-score', root);
      let done = 0;
      const build = () => {
        done = 0; score.textContent = `0/${BUILD.length}`;
        list.innerHTML = BUILD.map((t, i) => `<div class="card sb-row" data-i="${i}">
          <span class="sb-num">${i + 1}</span>
          <div class="sb-body"><div class="sb-line"></div><div class="sb-tiles">${shuffle(t.split(' ').map((w, k) => [w, k])).map(([w, k]) => `<button class="sb-tile" data-k="${k}">${w}</button>`).join('')}</div></div>
          <button class="btn ghost sb-undo" title="Undo">${ic('arrow-u-up-left')}</button>
        </div>`).join('');
        $$('.sb-row', list).forEach(row => {
          const target = BUILD[+row.dataset.i].split(' '), line = $('.sb-line', row), picked = [];
          const paint = () => {
            line.textContent = picked.map(k => target[k]).join(' ');
            const full = picked.length === target.length;
            row.classList.toggle('full', full);
            if (full) {
              const ok = picked.every((k, n) => target[k] === target[n]);
              row.classList.toggle('ok', ok); row.classList.toggle('bad', !ok);
              if (ok && !row.dataset.done) { row.dataset.done = 1; score.textContent = `${++done}/${BUILD.length}`; if (done === BUILD.length) confetti(40); }
            } else { row.classList.remove('ok', 'bad'); }
          };
          $$('.sb-tile', row).forEach(b => b.addEventListener('click', () => {
            if (row.dataset.done) return;
            picked.push(+b.dataset.k); b.disabled = true; paint();
          }));
          $('.sb-undo', row).addEventListener('click', () => {
            if (row.dataset.done || !picked.length) return;
            const k = picked.pop(); $(`.sb-tile[data-k="${k}"]`, row).disabled = false; paint();
          });
        });
      };
      $('#sb-reset', root).addEventListener('click', build);
      build();
    },
    notes: `
      <p class="when">0:24–0:29 · 5 min · semi-controlled practice: noun clauses after be</p>
      <ul>
        <li><b>Build (2 min):</b> spin the wheel; the student says the sentence, then clicks the words in order. A full line turns green if it is right and orange if not (undo with the arrow).</li>
        <li><b>Complete (2 min):</b> the student finishes each idea aloud, then click <b>Model</b> to compare. Accept other correct answers.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>The six sentences are on the slide. Typical errors: “is how do you share”, “is that to get”, “whether does everyone feel welcome”, a missing <i>that</i> after <i>is</i> in formal writing.</li></ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 9 ---------------- */
  {
    section: 'prod', start: 29, dur: 8, title: 'Production: which family would you choose?',
    body: () => `
      <h1>Which family <em>would you choose?</em></h1>
      <p class="lead big"><b>One student at a time.</b> 1) Show a topic and read the three prompts. 2) Prepare your ideas. 3) Speak: <b>describe</b> the people and their lifestyle using gerunds, then discuss the <b>problems or advantages</b> using noun clauses after <b>be</b>.</p>
      <div class="pf-stage">
        <div class="pf-left">
          <div class="pf-photo" id="pf-photo"><span class="pf-q">?</span></div>
          <div class="row" style="justify-content:center;margin-top:14px">
            <button class="btn" id="pf-show">${ic('image')} Show a topic</button>
            <button class="btn line" id="pf-names">${ic('users-three')} Wheel of names</button>
          </div>
          <p class="small muted" style="text-align:center;margin-top:6px" id="pf-left">0/${SUBJECTS.length} topics shown</p>
        </div>
        <div class="pf-right" style="display:grid;gap:14px">
          <div class="card pf-info" id="pf-info"><h3 class="pf-name">Your topic</h3><p class="small muted">Click <b>Show a topic</b> to see a photo and three prompts.</p></div>
          ${timerDemo(60, '1 · Prepare your ideas (1 min)', 'Make notes: people, problems or advantages, your choice')}
          ${timerDemo(90, '2 · Speak (1 min 30 s)', 'Use at least two gerunds and two noun clauses after be')}
        </div>
      </div>
      <div class="card"><h4>${ic('chat-circle-dots')} Useful language</h4><p class="small">
        <b>Describing people:</b> My aunt is the kind of person who enjoys… · He can’t stand… · She keeps… · They insist on… · We have a good time / fun… · I have a tough time…<br>
        <b>Problems and advantages:</b> The upside of being… is that… · The downside of living with… is that… · The hard part about… is how… · One complicated thing about… is whether…<br>
        <b>Opinion:</b> I would choose… because… · I wouldn’t feel like…</p></div>
      <p class="pf-credit" style="text-align:center">Photos are only illustrations. Wikimedia Commons, free licences (credits in the teacher notes).</p>`,
    mount: root => {
      const box = $('#pf-photo', root), info = $('#pf-info', root), btn = $('#pf-show', root), left = $('#pf-left', root);
      let deck = [], shown = 0;
      const reset = () => { deck = shuffle(SUBJECTS.map((_, i) => i)); shown = 0; box.innerHTML = '<span class="pf-q">?</span>'; left.textContent = `0/${SUBJECTS.length} topics shown`; };
      btn.addEventListener('click', () => {
        if (!deck.length) reset();
        const s = SUBJECTS[deck.pop()]; shown++;
        box.innerHTML = s.k ? img(s.k, s.t) : `<span class="pf-emoji">${s.e}</span>`;
        info.innerHTML = `<h3 class="pf-name">${s.t}</h3><ol class="pf-src">${s.prompts.map(x => `<li>${x}</li>`).join('')}</ol>${s.k ? `<p class="pf-credit">Photo: ${credit(s.k)} · Wikimedia Commons</p>` : ''}`;
        left.textContent = `${shown}/${SUBJECTS.length} topics shown`;
        confetti(15);
      });
      $('#pf-names', root).addEventListener('click', () => { if (typeof Wheel !== 'undefined') Wheel.open(); });
      reset();
    },
    notes: `
      <p class="when">0:29–0:37 · 8 min · production: which family would you choose? (individual speaking)</p>
      <ul>
        <li><b>Model (1 min):</b> click <b>Show a topic</b> yourself, start the 1-minute timer and think aloud: “My uncle is the kind of person who enjoys cooking for everyone and can’t stand eating alone. The upside of growing up in an extended family is that you are never lonely. The hard part is how you find privacy.” Then speak for 30 seconds.</li>
        <li><b>Turns (6 min):</b> click <b>Wheel of names</b> to choose the student, then <b>Show a topic</b>. <b>Step 1:</b> start the <b>1-minute preparation timer</b>; the student notes people, problems or advantages, and a choice. <b>Step 2:</b> start the <b>90-second speaking timer</b>: the student describes the people (gerunds) and discusses the family type (noun clauses after <i>be</i>). Aim for 3–4 students.</li>
        <li><b>Feedback (1 min):</b> correct only the key structures (<i>enjoy + -ing</i>, <i>have trouble + -ing</i>, <i>is that + subject + verb</i>, statement word order). Give each student one positive comment.</li>
        <li><b>Short on time:</b> everyone prepares at the same time and two students speak; the rest write one sentence with <i>The upside of … is that…</i> in the chat (waterfall <kbd>W</kbd>).</li>
        <li>The prompts are speaking prompts, not facts: the student may use personal experience and opinions. Respect students’ own family situations: they can speak about a friend, a TV family or an imaginary one.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>“My grandparents are very patient. They enjoy cooking and they insist on feeding everyone. The upside of living with grandparents is that someone is always at home. The downside is that you don’t have much privacy. I wouldn’t choose it because I feel like having my own space.”</li></ul>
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
            <li><label><input type="checkbox" data-hw="a"><span><b>Practice online:</b> <a href="https://learnenglish.britishcouncil.org/grammar-gerund-or-infinitive" target="_blank" rel="noopener">British Council: Grammar: gerund or infinitive</a>. Read the explanation and do the exercises.</span></label></li>
            <li><label><input type="checkbox" data-hw="b"><span><b>Practice online:</b> <a href="https://www.learnenglishfeelgood.com/esl-noun-clauses1.html" target="_blank" rel="noopener">LearnEnglishFeelGood: Noun clauses exercise 1</a>. Then write 6 sentences about families with <i>The upside / downside of … is that…</i>.</span></label></li>
          </ul>
          <button class="btn" data-act="download">${ic('download-simple')} Download homework sheet</button>
        </div>
      </div>
      <div class="card fb-card" style="padding:26px 24px">
        <h4 style="justify-content:center;font-size:clamp(20px,2.4vw,28px)">${ic('chat-teardrop-text')} Class feedback</h4>
        <p style="margin:0;font-size:17px">Your opinion helps us improve. It takes one minute!</p>
        <a class="btn" href="${FEEDBACK_URL}" target="_blank" rel="noopener">${ic('arrow-square-out')} Give your feedback</a>
      </div>
      <div class="card tint" style="text-align:center;padding:36px 32px">
        <p style="font-size:clamp(22px,2.6vw,30px);font-weight:800;color:var(--ink);margin-bottom:10px">Thank you for participating in this class!</p>
        <h4 style="justify-content:center;font-size:clamp(24px,3vw,36px);font-weight:900">Enjoy your family and friends, and see you at SMART ONLINE! 👨‍👩‍👧‍👦💬🏡</h4>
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
      $('[data-act=download]', root).addEventListener('click', () => downloadText('Intermediate-2-Week-1-1-Homework.txt', HOMEWORK_TEXT));
    },
    notes: `
      <p class="when">0:37–0:40 · 3 min</p>
      <ul>
        <li><b>Vote:</b> one student reads each objective. Students tell you in the chat (or with 1, 2 or 3 fingers) if it is <i>Not yet</i>, <i>Almost</i> or <i>I’ve got it</i>. Click the button once for each vote; the bars show the class result. If many say “Not yet”, give one more example.</li>
        <li>Share 2–3 errors you noted on slides 7–9 and let the class correct them.</li>
        <li><b>Class feedback:</b> share the feedback link (the button opens the form) and give students one minute to answer.</li>
        <li>Show the two websites; send the downloaded sheet with the links after class.</li>
      </ul>
      <h4>Materials</h4>
      <ul><li>Homework sheet (download button), the websites and the class feedback link.</li></ul>`
  }
];

const HOMEWORK_TEXT = `SMART ONLINE · INTERMEDIATE 2 · WEEK 1.1 · FRIENDS, FAMILY AND BEYOND · HOMEWORK

PRACTICE ONLINE (free)
   1) British Council - Grammar: gerund or infinitive
      https://learnenglish.britishcouncil.org/grammar-gerund-or-infinitive
      Read the explanation and do the exercises.
   2) LearnEnglishFeelGood - Noun clauses exercise 1
      https://www.learnenglishfeelgood.com/esl-noun-clauses1.html
   Then write 6 sentences about families with: The upside / downside of ... is that ...

Useful patterns
   verb + -ing:               enjoy, avoid, mind, keep, finish, can't stand        My aunt enjoys cooking for the family.
   preposition + -ing:        insist on, be into, look forward to                  Dad insists on paying. My sister is into doing yoga.
   feel like + -ing:          I feel like going out tonight.
   have trouble / a tough time + -ing:   We have trouble finding time. She had a tough time living with her stepbrother.
   have fun / a good time + -ing:        They had a good time playing cards.
   verb + to + verb:          want, decide, hope, plan, manage                     We decided to move.
   both forms, same meaning:  like, love, hate, prefer, start, begin               We like having / to have dinner together.
   both forms, different meaning: remember, forget, stop, try                      I remember meeting him. / Remember to call her.
   Noun clauses after be:     the upside / downside / advantage / hard part / complicated thing + of / about + being / living / having ... + is + that / how / what / who / whether + subject + verb
      The downside of being an only child is that you can feel lonely.
      The hard part about living with in-laws is how you share the kitchen.
      The question for blended families is whether everyone feels welcome.   (statement word order, not a question)
   Vocabulary: family tree (grandparents, aunt, uncle, cousin, niece, nephew, stepmother, stepfather, stepsister, stepbrother, half-sister, half-brother, mother-in-law, father-in-law, sister-in-law, brother-in-law);
      types of families (nuclear, extended, single-parent, grandparent, reconstituted / blended, childless, unconventional);
      activities (play board games, have a barbecue, go hiking, cook together, celebrate birthdays, go on holiday, visit the grandparents, do the chores).
`;
