'use strict';

/* No audio in this class. */
const CLIPS = {};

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

(() => {
  const L = 'body.smart[data-lesson="advanced_week_two"]';
  const dark = { warm: '#8A001B', pres: '#4E0055', prac: '#6A003B', prod: '#B60025' };
  const css = Object.entries(dark).map(([k, v]) => `${L}[data-section="${k}"] { --accent-dark: ${v}; }`).join('\n') + `
${L}[data-section="prod"] .btn:not(.ghost):not(.line), ${L}[data-section="prod"] .tool:not(.ghost), ${L}[data-section="prod"] .nav-btn.primary,
${L}[data-section="prod"] .kicker-chip, ${L}[data-section="prod"] .notes-body .when, ${L}[data-section="prod"] .prow.top .num,
${L}[data-section="prod"] .steps li.done::before, ${L}[data-section="prod"] .mcard.sel .tagnum, ${L}[data-section="prod"] .progress button.current > span,
${L}[data-section="prod"] .tile-head .tile-n { color: var(--ink); text-shadow: none; }
${L} .scoreboard b { color: #fff; }
${L}[data-section="prod"] .scoreboard b { color: var(--ink); }
${L} .cb-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; }
${L} .cb-card { display: grid; gap: 8px; padding: 12px 14px; transition: border-color .2s, background .2s; }
${L} .cb-d { margin: 0; font-size: 15.5px; }
${L} .cb-word { display: flex; gap: 6px; align-items: center; justify-content: center; font-family: var(--title-font); font-weight: 700; font-size: 22px; color: #65006E; background: #F9D9DF; border-radius: 12px; padding: 8px; min-height: 30px; }
${L} .cb-opts { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
${L} .cb-opts > div { display: grid; gap: 6px; }
${L} .cb-opts button { border: 2px solid #88004C; background: #EBD9F0; color: var(--ink); border-radius: 10px; padding: 5px 8px; font: inherit; font-weight: 800; font-size: 14px; cursor: pointer; box-shadow: 0 3px 0 #6A003B; }
${L} .cb-opts button.on { background: #65006E; color: #fff; border-color: #65006E; box-shadow: none; }
${L} .cb-card.ok { background: #EBD9F0; border-color: #65006E; }
${L} .cb-card.bad { background: #F8C9D2; border-color: #FF4643; }
${L} .sb-list { display: grid; gap: 12px; }
${L} .sb-row { display: grid; grid-template-columns: 38px 1fr 48px; gap: 12px; align-items: center; padding: 12px 14px; transition: border-color .2s, background .2s; }
${L} .sb-num { width: 34px; height: 34px; border-radius: 10px; background: #EBD9F0; display: grid; place-items: center; font-weight: 800; color: #6A003B; }
${L} .sb-line { min-height: 36px; border-bottom: 3px solid var(--line-strong); font-size: 19px; font-weight: 700; padding: 4px 2px; margin-bottom: 8px; }
${L} .sb-tiles { display: flex; flex-wrap: wrap; gap: 8px; }
${L} .sb-tile { border: 2px solid var(--line-strong); background: #F9D9DF; color: var(--ink); border-radius: 10px; padding: 6px 14px; font: inherit; font-weight: 800; font-size: 16px; cursor: pointer; box-shadow: 0 3px 0 #D9AFC0; }
${L} .sb-tile:disabled { opacity: .25; cursor: default; box-shadow: none; }
${L} .sb-row.ok { background: #EBD9F0; border-color: #65006E; }
${L} .sb-row.ok .sb-line { border-bottom-color: #65006E; color: #4E0055; }
${L} .sb-row.bad { background: #F8C9D2; border-color: #FF4643; }
@media (max-width: 1000px) { ${L} .cb-grid { grid-template-columns: 1fr; } }
${L} .toon { display: block; width: 100%; height: auto; }
${L} .toon-wide { max-width: 640px; margin: 4px auto 14px; border-radius: 18px; }
${L} .fc-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; }
${L} .fc-card { display: grid; gap: 8px; align-content: start; padding: 12px; }
${L} .fc-pic { background: #F9D9DF; border-radius: 14px; overflow: hidden; }
${L} .fc-adj { display: flex; flex-wrap: wrap; gap: 6px; }
${L} .fc-adj span { background: #EBD9F0; color: #6A003B; border-radius: 999px; padding: 2px 10px; font-weight: 800; font-size: 13px; }
${L} .fc-def { margin: 0; padding: 8px 12px 8px 26px; background: #EBD9F0; border-radius: 12px; font-size: 13.5px; line-height: 1.45; }
${L} .fc-def b { color: #6A003B; }
${L} .fc-q { font-size: 15.5px; margin: 0; }
${L} .of-masonry { columns: 5 190px; column-gap: 14px; }
${L} .of-card { break-inside: avoid; margin: 0 0 14px; border-radius: 18px; overflow: hidden; background: #fff; border: 2px solid var(--line-strong); box-shadow: 0 4px 0 var(--line-strong); }
${L} .of-card img { display: block; width: 100%; height: auto; }
${L} .of-card figcaption { padding: 8px 12px 10px; display: grid; gap: 2px; }
${L} .of-card figcaption b { font-size: 17px; color: #65006E; text-transform: capitalize; }
${L} .of-card figcaption span { font-size: 12.5px; line-height: 1.35; color: var(--muted); }
${L} .adjchips { display: flex; flex-wrap: wrap; gap: 8px; margin: 6px 0 10px; }
${L} .adjchip { border: 2px solid #C9A0D4; background: #EBD9F0; color: var(--ink); border-radius: 999px; padding: 6px 16px; font: inherit; font-weight: 800; cursor: pointer; }
${L} .adjchip:hover { transform: translateY(-2px); }
${L} .adjchip.on { background: #65006E; color: #fff; border-color: #65006E; }
${L} .adj-def { background: #F9D9DF; border: 2px solid #FF4643; border-radius: 14px; padding: 12px 16px; font-size: 17px; min-height: 28px; }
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
${L} .cl-chips { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; margin: 4px 0 10px; }
${L} .cl-chips span { border-radius: 8px; padding: 5px 12px; font-weight: 800; color: #fff; }
${L} .cl-chips .a { background: #65006E; }
${L} .cl-chips .b { background: #B60025; }
${L} .cl-chips .c { background: #88004C; }
${L} .cl-chips .d { background: #FF4643; color: var(--ink); }
${L} .ca-grid { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); gap: 18px; align-items: start; }
${L} .pt-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 14px; }
${L} .twist-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }
${L} .tw-card { display: grid; grid-template-columns: 150px 1fr; gap: 14px; align-items: start; }
${L} .tw-card .fc-pic { width: 150px; }
${L} .pf-stage { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 6fr); gap: 22px; align-items: start; }
${L} .pf-photo { position: relative; border-radius: 20px; overflow: hidden; background: #F9D9DF; border: 4px solid #fff; box-shadow: 0 8px 0 #D9AFC0; aspect-ratio: 4 / 5; display: grid; place-items: center; max-width: 380px; margin: 0 auto; width: 100%; }
${L} .pf-photo img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: center top; }
${L} .pf-q { font-family: var(--title-font); font-weight: 700; font-size: 96px; color: #B60025; }
${L} .pf-info { background: #F9D9DF; border-color: #FF4643; display: grid; gap: 6px; }
${L} .pf-name { margin: 0; font-size: clamp(22px, 2.4vw, 30px); color: #65006E; }
${L} .pf-credit { font-size: 12px; color: var(--muted); }
${L} .pf-info[hidden] { display: none; }
${L} .pf-hint { background: #EBD9F0; border-radius: 14px; padding: 10px 14px; font-size: 15.5px; }
@media (max-width: 1000px) { ${L} .fc-grid, ${L} .ca-grid, ${L} .pt-grid, ${L} .twist-grid, ${L} .pf-stage { grid-template-columns: 1fr; } }
`;
  const st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);
})();

const EXPLAINER_LABEL = 'Student';
const EXPLAINER_ICON = 'student';

const hl = w => `<span class="mk mk-key">${w}</span>`;

const OBJECTIVES = [
  ['eye', 'Express your opinion about someone’s appearance and consider how people perceive different kinds of faces, using compound adjectives'],
  ['scales', 'Compare first impressions and apply new ways to present information, using cleft sentences'],
  ['globe-hemisphere-west', 'Speak about people who have had an impact in the world and describe their values and life philosophy, using verb patterns']
];

