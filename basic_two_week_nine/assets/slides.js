'use strict';

/* No audio in this class. */
const CLIPS = {};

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

(() => {
  const L = 'body.smart[data-lesson="basic_two_week_nine"]';
  const dark = { warm: '#1A4663', pres: '#143145', prac: '#15384F', prod: '#276884' };
  const pairs = ['#153951', '#1A4561', '#276884', '#60D399', '#143145', '#15384F'];
  const css = Object.entries(dark).map(([k, v]) => `${L}[data-section="${k}"] { --accent-dark: ${v}; }`).join('\n') + `
${L}[data-section="prod"] .btn:not(.ghost):not(.line), ${L}[data-section="prod"] .tool:not(.ghost), ${L}[data-section="prod"] .nav-btn.primary,
${L}[data-section="prod"] .kicker-chip, ${L}[data-section="prod"] .notes-body .when, ${L}[data-section="prod"] .prow.top .num,
${L}[data-section="prod"] .steps li.done::before, ${L}[data-section="prod"] .mcard.sel .tagnum, ${L}[data-section="prod"] .progress button.current > span,
${L}[data-section="prod"] .tile-head .tile-n { color: var(--ink); text-shadow: none; }
${L} .scoreboard b { color: #fff; }
${L}[data-section="prod"] .scoreboard b { color: var(--ink); }
${L} .toon { display: block; width: 100%; height: auto; }
${L} .banner { width: 100%; height: 160px; border-radius: 18px; overflow: hidden; border: 3px solid #fff; box-shadow: 0 6px 0 #91F0A5; max-width: 760px; margin: 4px auto 16px; }
${L} .banner img { width: 100%; height: 100%; object-fit: cover; object-position: center 15%; display: block; }
${L} .wm-masonry { columns: 3 260px; column-gap: 14px; }
${L} .wm-card { break-inside: avoid; margin: 0 0 14px; border-radius: 18px; overflow: hidden; background: #fff; border: 2px solid var(--line-strong); box-shadow: 0 4px 0 var(--line-strong); }
${L} .wm-card > img, ${L} .wm-card > svg { display: block; width: 100%; height: auto; }
${L} .wm-body { padding: 8px 12px 10px; display: grid; gap: 6px; }
${L} .wm-body p { margin: 0; font-size: 15px; }
${L} .wm-tag { display: inline-block; justify-self: start; background: #153951; color: #fff; border-radius: 6px; padding: 1px 9px; font-weight: 800; font-size: 12px; letter-spacing: .04em; }
${L} .genre-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; }
${L} .genre-card { border-radius: 16px; overflow: hidden; background: #fff; border: 2px solid var(--line-strong); box-shadow: 0 4px 0 var(--line-strong); }
${L} .genre-card svg { display: block; width: 100%; height: auto; }
${L} .genre-card .g-body { padding: 6px 10px 10px; }
${L} .genre-card h4 { margin: 0; font-size: 17px; color: #153951; }
${L} .genre-card p { margin: 2px 0 0; font-size: 13px; color: var(--muted); }
${L} .mv-chips { display: flex; flex-wrap: wrap; gap: 8px; margin: 6px 0 10px; }
${L} .mv-chip { border: 2px solid #7DEB99; background: #D3FAD8; color: var(--ink); border-radius: 999px; padding: 6px 16px; font: inherit; font-weight: 800; cursor: pointer; }
${L} .mv-chip:hover { transform: translateY(-2px); }
${L} .mv-chip.on { background: #153951; color: #fff; border-color: #153951; }
${L} .term-def { background: #DAFADE; border: 2px solid #60D399; border-radius: 14px; padding: 12px 16px; font-size: 17px; min-height: 28px; }
${L} .face-row2 { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; max-width: 760px; margin: 6px auto 14px; }
${L} .face-row2 figure { margin: 0; border-radius: 16px; overflow: hidden; background: #fff; border: 2px solid var(--line-strong); }
${L} .face-row2 figcaption { padding: 4px 8px 8px; text-align: center; font-weight: 800; color: #153951; font-size: 14px; line-height: 1.3; }
${L} .face-row2 figcaption small { display: block; font-weight: 600; color: var(--muted); font-size: 12px; }
${L} .rule-card { border-left: 8px solid #153951; }
${L} .rule-card.r2 { border-left-color: #1A4561; }
${L} .rule-card.r3 { border-left-color: #276884; }
${L} .rule-card.r4 { border-left-color: #60D399; }
${L} .rule-card.r5 { border-left-color: #143145; }
${L} .formula { display: inline-block; background: #153951; color: #fff; padding: 3px 14px; border-radius: 8px; font-weight: 800; margin: 2px 0 6px; }
${L} .r2 .formula { background: #1A4561; }
${L} .r3 .formula { background: #276884; }
${L} .r4 .formula { background: #60D399; color: var(--ink); }
${L} .ex { margin: 4px 0; font-size: 16.5px; }
${L} .ex b { color: #153951; }
${L} b.sn { display: inline-block; min-width: 28px; color: #fff; background: #153951; border-radius: 6px; padding: 0 6px; margin-right: 6px; font-size: 13px; text-align: center; }
${L} .pt-grid3 { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; }
${L} .pt-grid2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }
${L} .mcard.sel { border-color: #153951; background: #D3FAD8; box-shadow: 0 4px 0 #153951; }
${L} .mcard.sel .tagnum { background: #153951; border-color: #153951; color: #fff; }
${L} .mcard.miss { border-color: #60D399; background: #CEF9D3; }
${L} .mcard.matched { background: color-mix(in srgb, var(--pair) 14%, #fff); }
${L} .mcard.matched[data-k="3"] .tagnum { color: var(--ink); }
` + pairs.map((c, i) => `${L} .mcard.matched[data-k="${i}"] { --pair: ${c}; }`).join('\n') + `
${L} .so-chips { display: flex; flex-wrap: wrap; gap: 10px; margin: 8px 0 12px; }
${L} .so-chip { border: 2px solid #1A4561; background: #D3FAD8; color: var(--ink); border-radius: 14px; padding: 8px 16px; font: inherit; font-weight: 700; cursor: pointer; box-shadow: 0 3px 0 #15384F; text-align: left; }
${L} .so-chip.sel { background: #153951; color: #fff; border-color: #153951; transform: translateY(-2px); }
${L} .so-chip:disabled { opacity: .3; cursor: default; box-shadow: none; }
${L} .so-zones { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
${L} .so-zone { border: 3px dashed #276884; border-radius: 16px; background: #fff; padding: 12px; min-height: 140px; display: grid; gap: 6px; align-content: start; text-align: left; font: inherit; cursor: pointer; }
${L} .so-zone b { color: #153951; font-size: 17px; }
${L} .so-zone small { color: var(--muted); font-size: 12.5px; }
${L} .so-zone .got { display: grid; gap: 6px; }
${L} .so-zone .got span { background: #153951; color: #fff; border-radius: 10px; padding: 4px 10px; font-weight: 700; font-size: 14px; }
${L} .so-zone.shake { animation: soshake .3s; border-color: #60D399; background: #CEF9D3; }
@keyframes soshake { 25% { transform: translateX(-5px); } 75% { transform: translateX(5px); } }
${L} .sb-list { display: grid; gap: 12px; }
${L} .sb-row { display: grid; grid-template-columns: 38px 1fr 48px; gap: 12px; align-items: center; padding: 12px 14px; transition: border-color .2s, background .2s; }
${L} .sb-num { width: 34px; height: 34px; border-radius: 10px; background: #D3FAD8; display: grid; place-items: center; font-weight: 800; color: #15384F; }
${L} .sb-line { min-height: 36px; border-bottom: 3px solid var(--line-strong); font-size: 19px; font-weight: 700; padding: 4px 2px; margin-bottom: 8px; }
${L} .sb-tiles { display: flex; flex-wrap: wrap; gap: 8px; }
${L} .sb-tile { border: 2px solid var(--line-strong); background: #DAFADE; color: var(--ink); border-radius: 10px; padding: 6px 14px; font: inherit; font-weight: 800; font-size: 16px; cursor: pointer; box-shadow: 0 3px 0 #91F0A5; }
${L} .sb-tile:disabled { opacity: .25; cursor: default; box-shadow: none; }
${L} .sb-row.ok { background: #D3FAD8; border-color: #153951; }
${L} .sb-row.ok .sb-line { border-bottom-color: #153951; color: #143145; }
${L} .sb-row.bad { background: #CEF9D3; border-color: #60D399; }
${L} .pf-stage { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 6fr); gap: 22px; align-items: start; }
${L} .pf-photo { position: relative; border-radius: 20px; overflow: hidden; background: #DAFADE; border: 4px solid #fff; box-shadow: 0 8px 0 #91F0A5; aspect-ratio: 4 / 3; display: grid; place-items: center; width: 100%; max-width: 480px; margin: 0 auto; }
${L} .pf-photo img, ${L} .pf-photo svg { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
${L} .pf-q { font-family: var(--title-font); font-weight: 700; font-size: 96px; color: #276884; }
${L} .pf-info { background: #DAFADE; border-color: #60D399; display: grid; gap: 6px; }
${L} .pf-name { margin: 0; font-size: clamp(22px, 2.4vw, 30px); color: #153951; }
${L} .pf-credit { font-size: 12px; color: var(--muted); margin: 0; }
${L} .pf-src li { margin: 5px 0; }
${L} .fb-card { border: 3px dashed #153951; background: #DAFADE; text-align: center; display: grid; gap: 10px; justify-items: center; }
@media (max-width: 1000px) { ${L} .genre-grid, ${L} .face-row2, ${L} .pt-grid3, ${L} .pt-grid2, ${L} .so-zones { grid-template-columns: 1fr 1fr; } ${L} .pf-stage { grid-template-columns: 1fr; } }
`;
  const st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);
})();

