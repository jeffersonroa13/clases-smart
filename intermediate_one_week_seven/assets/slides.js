'use strict';

/* ============================================================
   Audio: one short clip at the end of the presentation (synthetic voices;
   drop audio/FP.mp3 next to index.html to use a recording)
   ============================================================ */
const CLIPS = {
  FP: {
    title: 'Fired for an angry post?', level: 'B1', length: '55 s', rate: .92,
    lines: [
      { s: 'Mia', v: 'f2', t: 'Did you hear about Dan? He lost his job after an angry post about the company.' },
      { s: 'Leo', v: 'm', t: 'Oh no! His boss [[key|must have been]] furious. Dan has a [[key|quick temper]], hasn’t he? He [[key|should have waited]] before posting.' },
      { s: 'Mia', v: 'f2', t: 'He [[key|might have been in a black mood]] that day. If he [[key|had waited]] a few hours, he [[key|wouldn’t have lost]] his job. I think the company [[key|went too far]]. They [[key|shouldn’t have fired]] him straight away.' },
      { s: 'Leo', v: 'm', t: 'I disagree. He [[key|could have talked]] to his boss first. In my opinion, the company was right. A post like that can hurt a business, can’t it?' },
      { s: 'Mia', v: 'f2', t: 'Well, I’m against firing people for one post. Everybody can [[key|lose control]] sometimes, can’t they?' },
      { s: 'Leo', v: 'm', t: 'I see your point, but a public post can really damage a company.' }
    ]
  }
};

/* ============================================================
   Slides
   section: warm | pres | prac | prod
   start / dur in minutes from lesson start
   ============================================================ */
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

// Dark colours keep white text. Coral (production) needs dark text.
(() => {
  const L = 'body.smart[data-lesson="intermediate_one_week_seven"]';
  const dark = { warm: '#8A001B', pres: '#4E0055', prac: '#6A003B', prod: '#B60025' };
  const css = Object.entries(dark).map(([k, v]) => `${L}[data-section="${k}"] { --accent-dark: ${v}; }`).join('\n') + `
${L}[data-section="prod"] .btn:not(.ghost):not(.line), ${L}[data-section="prod"] .tool:not(.ghost), ${L}[data-section="prod"] .nav-btn.primary,
${L}[data-section="prod"] .kicker-chip, ${L}[data-section="prod"] .notes-body .when, ${L}[data-section="prod"] .prow.top .num,
${L}[data-section="prod"] .steps li.done::before, ${L}[data-section="prod"] .mcard.sel .tagnum, ${L}[data-section="prod"] .progress button.current > span,
${L}[data-section="prod"] .tile-head .tile-n { color: var(--ink); text-shadow: none; }
${L} .scoreboard b { color: var(--ink); }
${L} .sb-list { display: grid; gap: 12px; }
${L} .sb-row { display: grid; grid-template-columns: 38px 1fr 48px; gap: 12px; align-items: center; padding: 12px 14px; transition: border-color .2s, background .2s; }
${L} .sb-num { width: 34px; height: 34px; border-radius: 10px; background: #EBD9F0; display: grid; place-items: center; font-weight: 800; color: #4E0055; }
${L} .sb-line { min-height: 36px; border-bottom: 3px solid var(--line-strong); font-size: 19px; font-weight: 700; padding: 4px 2px; margin-bottom: 8px; }
${L} .sb-tiles { display: flex; flex-wrap: wrap; gap: 8px; }
${L} .sb-tile { border: 2px solid var(--line-strong); background: #F9D9DF; color: var(--ink); border-radius: 10px; padding: 6px 14px; font: inherit; font-weight: 800; font-size: 16px; cursor: pointer; box-shadow: 0 3px 0 #D9AFC0; }
${L} .sb-tile:disabled { opacity: .25; cursor: default; box-shadow: none; }
${L} .sb-row.ok { background: #EBD9F0; border-color: #65006E; }
${L} .sb-row.ok .sb-line { border-bottom-color: #65006E; color: #4E0055; }
${L} .sb-row.bad { background: #F8C9D2; border-color: #B60025; }
${L} .pv-tag { display: inline-block; border-radius: 999px; padding: 2px 12px; font-size: 13px; font-weight: 800; margin-right: 6px; }
${L} .pv-tag.t { background: #EBD9F0; color: #4E0055; }
${L} .pv-tag.s { background: #F9D9DF; color: #8A001B; }
${L} .pv-tag.i { background: #E4D3F2; color: #64009D; }
${L} .pv-tag.n { background: #F8C9D2; color: #B60025; }
${L} .qz-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; }
${L} .qz-card { display: grid; gap: 10px; align-content: start; padding: 14px; }
${L} .qz-emoji { font-size: 54px; line-height: 1; text-align: center; background: #F9D9DF; border-radius: 14px; padding: 12px 0; }
${L} .qz-emoji { overflow: hidden; padding: 0; }
${L} .toon { display: block; width: 100%; height: auto; }
${L} .toon-wide { max-width: 560px; margin: 4px auto 14px; border-radius: 16px; }
${L} .qz-text { font-size: 15.5px; line-height: 1.4; margin: 0; }
${L} .qz-opts { display: grid; gap: 8px; }
${L} .qz-opt { border: 2px solid var(--line-strong); background: #fff; color: var(--ink); border-radius: 12px; padding: 8px 12px; font: inherit; font-weight: 700; font-size: 14.5px; cursor: pointer; text-align: left; }
${L} .qz-opt:hover { border-color: #65006E; }
${L} .qz-opt.ok { background: #65006E; color: #fff; border-color: #65006E; }
${L} .qz-opt.bad { background: #F8C9D2; border-color: #B60025; }
${L} .qz-fb { font-size: 14px; color: #4E0055; min-height: 20px; }
${L} .case-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; }
${L} .suspect { text-align: center; }
${L} .suspect .face-sm { width: 70px; margin: 0 auto 6px; }
${L} .suspect p { margin: 4px 0 0; font-size: 14.5px; }
${L} .email-box { background: #fff; border: 2px dashed #B60025; border-radius: 14px; padding: 14px 18px; font-weight: 700; }
${L} .clue-list { display: grid; gap: 8px; }
${L} .clue { background: #F9D9DF; border-left: 6px solid #B60025; border-radius: 10px; padding: 10px 14px; font-weight: 700; animation: rise .4s both; }
${L} .certlad { display: grid; gap: 10px; }
${L} .certrung { display: grid; grid-template-columns: 120px 1fr; gap: 12px; align-items: center; border-radius: 14px; padding: 10px 14px; color: #fff; }
${L} .certrung b { font-size: 22px; }
${L} .certrung.r1 { background: #65006E; }
${L} .certrung.r2 { background: #88004C; }
${L} .certrung.r3 { background: #B60025; }
${L} .certrung, ${L} .certrung p, ${L} .certrung i, ${L} .certrung b { color: #FFFFFF !important; font-weight: 800; }
${L} .certrung p { margin: 0; font-size: 18px; line-height: 1.45; }
${L} .certrung .mk-key { color: var(--ink); background: #FFFFFF; font-weight: 800; }
${L} .srt-bank { display: flex; flex-wrap: wrap; gap: 10px; justify-content: center; min-height: 52px; }
${L} .srt-chip { border: 2px solid var(--line-strong); background: #F9D9DF; color: var(--ink); border-radius: 14px; padding: 8px 16px; font: inherit; font-weight: 700; font-size: 15px; cursor: pointer; box-shadow: 0 3px 0 #D9AFC0; text-align: left; }
${L} .srt-chip:hover { transform: translateY(-2px); }
${L} .srt-chip.sel { background: #65006E; color: #fff; border-color: #65006E; box-shadow: 0 3px 0 #4E0055; }
${L} .srt-chip.bad { background: #F8C9D2; border-color: #B60025; }
${L} .srt-chip.ok { box-shadow: none; cursor: default; font-size: 14px; padding: 6px 12px; color: #fff; }
${L} .srt-chip.ok.f { background: #64009D; border-color: #64009D; }
${L} .srt-chip.ok.a { background: #B60025; border-color: #B60025; }
${L} .srt-zones { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }
${L} .srt-zone { border: 2px dashed var(--line-strong); border-radius: 18px; padding: 14px; background: var(--surface-2); cursor: pointer; display: grid; gap: 4px; align-content: start; min-height: 200px; }
${L} .srt-zone:hover { border-color: var(--accent-dark); }
${L} .srt-zone h4 { margin: 0; }
${L} .srt-zone.f h4 { color: #64009D; }
${L} .srt-zone.a h4 { color: #B60025; }
${L} .srt-drop { display: flex; flex-direction: column; gap: 8px; margin-top: 8px; }
${L} .side-stamp { font-family: var(--title-font); font-weight: 800; font-size: clamp(34px, 5vw, 60px); text-align: center; border-radius: 18px; padding: 14px; color: #fff; letter-spacing: .04em; }
${L} .side-stamp.f { background: #64009D; }
${L} .side-stamp.a { background: #B60025; }
${L} .side-stamp.none { background: #F9D9DF; color: #8A001B; font-size: 22px; letter-spacing: 0; }
@media (max-width: 1000px) { ${L} .qz-grid, ${L} .case-grid, ${L} .srt-zones { grid-template-columns: 1fr; } }
`;
  const st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);
})();