const faceRow = (names, size = 84, labels = true) => `<div class="face-row pop" style="--size:${size}px">${names.map((n, k) => `<div class="face" style="--k:${k}">${face(n)}${labels ? CAST[n].label : ''}</div>`).join('')}</div>`;
const resetBtn = (id, label = 'Reset answers') => `<div class="row"><button class="btn ghost" data-reset-choices="${id}">${ic('arrow-counter-clockwise')} ${label}</button></div>`;
const cueRow = (cue, model) => `<div class="prompt"><span class="cue">${cue}</span>${reveal('Model', `<p class="model">${model}</p>`, 'btn ghost')}</div>`;

/* ============================================================
   Cartoon illustrations (inline SVG, class palette)
   ============================================================ */
const INKC = '#2A0F2E';
const SK = ['#F6D0A8', '#E8B88A', '#CFA582', '#A9764F'];

/* A face with a mood. Moods: smug, trustworthy, intense, innocent, dignified, sympathetic. */
const cface = (mood, o = {}) => {
  const skin = o.skin || SK[0], hair = o.hair || '#3B2314', shirt = o.shirt || '#65006E', long = !!o.long, bald = !!o.bald;
  const eyeDots = (r = 4, hi = true) => [54, 86].map(x => `<circle cx="${x}" cy="66" r="${r}" fill="${INKC}"/>${hi ? `<circle cx="${x + 1.5}" cy="64.5" r="1.4" fill="#fff"/>` : ''}`).join('');
  const M = {
    smug: `${[54, 86].map(x => `<ellipse cx="${x}" cy="66" rx="8" ry="6" fill="#fff"/><circle cx="${x + 2}" cy="68" r="3.4" fill="${INKC}"/><path d="M${x - 9} 59 h18 v6 h-18z" fill="${skin}"/><path d="M${x - 9} 65 h18" stroke="${INKC}" stroke-width="2.4"/>`).join('')}
      <path d="M44 53 Q54 46 64 52" stroke="${INKC}" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M76 56 L96 53" stroke="${INKC}" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M56 88 Q76 98 94 80" stroke="${INKC}" stroke-width="3.6" fill="none" stroke-linecap="round"/>`,
    trustworthy: `${eyeDots(4.2)}<path d="M46 55 Q54 50 62 55 M78 55 Q86 50 94 55" stroke="${INKC}" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M50 82 Q70 104 90 82 Z" fill="#fff" stroke="${INKC}" stroke-width="3" stroke-linejoin="round"/><circle cx="42" cy="80" r="6" fill="#FF4643" opacity=".35"/><circle cx="98" cy="80" r="6" fill="#FF4643" opacity=".35"/>`,
    intense: `${[54, 86].map(x => `<ellipse cx="${x}" cy="66" rx="8.5" ry="7.5" fill="#fff" stroke="${INKC}" stroke-width="2"/><circle cx="${x}" cy="66" r="3.2" fill="${INKC}"/>`).join('')}
      <path d="M42 50 L64 58 M98 50 L76 58" stroke="${INKC}" stroke-width="5" stroke-linecap="round"/><path d="M56 90 h28" stroke="${INKC}" stroke-width="3.6" stroke-linecap="round"/>`,
    innocent: `${[54, 86].map(x => `<circle cx="${x}" cy="66" r="9.5" fill="#fff" stroke="${INKC}" stroke-width="2.2"/><circle cx="${x}" cy="67" r="5.5" fill="${INKC}"/><circle cx="${x + 2}" cy="64.5" r="2" fill="#fff"/>`).join('')}
      <path d="M44 49 Q54 41 64 49 M76 49 Q86 41 96 49" stroke="${INKC}" stroke-width="2.8" fill="none" stroke-linecap="round"/><path d="M62 88 Q70 95 78 88" stroke="${INKC}" stroke-width="3" fill="none" stroke-linecap="round"/>
      <circle cx="42" cy="82" r="7" fill="#FF4643" opacity=".4"/><circle cx="98" cy="82" r="7" fill="#FF4643" opacity=".4"/>`,
    dignified: `${[54, 86].map(x => `<ellipse cx="${x}" cy="66" rx="5.5" ry="4" fill="${INKC}"/>`).join('')}
      <path d="M44 55 h20 M76 55 h20" stroke="${INKC}" stroke-width="4" stroke-linecap="round"/>
      <circle cx="54" cy="66" r="12" fill="none" stroke="${INKC}" stroke-width="2.4"/><circle cx="86" cy="66" r="12" fill="none" stroke="${INKC}" stroke-width="2.4"/><path d="M66 66 h8" stroke="${INKC}" stroke-width="2.4"/>
      <path d="M52 86 Q70 80 88 86 Q70 94 52 86Z" fill="${hair}"/><path d="M60 92 Q70 96 80 92" stroke="${INKC}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`,
    sympathetic: `${eyeDots(4)}<path d="M46 56 L61 50 M94 56 L79 50" stroke="${INKC}" stroke-width="3" stroke-linecap="round"/>
      <path d="M58 89 Q70 96 82 88" stroke="${INKC}" stroke-width="3.2" fill="none" stroke-linecap="round"/><circle cx="42" cy="82" r="6" fill="#FF4643" opacity=".3"/><circle cx="98" cy="82" r="6" fill="#FF4643" opacity=".3"/>`
  }[mood];
  const back = long ? `<rect x="26" y="52" width="88" height="70" rx="30" fill="${hair}"/>` : '';
  const front = bald ? '' : long ? `<path d="M30 66 Q26 20 70 20 Q114 20 110 66 Q98 38 70 38 Q42 38 30 66Z" fill="${hair}"/>` : `<path d="M31 60 Q28 20 70 20 Q112 20 109 60 Q96 36 70 38 Q44 36 31 60Z" fill="${hair}"/>`;
  return `<svg class="toon" viewBox="0 0 140 150" role="img" aria-label="Cartoon face: ${mood}"><rect width="140" height="150" fill="${o.bg || '#F9D9DF'}"/>
    ${back}<path d="M18 150 Q20 112 70 108 Q120 112 122 150Z" fill="${shirt}"/><rect x="60" y="96" width="20" height="16" fill="${skin}"/>
    <circle cx="34" cy="68" r="7" fill="${skin}"/><circle cx="106" cy="68" r="7" fill="${skin}"/><ellipse cx="70" cy="66" rx="36" ry="40" fill="${skin}"/>
    ${front}${M}</svg>`;
};

/* Small person for scenes. */
const pers = (x, y, o = {}) => {
  const skin = o.skin || SK[0], shirt = o.shirt || '#65006E', hair = o.hair || '#3B2314', f = o.face || 'smile', sc = o.s || 1;
  const mouth = { smile: `<path d="M-8 9 Q0 17 8 9" stroke="${INKC}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`, neutral: `<path d="M-7 11 h14" stroke="${INKC}" stroke-width="2.5" stroke-linecap="round"/>`, wow: `<ellipse cx="0" cy="12" rx="4" ry="5" fill="#7A0020"/>` }[f];
  return `<g transform="translate(${x} ${y}) scale(${sc})"><path d="M-26 66 Q-26 30 0 30 Q26 30 26 66Z" fill="${shirt}"/><rect x="-5" y="22" width="10" height="10" fill="${skin}"/><circle r="22" fill="${skin}"/><path d="M-23 -4 Q-22 -26 0 -26 Q22 -26 23 -4 Q10 -16 -23 -4Z" fill="${hair}"/><circle cx="-8" cy="0" r="3" fill="${INKC}"/><circle cx="8" cy="0" r="3" fill="${INKC}"/>${mouth}</g>`;
};
const bub = (x, y, w, h, lines, col = '#fff', ink = INKC) => `<g><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="${col}" stroke="#65006E" stroke-width="2.5"/>${lines.map((t, i) => `<text x="${x + w / 2}" y="${y + 22 + i * 18}" text-anchor="middle" font-family="Nunito, Arial, sans-serif" font-weight="800" font-size="14" fill="${ink}">${t}</text>`).join('')}</g>`;

const toonMeet = (l, r) => `<svg class="toon toon-wide" viewBox="0 0 520 172" role="img" aria-label="Cartoon of two people meeting for the first time"><rect width="520" height="172" rx="18" fill="#F9D9DF"/>
  ${pers(110, 92, { face: 'wow', shirt: '#B60025', s: 1.05, hair: '#6B3B1E' })}${pers(410, 92, { face: 'smile', shirt: '#88004C', skin: SK[2], hair: '#2A0F2E', s: 1.05 })}
  ${bub(14, 8, 246, 14 + l.length * 20, l)}
  ${bub(268, 8, 240, 14 + r.length * 20, r, '#EBD9F0')}</svg>`;