const EXPLAINER_LABEL = 'Student';
const EXPLAINER_ICON = 'student';

const hl = w => `<span class="mk mk-key">${w}</span>`;

const OBJECTIVES = [
  ['film-slate', 'Describe movies, books and TV programs using participle adjectives'],
  ['book-open-text', 'Practice making sentences that define things or people using relative pronouns (who, which, when)'],
  ['clock-clockwise', 'Describe present events in movies, books or TV programs using the present perfect simple and continuous'],
  ['trend-up', 'Discuss trends in movies, books and TV programs using the present perfect']
];

/* Link for the class feedback form. */
const FEEDBACK_URL = 'https://docs.google.com/forms/d/e/1FAIpQLScuz0ovf_TUslSzZCjXWaKK6EDWyrTCGSREfmb0o3rgUoAasA/viewform';

const resetBtn = (id, label = 'Reset answers') => `<div class="row"><button class="btn ghost" data-reset-choices="${id}">${ic('arrow-counter-clockwise')} ${label}</button></div>`;
const cueRow = (cue, model) => `<div class="prompt"><span class="cue">${cue}</span>${reveal('Model', `<p class="model">${model}</p>`, 'btn ghost')}</div>`;

/* ============================================================
   Photos (Wikimedia Commons, free licences) and cartoons (SVG)
   ============================================================ */
const CR = {
  cinema: ['JIP', 'CC BY-SA 4.0'], popcorn: ['مانفی (Wikimedia Commons user)', 'CC BY-SA 4.0'],
  books: ['Shixart1985', 'CC BY 2.0'], reading: ['Shixart1985', 'CC BY 2.0']
};
const credit = k => `${CR[k][0]} · ${CR[k][1]}`;
const photo = (k, alt = '') => `<img src="assets/img/${k}.jpg" alt="${alt}">`;
const CREDITS_NOTE = `<li><b>Photo credits (Wikimedia Commons):</b> cinema: ${credit('cinema')} · popcorn: ${credit('popcorn')} · books: ${credit('books')} · reading: ${credit('reading')}. The other pictures are cartoons.</li>`;

const INKC = '#12293A';
const SKINS = ['#F6D0A8', '#E8B88A', '#CFA582', '#A9764F'];

/* Cartoon faces: moods for -ed adjectives. */
const mFace = (mood, o = {}) => {
  const skin = o.skin || SKINS[0], hair = o.hair || '#3B2314', bg = o.bg || '#DAFADE';
  const eyes = {
    bored: `<path d="M34 46 h12 M54 46 h12" stroke="${INKC}" stroke-width="4" stroke-linecap="round"/><path d="M34 41 h12 M54 41 h12" stroke="${skin}" stroke-width="5"/>`,
    excited: `<circle cx="38" cy="45" r="6" fill="#fff" stroke="${INKC}" stroke-width="2"/><circle cx="62" cy="45" r="6" fill="#fff" stroke="${INKC}" stroke-width="2"/><circle cx="38" cy="45" r="3" fill="${INKC}"/><circle cx="62" cy="45" r="3" fill="${INKC}"/>`,
    scared: `<circle cx="38" cy="45" r="7" fill="#fff" stroke="${INKC}" stroke-width="2"/><circle cx="62" cy="45" r="7" fill="#fff" stroke="${INKC}" stroke-width="2"/><circle cx="38" cy="46" r="2.5" fill="${INKC}"/><circle cx="62" cy="46" r="2.5" fill="${INKC}"/>`,
    surprised: `<circle cx="38" cy="45" r="6" fill="#fff" stroke="${INKC}" stroke-width="2"/><circle cx="62" cy="45" r="6" fill="#fff" stroke="${INKC}" stroke-width="2"/><circle cx="38" cy="45" r="2.5" fill="${INKC}"/><circle cx="62" cy="45" r="2.5" fill="${INKC}"/>`,
    tired: `<path d="M31 45 q7 6 14 0 M55 45 q7 6 14 0" stroke="${INKC}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`,
    interested: `<circle cx="38" cy="45" r="4" fill="${INKC}"/><circle cx="62" cy="45" r="4" fill="${INKC}"/>`
  }[mood];
  const mouth = {
    bored: `<path d="M40 70 h20" stroke="${INKC}" stroke-width="3.5" stroke-linecap="round"/>`,
    excited: `<path d="M34 64 Q50 86 66 64 Z" fill="#163D57" stroke="${INKC}" stroke-width="2.5" stroke-linejoin="round"/>`,
    scared: `<path d="M40 74 q5 -8 10 0 q5 -8 10 0" stroke="${INKC}" stroke-width="3" fill="none" stroke-linecap="round"/>`,
    surprised: `<ellipse cx="50" cy="72" rx="6" ry="8" fill="#163D57"/>`,
    tired: `<ellipse cx="50" cy="72" rx="8" ry="9" fill="#163D57"/>`,
    interested: `<path d="M38 66 Q50 76 62 66" stroke="${INKC}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`
  }[mood];
  const brows = {
    bored: '', excited: `<path d="M30 33 q8 -6 16 0 M54 33 q8 -6 16 0" stroke="${INKC}" stroke-width="3" fill="none" stroke-linecap="round"/>`,
    scared: `<path d="M30 30 l14 -4 M70 30 l-14 -4" stroke="${INKC}" stroke-width="3" stroke-linecap="round"/>`,
    surprised: `<path d="M30 30 q8 -8 16 0 M54 30 q8 -8 16 0" stroke="${INKC}" stroke-width="3" fill="none" stroke-linecap="round"/>`,
    tired: '', interested: `<path d="M30 36 l14 -2 M54 32 q8 -6 16 0" stroke="${INKC}" stroke-width="3" fill="none" stroke-linecap="round"/>`
  }[mood];
  const extra = { scared: `<path d="M80 30 q5 9 0 12 q-5 -3 0 -12z" fill="#9DD0F2"/>`, excited: `<path d="M14 16 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3z M84 14 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2z" fill="#42B1A1"/>`, tired: `<text x="74" y="26" font-family="Nunito, Arial" font-weight="900" font-size="16" fill="#153951">z</text><text x="82" y="16" font-family="Nunito, Arial" font-weight="900" font-size="12" fill="#153951">z</text>` }[mood] || '';
  return `<svg class="toon" viewBox="0 0 100 100" role="img" aria-label="Cartoon face: ${mood}"><rect width="100" height="100" fill="${bg}"/><path d="M12 100 Q14 82 50 80 Q86 82 88 100Z" fill="${o.shirt || '#153951'}"/><circle cx="50" cy="52" r="34" fill="${skin}"/><path d="M16 46 Q14 14 50 14 Q86 14 84 46 Q72 28 50 30 Q28 28 16 46Z" fill="${hair}"/>${brows}${eyes}${mouth}${extra}</svg>`;
};