// Top-bar rotation button (hidden in this lesson: the wheel of names picks students).
const EXPLAINER_LABEL = 'Student';
const EXPLAINER_ICON = 'student';

const hl = w => `<span class="mk mk-key">${w}</span>`;



const OBJECTIVES = [
  ['magnifying-glass', 'Make conclusions; offer explanations; describe hypothetical events'],
  ['scales', 'Give opinions and suggestions on real and hypothetical past events'],
  ['chats-circle', 'Give opinions for and against controversial issues']
];

/* Row of cartoon faces. names = CAST keys; labels = show the names. */
const faceRow = (names, size = 84, labels = true) => `<div class="face-row pop" style="--size:${size}px">${names.map((n, k) => `<div class="face" style="--k:${k}">${face(n)}${labels ? CAST[n].label : ''}</div>`).join('')}</div>`;

const resetBtn = (id, label = 'Reset answers') => `<div class="row"><button class="btn ghost" data-reset-choices="${id}">${ic('arrow-counter-clockwise')} ${label}</button></div>`;
const cueRow = (cue, model) => `<div class="prompt"><span class="cue">${cue}</span>${reveal('Model', `<p class="model">${model}</p>`, 'btn ghost')}</div>`;


const bindFlips = root => $$('[data-flip]', root).forEach(b => b.addEventListener('click', () => b.classList.toggle('flipped')));



/* Cartoon illustrations (inline SVG, class palette). */
const person = (x, y, o = {}) => {
  const skin = o.skin || '#F6D0A8', shirt = o.shirt || '#65006E', hair = o.hair || '#3B2314', f = o.face || 'neutral', sc = o.s || 1;
  const brows = (f === 'angry' || f === 'shout') ? '<path d="M-12 -9 L-3 -4 M12 -9 L3 -4" stroke="#2A0A20" stroke-width="3" stroke-linecap="round"/>' : '';
  const mouth = {
    neutral: '<path d="M-7 10 Q0 14 7 10" stroke="#2A0A20" stroke-width="2.5" fill="none" stroke-linecap="round"/>',
    angry: '<path d="M-8 13 Q0 6 8 13" stroke="#2A0A20" stroke-width="3" fill="none" stroke-linecap="round"/>',
    shout: '<ellipse cx="0" cy="12" rx="8" ry="7" fill="#7A0020"/><rect x="-5" y="6" width="10" height="3" fill="#fff"/>',
    sad: '<path d="M-7 14 Q0 8 7 14" stroke="#2A0A20" stroke-width="2.5" fill="none" stroke-linecap="round"/>',
    wow: '<ellipse cx="0" cy="12" rx="4" ry="5" fill="#7A0020"/>'
  }[f];
  return `<g transform="translate(${x} ${y}) scale(${sc})">
    <path d="M-24 62 Q-24 30 0 30 Q24 30 24 62 Z" fill="${shirt}"/>
    <rect x="-5" y="22" width="10" height="10" fill="${skin}"/>
    <circle r="22" fill="${skin}"/>
    <path d="M-23 -4 Q-22 -26 0 -26 Q22 -26 23 -4 Q10 -16 -23 -4 Z" fill="${hair}"/>
    <circle cx="-8" cy="0" r="3" fill="#2A0A20"/><circle cx="8" cy="0" r="3" fill="#2A0A20"/>
    ${brows}${mouth}
  </g>`;
};
const bubble = (x, y, w, txt, col = '#fff', ink = '#2A0A20') => `<g><rect x="${x}" y="${y}" width="${w}" height="26" rx="13" fill="${col}" stroke="#65006E" stroke-width="2"/><text x="${x + w / 2}" y="${y + 18}" text-anchor="middle" font-family="Poppins, Arial, sans-serif" font-weight="800" font-size="13" fill="${ink}">${txt}</text></g>`;
const bolt = (x, y, sc = 1, col = '#FFC400') => `<path transform="translate(${x} ${y}) scale(${sc})" d="M6 0 L-8 22 L0 22 L-6 42 L12 16 L3 16 Z" fill="${col}" stroke="#B60025" stroke-width="2" stroke-linejoin="round"/>`;
const TOON_SCENES = [
  /* hot under the collar */ `<rect width="180" height="130" fill="#FCE3E6"/>
    ${person(90, 42, { skin: '#F0746A', face: 'angry', shirt: '#88004C', s: 1.05 })}
    <path d="M62 78 L78 70 L90 82 L102 70 L118 78 L104 92 L90 86 L76 92 Z" fill="#fff"/>
    <g fill="#fff" stroke="#B60025" stroke-width="2"><circle cx="48" cy="26" r="7"/><circle cx="38" cy="38" r="5"/><circle cx="132" cy="26" r="7"/><circle cx="142" cy="38" r="5"/></g>
    <path d="M70 88 q-6 -10 2 -16 q0 8 6 8 q-2 -8 4 -12 q2 12 -4 20z" fill="#FF4643" transform="translate(-8 4)"/>
    <path d="M70 88 q-6 -10 2 -16 q0 8 6 8 q-2 -8 4 -12 q2 12 -4 20z" fill="#FF4643" transform="translate(66 4)"/>`,
  /* go through the roof */ `<rect width="180" height="130" fill="#FCE3E6"/>
    <polygon points="95,60 150,60 122,24" fill="#B60025"/><rect x="100" y="60" width="44" height="60" fill="#F9D9DF" stroke="#88004C" stroke-width="2"/>
    <path d="M122 4 l5 12 12 -2 -8 10 8 10 -12 -2 -5 12 -5 -12 -12 2 8 -10 -8 -10 12 2z" fill="#FFC400" stroke="#B60025" stroke-width="2"/>
    ${person(50, 44, { face: 'shout', shirt: '#FF4643', skin: '#F0746A' })}
    <rect x="12" y="84" width="46" height="30" rx="3" fill="#fff" stroke="#65006E" stroke-width="2" transform="rotate(-8 35 99)"/><text x="35" y="105" text-anchor="middle" font-family="Poppins, Arial" font-weight="800" font-size="14" fill="#B60025" transform="rotate(-8 35 99)">€500</text>`,
  /* drive up the wall */ `<rect width="180" height="130" fill="#FCE3E6"/>
    <g fill="#F4B8C4" stroke="#B60025" stroke-width="2"><rect x="108" y="8" width="64" height="112" rx="3"/></g>
    <path d="M108 36 H172 M108 64 H172 M108 92 H172 M130 8 V36 M150 36 V64 M130 64 V92 M150 92 V120" stroke="#B60025" stroke-width="2"/>
    <g fill="#65006E" font-family="Arial" font-weight="800" font-size="22"><text x="78" y="26">♪</text><text x="96" y="46">♫</text><text x="62" y="12">♪</text></g>
    ${person(52, 42, { face: 'angry', shirt: '#65006E' })}
    <circle cx="28" cy="50" r="10" fill="#F6D0A8"/><circle cx="76" cy="50" r="10" fill="#F6D0A8"/>
    <rect x="124" y="94" width="38" height="24" rx="4" fill="#2A0A20"/><circle cx="143" cy="106" r="7" fill="#88004C"/>`,
  /* mind your own business */ `<rect width="180" height="130" fill="#FCE3E6"/>
    ${person(44, 60, { face: 'neutral', shirt: '#88004C', skin: '#E8B88A', s: .8 })}
    ${person(138, 60, { face: 'angry', shirt: '#64009D', hair: '#B35A1F', s: .8 })}
    ${bubble(6, 4, 76, '€ ? ? ?')}
    ${bubble(92, 4, 86, 'Mind your…', '#FF4643', '#fff')}
    <g transform="translate(92 82)"><rect x="-9" y="-4" width="18" height="24" rx="6" fill="#F6D0A8" stroke="#B60025" stroke-width="2"/><rect x="-13" y="-18" width="6" height="18" rx="3" fill="#F6D0A8"/><rect x="-5" y="-22" width="6" height="20" rx="3" fill="#F6D0A8"/><rect x="3" y="-20" width="6" height="18" rx="3" fill="#F6D0A8"/></g>`,
  /* black mood */ `<rect width="180" height="130" fill="#EBD9F0"/>
    <g fill="#3B1A44" transform="translate(0 12)"><circle cx="70" cy="22" r="18"/><circle cx="92" cy="16" r="22"/><circle cx="116" cy="24" r="17"/><rect x="62" y="22" width="62" height="16"/></g>
    <g stroke="#64009D" stroke-width="3" stroke-linecap="round" transform="translate(0 6)"><path d="M72 46 l-4 10 M90 48 l-4 10 M108 46 l-4 10 M124 48 l-4 10"/></g>
    ${person(94, 70, { face: 'sad', shirt: '#4E0055', skin: '#CFA582', s: .85 })}
    <text x="24" y="40" font-family="Arial" font-weight="800" font-size="26" fill="#3B1A44">z</text><text x="42" y="26" font-family="Arial" font-weight="800" font-size="18" fill="#3B1A44">z</text>`,
  /* quick temper */ `<rect width="180" height="130" fill="#FCE3E6"/>
    ${person(62, 44, { face: 'shout', shirt: '#B60025', skin: '#F0746A' })}
    ${bolt(112, 10, 1.4)}${bolt(28, 8, 1)}
    <circle cx="140" cy="84" r="24" fill="#fff" stroke="#65006E" stroke-width="3"/><path d="M140 84 V68 M140 84 L151 90" stroke="#B60025" stroke-width="4" stroke-linecap="round"/>
    <text x="140" y="124" text-anchor="middle" font-family="Poppins, Arial" font-weight="800" font-size="13" fill="#65006E">1 second!</text>`
];
const toon = i => `<svg class="toon" viewBox="0 0 180 130" role="img" aria-label="Cartoon scene ${i + 1}">${TOON_SCENES[i]}</svg>`;