const toonCompound = () => `<svg class="toon" viewBox="0 0 380 330" role="img" aria-label="Cartoon of a person described with compound adjectives"><rect width="380" height="330" rx="20" fill="#F9D9DF"/>
  <g transform="translate(190 120)">
    <path d="M-56 150 Q-56 66 0 62 Q56 66 56 150Z" fill="#3A3350"/><path d="M-14 62 L0 110 L14 62Z" fill="#fff"/><path d="M-4 70 h8 l4 40 -8 8 -8 -8z" fill="#B60025"/>
    <rect x="-9" y="40" width="18" height="24" fill="${SK[1]}"/><ellipse cx="0" cy="0" rx="42" ry="46" fill="${SK[1]}"/>
    <path d="M-43 -6 Q-46 -50 0 -50 Q46 -50 43 -6 Q28 -32 0 -30 Q-28 -32 -43 -6Z" fill="#2A0F2E"/>
    <circle cx="-16" cy="2" r="4.5" fill="${INKC}"/><circle cx="16" cy="2" r="4.5" fill="${INKC}"/><path d="M-18 -12 Q-16 -16 -8 -14 M18 -12 Q16 -16 8 -14" stroke="${INKC}" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M-14 22 Q0 38 14 22Z" fill="#fff" stroke="${INKC}" stroke-width="3" stroke-linejoin="round"/>
  </g>
  <g font-family="Nunito, Arial, sans-serif" font-weight="800" font-size="15" text-anchor="middle">
    <rect x="12" y="18" width="130" height="30" rx="15" fill="#65006E"/><text x="77" y="38" fill="#fff">good-looking</text><path d="M110 48 L152 92" stroke="#65006E" stroke-width="3"/>
    <rect x="236" y="18" width="130" height="30" rx="15" fill="#B60025"/><text x="301" y="38" fill="#fff">kind-hearted</text><path d="M290 48 L226 196" stroke="#B60025" stroke-width="3"/>
    <rect x="8" y="262" width="136" height="30" rx="15" fill="#88004C"/><text x="76" y="282" fill="#fff">well-dressed</text><path d="M96 262 L150 214" stroke="#88004C" stroke-width="3"/>
    <rect x="236" y="262" width="136" height="30" rx="15" fill="#FF4643"/><text x="304" y="282" fill="${INKC}">broad-shouldered</text><path d="M290 262 L246 224" stroke="#FF4643" stroke-width="3"/>
  </g></svg>`;

/* ============================================================
   Content data
   ============================================================ */
/* Slide 2: faces and first impressions. */
const FACES = [
  { m: 'smug', o: { shirt: '#65006E' }, who: 'man', adj: ['smug', 'arrogant', 'confident'], model: 'He looks smug: his smirk suggests that he thinks he is better than everybody.' },
  { m: 'trustworthy', o: { skin: SK[1], hair: '#6B2A12', long: true, shirt: '#B60025' }, who: 'woman', adj: ['trustworthy', 'friendly', 'honest'], model: 'She looks trustworthy: her warm smile makes me feel that I could tell her a secret.' },
  { m: 'intense', o: { skin: SK[2], hair: '#2A0F2E', shirt: '#88004C' }, who: 'man', adj: ['intense', 'serious', 'threatening'], model: 'His intense stare makes me nervous: he seems to be looking right through me.' },
  { m: 'innocent', o: { skin: SK[0], hair: '#E0A040', long: true, shirt: '#FF4643' }, who: 'woman', adj: ['innocent', 'naive', 'sweet'], model: 'She looks innocent, almost childlike, because of her wide, curious eyes.' },
  { m: 'dignified', o: { skin: SK[1], hair: '#B8B5C0', shirt: '#4E0055' }, who: 'man', adj: ['dignified', 'intellectual', 'wise'], model: 'He looks dignified and intellectual: the glasses and the calm expression suggest wisdom.' },
  { m: 'sympathetic', o: { skin: SK[3], hair: '#2A0F2E', shirt: '#FF4643' }, who: 'woman', adj: ['sympathetic', 'kind', 'caring'], model: 'She looks sympathetic: her soft expression suggests that she would listen carefully.' }
];
const DEF = {
  smug: 'too pleased with yourself', arrogant: 'acting as if you are better than others', confident: 'sure of your own abilities',
  trustworthy: 'someone you can believe and rely on', friendly: 'kind and pleasant to others', honest: 'always telling the truth',
  intense: 'very serious and strong', serious: 'not smiling; thinking about important things', threatening: 'making you feel in danger',
  innocent: 'pure; with no bad intentions', naive: 'trusting, with little experience of life', sweet: 'gentle and lovable',
  dignified: 'calm and serious, deserving respect', intellectual: 'clever and interested in ideas', wise: 'having good judgement from experience',
  sympathetic: 'kind and understanding', kind: 'generous and caring', caring: 'showing concern for others'
};
const faceGrid = () => `<div class="fc-grid">${FACES.map((f, i) => `
  <div class="card fc-card" style="--k:${i}">
    <div class="fc-pic">${cface(f.m, f.o)}</div>
    <p class="fc-q"><b>${i + 1}.</b> What is your first impression of this ${f.who}?</p>
    <ul class="fc-def">${f.adj.map(a => `<li><b>${a}</b>: ${DEF[a]}</li>`).join('')}</ul>
    ${reveal('Model', `<p class="model">${f.model}</p>`, 'btn ghost')}
  </div>`).join('')}</div>`;

/* Slide 3: outfits and appearance adjectives. */
const OUTFIT_LIST = [
  ['formal', 'smart clothes for official occasions: a suit and tie'], ['casual', 'relaxed and comfortable, for every day'],
  ['classic', 'a simple, traditional style that never goes out of fashion'], ['elegant', 'graceful and stylish'],
  ['subdued', 'quiet, soft colours that do not attract attention'], ['modest', 'covering the body; not showy'],
  ['wild', 'unusual, daring and very colourful'], ['funky', 'modern, original and a bit unusual'],
  ['loud', 'so bright that it attracts too much attention'], ['trendy', 'very fashionable right now']
];
const ADJ_DEFS = [
  ['dignified', 'calm and serious in a way that deserves respect'], ['sympathetic', 'kind and understanding; you feel you can talk to them'],
  ['smug', 'too pleased with yourself, as if you were better than others'], ['intellectual', 'seeming clever and interested in ideas'],
  ['innocent', 'seeming pure and honest, with no bad intentions (noun: innocence)'], ['intense', 'very serious and strong; the stare feels powerful'],
  ['trustworthy', 'someone you can rely on and believe'], ['arrogant', 'behaving as if you are more important than other people']
];

/* Slide 6: compound adjectives. */
const CA_TYPES = [
  { c: 'r1', f: 'adjective + noun + -ed', ex: ['kind-hearted', 'open-minded', 'big-headed', 'broad-shouldered', 'blue-eyed'], s: 'She is a <b>kind-hearted</b>, <b>open-minded</b> boss.' },
  { c: 'r2', f: 'adverb + past participle', ex: ['well-dressed', 'badly-behaved', 'carefully-chosen', 'well-known', 'poorly-lit'], s: 'A <b>well-dressed</b> man walked into the <b>poorly-lit</b> room.' },
  { c: 'r3', f: 'adjective / adverb / noun + present participle', ex: ['good-looking', 'hard-working', 'easy-going', 'eye-catching', 'life-changing'], s: 'He was <b>good-looking</b>, <b>hard-working</b> and very <b>easy-going</b>.' },
  { c: 'r4', f: 'noun + past participle', ex: ['sun-tanned', 'hand-made', 'self-taught', 'man-made', 'tailor-made'], s: 'She wore a <b>hand-made</b> scarf and a <b>tailor-made</b> suit.' }
];

/* Slide 9: plot twists. */
const TWISTS = [
  { m: 'smug', o: { shirt: '#65006E' }, adj: ['arrogant', 'confident', 'intellectual'], who: 'He is a nurse who volunteers at night for free.', model: 'My first impression was that he was arrogant. What I didn’t expect was that he was a kind-hearted volunteer.' },
  { m: 'intense', o: { skin: SK[1], hair: '#6B2A12', long: true, shirt: '#88004C' }, adj: ['dangerous', 'serious', 'passionate'], who: 'She is a kindergarten teacher.', model: 'The reason why I felt nervous was her intense stare. The thing that surprised me was her job: she teaches four-year-olds!' },
  { m: 'dignified', o: { skin: SK[2], hair: '#B8B5C0', shirt: '#4E0055' }, adj: ['wise', 'strict', 'boring'], who: 'He is a stand-up comedian.', model: 'He looked dignified and strict. What I discovered was that he makes thousands of people laugh every night.' },
  { m: 'innocent', o: { skin: SK[3], hair: '#2A0F2E', shirt: '#FF4643' }, adj: ['naive', 'sweet', 'harmless'], who: 'He is a boxing world champion.', model: 'I expected him to be shy and harmless. The person who beat everybody in the ring was this sweet-looking man!' }
];
const twistCards = () => `<div class="twist-grid">${TWISTS.map((t, i) => `
  <div class="card tw-card" style="--k:${i}">
    <div class="fc-pic">${cface(t.m, t.o)}</div>
    <div>
      <p class="fc-q"><b>${i + 1}.</b> First impression? Vote!</p>
      ${poll('tw' + i, t.adj)}
      ${reveal('Plot twist', `<p class="model"><b>${t.who}</b></p><p class="small">${t.model}</p>`, 'btn ghost')}
    </div>
  </div>`).join('')}</div>`;