/* Cartoon genre cards, viewBox 120 x 90. */
const GENRE = {
  comedy: `<rect width="120" height="90" fill="#DAFADE"/><circle cx="60" cy="46" r="32" fill="#42B1A1" stroke="#276884" stroke-width="3"/><path d="M42 36 q6 -6 12 0 M66 36 q6 -6 12 0" stroke="${INKC}" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M40 52 Q60 82 80 52 Z" fill="#163D57" stroke="${INKC}" stroke-width="2.5" stroke-linejoin="round"/><path d="M33 46 q-5 6 0 10 q5 -4 0 -10z M87 46 q5 6 0 10 q-5 -4 0 -10z" fill="#9DD0F2"/>`,
  horror: `<rect width="120" height="90" fill="#143145"/><path d="M32 78 V40 Q32 12 60 12 Q88 12 88 40 V78 l-9 -8 -9 8 -10 -8 -10 8 -9 -8z" fill="#fff"/><circle cx="48" cy="38" r="6" fill="${INKC}"/><circle cx="72" cy="38" r="6" fill="${INKC}"/><ellipse cx="60" cy="56" rx="8" ry="10" fill="${INKC}"/><g fill="#42B1A1"><circle cx="16" cy="18" r="3"/><circle cx="104" cy="28" r="3"/><circle cx="100" cy="72" r="2.5"/></g>`,
  romance: `<rect width="120" height="90" fill="#DAFADE"/><path d="M60 78 C14 46 28 12 52 26 Q60 32 60 38 Q60 32 68 26 C92 12 106 46 60 78Z" fill="#276884" stroke="#1A4663" stroke-width="3"/><path d="M96 24 c-10 -8 -20 4 -10 12 c10 -8 20 -20 10 -12z" fill="#60D399"/><path d="M20 70 c-8 -6 -15 3 -8 9 c8 -6 15 -15 8 -9z" fill="#60D399"/>`,
  action: `<rect width="120" height="90" fill="#143145"/><path d="M60 6 l10 22 24 -10 -10 24 22 6 -20 14 14 20 -26 -6 -8 22 -14 -20 -22 12 6 -24 -22 -6 22 -14 -10 -22 20 8z" fill="#60D399"/><path d="M60 24 l6 14 15 -3 -9 13 12 11 -16 -1 -3 15 -9 -12 -14 6 3 -15 -14 -6 15 -7z" fill="#42B1A1"/>`,
  scifi: `<rect width="120" height="90" fill="#12293A"/><g fill="#fff"><circle cx="14" cy="14" r="2"/><circle cx="104" cy="12" r="2.5"/><circle cx="92" cy="76" r="2"/><circle cx="26" cy="72" r="1.8"/></g><circle cx="46" cy="52" r="24" fill="#1A4561"/><ellipse cx="46" cy="52" rx="38" ry="8" fill="none" stroke="#60D399" stroke-width="4" transform="rotate(-18 46 52)"/><g transform="translate(84 28) rotate(40)"><path d="M0 -20 Q10 -6 8 14 H-8 Q-10 -6 0 -20Z" fill="#fff"/><circle cy="-3" r="4" fill="#153951"/><path d="M-8 14 l-8 8 8 -2z M8 14 l8 8 -8 -2z" fill="#276884"/><path d="M-4 16 q4 12 8 0z" fill="#42B1A1"/></g>`,
  animated: `<rect width="120" height="90" fill="#DAFADE"/><circle cx="34" cy="26" r="12" fill="#B07A4F"/><circle cx="86" cy="26" r="12" fill="#B07A4F"/><circle cx="34" cy="26" r="6" fill="#E3B88E"/><circle cx="86" cy="26" r="6" fill="#E3B88E"/><circle cx="60" cy="50" r="34" fill="#B07A4F"/><ellipse cx="60" cy="62" rx="16" ry="12" fill="#E3B88E"/><circle cx="48" cy="44" r="5" fill="${INKC}"/><circle cx="72" cy="44" r="5" fill="${INKC}"/><circle cx="46" cy="42" r="1.6" fill="#fff"/><circle cx="70" cy="42" r="1.6" fill="#fff"/><ellipse cx="60" cy="58" rx="6" ry="4" fill="${INKC}"/><path d="M54 66 Q60 72 66 66" stroke="${INKC}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`,
  documentary: `<rect width="120" height="90" fill="#DAFADE"/><circle cx="60" cy="46" r="34" fill="#D3FAD8" stroke="#153951" stroke-width="3.5"/><path d="M38 34 q12 -10 24 -2 q6 10 -4 18 q-14 4 -20 -16z M62 52 q14 -6 20 6 q-4 14 -16 16 q-10 -10 -4 -22z" fill="#6D9F7A"/><ellipse cx="60" cy="46" rx="14" ry="34" fill="none" stroke="#153951" stroke-width="2" opacity=".5"/><g transform="translate(86 62)"><rect width="26" height="18" rx="4" fill="#12293A"/><circle cx="13" cy="9" r="5" fill="#D3FAD8"/><rect x="-4" y="3" width="6" height="4" fill="#12293A"/></g>`,
  thriller: `<rect width="120" height="90" fill="#12293A"/><path d="M8 46 Q60 -4 112 46 Q60 96 8 46Z" fill="#fff"/><circle cx="60" cy="46" r="20" fill="#1A4561"/><circle cx="60" cy="46" r="10" fill="${INKC}"/><circle cx="55" cy="41" r="4" fill="#fff"/><path d="M10 18 l8 8 M110 18 l-8 8 M14 78 l8 -6 M106 78 l-8 -6" stroke="#60D399" stroke-width="3" stroke-linecap="round"/>`
};
const genreSvg = k => `<svg viewBox="0 0 120 90" role="img" aria-label="Cartoon for ${k}">${GENRE[k]}</svg>`;