const toonCase = () => `<svg class="toon toon-wide" viewBox="0 0 520 150" role="img" aria-label="Cartoon of a detective with a magnifying glass, an email and a parking sign">
  <rect width="520" height="150" rx="16" fill="#EBD9F0"/>
  <rect x="20" y="126" width="480" height="8" rx="4" fill="#88004C"/>
  <g transform="translate(120 0)">${person(0, 66, { face: 'wow', shirt: '#4E0055', hair: '#2A1A10', s: 1 })}
    <path d="M-27 40 Q0 6 27 40 Z" fill="#6B4A2B"/><rect x="-34" y="38" width="68" height="7" rx="3" fill="#6B4A2B"/></g>
  <g transform="translate(176 66)"><circle cx="24" cy="24" r="24" fill="#FFFFFF" fill-opacity=".6" stroke="#2A0A20" stroke-width="6"/><path d="M42 42 L64 70" stroke="#2A0A20" stroke-width="9" stroke-linecap="round"/><text x="24" y="33" text-anchor="middle" font-family="Poppins, Arial" font-weight="800" font-size="24" fill="#B60025">?</text></g>
  <g transform="translate(270 40)"><rect x="0" y="30" width="80" height="56" rx="5" fill="#fff" stroke="#65006E" stroke-width="3"/><path d="M0 34 L40 66 L80 34" fill="none" stroke="#B60025" stroke-width="3"/><text x="40" y="22" text-anchor="middle" font-family="Poppins, Arial" font-weight="800" font-size="15" fill="#B60025">7:15 a.m.</text></g>
  <g transform="translate(410 22)"><rect x="18" y="40" width="8" height="64" fill="#65006E"/><rect x="-6" y="0" width="56" height="48" rx="8" fill="#64009D" stroke="#fff" stroke-width="3"/><text x="22" y="36" text-anchor="middle" font-family="Poppins, Arial" font-weight="800" font-size="34" fill="#fff">P</text></g>
</svg>`;

const toonDebate = () => `<svg class="toon toon-wide" viewBox="0 0 520 150" role="img" aria-label="Cartoon of two people debating FOR and AGAINST">
  <rect width="520" height="150" rx="16" fill="#FCE3E6"/>
  ${person(110, 72, { face: 'shout', shirt: '#65006E', hair: '#3B2314', s: 1 })}
  ${person(410, 72, { face: 'angry', shirt: '#B60025', hair: '#B35A1F', skin: '#E8B88A', s: 1 })}
  ${bubble(64, 6, 92, 'I’m FOR!', '#65006E', '#fff')}
  ${bubble(344, 6, 132, 'I’m AGAINST!', '#B60025', '#fff')}
  <circle cx="260" cy="76" r="34" fill="#FFC400" stroke="#B60025" stroke-width="4"/><text x="260" y="90" text-anchor="middle" font-family="Poppins, Arial" font-weight="800" font-size="40" fill="#B60025">?</text>
  <path d="M210 76 h-12 m-4 -6 l-8 6 8 6 M310 76 h12 m4 -6 l8 6 -8 6" stroke="#88004C" stroke-width="3" fill="none" stroke-linecap="round"/>
</svg>`;

/* Slide 2: which idiom matches the picture? */
const IDIOM_SCENES = [
  { e: '🔥😠', t: 'Sara’s face is red and she is angry, but she is not shouting yet.', opts: ['hot under the collar', 'a flea in your ear', 'mind your own business'], a: 0, m: 'hot under the collar = angry and annoyed.' },
  { e: '🚀💥', t: 'The bill is €500! Sam is shouting. He is extremely angry.', opts: ['have a quick temper', 'go through the roof', 'be in a black mood'], a: 1, m: 'go through the roof = become extremely angry.' },
  { e: '🎵🧱', t: 'The neighbour plays loud music every night. It annoys Rita very much.', opts: ['go too far', 'hot under the collar', 'drive someone up the wall'], a: 2, m: 'drive someone up the wall = annoy someone very much.' },
  { e: '🙅🗣️', t: 'A stranger asks, “How much money do you earn?” You answer: “______!”', opts: ['Lose your control', 'Mind your own business', 'A flea in your ear'], a: 1, m: 'Mind your own business! = Stop asking about things that are not your problem.' },
  { e: '🌧️🖤', t: 'Marco woke up late. He doesn’t want to talk to anybody. He is angry at the world.', opts: ['be in a black mood', 'have a quick temper', 'get steamed up'], a: 0, m: 'be in a black mood = be very bad-tempered and unhappy.' },
  { e: '⚡😤', t: 'Ana gets angry in one second, even about small things.', opts: ['go through the roof', 'have a quick temper', 'mind your own business'], a: 1, m: 'have a quick temper = get angry very easily.' }
];
const sceneGrid = () => `<div class="qz-grid">${IDIOM_SCENES.map((s, i) => `
  <div class="card qz-card" data-scene="${i}" style="--k:${i}">
    <div class="qz-emoji">${toon(i)}</div>
    <p class="qz-text"><b>${i + 1}.</b> ${s.t}</p>
    <div class="qz-opts">${s.opts.map((o, k) => `<button class="qz-opt" data-k="${k}">${o}</button>`).join('')}</div>
    <div class="qz-fb"></div>
  </div>`).join('')}</div>`;

/* Slide 3: case file. */
const CLUES = [
  'The email was sent from an office computer at 7:15 a.m.',
  'Ben’s plane left at 6:40 and landed in Madrid at 9:00.',
  'Omar’s computer broke down yesterday, but the IT department says anybody could have borrowed another one. Omar is calm and never gets steamed up about small things.',
  'A security camera shows Lena sitting at her computer at 7:14, although she told everybody she was at the gym.'
];

/* Slide 5: sentences to build, word by word. */
const BUILD = [
  'Lena shouldn’t have lost control in front of everybody.',
  'She should have talked to her boss before sending the email.',
  'He could have apologised instead of shouting.',
  'The boss shouldn’t have gone so far.',
  'You ought to have asked for advice.',
  'If Lena had waited, she wouldn’t have lost her temper.'
];

/* Slide 9: sort the arguments. [text, side] */
const ARGS = [
  ['People must think before they post.', 'f'], ['An angry post can hurt the company.', 'f'],
  ['Workers represent the company online.', 'f'], ['Everybody should follow the rules.', 'f'],
  ['A post is private. It isn’t work.', 'a'], ['He might have been in a black mood.', 'a'],
  ['The company went too far.', 'a'], ['They could have talked to him first.', 'a']
];
const ARG_ZONES = [['f', 'FOR firing him', 'I’m for…'], ['a', 'AGAINST firing him', 'I’m against…']];