/* Slide 10: people who changed the world. Photos: Wikimedia Commons (free licences). */
const FIGS = [
  { k: 'curie', name: 'Marie Curie', role: 'Physicist and chemist (1867–1934)', facts: 'First woman to win a Nobel Prize, and the only person to win it in two sciences (Physics 1903, Chemistry 1911). She worked on radioactivity.', values: 'curiosity · perseverance · dedication to science', credit: 'Henri Manuel · public domain' },
  { k: 'mandela', name: 'Nelson Mandela', role: 'Anti-apartheid leader (1918–2013)', facts: 'Spent 27 years in prison and became the first Black president of South Africa in 1994.', values: 'forgiveness · reconciliation · equality', credit: 'Kingkongphoto & celebrity-photos.com · CC BY-SA 2.0' },
  { k: 'malala', name: 'Malala Yousafzai', role: 'Education activist (born 1997)', facts: 'Survived an attack for defending girls’ education and became the youngest Nobel Peace Prize winner (2014).', values: 'courage · education for all · determination', credit: 'flowcomm · CC BY 2.0' },
  { k: 'kahlo', name: 'Frida Kahlo', role: 'Painter (1907–1954)', facts: 'A Mexican artist famous for her self-portraits. She turned pain, identity and culture into art.', values: 'authenticity · resilience · cultural pride', credit: 'Guillermo Kahlo · public domain' },
  { k: 'gandhi', name: 'Mahatma Gandhi', role: 'Leader of Indian independence (1869–1948)', facts: 'He led India’s independence movement through nonviolent protest and civil disobedience.', values: 'nonviolence · truth · simplicity', credit: 'Elliott & Fry · public domain' },
  { k: 'goodall', name: 'Jane Goodall', role: 'Primatologist and conservationist (born 1934)', facts: 'She changed how we see animals by studying chimpanzees in Tanzania for decades, and she now campaigns to protect nature.', values: 'compassion · patience · hope', credit: 'U.S. Department of State · public domain' },
  { k: 'angelou', name: 'Maya Angelou', role: 'Poet, author and activist (1928–2014)', facts: 'Her book “I Know Why the Caged Bird Sings” made her world famous, and she worked with civil rights leaders.', values: 'dignity · courage · resilience', credit: 'Clinton Library · public domain' }
];
const TRACK = ['verb + infinitive', 'verb + object + infinitive', 'verb + gerund', 'verb + object + prep. + -ing', 'What … was …', 'The reason why …', 'The thing / place / person …', 'a compound adjective', 'an appearance adjective', 'first impression vs. reality'];

/* Slide 8: build the compound adjective (a = correct halves, f = first halves, s = second halves) and the cleft sentences. */
const CB = [
  { d: 'She learned everything by herself', a: ['self', 'taught'], f: ['self', 'sun', 'open'], s: ['taught', 'tanned', 'minded'] },
  { d: 'He thinks he is better than everybody', a: ['big', 'headed'], f: ['big', 'kind', 'broad'], s: ['headed', 'hearted', 'shouldered'] },
  { d: 'Her skin is brown from the sun', a: ['sun', 'tanned'], f: ['sun', 'self', 'hand'], s: ['tanned', 'made', 'taught'] },
  { d: 'A person who welcomes new ideas', a: ['open', 'minded'], f: ['open', 'easy', 'hard'], s: ['minded', 'going', 'working'] },
  { d: 'He always wears fashionable clothes', a: ['well', 'dressed'], f: ['well', 'good', 'badly'], s: ['dressed', 'looking', 'behaved'] },
  { d: 'It looks so striking that people stare at it', a: ['eye', 'catching'], f: ['eye', 'life', 'hand'], s: ['catching', 'changing', 'made'] }
];
const BUILD = [
  'What I noticed first was her smile.',
  'The reason why he impressed me was that he listened.',
  'The place where I met her was a café.',
  'The person who made the best impression was Ana.',
  'What he did was smile and shake my hand.',
  'The thing that surprised me was his loud shirt.'
];

const VOTES = [['😟', 'Not yet'], ['🙂', 'Almost'], ['🤩', 'I’ve got it!']];