/* TV and streaming cartoons, viewBox 300 x 200. */
const cartTV = () => `<svg class="toon" viewBox="0 0 300 200" role="img" aria-label="Cartoon of a TV and a remote control"><rect width="300" height="200" fill="#DAFADE"/>
  <rect x="40" y="22" width="190" height="124" rx="14" fill="#12293A"/><rect x="50" y="32" width="170" height="104" rx="8" fill="#153951"/>
  <circle cx="104" cy="80" r="18" fill="#E8B88A"/><path d="M76 124 Q104 92 132 124Z" fill="#276884"/><circle cx="170" cy="82" r="18" fill="#F6D0A8"/><path d="M142 124 Q170 94 198 124Z" fill="#1A4561"/>
  <path d="M110 22 L88 4 M150 22 L174 4" stroke="#12293A" stroke-width="4" stroke-linecap="round"/><rect x="100" y="146" width="70" height="10" rx="4" fill="#1A4561"/><rect x="80" y="156" width="110" height="8" rx="4" fill="#15384F"/>
  <g transform="translate(246 70) rotate(12)"><rect width="34" height="86" rx="10" fill="#12293A"/><circle cx="17" cy="16" r="7" fill="#60D399"/><circle cx="9" cy="38" r="4" fill="#fff"/><circle cx="25" cy="38" r="4" fill="#fff"/><circle cx="9" cy="52" r="4" fill="#fff"/><circle cx="25" cy="52" r="4" fill="#fff"/><circle cx="17" cy="68" r="4" fill="#42B1A1"/></g></svg>`;
const cartStream = () => `<svg class="toon" viewBox="0 0 300 200" role="img" aria-label="Cartoon of a phone and a laptop with a play button"><rect width="300" height="200" fill="#DAFADE"/>
  <rect x="38" y="30" width="170" height="108" rx="10" fill="#12293A"/><rect x="46" y="38" width="154" height="92" rx="5" fill="#1A4561"/><circle cx="123" cy="84" r="26" fill="#fff"/><path d="M114 70 L140 84 L114 98Z" fill="#276884"/><path d="M20 138 H226 l-10 14 H30z" fill="#15384F"/>
  <g transform="translate(228 52) rotate(8)"><rect width="52" height="92" rx="10" fill="#12293A"/><rect x="5" y="9" width="42" height="70" rx="4" fill="#153951"/><circle cx="26" cy="44" r="12" fill="#fff"/><path d="M22 38 L33 44 L22 50Z" fill="#276884"/><circle cx="26" cy="85" r="3" fill="#fff"/></g>
  <g fill="#42B1A1"><path d="M258 28 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3z"/></g></svg>`;

/* ============================================================
   Content data
   ============================================================ */
/* Slide 2: warm-up cards. */
const WARM = [
  { pic: () => photo('cinema', 'A cinema'), tag: 'Cinema', q: 'Do you go to the cinema? How often?' },
  { pic: () => photo('popcorn', 'Popcorn at the cinema'), tag: 'Movies', q: 'What do you eat at the cinema?' },
  { pic: () => photo('books', 'Books on shelves'), tag: 'Books', q: 'Do you like reading? What kind of books?' },
  { pic: cartTV, tag: 'TV', q: 'What TV programs do you watch?' },
  { pic: () => photo('reading', 'A woman reading a book'), tag: 'Books', q: 'What is your favourite book?' },
  { pic: cartStream, tag: 'Trend', q: 'Do you watch movies on your phone or laptop? Is it more popular now?' }
];
const warmMasonry = () => `<div class="wm-masonry">${WARM.map((c, i) => `<figure class="wm-card" style="--k:${i}">${c.pic()}<div class="wm-body"><span class="wm-tag">${c.tag}</span><p><b>${c.q}</b></p></div></figure>`).join('')}</div>`;

/* Slide 3: vocabulary. */
const GENRES = [
  ['comedy', 'Comedy', 'It makes you laugh.'], ['horror', 'Horror', 'It makes you scared.'], ['romance', 'Romance', 'It is a love story.'], ['action', 'Action', 'It has fights and fast cars.'],
  ['scifi', 'Sci-fi', 'It is about space and the future.'], ['animated', 'Animated film', 'It is a cartoon film.'], ['documentary', 'Documentary', 'It shows real people and real events.'], ['thriller', 'Thriller', 'It makes you feel nervous.']
];
const TV_TERMS = [
  ['series', 'a TV program with many episodes'], ['soap opera', 'a series about the lives of families, every day'], ['reality show', 'a program with real people in unusual situations'],
  ['game show', 'a program where people play games to win prizes'], ['talk show', 'a program where a host talks to famous people'], ['the news', 'a program about what is happening in the world'], ['cartoon', 'an animated program, often for children']
];
const BOOK_TERMS = [
  ['novel', 'a long book with a made-up story'], ['biography', 'a book about the life of a real person'], ['comic book', 'a book with pictures and short texts'],
  ['fairy tale', 'a children’s story with magic'], ['mystery', 'a story about a crime that you must solve'], ['author', 'the person who writes a book']
];

/* Slide 6 helpers and data */
const BUILD = [
  'A director is a person who makes films.',
  'A comedy is a film which makes you laugh.',
  'A novel is a book which tells a story.',
  'Friday is the day when new episodes come out.',
  'An actor is a person who acts in films.',
  'A series is a TV program which has many episodes.'
];
const SORT_ZONES = [['s', 'Simple', 'a finished thing · how many · experience (ever / never)'], ['c', 'Continuous', 'an activity for a period of time · how long (for / since)']];
const SORT = [
  ['I have seen three films this week.', 's'], ['She has been reading this book since Monday.', 'c'], ['He has finished the series.', 's'],
  ['They have been watching TV all evening.', 'c'], ['I have read five chapters.', 's'], ['I have been watching this show for a month.', 'c']
];