/* Slide 10: topics to spin. */
const TOPICS = [
  'Students should wear school uniforms.', 'It is OK to read your partner’s messages.', 'People should lose their jobs for angry posts.',
  'Children under 12 should not have a phone.', 'It is OK to shout when you are very angry.', 'Bosses should read workers’ emails.',
  'Video games make people angry.', 'Everybody should learn to control their temper at school.'
];

/* Slide 11: vote on each objective. */
const VOTES = [['😟', 'Not yet'], ['🙂', 'Almost'], ['🤩', 'I’ve got it!']];

const SLIDES = [
  /* ---------------- 1 ---------------- */
  {
    section: 'warm', start: 0, dur: 2, title: 'Welcome to SMART ONLINE',
    body: () => `
      <div class="so-hero">
        <img class="so-hero-logo" src="../shared/img/smart-online-logo.png" alt="SMART ONLINE">
        <h1>Welcome to SMART ONLINE!</h1>
        <div class="so-class"><span>Intermediate 1 · Week 7</span><span class="topic">Express your point of view</span></div>
        <div style="margin-top:18px">${faceRow(['mia', 'leo', 'ana', 'kenji', 'laura', 'omar'], 78, false)}</div>
      </div>
      <h3 style="margin:6px 0 0">${ic('target')} Today’s objectives</h3>
      <div class="grid-3">
        ${OBJECTIVES.map(([icon, t], i) => `<div class="card center objective-one"><div class="icon-badge" style="margin:0 auto 14px">${ic(icon)}</div><h4>${i + 1}</h4><p>${t}</p></div>`).join('')}
      </div>
      <div class="card">
        <h4>${ic('users-three')} Our class today</h4>
        <p style="margin-bottom:12px">Type the names. The wheel of names (top bar) and the spinners use them.</p>
        <div class="roster">${Array.from({ length: 10 }, (_, i) => `<label>S${i + 1}<input data-roster="${i}" placeholder="Name"></label>`).join('')}</div>
      </div>`,
    mount: root => {
      $$('[data-roster]', root).forEach(inp => {
        inp.value = App.roster[+inp.dataset.roster] || '';
        inp.addEventListener('input', () => { App.roster[+inp.dataset.roster] = inp.value.trim(); App.saveRoster(); });
      });
    },
    notes: `
      <p class="when">0:00–0:02 · 2 min</p>
      <ul>
        <li>Welcome students to SMART ONLINE. Type the names in the roster, open the wheel (<kbd>R</kbd>) and click “Class list” to load them.</li>
        <li>Spin the wheel: three students read one objective each.</li>
        <li>Hook: “Do you get angry easily? What makes you angry?” Take two quick answers. Don’t explain the grammar: they will discover it.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Quick, natural answers: traffic, noise, a late bus, a rude person. Cameras on, “Hello!” in the chat.</li></ul>
      <h4>Materials</h4>
      <ul><li>None. Students only need the video call and the chat.</li></ul>`
  },

  /* ---------------- 2 ---------------- */
  {
    section: 'warm', start: 2, dur: 4, title: 'Which idiom matches the picture?',
    body: () => `
      <h1>How angry is <em>everybody?</em></h1>
      <p class="lead big"><b>Read each situation and choose the idiom that matches.</b> Click your answer. Guess if you are not sure!</p>
      ${sceneGrid()}
      ${picker('scene', { label: 'Who answers?' })}`,
    mount: root => {
      $$('[data-scene]', root).forEach(card => {
        const sc = IDIOM_SCENES[+card.dataset.scene], fb = $('.qz-fb', card);
        $$('.qz-opt', card).forEach(b => b.addEventListener('click', () => {
          if (card.classList.contains('done')) return;
          if (+b.dataset.k === sc.a) {
            card.classList.add('done'); b.classList.add('ok'); fb.textContent = sc.m;
          } else {
            b.classList.add('bad');
            card.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-6px)' }, { transform: 'translateX(6px)' }, { transform: 'translateX(0)' }], { duration: 280 });
            setTimeout(() => b.classList.remove('bad'), 700);
          }
        }));
      });
    },
    notes: `
      <p class="when">0:02–0:06 · 4 min · warm-up: idioms about anger (vocabulary, no grammar)</p>
      <ul>
        <li>Spin the wheel: the student reads the situation aloud and chooses an idiom. A wrong answer shakes: they try again. The right answer shows the meaning.</li>
        <li>After each idiom, ask: “Is this person a little angry or very angry?” and “Do you know someone like this?”</li>
        <li>Don’t worry if students guess: they learn the idioms by meeting them in context. Choral repetition of each idiom.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>1 hot under the collar · 2 go through the roof · 3 drive someone up the wall · 4 Mind your own business · 5 be in a black mood · 6 have a quick temper.</li></ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 3 ---------------- */
  {
    section: 'pres', start: 6, dur: 6, title: 'The case of the angry email',
    body: () => `
      <h1>Who sent the <em>angry email?</em></h1>
      <p class="lead big"><b>Be a detective!</b> Read the email, meet the suspects and click <b>Next clue</b>. Who sent it?</p>
      ${toonCase()}
      <div class="email-box">📧 7:15 a.m. · To: the whole company<br>“STOP TAKING MY PARKING SPOT! You are driving me up the wall! Mind your own business! You went too far this time!”<br><small>The boss is hot under the collar. She wants to give the person a flea in their ear.</small></div>
      <div class="case-grid">
        <div class="card suspect"><div class="face-sm">${face('leo')}</div><h4>Ben</h4><p>Has a quick temper and travels a lot for work. He had an early meeting abroad.</p></div>
        <div class="card suspect"><div class="face-sm">${face('laura')}</div><h4>Lena</h4><p>Yesterday somebody took her parking spot and she was in a black mood all day. She says she was at the gym.</p></div>
        <div class="card suspect"><div class="face-sm">${face('omar')}</div><h4>Omar</h4><p>Works at the next desk. A very calm person who rarely complains.</p></div>
      </div>
      <div class="row"><button class="btn" id="cl-next">${ic('magnifying-glass')} Next clue</button><button class="btn ghost" id="cl-reset">${ic('arrow-counter-clockwise')} Reset</button><span class="small muted" id="cl-count">0/${CLUES.length} clues</span></div>
      <div class="clue-list" id="cl-list"></div>
      <div class="grid-2" style="align-items:start">
        <div class="card"><h4>${ic('chart-bar')} Who do you think did it?</h4>${poll('culprit', ['Ben', 'Lena', 'Omar'])}</div>
        <div class="card"><h4>${ic('chat-circle-dots')} Say it!</h4><p class="small">Use the clues: “Ben … sent it because …” Try: <b>must have</b>, <b>might have</b>, <b>couldn’t have</b>. Don’t worry about the grammar yet.</p></div>
      </div>
      ${reveal('Show the conclusions', `<div class="card tint discovery">
        <h4>${ic('lightbulb')} The conclusions</h4>
        <div class="certlad">
          <div class="certrung r3"><b>couldn’t have</b><p>Ben <span class="mk mk-key">couldn’t have sent</span> the email. He was on a plane.</p></div>
          <div class="certrung r2"><b>might have</b><p>Omar <span class="mk mk-key">might have sent</span> it from another computer, but he is very calm.</p></div>
          <div class="certrung r1"><b>must have</b><p>Lena <span class="mk mk-key">must have sent</span> it. The camera shows her at her computer, she lied about the gym, and she had a quick temper that day.</p></div>
        </div>
      </div>`)}`,
    mount: root => {
      const list = $('#cl-list', root), count = $('#cl-count', root);
      let n = 0;
      const paint = () => {
        list.innerHTML = CLUES.slice(0, n).map((c, i) => `<div class="clue">Clue ${i + 1}: ${c}</div>`).join('');
        count.textContent = `${n}/${CLUES.length} clues`;
      };
      $('#cl-next', root).addEventListener('click', () => { if (n < CLUES.length) { n++; paint(); } });
      $('#cl-reset', root).addEventListener('click', () => { n = 0; paint(); });
      paint();
    },
    notes: `
      <p class="when">0:06–0:12 · 6 min · presentation: past modals of certainty in context (detective case, no chat, no true/false)</p>
      <ul>
        <li><b>Set the scene:</b> read the email aloud with a dramatic voice. Point out the idioms in the email and in the boss’s reaction (<i>driving me up the wall, mind your own business, went too far, hot under the collar, a flea in your ear</i>) and explain them with gestures.</li>
        <li><b>Clues:</b> click <b>Next clue</b> one at a time. After each clue, ask “Who sent it? Why?” Students answer in their own words (“Ben… plane… no!”). Vote in the poll after the last clue.</li>
        <li><b>Conclusions:</b> before revealing, ask for sentences with “must / might / couldn’t”. Then reveal. Don’t explain the form yet: the next slide does it.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Ben couldn’t have sent it (plane) · Omar might have sent it (another computer) · Lena must have sent it (camera, quick temper). Typical errors from Spanish: “Ben couldn’t sent”, “She must sent it”, “must be sent”.</li></ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 4 ---------------- */
  {
    section: 'pres', start: 12, dur: 5, title: 'Discover: past modals of certainty',
    body: () => `
      <h1>What do you <em>notice?</em></h1>
      <p class="lead big"><b>Look at the clue and the conclusion.</b> How sure is each speaker? What comes after <b>have</b>?</p>
      <div class="grid-3" style="align-items:start">
        <div class="card tint"><p class="small"><b>Clue:</b> Ben was on a plane at 7:15.</p><p>Ben ${hl('couldn’t have sent')} the email.</p></div>
        <div class="card tint"><p class="small"><b>Clue:</b> Omar’s computer was broken, but he could use another one.</p><p>Omar ${hl('might have used')} another computer.</p></div>
        <div class="card tint"><p class="small"><b>Clue:</b> The camera shows Lena at her computer at 7:14.</p><p>Lena ${hl('must have sent')} it.</p></div>
      </div>
      <h3>Now match each clue with the best conclusion</h3>
      ${match('cert', [
        ['The window is open, the door is broken and the jewellery has disappeared.', 'A thief must have broken in.'],
        ['Tom was in Paris on business all week.', 'He couldn’t have been at the party.'],
        ['Her phone is switched off and she never checks the time.', 'She might have missed the meeting.'],
        ['The cake has disappeared. Only the dog was at home.', 'The dog must have eaten it.'],
        ['The report is full of strange mistakes, and Ana was exhausted yesterday.', 'She might have made them while she was tired.'],
        ['He is terrified of flying, and the train tickets are in his bag.', 'He couldn’t have gone by plane.']
      ], { left: 'Clue', right: 'Conclusion' })}
      <div class="card"><p class="small">${ic('lightbulb')} <b>Look again:</b> which conclusions are 100% sure? Which are only possible? Which are impossible? What do all the verbs after <b>have</b> look like? Don’t answer yet: click <b>Show what we discovered</b>.</p></div>
      ${reveal('Show what we discovered', `<div class="card tint discovery">
        <h4>${ic('lightbulb')} What we discovered: past modals of certainty</h4>
        <div class="certlad" style="margin-bottom:14px">
          <div class="certrung r1"><b>100%</b><p>${hl('must have')} + past participle. <i>Lena must have sent the email.</i></p></div>
          <div class="certrung r2"><b>50%</b><p>${hl('may / might / could have')} + past participle. <i>Omar might have used another computer.</i></p></div>
          <div class="certrung r3"><b>0%</b><p>${hl('couldn’t have')} + past participle. <i>Ben couldn’t have sent it.</i></p></div>
        </div>
        <div class="table-wrap"><table>
          <tr><th>How sure?</th><th>Form</th><th>Example</th></tr>
          <tr><td><b>Almost certain</b></td><td>must have + past participle</td><td><i>He <b>must have</b> lost control.</i></td></tr>
          <tr><td><b>Possible</b></td><td>may / might / could have + past participle</td><td><i>She <b>might have</b> been in a black mood.</i></td></tr>
          <tr><td><b>Not possible</b></td><td>couldn’t have + past participle</td><td><i>Ben <b>couldn’t have</b> sent it.</i></td></tr>
          <tr><td>Negative, possible</td><td>might not have + past participle</td><td><i>The boss <b>might not have</b> seen it.</i></td></tr>
        </table></div>
        <p class="note">We use these when we <b>didn’t see</b> what happened and we make a conclusion from the clues. Never <s>must of</s> / <s>could of</s>: it is <b>have</b>. We say <i>couldn’t have</i> (not <s>mustn’t have</s>) for “it was not possible”.</p>
      </div>`)}`,
    notes: `
      <p class="when">0:12–0:17 · 5 min · inductive: past modals of certainty</p>
      <ul>
        <li>Look at the three steps of the ladder and link them with the case file: “Which clue made you 100% sure? Which one was 0%?”</li>
        <li><b>Match:</b> spin the wheel; the student reads the clue aloud, says the conclusion they think matches (using <i>must / might / couldn’t have</i>) and clicks the pair. The stopwatch times the group. Review the past participles (<i>come, eaten, missed, forgotten, gone</i>).</li>
        <li>Before the reveal ask: “What comes after <i>have</i>?” (past participle) “Can we say <i>must of</i>?” (no).</li>
        <li>Reveal the table. Drill: say a clue (“Ben was on a plane”) and students answer with a modal (“He couldn’t have been at the office”).</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Thief → must have broken in · Tom → couldn’t have been · phone off → might have missed · cake → must have eaten · report → might have made · flying → couldn’t have gone. Typical errors: “must have come” vs “must come”, “might have miss”, “must have ate”.</li></ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 5 ---------------- */
  {
    section: 'pres', start: 17, dur: 5, title: 'Discover: past modals for judgements and suggestions',
    body: () => `
      <h1>What do you <em>think</em> about the past?</h1>
      <p class="lead big"><b>Read what happened and what the speaker says.</b> Was it a good idea? Did it happen? What do you notice?</p>
      <div class="grid-2" style="align-items:start">
        <div class="card tint"><p class="small"><b>What happened:</b> Lena shouted at her boss. The boss shouted back.</p><p>Lena ${hl('shouldn’t have lost')} control.<br>The boss ${hl('shouldn’t have gone')} too far.</p></div>
        <div class="card tint"><p class="small"><b>What happened:</b> Lena didn’t talk to her boss. She didn’t ask for help.</p><p>She ${hl('should have talked')} to her boss first.<br>She ${hl('could have asked')} for help.<br>If Lena ${hl('had waited')}, she ${hl('wouldn’t have lost')} her temper.</p></div>
      </div>
      <h3>Now build the sentences. Click the words in the right order</h3>
      <div id="sb-list" class="sb-list"></div>
      <div class="row"><span class="scoreboard">Built <b id="sb-score">0/${BUILD.length}</b></span><button class="btn ghost" id="sb-reset">${ic('arrow-counter-clockwise')} Reset</button></div>
      <div class="card"><p class="small">${ic('lightbulb')} <b>Look again:</b> where does the speaker say it was a good idea? Where is it a bad idea? What comes after <b>have</b>? Don’t answer yet: click <b>Show what we discovered</b>.</p></div>
      ${reveal('Show what we discovered', `<div class="card tint discovery">
        <h4>${ic('lightbulb')} What we discovered: judgements and suggestions about the past</h4>
        <div class="table-wrap"><table>
          <tr><th>Use</th><th>Form</th><th>Example</th></tr>
          <tr><td>Good idea that didn’t happen</td><td>should / ought to have + past participle</td><td><i>She <b>should have</b> talked to her boss.</i></td></tr>
          <tr><td>Criticism: a bad idea that happened</td><td>shouldn’t have + past participle</td><td><i>He <b>shouldn’t have</b> gone too far.</i></td></tr>
          <tr><td>Another option</td><td>could have + past participle</td><td><i>You <b>could have</b> asked for help.</i></td></tr>
          <tr><td>Hypothetical past events (what could have happened)</td><td>If + had + past participle, would / wouldn’t have + past participle</td><td><i>If Lena <b>had waited</b>, she <b>wouldn’t have lost</b> her temper.</i></td></tr>
        </table></div>
        <p class="note">We use these to give <b>opinions and advice about the past</b>. We can’t change the past, but we can say what was a good or a bad idea. Idioms: <b>go too far</b> = do something unacceptable · <b>lose control</b> = get so angry that you can’t stay calm · <b>a flea in your ear</b> = a strong criticism · <b>get steamed up about something</b> = get angry or very excited about it.</p>
      </div>`)}`,
    mount: root => {
      const list = $('#sb-list', root), score = $('#sb-score', root);
      let done = 0;
      const shuffle = a => a.map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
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
      <p class="when">0:17–0:22 · 5 min · inductive: judgements, suggestions and hypothetical events in the past</p>
      <ul>
        <li>Read both cards. Ask: “In the first card, did Lena lose control? (yes) Was it a good idea? (no)” “In the second card, did she ask for help? (no) Was it possible? (yes)”.</li>
        <li><b>Build:</b> spin the wheel; the student says the sentence aloud, then clicks the words in order. A full line turns green if it is right and red if not (undo with the arrow). Read each correct sentence chorally.</li>
        <li>Reveal the table. Teach the idioms <i>go too far, lose control, a flea in your ear, get steamed up about</i> with examples from the case file (“The boss gave Lena a flea in her ear”).</li>
        <li>Quick drill: “Ben didn’t say sorry.” → “He should have said sorry.” “Lena shouted at her boss.” → “She shouldn’t have shouted.”</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Lena shouldn’t have lost control in front of everybody · She should have talked to her boss before sending the email · He could have apologised instead of shouting · The boss shouldn’t have gone so far · You ought to have asked for advice · If Lena had waited, she wouldn’t have lost her temper. Typical errors: “should has”, “shouldn’t of”, “should have went”, “ought have”.</li></ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 6 ---------------- */
  {
    section: 'pres', start: 22, dur: 4, title: 'Tag questions: recommendations and opinions',
    body: () => `
      <h1>What do you <em>notice?</em></h1>
      <p class="lead big"><b>Read the two groups of sentences.</b> Look at the statement and the little question at the end. What is different in group 1 and group 2?</p>
      <div class="grid-2" style="align-items:start">
        <div class="card tint"><h4>${ic('number-circle-one')} Group 1</h4><p>She should have talked to her boss, ${hl('shouldn’t she?')}<br>It was a bad idea, ${hl('wasn’t it?')}<br>You should wait, ${hl('shouldn’t you?')}</p></div>
        <div class="card tint"><h4>${ic('number-circle-two')} Group 2</h4><p>He couldn’t have sent it, ${hl('could he?')}<br>She shouldn’t have shouted, ${hl('should she?')}<br>The company didn’t go too far, ${hl('did it?')}</p></div>
      </div>
      <h3>Now match each statement with its tag</h3>
      ${match('tag', [
        ['They should have called the police,', 'shouldn’t they?'],
        ['Lena has a quick temper,', 'doesn’t she?'],
        ['Ben couldn’t have known about the email,', 'could he?'],
        ['Nobody told the boss,', 'did they?'],
        ['You shouldn’t have lied to me,', 'should you?'],
        ['The company went too far,', 'didn’t it?']
      ], { left: 'Statement', right: 'Tag' })}
      <div class="card"><p class="small">${ic('lightbulb')} <b>Look again:</b> when the statement is positive, is the tag positive or negative? And when it is negative? Which word does the tag repeat: <b>have</b> or the first modal? Don’t answer yet: click <b>Show what we discovered</b>.</p></div>
      ${reveal('Show what we discovered', `<div class="card tint discovery">
        <h4>${ic('lightbulb')} What we discovered: tag questions</h4>
        <div class="table-wrap"><table>
          <tr><th>Statement</th><th>Tag</th><th>Example</th></tr>
          <tr><td>Positive (+)</td><td>negative tag (–)</td><td><i>She should have asked, <b>shouldn’t she</b>?</i></td></tr>
          <tr><td>Negative (–)</td><td>positive tag (+)</td><td><i>He couldn’t have known, <b>could he</b>?</i></td></tr>
          <tr><td>Verb with no modal</td><td>do / does / did</td><td><i>The boss went too far, <b>didn’t she</b>?</i></td></tr>
          <tr><td>Verb to be</td><td>am / is / are / was / were</td><td><i>It was a bad idea, <b>wasn’t it</b>?</i></td></tr>
        </table></div>
        <p class="note">The tag uses the <b>first auxiliary or modal</b> (should, could, was, did), not <s>have</s>, and the pronoun that matches the subject (she, he, it, they, you). Use tags to <b>give an opinion and ask for agreement</b> (“It was a bad idea, wasn’t it?”) or to <b>give a recommendation</b> (“You should talk to him, shouldn’t you?”). With a <b>falling voice</b> you are almost sure; with a <b>rising voice</b> it is a real question.</p>
      </div>`)}
      <div class="grid-2" style="align-items:start">
        <div class="card tint"><h4>${ic('chat-circle-dots')} Giving an opinion</h4><p>In my opinion… · I think / I believe that… · I’m for… / I’m against… · I see your point, but… · I couldn’t agree more.</p></div>
        <div class="card tint"><h4>${ic('link')} Reasons and contrast</h4><p>because · that’s why · for example · However, … · On the other hand, …</p></div>
      </div>`,
    notes: `
      <p class="when">0:22–0:26 · 4 min · inductive: tag questions to give recommendations and opinions</p>
      <ul>
        <li>Read both cards chorally with a falling voice. Ask: “When the sentence is positive, what is the tag? When it is negative?” (opposite).</li>
        <li><b>Match:</b> spin the wheel; the student reads the statement and says the tag before clicking. Notice with the class: positive → negative tag, negative → positive tag. The stopwatch times the group.</li>
        <li>Before the reveal ask: “Which word is in the tag: <i>have</i> or <i>should</i>?” (the first modal: should). Reveal the table.</li>
        <li>Drill: say an opinion without the tag (“It was a bad idea.”) and students add the tag in chorus (“…wasn’t it?”). Then recommendations: “You should wait… shouldn’t you?”</li>
        <li>Link with the for / against language: a tag question is a friendly way to ask the other person to agree.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>shouldn’t they · doesn’t she · could he · did they (after “nobody”) · should you · didn’t it. Typical errors from Spanish: “…, no?”, “…, isn’t it?” for every sentence, “shouldn’t have she?”, same-polarity tags (“was she?” after a positive).</li></ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 7 ---------------- */
  {
    section: 'pres', start: 26, dur: 4, title: 'Listen: fired for an angry post?',
    body: () => `
      <h1>Fired for an <em>angry post?</em></h1>
      <p class="lead big"><b>Mia and Leo talk about Dan.</b> Listen and answer: what happened to Dan? What does each person think?</p>
      ${player('FP')}
      ${mcq({ id: 'fp1', n: 1, q: 'What happened to Dan?', options: { A: 'He lost his job after an angry post.', B: 'He lost his phone at work.', C: 'He quit his job.' }, answer: 'A', key: 'He lost his job after an angry post online.', why: { A: 'Correct: “He lost his job after an angry post online.”', B: 'It was an angry post, not a phone.', C: 'The company ended his job.' } })}
      ${mcq({ id: 'fp2', n: 2, q: 'What does Leo think Dan should have done?', options: { A: 'He should have quit.', B: 'He should have waited and talked to his boss.', C: 'He should have written a longer post.' }, answer: 'B', key: 'He should have waited before posting. He could have talked to his boss first.', why: { A: 'Leo doesn’t say this.', B: 'Correct: “He should have waited… He could have talked to his boss first.”', C: 'Leo says he shouldn’t have posted in anger.' } })}
      ${mcq({ id: 'fp3', n: 3, q: 'What does Mia think about the company?', options: { A: 'The company is right.', B: 'The company went too far.', C: 'The company must have been happy.' }, answer: 'B', key: 'I think the company went too far.', why: { A: 'That is Leo’s opinion.', B: 'Correct: Mia is against firing people for one post.', C: 'She never says this.' } })}
      ${reveal('Show the script', `<div class="card tint"><p>${CLIPS.FP.lines.map(l => `<b>${l.s}:</b> ${l.t.replace(MARK_RE, '<span class="mk mk-key">$2</span>')}`).join('<br>')}</p></div>`, 'btn ghost')}`,
    notes: `
      <p class="when">0:26–0:30 · 4 min · listening: opinions and past modals in a short dialogue</p>
      <ul>
        <li><b>First listening:</b> gist. Ask: “What happened to Dan? Who is for the company? Who is against?”</li>
        <li><b>Second listening:</b> students answer in the chat (A / B / C); click <b>Check answer</b> for each.</li>
        <li>Show the script and ask students to find the past modals (<i>must have been, might have been, should have waited, shouldn’t have fired, could have talked, if he had waited… wouldn’t have lost</i>) and the tag questions (<i>hasn’t he? can’t it? can’t they?</i>) and the idioms (<i>quick temper, black mood, went too far, lose control</i>).</li>
        <li>The clip is short (about 55 seconds). If the voice doesn’t play, read the script aloud. This is the model for the debate in the production.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>1-A, 2-B, 3-B. Mia is against; Leo is for the company.</li></ul>
      <h4>Materials</h4>
      <ul><li>Audio plays in the browser (synthetic voices). Use headphones or share the computer sound in the video call.</li></ul>`
  },

  /* ---------------- 8 ---------------- */
  {
    section: 'prac', start: 30, dur: 5, title: 'Controlled practice: choose the answer',
    body: () => `
      <h1>The case of the <em>missing laptop</em></h1>
      <p class="lead big"><b>Read the story and complete each sentence.</b> Every gap uses a different idea from today: conclusions, judgements, tag questions, idioms and opinions.</p>
      ${gapfill('pov', [
        { t: 'Someone took Sara’s laptop. The office door was locked, so it ___ been a colleague.', opts: ['must have', 'couldn’t have', 'shouldn’t have'], a: 'must have' },
        { t: 'Tom was on holiday in Spain, so he ___ taken it.', opts: ['couldn’t have', 'must have', 'should have'], a: 'couldn’t have' },
        { t: 'The cleaner ___ taken it by mistake. Nobody is sure.', opts: ['might have', 'must have', 'couldn’t have'], a: 'might have' },
        { t: 'When Sara found out, she was hot under the ___ .', opts: ['collar', 'wall', 'business'], a: 'collar' },
        { t: 'She shouted at everybody. She ___ shouted. It was rude.', opts: ['shouldn’t have', 'must have', 'might have'], a: 'shouldn’t have' },
        { t: 'She ___ asked her boss to check the cameras first.', opts: ['should have', 'couldn’t have', 'might not have'], a: 'should have' },
        { t: 'It was a bad idea to shout, ___ it?', opts: ['wasn’t', 'didn’t', 'isn’t'], a: 'wasn’t' },
        { t: 'She didn’t call the police, ___ she?', opts: ['did', 'didn’t', 'was'], a: 'did' },
        { t: 'In my ___, the boss went too far when she blamed the cleaner.', opts: ['opinion', 'opinions', 'thinking'], a: 'opinion' },
        { t: 'If she had checked the cameras first, she ___ blamed the cleaner.', opts: ['wouldn’t have', 'wouldn’t', 'hadn’t'], a: 'wouldn’t have' }
      ], { buttons: true })}`,
    notes: `
      <p class="when">0:30–0:35 · 5 min · controlled, mixed: conclusions, judgements, tag questions, idioms and opinions in one story</p>
      <ul>
        <li><b>Think (60 s):</b> everyone reads silently and chooses mentally. No answers yet.</li>
        <li><b>Student turns:</b> spin the wheel; the student says the full sentence and why (“<i>couldn’t have</i>, because he was in Paris: it was not possible”). Click the option.</li>
        <li>For each gap ask: “Which idea is it? A conclusion (how sure?), a judgement, a tag question, an idiom or an opinion?” Then read the whole story aloud.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>must have · couldn’t have · might have · collar · shouldn’t have · should have · wasn’t · did · opinion · wouldn’t have. Each gap mixes a different idea, so ask which one it is. Common errors: “must have be”, “should went”, “was it?” after a positive sentence.</li></ul>
      <h4>Materials</h4>
      <ul><li>None: the answer buttons are visible when sharing the screen.</li></ul>`
  },

  /* ---------------- 9 ---------------- */
  {
    section: 'prac', start: 35, dur: 3, title: 'Semi-controlled practice: sort the arguments',
    body: () => `
      <h1>Sort the <em>arguments</em></h1>
      <p class="lead big"><b>Should a company fire a worker for an angry post?</b> Click an argument, then click FOR or AGAINST.</p>
      <div class="row"><span class="scoreboard">Sorted <b id="ag-score">0/${ARGS.length}</b></span><button class="btn ghost" id="ag-reset">${ic('arrow-counter-clockwise')} Reset</button></div>
      <div class="card"><div class="srt-bank" id="ag-bank"></div></div>
      <div class="srt-zones">
        ${ARG_ZONES.map(([k, t, h]) => `<div class="srt-zone ${k}" data-zone="${k}"><h4>${t}</h4><p class="small"><i>${h}</i></p><div class="srt-drop" id="ag-${k}"></div></div>`).join('')}
      </div>
      <div class="card"><p class="small">${ic('chat-circle-dots')} <b>Say it:</b> read the argument and combine three things: an opinion (“I agree / I disagree because…”), a past modal (“The company <b>shouldn’t have</b> fired him…”) and a tag question (“…, <b>should it</b>?”).</p></div>
      ${picker('arg', { label: 'Who says an opinion?' })}`,
    mount: root => {
      const bank = $('#ag-bank', root), score = $('#ag-score', root);
      let sel = null, done = 0;
      const build = () => {
        done = 0; sel = null; score.textContent = `0/${ARGS.length}`;
        ARG_ZONES.forEach(([k]) => { $(`#ag-${k}`, root).innerHTML = ''; });
        bank.innerHTML = ARGS.map((a, i) => [a, i]).sort(() => Math.random() - .5).map(([a, i]) => `<button class="srt-chip" data-i="${i}">${a[0]}</button>`).join('');
        $$('.srt-chip', bank).forEach(c => c.addEventListener('click', () => {
          $$('.srt-chip.sel', bank).forEach(x => x.classList.remove('sel'));
          sel = sel === c ? null : c;
          if (sel) c.classList.add('sel');
        }));
      };
      $$('[data-zone]', root).forEach(z => z.addEventListener('click', () => {
        if (!sel) return;
        const item = ARGS[+sel.dataset.i];
        if (item[1] === z.dataset.zone) {
          const chip = sel; sel = null;
          chip.classList.remove('sel');
          chip.disabled = true; chip.classList.add('ok', item[1]);
          $(`#ag-${z.dataset.zone}`, root).appendChild(chip);
          score.textContent = `${++done}/${ARGS.length}`;
          if (done === ARGS.length) confetti(40);
        } else {
          z.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-8px)' }, { transform: 'translateX(8px)' }, { transform: 'translateX(0)' }], { duration: 300 });
          sel.classList.add('bad'); const c = sel; setTimeout(() => c.classList.remove('bad'), 600);
        }
      }));
      $('#ag-reset', root).addEventListener('click', build);
      build();
    },
    notes: `
      <p class="when">0:35–0:38 · 3 min · semi-controlled: arguments for and against, with past modals</p>
      <ul>
        <li>Spin the wheel; the student reads an argument aloud, says FOR or AGAINST firing him and clicks the group. A wrong group shakes.</li>
        <li>After each correct answer the student combines everything: an opinion phrase, a past modal and a tag question (“The company went too far, didn’t it? I think they shouldn’t have fired him.”).</li>
        <li>Note errors quietly for the exit ticket.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>FOR: people must think before they post · an angry post can hurt the company · workers represent the company · everybody should follow the rules. AGAINST: a post is private · he might have been in a black mood · the company went too far · they could have talked to him first.</li></ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 10 ---------------- */
  {
    section: 'prod', start: 38, dur: 9, title: 'Production: take a side and defend it',
    body: () => `
      <h1>Take a side and <em>defend it</em></h1>
      <p class="lead big"><b>One student at a time.</b> Spin a topic, flip the coin to get your side (FOR or AGAINST) and defend it, even if it is not your real opinion!</p>
      ${toonDebate()}
      <div class="grid-2" style="align-items:start">
        <div style="display:grid;gap:14px">
          <div class="card">
            <h4>${ic('number-circle-one')} Choose the speaker and the topic</h4>
            ${picker('topic', { label: 'Spin a speaker & topic', topics: TOPICS })}
          </div>
          <div class="card">
            <h4>${ic('number-circle-two')} Flip the coin: your side</h4>
            <div class="side-stamp none" id="side-stamp">FOR or AGAINST?</div>
            <div class="row" style="margin-top:10px"><button class="btn" id="coin">${ic('coin')} Flip the coin</button></div>
          </div>
          <div style="display:grid;gap:14px">
            ${timerDemo(60, '1 minute to prepare', 'Make notes: 2 reasons, 1 past modal, 1 tag')}
            ${timerDemo(60, '1 minute to speak', 'Give your opinion and defend your side')}
          </div>
        </div>
        <div style="display:grid;gap:14px">
          <div class="card">
            <h4>${ic('chat-circle-dots')} Useful language</h4>
            <p class="small"><b>Opinion:</b> In my opinion… · I’m for / against… because…<br><b>Reasons:</b> First, … · Also, … · For example, …<br><b>The past:</b> The company <b>should have</b>… · He <b>must have</b> been… · It <b>shouldn’t have</b>… · She <b>might have</b>…<br><b>Idioms:</b> go too far · lose control · hot under the collar · mind your own business · drive me up the wall<br><b>Tags:</b> It was a bad idea, wasn’t it? · You should talk to him, shouldn’t you?<br><b>Reply:</b> I see your point, but… · I couldn’t agree more.</p>
          </div>
          <div class="card">
            <h4>${ic('trophy')} Class challenge: tick when you hear it</h4>
            ${tracker('pov', ['must have', 'might / could have', 'couldn’t have', 'should have', 'shouldn’t have', 'an anger idiom', 'a tag question', 'I’m for / against', 'because…', 'I see your point, but…'])}
          </div>
          <div class="card">
            <h4>${ic('push-pin')} Best sentences</h4>
            ${chips('pov', 'e.g. The company shouldn’t have gone so far.')}
          </div>
        </div>
      </div>`,
    mount: root => {
      const stamp = $('#side-stamp', root);
      $('#coin', root).addEventListener('click', () => {
        const f = Math.random() < .5;
        stamp.className = `side-stamp ${f ? 'f' : 'a'}`;
        stamp.textContent = f ? 'FOR' : 'AGAINST';
        stamp.animate([{ transform: 'rotateX(0)' }, { transform: 'rotateX(360deg)' }], { duration: 500 });
      });
    },
    notes: `
      <p class="when">0:38–0:47 · 9 min · production: opinions for and against controversial issues (individual)</p>
      <ul>
        <li><b>Model (1 min):</b> spin a topic, flip the coin and defend your side yourself: “I’m against it. First, … The company shouldn’t have… I see your point, but…”.</li>
        <li><b>Speakers (7 min):</b> spin a speaker and a topic, flip the coin and start the <b>1-minute preparation timer</b>: everybody prepares (notes are allowed, 2 reasons, 1 past modal and 1 tag question). Then start the <b>1-minute speaking timer</b>. The student defends the side they get, <b>alone</b>, giving two reasons, one past modal (<i>should have / must have / might have…</i>) and one tag question (“It was a bad idea, wasn’t it?”). The class listens and ticks the challenge. One classmate answers: “I see your point, but…” or “I couldn’t agree more.” Each round takes about 2 minutes, so aim for 3 speakers.</li>
        <li><b>Feedback (1 min):</b> correct only the key structures (past participle after <i>have</i>, never <i>of</i>; tag with the first modal). Add the best sentences to the wall.</li>
        <li><b>Short on time:</b> everyone writes two sentences in the chat at the same time (waterfall <kbd>W</kbd>) and two students read theirs aloud.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>“I’m against it. First, a message is private. Also, he might have been in a black mood. The company shouldn’t have gone so far.” “I’m for it. A worker must have thought before posting. He shouldn’t have lost control.”</li></ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 11 ---------------- */
  {
    section: 'prod', start: 47, dur: 3, title: 'Exit ticket & homework',
    body: () => `
      <h1>Exit ticket & <em>homework</em></h1>
      <div class="grid-2">
        <div class="card" style="display:grid;gap:14px">
          <h4>${ic('target')} Today’s objectives: can you do it? Vote!</h4>
          ${OBJECTIVES.map(([icon, t], i) => `<div class="obj-vote" data-objvote="${i}">
            <p><span class="icon-badge">${ic(icon)}</span><span>${t}</span></p>
            <div class="obj-vote-btns">${VOTES.map(([e, label], k) => `<button data-v="${k}" title="Add a vote"><span>${e}</span><small>${label}</small><b>0</b><i class="obj-vote-bar"></i></button>`).join('')}</div>
          </div>`).join('')}
          <div class="row"><button class="btn ghost" data-act="votes-reset">${ic('arrow-counter-clockwise')} Reset votes</button><span class="small muted">Click a face to add one vote.</span></div>
        </div>
        <div class="card" style="display:grid;gap:12px;align-content:start">
          <h4>${ic('house-line')} Homework</h4>
          <ul class="check-list">
            <li><label><input type="checkbox" data-hw="a"><span><b>Practice online:</b> <a href="https://learnenglish.britishcouncil.org/grammar/b1-b2-grammar/modals-deductions-about-past" target="_blank" rel="noopener">British Council: Modals: deductions about the past</a>. Read the explanation and do the two grammar tests.</span></label></li>
            <li><label><input type="checkbox" data-hw="b"><span><b>Practice online:</b> <a href="https://english-grammar.app/exercises/modals/past-modals" target="_blank" rel="noopener">English Grammar App: Past modals</a>. Do Set 1 (should have / shouldn’t have), which is free.</span></label></li>
            <li><label><input type="checkbox" data-hw="c"><span><b>Practice online:</b> <a href="https://learnenglish.britishcouncil.org/grammar/b1-b2-grammar/question-tags" target="_blank" rel="noopener">British Council: Question tags</a>. Read the explanation and do the two grammar tests. Then write 3 sentences about a time you lost your temper, with one tag question.</span></label></li>
          </ul>
          <button class="btn" data-act="download">${ic('download-simple')} Download homework sheet</button>
        </div>
      </div>
      <div class="card tint" style="text-align:center;padding:44px 32px">
        <div style="margin-bottom:16px">${faceRow(['mia', 'leo', 'ana', 'kenji', 'laura', 'omar', 'sofia', 'luis', 'amira', 'alex'], 72, false)}</div>
        <p style="font-size:clamp(22px,2.6vw,30px);font-weight:800;color:var(--ink);margin-bottom:10px">Thank you for participating in this class!</p>
        <h4 style="justify-content:center;font-size:clamp(24px,3vw,36px);font-weight:900">Don’t lose control, mind your own business and give your opinion! See you at SMART ONLINE! 💬</h4>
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
      $('[data-act=download]', root).addEventListener('click', () => downloadText('Intermediate-1-Week-7-Homework.txt', HOMEWORK_TEXT));
    },
    notes: `
      <p class="when">0:47–0:50 · 3 min</p>
      <ul>
        <li><b>Vote:</b> spin the wheel; three students read one objective each. Students send 😟, 🙂 or 🤩 in the chat (or show 1, 2 or 3 fingers). Click the face once for each vote; the bars show the class result. If many say “Not yet”, give one more example.</li>
        <li>Share 2–3 errors you noted on slides 8–10 (<i>must have + past participle</i>, never <i>of</i>) and let the class correct them.</li>
        <li>Show the three websites; send the downloaded sheet with the links after class.</li>
      </ul>
      <h4>Materials</h4>
      <ul><li>Homework sheet (download button) and the websites.</li></ul>`
  }
];

const HOMEWORK_TEXT = `SMART ONLINE · INTERMEDIATE 1 · WEEK 7 · EXPRESS YOUR POINT OF VIEW · HOMEWORK

PRACTICE ONLINE (free)
   1) British Council - Modals: deductions about the past
      https://learnenglish.britishcouncil.org/grammar/b1-b2-grammar/modals-deductions-about-past
      Read the explanation and do the two grammar tests.
   2) English Grammar App - Past modals
      https://english-grammar.app/exercises/modals/past-modals
      Do Set 1 (should have / shouldn't have), which is free.
   3) British Council - Question tags
      https://learnenglish.britishcouncil.org/grammar/b1-b2-grammar/question-tags
      Read the explanation and do the two grammar tests.
   Then write 3 sentences about a time you lost your temper, with one tag question.

Useful patterns
   Almost certain:   must have + past participle         She must have sent the email.
   Possible:         may / might / could have + p.p.     Omar might have used another computer.
   Not possible:     couldn't have + p.p.                Ben couldn't have sent it.
   Judgement:        should / shouldn't have + p.p.      She should have talked to her boss.
   Suggestion:       could have / ought to have + p.p.   You could have asked for help.
   Hypothetical:     If + had + p.p., would / wouldn't have + p.p.      If Lena had waited, she wouldn't have lost her temper.
   Tag questions:    + statement, - tag  /  - statement, + tag. The tag uses the first modal or auxiliary, not 'have'.
                     She should have said sorry, shouldn't she?   He couldn't have known, could he?   It was a bad idea, wasn't it?
   Never: must of / could of / should of. It is HAVE.
   Opinions: In my opinion... / I'm for... / I'm against... / I see your point, but... / I couldn't agree more.
   Idioms: hot under the collar, go through the roof, have a quick temper, be in a black mood, a flea in your ear,
           drive someone up the wall, mind your own business, go too far, lose control, get steamed up about something.
`;