const SLIDES = [
  /* ---------------- 1 ---------------- */
  {
    section: 'warm', start: 0, dur: 2, title: 'Welcome to SMART ONLINE',
    body: () => `
      <div class="so-hero">
        <img class="so-hero-logo" src="../shared/img/smart-online-logo.png" alt="SMART ONLINE">
        <h1>Welcome to SMART ONLINE!</h1>
        <div class="so-class"><span>Advanced · Week 2</span><span class="topic">My first impression was…</span></div>
        <div style="margin-top:18px">${faceRow(['laura', 'omar', 'sofia', 'luis', 'amira', 'alex'], 78, false)}</div>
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
        <li>Hook: “Think of the last person you met. What was your first impression? Did it change?” Take two quick answers. Don’t explain any grammar yet.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Natural answers: “She seemed shy, but she was very funny.” Cameras on, “Hello!” in the chat.</li></ul>
      <h4>Materials</h4>
      <ul><li>None. Students only need the video call and the chat.</li></ul>`
  },

  /* ---------------- 2 ---------------- */
  {
    section: 'warm', start: 2, dur: 4, title: 'First impressions: whose face is it?',
    body: () => `
      <h1>What’s your <em>first impression?</em></h1>
      <p class="lead big"><b>Look at each face and give your opinion.</b> Use: <i>He / She looks…</i> · <i>I get the impression that…</i> · <i>At first sight…</i> Then click <b>Model</b>.</p>
      ${faceGrid()}
      ${picker('faces', { label: 'Who answers?' })}`,
    notes: `
      <p class="when">0:02–0:06 · 4 min · warm-up: opinions about appearance (no grammar explanation)</p>
      <ul>
        <li>Spin the wheel: the student looks at a face, gives an opinion about the appearance and says why (“She looks trustworthy because of her smile”).</li>
        <li>Ask the class: “Do you agree? Would people in different cultures see this face in the same way?” This prepares objective 1 (how people perceive different kinds of faces).</li>
        <li>Click <b>Model</b> after each answer. Accept different opinions: there is no right answer. Collect the adjectives; they appear again on slide 3.</li>
        <li>Don’t correct grammar yet. Note any good structures you hear (<i>I expected her to…</i>).</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>smug / arrogant · trustworthy · intense · innocent · dignified / intellectual · sympathetic. Any reasonable opinion is fine.</li></ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 3 ---------------- */
  {
    section: 'pres', start: 6, dur: 4, title: 'Vocabulary: clothes and appearance',
    body: () => `
      <h1>Clothes and <em>appearance</em></h1>
      <p class="lead big"><b>Your <i>outfit</i> is the clothes you wear together. <i>Fashion</i> is the style of the moment.</b> Which of these styles would you wear? Say it with <i>I wouldn’t be seen in…</i> or <i>I’d say my style is…</i></p>
      <div class="of-masonry">${OUTFIT_LIST.map(([k, d], i) => `<figure class="of-card" style="--k:${i}"><img src="assets/img/outfit-${k}.jpg" alt="Person wearing a ${k} outfit" loading="eager"><figcaption><b>${k}</b><span>${d}</span></figcaption></figure>`).join('')}</div>
      <p class="pf-credit" style="text-align:center">Photos: Pexels (free to use).</p>
      <div class="card">
        <h4>${ic('user-focus')} Adjectives to describe outward appearance. Click one!</h4>
        <div class="adjchips">${ADJ_DEFS.map(([a, d]) => `<button class="adjchip" data-def="${d.replace(/"/g, '&quot;')}">${a}</button>`).join('')}</div>
        <div class="adj-def" id="adj-def">${ic('hand-pointing')} Click an adjective to see what it means.</div>
      </div>`,
    mount: root => {
      const def = $('#adj-def', root);
      $$('.adjchip', root).forEach(b => b.addEventListener('click', () => {
        $$('.adjchip', root).forEach(x => x.classList.remove('on')); b.classList.add('on');
        def.innerHTML = `<b>${b.textContent}</b>: ${b.dataset.def}`;
      }));
    },
    notes: `
      <p class="when">0:06–0:10 · 4 min · presentation: vocabulary (clothes and appearance)</p>
      <ul>
        <li><b>Outfits (2 min):</b> look at the ten photos and read the words chorally. Spin the wheel: the student chooses one style and says if they would wear it (“I’d say my style is casual, but I own a few elegant pieces”).</li>
        <li><b>Adjectives (2 min):</b> click each chip to read the meaning. Link with slide 2: “Which face was <i>dignified</i>? Which one was <i>smug</i>?” Ask for the noun: <i>innocent → innocence</i>.</li>
        <li>Note the difference between <i>outfit</i> (the clothes together) and <i>fashion</i> (the style of the moment).</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Students use the words in their own sentences: “He looked smug in his loud shirt.” Common errors: <i>loud</i> for volume only, <i>modest</i> meaning “not very good”.</li></ul>
      <h4>Materials</h4>
      <ul><li>The photos are in assets/img (outfit-formal.jpg … outfit-trendy.jpg), free-licence photos from Pexels; you can swap any of them.</li></ul>`
  },

  /* ---------------- 4 ---------------- */
  {
    section: 'pres', start: 10, dur: 4, title: 'Discover: verb patterns',
    body: () => `
      <h1>Verb <em>patterns</em></h1>
      ${toonMeet(['I expected him to be taller!'], ['I hasten to add that', 'I’m six feet tall!'])}
      <p class="lead big"><b>Look at the examples in each group.</b> What comes after the verb? Is there a person (an object) between the verb and the next word?</p>
      <div class="pt-grid">
        <div class="card rule-card"><h4>${ic('users-three')} Group A</h4>
          <p class="ex">She ${hl('hastened to finish')} the sentence before anyone judged her.</p>
          <p class="ex">Many people ${hl('fail to recognize')} how fast they judge others.</p>
          <p class="ex">I ${hl('expect to meet')} him at nine.</p></div>
        <div class="card rule-card r2"><h4>${ic('users-three')} Group B</h4>
          <p class="ex">A warm smile ${hl('encourages someone to trust')} you.</p>
          <p class="ex">Informal events ${hl('allow you to mingle')} with everybody.</p>
          <p class="ex">The dress code ${hl('expects people to wear')} formal clothes.</p></div>
        <div class="card rule-card r3"><h4>${ic('users-three')} Group C</h4>
          <p class="ex">I ${hl('can’t stand judging')} people by their clothes.</p>
          <p class="ex">I ${hl('miss spending')} time with them.</p>
          <p class="ex">Do you ${hl('mind waiting')}?</p></div>
        <div class="card rule-card r4"><h4>${ic('users-three')} Group D</h4>
          <p class="ex">Don’t ${hl('blame someone for dressing')} differently.</p>
          <p class="ex">They ${hl('blame him for his loud outfit')}.</p>
          <p class="ex">She ${hl('criticised him for being')} late.</p></div>
      </div>
      <div class="card"><h4>${ic('lightbulb')} Think and talk</h4><p class="small">Compare the groups with a partner or in the chat: how is each group built? Which groups have an <b>object</b>? Which use <b>to</b>, <b>-ing</b> or a <b>preposition</b>? Don’t answer yet: click <b>Show what we discovered</b>.</p></div>
      ${reveal('Show what we discovered', `<div class="card tint discovery"><h4>${ic('lightbulb')} What we discovered: verb patterns</h4>
        <div class="pt-grid">
          <div class="card rule-card"><h4>${ic('number-circle-one')} Group A: verb + infinitive</h4><span class="formula">verb + to + infinitive</span><p class="ex"><b>hasten to, fail to, expect to</b></p></div>
          <div class="card rule-card r2"><h4>${ic('number-circle-two')} Group B: verb + object + infinitive</h4><span class="formula">verb + object + to + infinitive</span><p class="ex"><b>encourage someone to, allow you to, expect people to</b></p></div>
          <div class="card rule-card r3"><h4>${ic('number-circle-three')} Group C: verb + gerund</h4><span class="formula">verb + -ing</span><p class="ex"><b>can’t stand, miss, mind</b> + -ing</p></div>
          <div class="card rule-card r4"><h4>${ic('number-circle-four')} Group D: verb + object + preposition + gerund / noun</h4><span class="formula">verb + object + prep. + -ing / noun</span><p class="ex"><b>blame / criticise someone for</b> + -ing / noun</p></div>
        </div>
        <p class="note">The <b>verb</b> decides the pattern, so we learn each verb with its pattern. Collocations: have <b>high</b> / <b>low expectations</b> of someone · live up to expectations · exceed expectations. <i>“I had low expectations of the new manager, but she exceeded them.”</i></p>
      </div>`)}
      <h3>Now check the pattern: which group is it?</h3>
      ${choices('vp', [
        { t: 'Her kind voice <b>encouraged me to speak</b> openly.', a: 'B', fb: 'Verb + object + infinitive.' },
        { t: 'He <b>can’t stand waiting</b> in queues.', a: 'C', fb: 'Verb + gerund.' },
        { t: 'The manager <b>failed to notice</b> the problem.', a: 'A', fb: 'Verb + infinitive.' },
        { t: 'They <b>blamed the intern for losing</b> the file.', a: 'D', fb: 'Verb + object + preposition + gerund.' },
        { t: 'The dress code <b>allows you to wear</b> jeans.', a: 'B', fb: 'Verb + object + infinitive.' }
      ], ['Group A', 'Group B', 'Group C', 'Group D'])}
      ${resetBtn('vp', 'Reset')}`,
    notes: `
      <p class="when">0:10–0:14 · 4 min · presentation (inductive): verb patterns</p>
      <ul>
        <li><b>Notice (2 min):</b> look at the cartoon: “I <i>expected</i> him <i>to be</i> taller!”. Students read the four groups aloud, then talk in pairs (breakout) or in the chat: what comes after the verb? Is there an object? Collect their ideas <b>without</b> confirming.</li>
        <li><b>Discover (1 min):</b> click <b>Show what we discovered</b> and compare with their ideas. Stress that the verb decides the pattern.</li>
        <li><b>Check (1 min):</b> spin the wheel; the student reads a sentence and says the group before clicking.</li>
        <li>Collocations: ask for a personal example with <i>high / low expectations</i>.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Group A: to + infinitive · B: object + to + infinitive · C: -ing · D: object + preposition (for) + -ing / noun. Check answers: B, C, A, D, B. Typical errors: “encouraged me speak”, “blamed him of losing”.</li></ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 5 ---------------- */
  {
    section: 'pres', start: 14, dur: 4, title: 'Discover: cleft sentences',
    body: () => `
      <h1>Cleft <em>sentences</em></h1>
      ${toonMeet(['What I noticed first', 'was her smile.'], ['The reason why I trusted', 'you was your honesty.'])}
      <p class="lead big"><b>Compare each plain sentence with the sentence next to it.</b> What changes? Which word is always in the middle? What kind of information comes last?</p>
      <div class="table-wrap"><table>
        <tr><th>Plain sentence</th><th>Another way to say it</th></tr>
        <tr><td>I noticed her smile first.</td><td>What I noticed first ${hl('was')} her smile.</td></tr>
        <tr><td>She smiled and walked away.</td><td>What she did ${hl('was')} smile and walk away.</td></tr>
        <tr><td>I trusted him because he listened.</td><td>The reason why I trusted him ${hl('was that')} he listened.</td></tr>
        <tr><td>His quiet voice surprised me.</td><td>The thing that surprised me ${hl('was')} his quiet voice.</td></tr>
        <tr><td>We met in a crowded café.</td><td>The place where we met ${hl('was')} a crowded café.</td></tr>
        <tr><td>Ana made the best impression.</td><td>The person who made the best impression ${hl('was')} Ana.</td></tr>
      </table></div>
      <div class="card"><h4>${ic('lightbulb')} Think and talk</h4><p class="small">Which opening words do the new sentences use? Which verb connects the two parts? What is stressed at the end? Which sentence would you use to compare a first impression with reality? Don’t answer yet: click <b>Show what we discovered</b>.</p></div>
      ${reveal('Show what we discovered', `<div class="card tint discovery"><h4>${ic('lightbulb')} What we discovered: cleft sentences</h4>
        <div class="cl-chips"><span class="a">What I noticed first</span><span class="b">was</span><span class="c">her smile.</span></div>
        <p class="small">Opening part (<b>What</b> + subject + verb) · the verb <b>be</b> · the important information (the focus).</p>
        <div class="table-wrap"><table>
          <tr><th>Type</th><th>Pattern</th><th>Example</th></tr>
          <tr><td><b>What</b> + clause</td><td>What + subject + verb + <b>be</b> + focus</td><td><i>What impressed me most <b>was</b> her calm voice.</i></td></tr>
          <tr><td><b>What … do</b></td><td>What + subject + <b>do</b> + <b>be</b> + (to) infinitive</td><td><i>What she did <b>was</b> (to) smile and walk away.</i></td></tr>
          <tr><td>The reason <b>why</b></td><td>The reason why + clause + <b>be</b> + (that) clause</td><td><i>The reason why I trusted him <b>was that</b> he listened.</i></td></tr>
          <tr><td>The thing <b>that</b></td><td>The thing that + clause + <b>be</b> + focus</td><td><i>The thing that surprised me <b>was</b> his quiet voice.</i></td></tr>
          <tr><td>The place <b>where</b></td><td>The place where + clause + <b>be</b> + focus</td><td><i>The place where we met <b>was</b> a crowded café.</i></td></tr>
          <tr><td>The person <b>who</b></td><td>The person who + verb + <b>be</b> + focus</td><td><i>The person who made the best impression <b>was</b> Ana.</i></td></tr>
        </table></div>
        <p class="note">Cleft sentences put the <b>important information at the end</b>. They are a new way to present information, and they are perfect to compare a first impression with reality: <i>My first impression was that he was arrogant, but what I discovered was that he was just shy.</i></p>
      </div>`)}
      <h3>Now check: complete the cleft sentence</h3>
      ${choices('cf', [
        { t: '___ I noticed first was his loud shirt.', a: 'A', fb: 'What I noticed first was… (What + clause + be).' },
        { t: 'The reason ___ she looked nervous was that she had a job interview.', a: 'C', fb: 'The reason why…' },
        { t: 'What he did ___ apologize and offer her a coffee.', a: 'B', fb: 'What he did was (to) apologize… the verb be follows the do-clause.' },
        { t: 'The place ___ we first met was a noisy bar.', a: 'D', fb: 'The place where…' }
      ], ['What', 'was', 'why', 'where'])}
      ${resetBtn('cf', 'Reset')}`,
    notes: `
      <p class="when">0:14–0:18 · 4 min · presentation (inductive): cleft sentences</p>
      <ul>
        <li><b>Notice (2 min):</b> read the plain sentences and the new ones chorally. Look at the cartoon bubbles. Ask the guiding questions and collect ideas in the chat <b>without</b> confirming: which opening words? which verb in the middle? what comes last?</li>
        <li><b>Discover (1 min):</b> click <b>Show what we discovered</b>, build the example with the coloured chips and read the table. Stress the function: emphasis and “new ways to present information”.</li>
        <li><b>Check (1 min):</b> spin the wheel; the student chooses the missing word: <i>What / was / why / where</i>.</li>
        <li>Link to the topic: “My first impression was that…, but what I discovered was that…”.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Students notice: opening with <i>what / the reason why / the thing that / the place where / the person who</i>, the verb <i>be</i> in the middle, the key information at the end. Check answers: A, C, B, D. Typical errors: “What I noticed first it was…”, “The reason because…”, “The thing what…”.</li></ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 6 ---------------- */
  {
    section: 'pres', start: 18, dur: 4, title: 'Discover: compound adjectives',
    body: () => `
      <h1>Compound <em>adjectives</em></h1>
      <p class="lead big"><b>Look at the highlighted words in each group.</b> How are they built? What kinds of words are joined with the hyphen?</p>
      <div class="ca-grid">
        <div class="card" style="padding:10px">${toonCompound()}</div>
        <div style="display:grid;gap:12px">
          <div class="card rule-card"><h4>${ic('users-three')} Group 1</h4>
            <p class="ex">She is a ${hl('kind-hearted')}, ${hl('open-minded')} boss.</p><p class="ex">He is ${hl('big-headed')} and ${hl('broad-shouldered')}.</p></div>
          <div class="card rule-card r2"><h4>${ic('users-three')} Group 2</h4>
            <p class="ex">A ${hl('well-dressed')} man walked into the ${hl('poorly-lit')} room.</p><p class="ex">The ${hl('badly-behaved')} child was ${hl('well-known')} in the school.</p></div>
          <div class="card rule-card r3"><h4>${ic('users-three')} Group 3</h4>
            <p class="ex">He was ${hl('good-looking')}, ${hl('hard-working')} and very ${hl('easy-going')}.</p><p class="ex">She wore an ${hl('eye-catching')} dress and had a ${hl('life-changing')} idea.</p></div>
          <div class="card rule-card r4"><h4>${ic('users-three')} Group 4</h4>
            <p class="ex">She wore a ${hl('hand-made')} scarf and a ${hl('tailor-made')} suit.</p><p class="ex">He is ${hl('sun-tanned')} and ${hl('self-taught')}.</p></div>
        </div>
      </div>
      <div class="card"><h4>${ic('lightbulb')} Think and talk</h4><p class="small">What kind of word is the first part (an adjective, an adverb, a noun)? What kind of word is the second part (a noun + <b>-ed</b>, a past participle, a present participle)? Look at the cartoon labels too. Don’t answer yet: click <b>Show what we discovered</b>.</p></div>
      ${reveal('Show what we discovered', `<div class="card tint discovery"><h4>${ic('lightbulb')} What we discovered: compound adjectives</h4>
        <div style="display:grid;gap:12px">
          ${CA_TYPES.map((t, i) => `<div class="card rule-card r${i + 1 === 1 ? '' : i + 1}"><span class="formula">Group ${i + 1}: ${t.f}</span>
            <div class="cl-chips">${t.ex.map(e => `<span class="${'abcd'[i]}">${e}</span>`).join('')}</div>
            <p class="ex">${t.s}</p></div>`).join('')}
        </div>
        <p class="note">The adjective is <b>singular</b>: <i>a well-dressed man</i> (not <s>well-dressed<b>s</b></s>). With a number: <i>a five-year-old girl</i>. Before a noun we use hyphens; after <i>be</i> we often write them without: <i>She is good-looking</i>.</p>
      </div>`)}
      ${reveal('Try it: describe the cartoon', `<p class="model">He is a good-looking, kind-hearted and well-dressed man with broad shoulders. → a <b>broad-shouldered</b> man.</p>`, 'btn ghost')}`,
    notes: `
      <p class="when">0:18–0:22 · 4 min · presentation (inductive): compound adjectives</p>
      <ul>
        <li><b>Notice (2 min):</b> read the highlighted words chorally. Students discuss in pairs or in the chat how each group is built (first part, second part). Point at the cartoon labels. Collect ideas <b>without</b> confirming.</li>
        <li><b>Discover (1 min):</b> click <b>Show what we discovered</b>: adjective + noun + -ed, adverb + past participle, adjective / adverb / noun + present participle, noun + past participle. Never pluralise.</li>
        <li><b>Use it (1 min):</b> each student gives one personal example (“My boss is open-minded and hard-working”).</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Group 1: adjective + noun + -ed · Group 2: adverb + past participle · Group 3: … + present participle · Group 4: noun + past participle. Typical errors: “well-dressed-s”, “kind hearted” (no hyphen before a noun), “good looked”, “hard worker man”.</li></ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 7 ---------------- */
  {
    section: 'prac', start: 22, dur: 5, title: 'Controlled practice: first impressions',
    body: () => `
      <h1>Choose the <em>right form</em></h1>
      <p class="lead big"><b>Complete the sentences. Click the right option for each gap.</b></p>
      ${gapfill('gf', [
        { t: 'I fail ___ faces, so first impressions are hard for me.', opts: ['to recognize', 'recognizing', 'recognize'], a: 'to recognize' },
        { t: 'Her warm smile encouraged me ___ her.', opts: ['to trust', 'trusting', 'trust'], a: 'to trust' },
        { t: 'I can’t stand ___ people by the clothes they wear.', opts: ['judging', 'to judge', 'judge'], a: 'judging' },
        { t: 'Don’t blame him ___ wearing a loud shirt. It’s his style.', opts: ['for', 'of', 'about'], a: 'for' },
        { t: '___ I noticed first was her elegant outfit.', opts: ['What', 'That', 'Which'], a: 'What' },
        { t: 'The reason ___ I trusted him was his honest smile.', opts: ['why', 'what', 'whom'], a: 'why' },
        { t: 'What she did ___ smile and walk away.', opts: ['was', 'did', 'that'], a: 'was' },
        { t: 'He is a ___ man: he always helps everybody.', opts: ['kind-hearted', 'kindly-hearted', 'kind-heart'], a: 'kind-hearted' },
        { t: 'She wore an ___ jacket that everybody noticed.', opts: ['eye-catching', 'eye-catched', 'eyes-catching'], a: 'eye-catching' },
        { t: 'A ___ lawyer walked in. His suit was perfect.', opts: ['well-dressed', 'good-dressing', 'well-dress'], a: 'well-dressed' }
      ], { buttons: true })}`,
    notes: `
      <p class="when">0:22–0:27 · 5 min · controlled practice: verb patterns, cleft sentences, compound adjectives</p>
      <ul>
        <li><b>Think (60 s):</b> everyone reads silently and decides. No answers yet.</li>
        <li><b>Student turns:</b> spin the wheel; the student says the whole sentence and explains the choice (“<i>to trust</i>, because encourage + object + to-infinitive”). Click the option.</li>
        <li>For each answer ask: “Which rule? verb pattern, cleft sentence or compound adjective?”</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>to recognize · to trust · judging · for · What · why · was · kind-hearted · eye-catching · well-dressed. Common errors: “fail recognizing”, “blame him of”, “the reason because”.</li></ul>
      <h4>Materials</h4>
      <ul><li>None: the answer buttons are visible when sharing the screen.</li></ul>`
  },

  /* ---------------- 8 ---------------- */
  {
    section: 'prac', start: 27, dur: 4, title: 'Semi-controlled practice: build the word and the sentence',
    body: () => `
      <h1>Build it <em>yourself</em></h1>
      <h3>1. Build the compound adjective: pick one first half and one second half</h3>
      <div class="row"><span class="scoreboard">Built <b id="cb-score">0/${CB.length}</b></span><button class="btn ghost" id="cb-reset">${ic('arrow-counter-clockwise')} Reset</button></div>
      <div class="cb-grid" id="cb-grid"></div>
      <h3>2. Build the cleft sentence: click the words in the right order</h3>
      <div class="row"><span class="scoreboard">Built <b id="sb-score">0/${BUILD.length}</b></span><button class="btn ghost" id="sb-reset">${ic('arrow-counter-clockwise')} Reset</button></div>
      <div id="sb-list" class="sb-list"></div>`,
    mount: root => {
      const shuffle = a => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(x => x[1]);
      /* Part 1: compound adjectives */
      const grid = $('#cb-grid', root), cbScore = $('#cb-score', root);
      let cbDone = 0;
      const buildCB = () => {
        cbDone = 0; cbScore.textContent = `0/${CB.length}`;
        grid.innerHTML = CB.map((c, i) => `<div class="card cb-card" data-i="${i}">
          <p class="cb-d"><b>${i + 1}.</b> ${c.d}</p>
          <div class="cb-word"><span data-slot="0">…</span><i>-</i><span data-slot="1">…</span></div>
          <div class="cb-opts"><div>${shuffle(c.f).map(w => `<button data-g="0" data-w="${w}">${w}</button>`).join('')}</div><div>${shuffle(c.s).map(w => `<button data-g="1" data-w="${w}">${w}</button>`).join('')}</div></div>
        </div>`).join('');
        $$('.cb-card', grid).forEach(card => {
          const c = CB[+card.dataset.i], pick = ['', ''];
          const paint = () => {
            $$('[data-slot]', card).forEach((sp, g) => { sp.textContent = pick[g] || '…'; });
            if (pick[0] && pick[1]) {
              const ok = pick[0] === c.a[0] && pick[1] === c.a[1];
              card.classList.toggle('ok', ok); card.classList.toggle('bad', !ok);
              if (ok && !card.dataset.done) { card.dataset.done = 1; cbScore.textContent = `${++cbDone}/${CB.length}`; if (cbDone === CB.length) confetti(40); }
            } else card.classList.remove('ok', 'bad');
          };
          $$('.cb-opts button', card).forEach(btn => btn.addEventListener('click', () => {
            if (card.dataset.done) return;
            const g = +btn.dataset.g; pick[g] = btn.dataset.w;
            $$(`.cb-opts button[data-g="${g}"]`, card).forEach(x => x.classList.toggle('on', x === btn));
            paint();
          }));
        });
      };
      $('#cb-reset', root).addEventListener('click', buildCB);
      buildCB();
      /* Part 2: cleft sentences, word by word */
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
      <p class="when">0:27–0:31 · 4 min · semi-controlled: compound adjectives and cleft sentences</p>
      <ul>
        <li><b>Build the word (2 min):</b> spin the wheel; the student reads the description, says the compound adjective aloud and picks one first half and one second half. A green card means correct; a red card means try other halves. Ask: which pattern is it (adjective + noun + -ed, adverb + past participle, noun + past participle, … + present participle)?</li>
        <li><b>Build the sentence (2 min):</b> the student says the cleft sentence first, then clicks the words in order. A full line turns green if it is right and red if not (undo with the arrow). Read each correct sentence chorally.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>self-taught · big-headed · sun-tanned · open-minded · well-dressed · eye-catching. Sentences: What I noticed first was her smile · The reason why he impressed me was that he listened · The place where I met her was a café · The person who made the best impression was Ana · What he did was smile and shake my hand · The thing that surprised me was his loud shirt. Typical errors: “What I noticed first it was…”, “The place where I met her it was…”.</li></ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 9 ---------------- */
  {
    section: 'prac', start: 31, dur: 5, title: 'Freer practice: first impression, plot twist',
    body: () => `
      <h1>First impression, <em>plot twist!</em></h1>
      <p class="lead big"><b>Vote for the adjective that matches your first impression</b> (click +). Say why, then click <b>Plot twist</b> to find out the truth. Use verb patterns, a cleft sentence and a compound adjective.</p>
      ${twistCards()}
      ${picker('twist', { label: 'Who answers?' })}`,
    notes: `
      <p class="when">0:31–0:36 · 5 min · freer practice: compare first impressions with reality (all structures combined)</p>
      <ul>
        <li>For each face, the class votes (+ button) for the adjective that matches their first impression. Spin the wheel: one student explains the vote with <i>looks / seems / gives the impression of…</i>.</li>
        <li>Click <b>Plot twist</b>. The student reacts with a cleft sentence: “What I didn’t expect was that…” / “The reason why I was wrong was…”, and one compound adjective (<i>kind-hearted, hard-working</i>).</li>
        <li>Discuss (objective 1): “Why do we judge by faces? Does culture change the way we read a face?”</li>
        <li>Note the best sentences; give feedback at the end of the slide.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>“My first impression was that he was arrogant. What I discovered was that he was a kind-hearted volunteer. I blame myself for judging him so quickly.”</li></ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 10 ---------------- */
  {
    section: 'prod', start: 36, dur: 11, title: 'Production: who changed the world?',
    body: () => `
      <h1>First impression, <em>then the truth</em></h1>
      <p class="lead big"><b>One student at a time.</b> 1) Look at the photo and prepare your first impression. 2) Find out who it is. 3) Speak: compare your first impression with who the person really is, and describe their values and life philosophy.</p>
      <div class="pf-stage">
        <div class="pf-left">
          <div class="pf-photo" id="pf-photo"><span class="pf-q">?</span></div>
          <div class="row" style="justify-content:center;margin-top:14px">
            <button class="btn" id="pf-show">${ic('image')} Show a person</button>
            <button class="btn line" id="pf-names">${ic('users-three')} Wheel of names</button>
          </div>
          <p class="small muted" style="text-align:center;margin-top:6px" id="pf-left">0/${FIGS.length} people shown</p>
        </div>
        <div class="pf-right" style="display:grid;gap:14px">
          ${timerDemo(60, '1 · Prepare your first impression (1 min)', 'Make notes: appearance adjectives, a compound adjective, “What I noticed first was…”')}
          <div class="card"><h4>${ic('number-circle-two')} Find out who it is</h4><button class="btn" id="pf-reveal" disabled>${ic('eye')} Reveal who it is</button>
            <div class="card pf-info" id="pf-info" hidden></div></div>
          ${timerDemo(120, '3 · Speak (2 min)', 'First impression vs. reality · values and life philosophy · use today’s structures')}
        </div>
      </div>
      <div class="grid-2" style="align-items:start">
        <div class="card"><h4>${ic('chat-circle-dots')} Useful language</h4><p class="small">
          <b>First impression:</b> At first sight, he / she looks… · I got the impression that… · My first impression was that…<br>
          <b>Reality:</b> What I discovered was… · The thing that surprised me was… · What I expected was… but…<br>
          <b>Values:</b> The person who… · The reason why he / she is remembered is… · He / she encouraged people to… · I admire him / her for… -ing<br>
          <b>Appearance:</b> dignified · intense · trustworthy · well-dressed · hard-working · kind-hearted</p></div>
        <div class="card"><h4>${ic('star')} Class challenge: tick what you hear <span class="small muted">(the class listens)</span></h4>${tracker('pf', TRACK)}</div>
      </div>
      <div class="card"><h4>${ic('push-pin')} Best sentences</h4>${chips('pfwall', 'e.g. The reason why she changed the world was her courage.')}</div>`,
    mount: root => {
      const photo = $('#pf-photo', root), info = $('#pf-info', root), btnShow = $('#pf-show', root), btnRev = $('#pf-reveal', root), left = $('#pf-left', root);
      let deck = [], cur = null, shown = 0;
      const shuffle = a => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(x => x[1]);
      const reset = () => { deck = shuffle(FIGS.map((_, i) => i)); cur = null; shown = 0; photo.innerHTML = '<span class="pf-q">?</span>'; info.hidden = true; btnRev.disabled = true; left.textContent = `0/${FIGS.length} people shown`; };
      btnShow.addEventListener('click', () => {
        if (!deck.length) reset();
        cur = deck.pop(); shown++;
        photo.innerHTML = `<img src="assets/img/${FIGS[cur].k}.jpg" alt="Portrait of a person who changed the world">`;
        info.hidden = true; btnRev.disabled = false;
        left.textContent = `${shown}/${FIGS.length} people shown`;
        confetti(12);
      });
      btnRev.addEventListener('click', () => {
        if (cur === null) return;
        const f = FIGS[cur];
        info.hidden = false;
        info.innerHTML = `<h3 class="pf-name">${f.name}</h3><p><b>${f.role}</b></p><p>${f.facts}</p><div class="pf-hint">${ic('heart')} <b>Values:</b> ${f.values}</div><p class="pf-credit">Photo: ${f.credit} · Wikimedia Commons</p>`;
        confetti(25);
      });
      $('#pf-names', root).addEventListener('click', () => { if (typeof Wheel !== 'undefined') Wheel.open(); });
      reset();
    },
    notes: `
      <p class="when">0:36–0:47 · 11 min · production: first impressions, then the truth about people who changed the world (individual)</p>
      <ul>
        <li><b>Model (1 min):</b> click <b>Show a person</b> yourself, start the 1-minute timer and think aloud: “At first sight she looks dignified… What I noticed first was…”. Reveal and compare: “What I expected was… The thing that surprised me was…”.</li>
        <li><b>Turns (9 min):</b> click <b>Wheel of names</b> to choose the speaker, then <b>Show a person</b>. <b>Step 1:</b> start the <b>1-minute preparation timer</b>; everyone makes notes (appearance adjectives, a compound adjective, a cleft opening). <b>Step 2:</b> click <b>Reveal who it is</b> and read the facts and values together. <b>Step 3:</b> start the <b>2-minute speaking timer</b>: the speaker compares the first impression with the real person and describes their values and life philosophy. The class ticks the structures they hear. One classmate asks a follow-up question. Aim for 3 speakers.</li>
        <li><b>Feedback (1 min):</b> correct only the key structures (to-infinitive vs. -ing after the verb, <i>blame someone for -ing</i>, <i>be</i> in the cleft sentence, no plural in compound adjectives). Add the best sentences to the wall.</li>
        <li><b>Short on time:</b> everyone prepares at the same time and two students speak; the rest write one sentence in the chat (waterfall <kbd>W</kbd>).</li>
        <li><b>Photo credits:</b> Marie Curie (Henri Manuel, public domain) · Nelson Mandela (Kingkongphoto &amp; celebrity-photos.com, CC BY-SA 2.0) · Malala Yousafzai (flowcomm, CC BY 2.0) · Frida Kahlo (Guillermo Kahlo, public domain) · Mahatma Gandhi (Elliott &amp; Fry, public domain) · Jane Goodall (U.S. Department of State, public domain) · Maya Angelou (Clinton Library, public domain). Source: Wikimedia Commons.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>“At first sight she looked dignified and intense. What I noticed first was her serious expression. The thing that surprised me was how kind-hearted she is. She encouraged people to trust science, and I admire her for never giving up.”</li></ul>
      <h4>Materials</h4>
      <ul><li>The photos are in assets/img (curie, mandela, malala, kahlo, gandhi, goodall, angelou). You can swap them for other people.</li></ul>`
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
            <li><label><input type="checkbox" data-hw="a"><span><b>Practice online:</b> <a href="https://learnenglish.britishcouncil.org/free-resources/grammar/c1/emphasis-cleft-sentences-inversion-auxiliaries" target="_blank" rel="noopener">British Council: Emphasis: cleft sentences, inversion and auxiliaries</a>. Do the exercises, then read the explanation.</span></label></li>
            <li><label><input type="checkbox" data-hw="b"><span><b>Practice online:</b> <a href="https://test-english.com/grammar-points/b2/compound-adjectives-in-english/" target="_blank" rel="noopener">Test-English: Compound adjectives in English</a>. Read the explanation and do the exercises. Then write 5 sentences about a person who changed your life, with a cleft sentence and two compound adjectives.</span></label></li>
          </ul>
          <button class="btn" data-act="download">${ic('download-simple')} Download homework sheet</button>
        </div>
      </div>
      <div class="card tint" style="text-align:center;padding:44px 32px">
        <div style="margin-bottom:16px">${faceRow(['laura', 'omar', 'sofia', 'luis', 'amira', 'alex', 'mia', 'leo', 'ana', 'kenji'], 72, false)}</div>
        <p style="font-size:clamp(22px,2.6vw,30px);font-weight:800;color:var(--ink);margin-bottom:10px">Thank you for participating in this class!</p>
        <h4 style="justify-content:center;font-size:clamp(24px,3vw,36px);font-weight:900">Remember: first impressions are only the beginning of the story! See you at SMART ONLINE! 👀</h4>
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
      $('[data-act=download]', root).addEventListener('click', () => downloadText('Advanced-Week-2-Homework.txt', HOMEWORK_TEXT));
    },
    notes: `
      <p class="when">0:47–0:50 · 3 min</p>
      <ul>
        <li><b>Vote:</b> spin the wheel; three students read one objective each. Students send 😟, 🙂 or 🤩 in the chat (or show 1, 2 or 3 fingers). Click the face once for each vote; the bars show the class result. If many say “Not yet”, give one more example.</li>
        <li>Share 2–3 errors you noted on slides 7–10 (infinitive vs. -ing after the verb, <i>be</i> in the cleft sentence, plural compound adjectives) and let the class correct them.</li>
        <li>Show the two websites; send the downloaded sheet with the links after class.</li>
      </ul>
      <h4>Materials</h4>
      <ul><li>Homework sheet (download button) and the two websites.</li></ul>`
  }
];

const HOMEWORK_TEXT = `SMART ONLINE · ADVANCED · WEEK 2 · MY FIRST IMPRESSION WAS · HOMEWORK

PRACTICE ONLINE (free)
   1) British Council - Emphasis: cleft sentences, inversion and auxiliaries
      https://learnenglish.britishcouncil.org/free-resources/grammar/c1/emphasis-cleft-sentences-inversion-auxiliaries
      Do the exercises, then read the explanation.
   2) Test-English - Compound adjectives in English
      https://test-english.com/grammar-points/b2/compound-adjectives-in-english/
      Read the explanation and do the exercises.
   Then write 5 sentences about a person who changed your life. Use a cleft sentence and two compound adjectives.

Useful patterns
   Verb patterns:
      verb + infinitive               fail to recognize, hasten to finish
      verb + object + infinitive      encourage someone to trust, allow you to mingle
      verb + gerund                   can't stand judging, miss spending, mind waiting
      verb + object + prep. + -ing    blame someone for judging
      have high / low expectations of someone
   Cleft sentences:
      What I noticed first was her smile.  /  What she did was (to) smile.
      The reason why I trusted him was that he listened.
      The thing that surprised me was...  /  The place where we met was...  /  The person who made the best impression was...
   Compound adjectives:
      adjective + noun + -ed: kind-hearted, open-minded      adverb + past participle: well-dressed, badly-behaved
      adjective / adverb / noun + present participle: good-looking, hard-working, life-changing      noun + past participle: sun-tanned, hand-made
   Clothes: formal, casual, classic, elegant, subdued, modest, wild, funky, loud, trendy.
   Appearance: dignified, sympathetic, smug, intellectual, innocent, intense, trustworthy, arrogant.
`;