/* Production subjects. */
const SUBJECTS = [
  { t: 'A movie you like', pic: () => photo('cinema', 'A cinema'), credit: credit('cinema'), prompts: ['Describe it: What is it about? Is it exciting, funny or scary? <i>It is a film which…</i>', 'Like or dislike: Why do you like it? <i>I felt…</i>', 'Present: Have you seen it more than once? How many times?'] },
  { t: 'A TV series you have been watching', pic: cartTV, credit: 'Cartoon', prompts: ['Describe it: What is it about? Who is in it? <i>It is a series which…</i>', 'Like or dislike: Do you like it? Why? Is it interesting or boring?', 'Present: How long have you been watching it? <i>I have been watching it for…</i>'] },
  { t: 'A book you have read', pic: () => photo('books', 'Books'), credit: credit('books'), prompts: ['Describe it: What is it about? Who is the author? <i>The author is a person who…</i>', 'Like or dislike: Did you like the ending? Why?', 'Present: How many books have you read this year?'] },
  { t: 'Your favourite genre', pic: () => photo('popcorn', 'Popcorn'), credit: credit('popcorn'), prompts: ['Describe it: What is a good film in this genre? <i>A comedy is a film which…</i>', 'Like or dislike: Why do you like this genre? Which genre don’t you like?', 'Present: Have you watched a film in this genre recently?'] },
  { t: 'A film you did not like', pic: () => photo('cinema', 'A cinema'), credit: credit('cinema'), prompts: ['Describe it: What was it about?', 'Like or dislike: Why didn’t you like it? <i>I was bored / It was boring.</i>', 'Present: What have you been watching since then?'] },
  { t: 'A book you have been reading', pic: () => photo('reading', 'Reading'), credit: credit('reading'), prompts: ['Describe it: What is it about? Is it a novel or a biography?', 'Like or dislike: Is it interesting? Are you interested in it?', 'Present: How long have you been reading it? How many pages have you read?'] },
  { t: 'Streaming or cinema?', pic: cartStream, credit: 'Cartoon', prompts: ['Trend: Do more people watch films at home now? Why?', 'Like or dislike: Do you prefer the cinema or your phone or laptop?', 'Present: Have you been using streaming apps? Which ones?'] },
  { t: 'Books or movies?', pic: () => photo('books', 'Books'), credit: credit('books'), prompts: ['Trend: Have more people started to watch instead of reading? Is this good or bad?', 'Like or dislike: Which do you prefer, a book or a film of the same story? Why?', 'Present: Have you read a book and then watched the film?'] }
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
        <div class="so-class"><span>Basic 2 · Week 9</span><span class="topic">Movies, books and TV</span></div>
      </div>
      <h3 style="margin:6px 0 0">${ic('target')} Today’s objectives</h3>
      <div class="grid-3">
        ${OBJECTIVES.map(([icon, t], i) => `<div class="card center objective-one"><div class="icon-badge" style="margin:0 auto 14px">${ic(icon)}</div><h4>${i + 1}</h4><p>${t}</p></div>`).join('')}
      </div>`,
    notes: `
      <p class="when">0:00–0:02 · 2 min · a 40-minute class</p>
      <ul>
        <li>Welcome students to SMART ONLINE. Spin the wheel (<kbd>R</kbd>): four students read one objective each.</li>
        <li>Hook: “What is your favourite movie, book or TV program?” Take two quick answers. Don’t explain any grammar.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Simple answers: “My favourite movie is…”, “I like…”. Cameras on, “Hello!” in the chat.</li></ul>
      <h4>Materials</h4>
      <ul><li>None. Students only need the video call and the chat.</li></ul>`
  },

  /* ---------------- 2 ---------------- */
  {
    section: 'warm', start: 2, dur: 3, title: 'Warm-up: movies, books and TV',
    body: () => `
      <h1>Movies, books <em>and TV</em></h1>
      <p class="lead big"><b>Look at the pictures and answer the questions.</b> Say what you like and what you don’t like. Use: <i>I like… · I don’t like… · because…</i></p>
      ${warmMasonry()}
      <p class="pf-credit" style="text-align:center">Photos: Wikimedia Commons, free licences (credits in the teacher notes). Other pictures: cartoons.</p>
      ${picker('warm', { label: 'Who answers?' })}`,
    notes: `
      <p class="when">0:02–0:05 · 3 min · warm-up: likes and dislikes (no grammar explanation)</p>
      <ul>
        <li>Spin the wheel: the student chooses a picture and answers the question with a full sentence (“I like…, because it is…”).</li>
        <li>The last card is a <b>trend</b>: ask “Do more people watch movies on their phones now?” Accept simple answers.</li>
        <li>Don’t correct yet. Note the adjectives you hear (<i>boring, exciting, scary…</i>); they appear on slide 4.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>“I go to the cinema once a month.” · “I eat popcorn.” · “I like novels.” · “I watch series.” · “My favourite book is…” · “Yes, more people watch on their phones.”</li></ul>
      <h4>Materials</h4>
      <ul>${CREDITS_NOTE}</ul>`
  },

  /* ---------------- 3 ---------------- */
  {
    section: 'pres', start: 5, dur: 4, title: 'Vocabulary: genres, TV programs and books',
    body: () => `
      <h1>Genres, TV programs <em>and books</em></h1>
      <h3>${ic('film-slate')} Movie genres</h3>
      <div class="genre-grid">${GENRES.map(([k, n, d]) => `<div class="genre-card">${genreSvg(k)}<div class="g-body"><h4>${n}</h4><p>${d}</p></div></div>`).join('')}</div>
      <h3>${ic('television')} TV programs. Click a word!</h3>
      <div class="mv-chips" id="tv-chips">${TV_TERMS.map(([t, d]) => `<button class="mv-chip" data-d="${d}">${t}</button>`).join('')}</div>
      <h3>${ic('books')} Books. Click a word!</h3>
      <div class="mv-chips" id="bk-chips">${BOOK_TERMS.map(([t, d]) => `<button class="mv-chip" data-d="${d}">${t}</button>`).join('')}</div>
      <div class="term-def" id="tm-def">${ic('hand-pointing')} Click a word to see what it means.</div>`,
    mount: root => {
      const def = $('#tm-def', root);
      $$('.mv-chip', root).forEach(b => b.addEventListener('click', () => {
        $$('.mv-chip', root).forEach(x => x.classList.remove('on')); b.classList.add('on');
        def.innerHTML = `<b>${b.textContent}</b>: ${b.dataset.d}`;
      }));
    },
    notes: `
      <p class="when">0:05–0:09 · 4 min · presentation: vocabulary (describe movies, books and TV programs)</p>
      <ul>
        <li><b>Genres (2 min):</b> read the eight cards chorally. Ask: “What is your favourite genre? Which genre don’t you like?” (<i>My favourite genre is… I don’t like…</i>).</li>
        <li><b>TV and books (2 min):</b> click each word to read the meaning. Ask for an example: “Name a series / a novel you know.”</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Students use the words in simple sentences: “I like comedies.” “I don’t like horror films because they are scary.”</li></ul>
      <h4>Materials</h4>
      <ul><li>None. All pictures on this slide are cartoons.</li></ul>`
  },

  /* ---------------- 4 ---------------- */
  {
    section: 'pres', start: 9, dur: 6, title: 'Discover: describing and defining',
    body: () => `
      <h1>Describe it <em>and define it</em></h1>
      <p class="lead big"><b>Ana and Leo are talking about a film.</b> Click <b>Next message</b> and read their chat. How was the film? How did Leo feel?</p>
      ${chat('film', [
        { s: 'Leo', t: 'Hi Ana! Did you watch a film last night?' },
        { s: 'Ana', t: 'Yes! It’s a thriller [[key|which]] has a very [[key|exciting]] story.' },
        { s: 'Leo', t: 'I watched a documentary. It was [[key|boring]], so I was [[key|bored]]!' },
        { s: 'Ana', t: 'Oh no! Friday is the day [[key|when]] I watch a good film. You can come!' },
        { s: 'Leo', t: 'Great! Is the actor [[key|who]] plays the detective good?' },
        { s: 'Ana', t: 'He is great, and the ending is [[key|surprising]]. I was very [[key|surprised]]!' }
      ], { right: 'Ana', avatars: { Leo: mFace('interested', { skin: SKINS[1], hair: '#2A1A10', shirt: '#1A4561' }), Ana: mFace('excited', { shirt: '#276884' }) }, title: 'Ana and Leo', compact: true })}

      <h2 style="margin:26px 0 4px">${ic('number-circle-one')} Part 1: describe it</h2>
      <div class="face-row2">
        <figure>${mFace('bored')}<figcaption>bored<small>The film is boring.</small></figcaption></figure>
        <figure>${mFace('excited', { skin: SKINS[1], hair: '#2A1A10', shirt: '#276884' })}<figcaption>excited<small>The story is exciting.</small></figcaption></figure>
        <figure>${mFace('scared', { skin: SKINS[2], hair: '#6B2A12', shirt: '#1A4561' })}<figcaption>scared<small>The film is scary.</small></figcaption></figure>
        <figure>${mFace('surprised', { skin: SKINS[3], hair: '#271F36', shirt: '#143145' })}<figcaption>surprised<small>The ending is surprising.</small></figcaption></figure>
      </div>
      <p class="lead big"><b>Look at the examples in each group.</b> What do you notice about the highlighted words?</p>
      <div class="pt-grid2">
        <div class="card rule-card"><h4>${ic('users-three')} Group A</h4>
          <p class="ex"><b class="sn">A1.</b> The film is ${hl('boring')}.</p>
          <p class="ex"><b class="sn">A2.</b> It’s an ${hl('exciting')} story.</p>
          <p class="ex"><b class="sn">A3.</b> The ending was ${hl('surprising')}.</p></div>
        <div class="card rule-card r2"><h4>${ic('users-three')} Group B</h4>
          <p class="ex"><b class="sn">B1.</b> I was ${hl('bored')}.</p>
          <p class="ex"><b class="sn">B2.</b> We are ${hl('excited')}.</p>
          <p class="ex"><b class="sn">B3.</b> She felt ${hl('surprised')}.</p></div>
      </div>
      <div class="card"><h4>${ic('lightbulb')} Think and talk</h4><p class="small">Which words describe <b>the film</b>? Which describe <b>how a person feels</b>? Don’t answer yet: click <b>Show what we discovered</b>.</p></div>
      ${reveal('Show what we discovered', `<div class="card tint discovery"><h4>${ic('lightbulb')} What we discovered: participle adjectives</h4>
        <div class="table-wrap"><table>
          <tr><th>Adjective</th><th>We use it for…</th><th>Example</th></tr>
          <tr><td><b>-ing</b></td><td>the thing that causes the feeling (the film, the story, the book)</td><td><i>The film is <b>boring</b>.</i></td></tr>
          <tr><td><b>-ed</b></td><td>how a person feels</td><td><i>I am <b>bored</b>.</i></td></tr>
        </table></div>
        <p class="note">Say <b>“I am bored”</b> (my feeling), not <s>“I am boring”</s>. More pairs: <i>interesting / interested, exciting / excited, frightening / frightened, surprising / surprised, tiring / tired</i>.</p>
      </div>`)}

      <h2 style="margin:26px 0 4px">${ic('number-circle-two')} Part 2: define it</h2>
      <p class="lead big"><b>Look at the examples in each box.</b> Which word is used for people, for things and for times?</p>
      <div class="pt-grid3">
        <div class="card rule-card r3"><p class="ex"><b class="sn">1.</b> A director is a person ${hl('who')} makes films.</p>
          <p class="ex"><b class="sn">2.</b> An author is a person ${hl('who')} writes books.</p>
          <p class="ex"><b class="sn">3.</b> A fan is a person ${hl('who')} loves a series.</p></div>
        <div class="card rule-card r4"><p class="ex"><b class="sn">4.</b> A comedy is a film ${hl('which')} makes you laugh.</p>
          <p class="ex"><b class="sn">5.</b> A novel is a book ${hl('which')} tells a story.</p>
          <p class="ex"><b class="sn">6.</b> A series is a program ${hl('which')} has many episodes.</p></div>
        <div class="card rule-card r5"><p class="ex"><b class="sn">7.</b> Friday is a day ${hl('when')} new episodes come out.</p>
          <p class="ex"><b class="sn">8.</b> I love evenings ${hl('when')} I watch TV.</p>
          <p class="ex"><b class="sn">9.</b> Sunday is the day ${hl('when')} I read.</p></div>
      </div>
      <div class="card"><h4>${ic('lightbulb')} Think and talk</h4><p class="small">Which word do we use for <b>people</b>, for <b>things</b> and for <b>days or times</b>? Don’t answer yet: click <b>Show what we discovered</b>.</p></div>
      ${reveal('Show what we discovered', `<div class="card tint discovery"><h4>${ic('lightbulb')} What we discovered: who, which, when</h4>
        <div class="table-wrap"><table>
          <tr><th>Word</th><th>We use it for…</th><th>Example</th></tr>
          <tr><td><b>who</b></td><td>a person</td><td><i>A director is a person <b>who</b> makes films.</i></td></tr>
          <tr><td><b>which</b></td><td>a thing</td><td><i>A comedy is a film <b>which</b> makes you laugh.</i></td></tr>
          <tr><td><b>when</b></td><td>a day or a time</td><td><i>Friday is the day <b>when</b> new episodes come out.</i></td></tr>
        </table></div>
        <p class="note">The words <b>who, which</b> and <b>when</b> join a noun with more information: <i>a person who…, a film which…, a day when…</i>. Don’t say <s>“a person which”</s> or <s>“a film who”</s>.</p>
      </div>`)}

      <h3>Now match: click a sentence beginning, then its ending</h3>
      ${match('rp', [
        ['A director is a person', 'who makes films.'],
        ['A comedy is a film', 'which makes you laugh.'],
        ['Friday is the day', 'when the new season starts.'],
        ['The story is interesting,', 'so I am interested.'],
        ['The film is boring,', 'so we are bored.'],
        ['An author is a person', 'who writes books.']
      ], { left: 'Beginning', right: 'Ending' })}`,
    notes: `
      <p class="when">0:09–0:15 · 6 min · presentation (inductive): situation, then -ing / -ed adjectives, then who / which / when</p>
      <ul>
        <li><b>Situation (1 min 30 s):</b> click <b>Next message</b> to read the chat between Ana and Leo. Ask: “How was the film? How did Leo feel?” Click <b>Highlight today’s words</b> to show the target language. Don’t explain yet.</li>
        <li><b>Part 1 · participle adjectives (1 min 30 s):</b> look at the cartoon faces and groups A and B. Students discuss in pairs or in the chat: which words describe the film and which describe a person’s feeling? Click <b>Show what we discovered</b> and confirm.</li>
        <li><b>Part 2 · relative pronouns (1 min 30 s):</b> the three boxes: which word is for people, things and times? Click <b>Show what we discovered</b>.</li>
        <li><b>Match (1 min 30 s):</b> spin the wheel; the student reads the beginning and says the ending before clicking. The stopwatch times the group.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Chat: the film was exciting; Leo’s documentary was boring, so he was bored. Part 1: -ing = the thing · -ed = the person’s feeling · Part 2: who = people · which = things · when = times. Matches: director – who makes films · comedy – which makes you laugh · Friday – when the new season starts · interesting – so I am interested · boring – so we are bored · author – who writes books. Typical errors: “I am boring”, “a person which”, “a film who”.</li></ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 5 ---------------- */
  {
    section: 'pres', start: 15, dur: 6, title: 'Discover: what have you been watching?',
    body: () => `
      <h1>What have you <em>been watching?</em></h1>
      <div class="banner" style="height:210px">${photo('reading', 'A woman reading a book')}</div>
      <p class="lead big"><b>Look at the examples in each group.</b> What do the verbs look like? What do the sentences tell us: how many, how long or what is changing?</p>
      <div class="pt-grid3">
        <div class="card rule-card"><h4>${ic('users-three')} Group A</h4>
          <p class="ex"><b class="sn">A1.</b> ${hl('I’ve seen')} that film three times.</p>
          <p class="ex"><b class="sn">A2.</b> She ${hl('has read')} two books this month.</p>
          <p class="ex"><b class="sn">A3.</b> ${hl('Have')} you ever ${hl('watched')} a horror film?</p></div>
        <div class="card rule-card r2"><h4>${ic('users-three')} Group B</h4>
          <p class="ex"><b class="sn">B1.</b> ${hl('I’ve been watching')} this series for two weeks.</p>
          <p class="ex"><b class="sn">B2.</b> He ${hl('has been reading')} all morning.</p>
          <p class="ex"><b class="sn">B3.</b> How long ${hl('have')} you ${hl('been watching')} it?</p></div>
        <div class="card rule-card r3"><h4>${ic('users-three')} Group C</h4>
          <p class="ex"><b class="sn">C1.</b> Streaming ${hl('has become')} very popular.</p>
          <p class="ex"><b class="sn">C2.</b> More people ${hl('have started')} to watch series online.</p>
          <p class="ex"><b class="sn">C3.</b> People ${hl('have been watching')} more films at home.</p></div>
      </div>
      <div class="card"><h4>${ic('lightbulb')} Think and talk</h4><p class="small">Which group tells us <b>how many</b> times or things? Which group tells us <b>how long</b>? Which sentences talk about something that is <b>changing now</b> (a trend)? Look at the verbs: what is the difference between <b>have + seen</b> and <b>have been + watching</b>? Don’t answer yet: click <b>Show what we discovered</b>.</p></div>
      ${reveal('Show what we discovered', `<div class="card tint discovery"><h4>${ic('lightbulb')} What we discovered: present perfect</h4>
        <div class="pt-grid2">
          <div class="card rule-card"><h4>Present perfect simple</h4><span class="formula">have / has + past participle</span><p class="ex">A <b>finished</b> thing, <b>how many</b>, or an <b>experience</b> (ever / never): <i>I’ve seen it three times. Have you ever read this book?</i></p></div>
          <div class="card rule-card r2"><h4>Present perfect continuous</h4><span class="formula">have / has + been + verb + -ing</span><p class="ex">An <b>activity</b> that continues over a period of time, <b>how long</b> (for / since): <i>I’ve been watching it for two weeks.</i></p></div>
        </div>
        <p class="note"><b>Trends and present events:</b> we use both to talk about what is happening now: <i>Streaming <b>has become</b> popular. People <b>have been watching</b> more films at home.</i> Use <b>for</b> + a period (<i>for two weeks</i>) and <b>since</b> + a starting point (<i>since Monday</i>).</p>
      </div>`)}
      <h3>Now sort: click a sentence, then click its box</h3>
      <div class="row"><span class="scoreboard">Sorted <b id="so-score">0/${SORT.length}</b></span><button class="btn ghost" id="so-reset">${ic('arrow-counter-clockwise')} Reset</button></div>
      <div class="so-chips" id="so-chips"></div>
      <div class="so-zones" id="so-zones"></div>`,
    mount: root => {
      const chipsEl = $('#so-chips', root), zonesEl = $('#so-zones', root), score = $('#so-score', root);
      let sel = null, done = 0;
      const shuffle = a => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(x => x[1]);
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
      <p class="when">0:15–0:21 · 6 min · presentation (inductive): present perfect simple vs. continuous, trends and present events</p>
      <ul>
        <li><b>Notice (2 min 30 s):</b> students read the three groups aloud, then talk in pairs (breakout) or in the chat about the guiding questions. Collect ideas <b>without</b> confirming.</li>
        <li><b>Discover (2 min):</b> click <b>Show what we discovered</b>. Contrast <i>have seen</i> (how many) and <i>have been watching</i> (how long). Link with objective 5: “Streaming has become popular” is a trend.</li>
        <li><b>Sort (1 min 30 s):</b> spin the wheel; the student reads a sentence, says Simple or Continuous, clicks the sentence and then its box. A wrong box shakes.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>A: simple (how many, experience) · B: continuous (how long) · C: trends and present events. Sorting: Simple – three films this week, he has finished the series, five chapters · Continuous – since Monday, all evening, for a month. Typical errors: “I have been seeing…”, “I am watching it for two weeks”, “I have see”.</li></ul>
      <h4>Materials</h4>
      <ul>${CREDITS_NOTE}</ul>`
  },

  /* ---------------- 6 ---------------- */
  {
    section: 'prac', start: 21, dur: 4, title: 'Controlled practice: choose the right form',
    body: () => `
      <h1>Choose the <em>right word</em></h1>
      <p class="lead big"><b>Complete the sentences. Click the right option for each gap.</b></p>
      ${gapfill('cp', [
        { t: 'The horror film was very ___.', opts: ['frightening', 'frightened', 'frighten'], a: 'frightening' },
        { t: 'I was ___ in the story. It was great.', opts: ['interested', 'interesting', 'interest'], a: 'interested' },
        { t: 'This series is so ___. I want to stop.', opts: ['boring', 'bored', 'bore'], a: 'boring' },
        { t: 'We were very ___ at the end of the film.', opts: ['surprised', 'surprising', 'surprise'], a: 'surprised' },
        { t: 'A librarian is a person ___ works with books.', opts: ['who', 'which', 'when'], a: 'who' },
        { t: 'A thriller is a film ___ makes you nervous.', opts: ['which', 'who', 'when'], a: 'which' },
        { t: 'Sunday is the day ___ new episodes come out.', opts: ['when', 'who', 'which'], a: 'when' },
        { t: 'I have ___ that film three times.', opts: ['seen', 'been seeing', 'saw'], a: 'seen' },
        { t: 'She has been ___ this series for two weeks.', opts: ['watching', 'watched', 'watch'], a: 'watching' },
        { t: 'How long have you ___ this book?', opts: ['been reading', 'read', 'reading'], a: 'been reading' }
      ], { buttons: true })}`,
    notes: `
      <p class="when">0:21–0:25 · 4 min · controlled practice: -ing / -ed, who / which / when, present perfect</p>
      <ul>
        <li><b>Think (30 s):</b> everyone reads silently and decides. No answers yet.</li>
        <li><b>Student turns:</b> spin the wheel; the student says the whole sentence and why (“<i>frightening</i>, because it describes the film”). Click the option.</li>
        <li>For each answer ask: “Is it a feeling or the thing? A person, a thing or a time? How many or how long?”</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>frightening · interested · boring · surprised · who · which · when · seen · watching · been reading. Common errors: “I am boring”, “a film who”, “I have been seeing”.</li></ul>
      <h4>Materials</h4>
      <ul><li>None: the answer buttons are visible when sharing the screen.</li></ul>`
  },

  /* ---------------- 7 ---------------- */
  {
    section: 'prac', start: 25, dur: 4, title: 'Semi-controlled practice: define things and people',
    body: () => `
      <h1>Define <em>it!</em></h1>
      <h3>1. Build the definition: click the words in the right order</h3>
      <div class="row"><span class="scoreboard">Built <b id="sb-score">0/${BUILD.length}</b></span><button class="btn ghost" id="sb-reset">${ic('arrow-counter-clockwise')} Reset</button></div>
      <div id="sb-list" class="sb-list"></div>
      <h3>2. Now you: define each word</h3>
      <div class="prompt-set">
        ${cueRow('a fan', 'A fan is a person who loves a film, a series or a singer.')}
        ${cueRow('a documentary', 'A documentary is a film which shows real people and real events.')}
        ${cueRow('a cartoon', 'A cartoon is a program which has drawings, not real people.')}
        ${cueRow('Saturday night', 'Saturday night is a time when many people watch a film.')}
      </div>`,
    mount: root => {
      const list = $('#sb-list', root), score = $('#sb-score', root);
      let done = 0;
      const shuffle = a => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(x => x[1]);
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
      <p class="when">0:25–0:29 · 4 min · semi-controlled practice: sentences that define things or people</p>
      <ul>
        <li><b>Build (2 min):</b> spin the wheel; the student says the definition, then clicks the words in order. A full line turns green if it is right and red if not (undo with the arrow).</li>
        <li><b>Define (2 min):</b> each student defines one word aloud with <i>who / which / when</i>, then clicks <b>Model</b> to compare. Accept other correct definitions.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Build: a director – who makes films · a comedy – which makes you laugh · a novel – which tells a story · Friday – when new episodes come out · an actor – who acts in films · a series – which has many episodes. Define: models are on the slide. Typical errors: “a person which”, “a film who”, “the day who”.</li></ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 8 ---------------- */
  {
    section: 'prod', start: 29, dur: 8, title: 'Production: my movies, books and TV club',
    body: () => `
      <h1>My movies, books <em>and TV club</em></h1>
      <p class="lead big"><b>One student at a time.</b> 1) Show a topic and read the three questions. 2) Prepare your ideas. 3) Speak: <b>describe</b> it, say what you <b>like or don’t like</b> and what you <b>have been doing</b> or what is <b>changing</b>.</p>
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
          <div class="card pf-info" id="pf-info"><h3 class="pf-name">Your topic</h3><p class="small muted">Click <b>Show a topic</b> to see a picture and three questions.</p></div>
          ${timerDemo(60, '1 · Prepare your ideas (1 min)', 'Make notes: describe it, like or dislike, present')}
          ${timerDemo(60, '2 · Speak (1 min)', 'Use: who / which / when, boring / bored, have + been + -ing')}
        </div>
      </div>
      <div class="card"><h4>${ic('chat-circle-dots')} Useful language</h4><p class="small">
        <b>Describe:</b> It is a film which… · A comedy is a film which… · The author is a person who… · It is exciting / boring / scary.<br>
        <b>Likes and dislikes:</b> I like… because… · I don’t like… · I felt bored / excited / surprised.<br>
        <b>Present:</b> I have seen it three times. · I have been reading it for two weeks. · More people have started to watch at home.</p></div>`,
    mount: root => {
      const box = $('#pf-photo', root), info = $('#pf-info', root), btn = $('#pf-show', root), left = $('#pf-left', root);
      let deck = [], shown = 0;
      const shuffle = a => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(x => x[1]);
      const reset = () => { deck = shuffle(SUBJECTS.map((_, i) => i)); shown = 0; box.innerHTML = '<span class="pf-q">?</span>'; left.textContent = `0/${SUBJECTS.length} topics shown`; };
      btn.addEventListener('click', () => {
        if (!deck.length) reset();
        const s = SUBJECTS[deck.pop()]; shown++;
        box.innerHTML = s.pic();
        info.innerHTML = `<h3 class="pf-name">${s.t}</h3><ol class="pf-src">${s.prompts.map(x => `<li>${x}</li>`).join('')}</ol><p class="pf-credit">${s.credit === 'Cartoon' ? 'Illustration: cartoon' : 'Photo: ' + s.credit + ' · Wikimedia Commons'}</p>`;
        left.textContent = `${shown}/${SUBJECTS.length} topics shown`;
        confetti(15);
      });
      $('#pf-names', root).addEventListener('click', () => { if (typeof Wheel !== 'undefined') Wheel.open(); });
      reset();
    },
    notes: `
      <p class="when">0:29–0:37 · 8 min · production: my movies, books and TV club (individual speaking)</p>
      <ul>
        <li><b>Model (1 min):</b> click <b>Show a topic</b> yourself, start the 1-minute timer and think aloud: “It is a film which… I felt excited… I have seen it three times.” Then speak for 30 seconds.</li>
        <li><b>Turns (6 min):</b> click <b>Wheel of names</b> to choose the student, then <b>Show a topic</b>. <b>Step 1:</b> start the <b>1-minute preparation timer</b>; the student makes notes for the three questions (describe, like or dislike, present). <b>Step 2:</b> start the <b>1-minute speaking timer</b>: the student uses <i>who / which / when</i>, an <i>-ing / -ed</i> adjective and a present perfect sentence. Aim for 3–4 students.</li>
        <li><b>Feedback (1 min):</b> correct only the key points (<i>bored / boring</i>, <i>who / which</i>, <i>have + past participle</i> or <i>have been + -ing</i>). Give each student one positive comment.</li>
        <li><b>Short on time:</b> everyone prepares at the same time and two students speak; the rest write one sentence in the chat (waterfall <kbd>W</kbd>).</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>“It’s a series which is about a family. I think it is exciting, and I was surprised at the end. I have been watching it for two weeks. I don’t like horror films because they are scary. More people have started to watch series at home.”</li></ul>
      <h4>Materials</h4>
      <ul>${CREDITS_NOTE}</ul>`
  },

  /* ---------------- 9 ---------------- */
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
              <li><label><input type="checkbox" data-hw="a"><span><b>Practice online:</b> <a href="https://learnenglish.britishcouncil.org/free-resources/grammar/a1-a2/adjectives-ending-ed-ing" target="_blank" rel="noopener">British Council: Adjectives ending in ‘-ed’ and ‘-ing’</a>. Do the exercises.</span></label></li>
              <li><label><input type="checkbox" data-hw="b"><span><b>Practice online:</b> <a href="https://test-english.com/grammar-points/a2/defining-relative-clauses-who-which-that-where/" target="_blank" rel="noopener">Test-English: Defining relative clauses (who, which, that, where)</a>. Read the explanation and do the exercises.</span></label></li>
              <li><label><input type="checkbox" data-hw="c"><span><b>Practice online:</b> <a href="https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference/present-perfect" target="_blank" rel="noopener">British Council: Present perfect</a>. Then write 5 sentences about a movie, a book or a TV program you like.</span></label></li>
            </ul>
            <button class="btn" data-act="download">${ic('download-simple')} Download homework sheet</button>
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
        <h4 style="justify-content:center;font-size:clamp(22px,2.8vw,34px);font-weight:900">Have you been reading or watching something good? Tell us next class! See you at SMART ONLINE!</h4>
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
      $('[data-act=download]', root).addEventListener('click', () => downloadText('Basic-2-Week-9-Homework.txt', HOMEWORK_TEXT));
    },
    notes: `
      <p class="when">0:37–0:40 · 3 min</p>
      <ul>
        <li><b>Vote:</b> spin the wheel; four students read one objective each. Students tell you in the chat (or with 1, 2 or 3 fingers) if it is <i>Not yet</i>, <i>Almost</i> or <i>I’ve got it</i>. Click the button once for each vote; the bars show the class result. If many say “Not yet”, give one more example. If you are short on time, vote on two or three objectives.</li>
        <li>Share 2–3 errors you noted on slides 6–8 and let the class correct them.</li>
        <li><b>Class feedback:</b> share the feedback link (the button opens the form) and give students one minute to answer.</li>
        <li>Show the three websites; send the downloaded sheet with the links after class.</li>
      </ul>
      <h4>Materials</h4>
      <ul><li>Homework sheet (download button), the websites and the class feedback link.</li></ul>`
  }
];

const HOMEWORK_TEXT = `SMART ONLINE · BASIC 2 · WEEK 9 · MOVIES, BOOKS AND TV · HOMEWORK

PRACTICE ONLINE (free)
   1) British Council - Adjectives ending in '-ed' and '-ing'
      https://learnenglish.britishcouncil.org/free-resources/grammar/a1-a2/adjectives-ending-ed-ing
      Do the exercises.
   2) Test-English - Defining relative clauses (who, which, that, where)
      https://test-english.com/grammar-points/a2/defining-relative-clauses-who-which-that-where/
      Read the explanation and do the exercises.
   3) British Council - Present perfect
      https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference/present-perfect
   Then write 5 sentences about a movie, a book or a TV program you like.

Useful patterns
   -ing and -ed adjectives:
      -ing = the thing that causes the feeling     The film is boring. / The story is exciting.
      -ed  = how a person feels                    I am bored. / We were surprised.
   Who, which, when:
      who   = a person      A director is a person who makes films.
      which = a thing       A comedy is a film which makes you laugh.
      when  = a day / time  Friday is the day when new episodes come out.
   Present perfect:
      simple      have / has + past participle        I have seen that film three times. / Have you ever read this book?
      continuous  have / has + been + verb + -ing     I have been watching this series for two weeks. / How long have you been reading it?
      trends      Streaming has become very popular. / People have been watching more films at home.
   Vocabulary: comedy, horror, romance, action, sci-fi, animated film, documentary, thriller; series, soap opera, reality show, game show, talk show, the news, cartoon; novel, biography, comic book, fairy tale, mystery, author.
`;

/* Palette (all Basic 2 classes): Baltic Blue #22577A · Tropical Teal #38A3A5 · Emerald #57CC99 · Light Green #80ED99 · Tea Green #C7F9CC */
(() => {
  const L = 'body.smart[data-lesson="basic_two_week_nine"]';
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
