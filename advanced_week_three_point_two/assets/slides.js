'use strict';

/* No audio in this class. */
const CLIPS = {};

const SECTIONS = {
  warm: { name: 'Warm-up', color: '#B56576', icon: 'fire' },
  pres: { name: 'Presentation', color: '#355070', icon: 'magnifying-glass' },
  prac: { name: 'Practice', color: '#6D597A', icon: 'pencil-simple-line' },
  prod: { name: 'Production', color: '#E56B6F', icon: 'chats-teardrop' }
};

// Palette (same as Advanced 1.1, 1.2, week 2 and week 3.1): Dusk Blue #355070 · Dusty Lavender #6D597A · Rosewood #B56576 · Light Coral #E56B6F · Light Bronze #EAAC8B
const THEME = {
  '--bg': '#FFFFFF',
  '--dots': '#F6E6DD',
  '--surface-2': '#FBF3EE',
  '--line': '#E9D9D3',
  '--line-strong': '#D9BFC6',
  '--muted': '#5A5568',
  '--ink': '#271F36',
  '--sun': '#F6DCCB',
  '--key-bg': '#F3CDB4',
  '--brand': '#355070',
  '--brand-dark': '#263B54',
  '--blob-2': '#EAAC8B',
  '--title-font': '"Fredoka", "Nunito", system-ui, sans-serif',
  '--title-weight': '600'
};

(() => {
  const L = 'body.smart[data-lesson="advanced_week_three_point_two"]';
  const dark = { warm: '#8E3F52', pres: '#2A4059', prac: '#574766', prod: '#B04C50' };
  const css = Object.entries(dark).map(([k, v]) => `${L}[data-section="${k}"] { --accent-dark: ${v}; }`).join('\n') + `
${L}[data-section="prod"] .btn:not(.ghost):not(.line), ${L}[data-section="prod"] .tool:not(.ghost), ${L}[data-section="prod"] .nav-btn.primary,
${L}[data-section="prod"] .kicker-chip, ${L}[data-section="prod"] .notes-body .when, ${L}[data-section="prod"] .prow.top .num,
${L}[data-section="prod"] .steps li.done::before, ${L}[data-section="prod"] .mcard.sel .tagnum, ${L}[data-section="prod"] .progress button.current > span,
${L}[data-section="prod"] .tile-head .tile-n { color: var(--ink); text-shadow: none; }
${L} .scoreboard b { color: var(--ink); }
${L} .mcard.sel { border-color: #355070; background: #D8E2EE; box-shadow: 0 4px 0 #355070; }
${L} .mcard.sel .tagnum { background: #355070; border-color: #355070; color: #fff; }
${L} .mcard.miss { border-color: #E56B6F; background: #F7D3D4; }
${L} .mcard.matched { background: color-mix(in srgb, var(--pair) 14%, #fff); }
${L} .mcard.matched[data-k="4"] .tagnum { color: var(--ink); }
${L} .mcard.matched[data-k="0"] { --pair: #355070; }
${L} .mcard.matched[data-k="1"] { --pair: #6D597A; }
${L} .mcard.matched[data-k="2"] { --pair: #B56576; }
${L} .mcard.matched[data-k="3"] { --pair: #E56B6F; }
${L} .mcard.matched[data-k="4"] { --pair: #EAAC8B; }
${L} .mcard.matched[data-k="5"] { --pair: #2A4059; }
${L} .mcard.matched[data-k="6"] { --pair: #574766; }
${L} .mcard.matched[data-k="7"] { --pair: #8E3F52; }
${L} .toon { display: block; width: 100%; height: auto; }
${L} .toon-wide { max-width: 640px; margin: 4px auto 14px; border-radius: 18px; }
${L} .tr-masonry { columns: 4 220px; column-gap: 14px; }
${L} .tr-card { break-inside: avoid; margin: 0 0 14px; border-radius: 18px; overflow: hidden; background: #fff; border: 2px solid var(--line-strong); box-shadow: 0 4px 0 var(--line-strong); }
${L} .tr-card .tr-pic { display: block; width: 100%; height: auto; background: #F6DCCB; }
${L} .tr-card .tr-body { padding: 8px 12px 10px; display: grid; gap: 4px; }
${L} .tr-card h4 { margin: 0; font-size: 17px; color: #355070; display: flex; align-items: center; gap: 8px; }
${L} .tr-card p { margin: 0; font-size: 13.5px; color: var(--muted); }
${L} .trend { display: inline-flex; align-items: center; gap: 4px; border-radius: 999px; padding: 1px 9px; font-size: 12px; font-weight: 800; }
${L} .trend.up { background: #D8E2EE; color: #2A4059; }
${L} .trend.down { background: #F7D3D4; color: #9A3A3E; }
${L} .ad-chips { display: flex; flex-wrap: wrap; gap: 8px; margin: 8px 0; }
${L} .ad-chip { border: 2px solid #6D597A; background: #E6DDEC; color: var(--ink); border-radius: 999px; padding: 6px 16px; font: inherit; font-weight: 800; cursor: pointer; box-shadow: 0 3px 0 #574766; }
${L} .ad-chip.sel { background: #355070; color: #fff; border-color: #355070; transform: translateY(-2px); }
${L} .ad-chip:disabled { opacity: .35; cursor: default; box-shadow: none; }
${L} .ad-zones { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 10px; }
${L} .ad-zone { border: 3px dashed #B56576; border-radius: 16px; background: #fff; padding: 10px; min-height: 120px; display: grid; gap: 6px; align-content: start; text-align: left; font: inherit; cursor: pointer; }
${L} .ad-zone b { color: #355070; font-size: 16px; }
${L} .ad-zone small { color: var(--muted); font-size: 12.5px; }
${L} .ad-zone .got { display: flex; flex-wrap: wrap; gap: 6px; }
${L} .ad-zone .got span { background: #355070; color: #fff; border-radius: 999px; padding: 2px 10px; font-weight: 800; font-size: 13px; }
${L} .ad-zone.shake { animation: adshake .3s; border-color: #E56B6F; background: #F7D3D4; }
@keyframes adshake { 25% { transform: translateX(-5px); } 75% { transform: translateX(5px); } }
${L} .rule-card { border-left: 8px solid #355070; }
${L} .rule-card.r2 { border-left-color: #6D597A; }
${L} .rule-card.r3 { border-left-color: #B56576; }
${L} .rule-card.r4 { border-left-color: #E56B6F; }
${L} .formula { display: inline-block; background: #355070; color: #fff; padding: 3px 14px; border-radius: 8px; font-weight: 800; margin: 2px 0 6px; }
${L} .r2 .formula { background: #6D597A; }
${L} .r3 .formula { background: #B56576; }
${L} .r4 .formula { background: #E56B6F; color: var(--ink); }
${L} .ex { margin: 4px 0; font-size: 16.5px; }
${L} .ex b { color: #355070; }
${L} b.sn { display: inline-block; min-width: 28px; color: #fff; background: #355070; border-radius: 6px; padding: 0 6px; margin-right: 6px; font-size: 13px; text-align: center; }
${L} .pt-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 14px; }
${L} .cl-lad { display: grid; gap: 8px; margin: 8px 0; }
${L} .cl-rung { border-radius: 12px; padding: 8px 14px; color: #fff; font-weight: 800; display: flex; justify-content: space-between; gap: 10px; }
${L} .cl-rung.l1 { background: #355070; width: 100%; }
${L} .cl-rung.l2 { background: #6D597A; width: 82%; }
${L} .cl-rung.l3 { background: #B56576; width: 64%; }
${L} .cl-rung.l4 { background: #E56B6F; width: 46%; color: var(--ink); }
${L} .rp-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
${L} .rp-card { display: grid; gap: 8px; padding: 12px 14px; }
${L} .rp-cat { display: inline-block; border-radius: 6px; padding: 2px 10px; font-weight: 800; font-size: 13px; color: #fff; justify-self: start; }
${L} .rp-cat.a { background: #355070; }
${L} .rp-cat.b { background: #6D597A; }
${L} .rp-cat.c { background: #B56576; }
${L} .rp-cat.d { background: #E56B6F; color: var(--ink); }
${L} .pf-stage { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 6fr); gap: 22px; align-items: start; }
${L} .pf-photo { position: relative; border-radius: 20px; overflow: hidden; background: #F6DCCB; border: 4px solid #fff; box-shadow: 0 8px 0 #D9BFC6; aspect-ratio: 4 / 3; display: grid; place-items: center; width: 100%; }
${L} .pf-photo img, ${L} .pf-photo svg { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
${L} .pf-q { font-family: var(--title-font); font-weight: 700; font-size: 96px; color: #B56576; }
${L} .pf-info { background: #F6DCCB; border-color: #EAAC8B; display: grid; gap: 6px; }
${L} .pf-info[hidden] { display: none; }
${L} .pf-name { margin: 0; font-size: clamp(22px, 2.4vw, 30px); color: #355070; }
${L} .pf-credit { font-size: 12px; color: var(--muted); margin: 0; }
${L} .pf-src li { margin: 4px 0; }
${L} .fb-card { border: 3px dashed #355070; background: #F6DCCB; text-align: center; display: grid; gap: 10px; justify-items: center; }
@media (max-width: 1000px) { ${L} .pt-grid, ${L} .rp-grid, ${L} .pf-stage, ${L} .ad-zones { grid-template-columns: 1fr; } }
`;
  const st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);
})();

const EXPLAINER_LABEL = 'Student';
const EXPLAINER_ICON = 'student';

const hl = w => `<span class="mk mk-key">${w}</span>`;

const OBJECTIVES = [
  ['music-notes', 'Notice different global trends and express your attitude towards them using sentence adverbs']
];

/* Link for the class feedback form. */
const FEEDBACK_URL = 'https://docs.google.com/forms/d/e/1FAIpQLScuz0ovf_TUslSzZCjXWaKK6EDWyrTCGSREfmb0o3rgUoAasA/viewform';

const faceRow = (names, size = 84, labels = true) => `<div class="face-row pop" style="--size:${size}px">${names.map((n, k) => `<div class="face" style="--k:${k}">${face(n)}${labels ? CAST[n].label : ''}</div>`).join('')}</div>`;
const resetBtn = (id, label = 'Reset answers') => `<div class="row"><button class="btn ghost" data-reset-choices="${id}">${ic('arrow-counter-clockwise')} ${label}</button></div>`;

/* ============================================================
   Cartoon illustrations (inline SVG, class palette)
   ============================================================ */
const INKC = '#271F36';
const SK = ['#F6D0A8', '#E8B88A', '#CFA582', '#A9764F'];
const pers = (x, y, o = {}) => {
  const skin = o.skin || SK[0], shirt = o.shirt || '#355070', hair = o.hair || '#3B2314', f = o.face || 'smile', sc = o.s || 1;
  const mouth = { smile: `<path d="M-8 9 Q0 17 8 9" stroke="${INKC}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`, neutral: `<path d="M-7 11 h14" stroke="${INKC}" stroke-width="2.5" stroke-linecap="round"/>`, wow: `<ellipse cx="0" cy="12" rx="4" ry="5" fill="#7A0020"/>`, talk: `<ellipse cx="0" cy="11" rx="6" ry="4" fill="#7A0020"/>` }[f];
  const phones = o.phones ? `<path d="M-24 -2 Q-24 -30 0 -30 Q24 -30 24 -2" stroke="${INKC}" stroke-width="4" fill="none"/><rect x="-30" y="-6" width="9" height="16" rx="4" fill="#E56B6F"/><rect x="21" y="-6" width="9" height="16" rx="4" fill="#E56B6F"/>` : '';
  return `<g transform="translate(${x} ${y}) scale(${sc})"><path d="M-26 66 Q-26 30 0 30 Q26 30 26 66Z" fill="${shirt}"/><rect x="-5" y="22" width="10" height="10" fill="${skin}"/><circle r="22" fill="${skin}"/><path d="M-23 -4 Q-22 -26 0 -26 Q22 -26 23 -4 Q10 -16 -23 -4Z" fill="${hair}"/><circle cx="-8" cy="0" r="3" fill="${INKC}"/><circle cx="8" cy="0" r="3" fill="${INKC}"/>${mouth}${phones}</g>`;
};
const bub = (x, y, w, h, lines, col = '#fff', ink = INKC) => `<g><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="${col}" stroke="#355070" stroke-width="2.5"/>${lines.map((t, i) => `<text x="${x + w / 2}" y="${y + 22 + i * 18}" text-anchor="middle" font-family="Nunito, Arial, sans-serif" font-weight="800" font-size="14" fill="${ink}">${t}</text>`).join('')}</g>`;

const toonSays = (l, r) => `<svg class="toon toon-wide" viewBox="0 0 520 172" role="img" aria-label="Cartoon of two people giving opinions"><rect width="520" height="172" rx="18" fill="#F6DCCB"/>
  ${pers(100, 94, { face: 'talk', shirt: '#B56576', s: 1.05, hair: '#6B3B1E' })}${pers(420, 94, { face: 'wow', shirt: '#6D597A', skin: SK[2], hair: '#271F36', s: 1.05, phones: true })}
  ${bub(14, 8, 250, 14 + l.length * 20, l)}${bub(272, 8, 236, 14 + r.length * 20, r, '#D8E2EE')}</svg>`;

/* Three cartoon "photos" for trend cards. viewBox 300 x 200. */
const cartGlobe = () => `<svg class="tr-pic" viewBox="0 0 300 200" role="img" aria-label="Cartoon of a globe with music notes"><rect width="300" height="200" fill="#F6DCCB"/>
  <circle cx="150" cy="104" r="62" fill="#D8E2EE" stroke="#355070" stroke-width="4"/><path d="M100 80 q18 -20 40 -6 q16 16 0 36 q-30 12 -40 -30z M160 100 q30 -14 42 14 q-6 30 -32 32 q-20 -26 -10 -46z" fill="#6D9F7A"/>
  <ellipse cx="150" cy="104" rx="28" ry="62" fill="none" stroke="#355070" stroke-width="2" opacity=".5"/>
  <g fill="#B56576" font-family="Nunito, Arial" font-weight="900"><text x="38" y="62" font-size="34">♪</text><text x="236" y="52" font-size="40">♫</text><text x="224" y="170" font-size="30">♪</text></g>
  <path d="M96 40 Q150 -4 204 40" stroke="#271F36" stroke-width="7" fill="none"/><rect x="86" y="34" width="16" height="30" rx="7" fill="#E56B6F"/><rect x="198" y="34" width="16" height="30" rx="7" fill="#E56B6F"/></svg>`;
const cartTV = () => `<svg class="tr-pic" viewBox="0 0 300 200" role="img" aria-label="Cartoon of a TV with subtitles"><rect width="300" height="200" fill="#F6DCCB"/>
  <rect x="40" y="26" width="220" height="128" rx="14" fill="#271F36"/><rect x="50" y="36" width="200" height="108" rx="8" fill="#355070"/>
  <circle cx="110" cy="84" r="20" fill="#E8B88A"/><path d="M80 130 Q110 96 140 130Z" fill="#B56576"/><circle cx="196" cy="86" r="20" fill="#CFA582"/><path d="M166 130 Q196 98 226 130Z" fill="#6D597A"/>
  <rect x="70" y="120" width="160" height="18" rx="4" fill="#271F36" opacity=".85"/><text x="150" y="133" text-anchor="middle" font-family="Nunito, Arial" font-weight="800" font-size="12" fill="#fff">“Do you understand?”</text>
  <rect x="120" y="156" width="60" height="10" rx="4" fill="#6D597A"/><rect x="100" y="166" width="100" height="8" rx="4" fill="#574766"/></svg>`;
const cartHero = () => `<svg class="tr-pic" viewBox="0 0 300 200" role="img" aria-label="Cartoon of a movie clapperboard and popcorn"><rect width="300" height="200" fill="#F6DCCB"/>
  <rect x="50" y="76" width="130" height="90" rx="6" fill="#271F36"/><path d="M50 58 L180 38 L186 62 L56 82Z" fill="#fff" stroke="#271F36" stroke-width="3"/><path d="M70 55 l22 -3 -6 22 -22 3z M112 49 l22 -3 -6 22 -22 3z M154 43 l22 -3 -6 22 -22 3z" fill="#271F36"/>
  <text x="115" y="130" text-anchor="middle" font-family="Fredoka, Arial" font-weight="700" font-size="22" fill="#fff">SEQUEL 7</text>
  <path d="M206 84 h56 l-8 84 h-40z" fill="#E56B6F" stroke="#B04C50" stroke-width="3"/><path d="M214 84 l6 84 M230 84 v84 M246 84 l-6 84" stroke="#fff" stroke-width="5" opacity=".8"/>
  <g fill="#FFF3D0" stroke="#EAAC8B" stroke-width="2"><circle cx="216" cy="76" r="11"/><circle cx="236" cy="70" r="12"/><circle cx="254" cy="78" r="10"/><circle cx="226" cy="62" r="9"/></g></svg>`;

/* ============================================================
   Content data
   ============================================================ */
/* Slide 2: pop culture trends. pic = photo file or a cartoon function. */
const TRENDS = [
  { id: 'streaming', pic: 'phones', t: 'Streaming', dir: 'up', s: 'Most people now listen to music on streaming platforms.', q: 'Do you still buy music?' },
  { id: 'vinyl', pic: 'vinyl', t: 'Vinyl is back', dir: 'up', s: 'Vinyl records are making a comeback.', q: 'Why do people want physical music again?' },
  { id: 'concert', pic: 'concert', t: 'Live concerts', dir: 'up', s: 'Big concerts and festivals attract huge crowds all over the world.', q: 'Is a live show worth the price?' },
  { id: 'cinema', pic: 'cinema', t: 'Cinema', dir: 'down', s: 'Cinema attendance has struggled to recover since the pandemic.', q: 'When did you last go to the cinema?' },
  { id: 'global', pic: cartGlobe, t: 'Global pop', dir: 'up', s: 'Pop music from Korea and Latin America is popular worldwide.', q: 'Do you listen to songs in other languages?' },
  { id: 'subs', pic: cartTV, t: 'Series with subtitles', dir: 'up', s: 'Series and films in other languages are finding global audiences.', q: 'Do you watch series with subtitles?' },
  { id: 'anime', pic: 'anime', t: 'Anime', dir: 'up', s: 'Anime is winning new fans around the world.', q: 'Why is anime so popular?' },
  { id: 'sequels', pic: cartHero, t: 'Sequels and remakes', dir: 'up', s: 'Studios release more and more sequels and remakes.', q: 'Do we need more sequels?' }
];
const trendPic = (t, cls = 'tr-pic') => typeof t.pic === 'function' ? t.pic() : `<img class="${cls}" src="assets/img/${t.pic}.jpg" alt="${t.t}">`;
const trendBadge = t => t.dir === 'up' ? `<span class="trend up">${ic('trend-up')} rising</span>` : `<span class="trend down">${ic('trend-down')} falling</span>`;
const trendMasonry = () => `<div class="tr-masonry">${TRENDS.map((t, i) => `<figure class="tr-card" style="--k:${i}">${trendPic(t)}<div class="tr-body"><h4>${t.t} ${trendBadge(t)}</h4><p>${t.s}</p><p><b>${t.q}</b></p></div></figure>`).join('')}</div>`;

/* Slide 3: sort the adverbs. */
const AD_TYPES = [
  ['manner', 'how?', ['slowly', 'loudly']],
  ['place', 'where?', ['abroad', 'everywhere']],
  ['time', 'when?', ['recently', 'soon']],
  ['frequency', 'how often?', ['often', 'rarely']],
  ['degree', 'how much?', ['extremely', 'quite']]
];

/* Slide 6: react to the trend. c = category. */
const REACT = [
  { c: 'a', cn: 'Attitude', t: 'Streaming has made music cheaper and easier to find.', m: 'Fortunately, streaming has made music cheaper and easier to find.' },
  { c: 'a', cn: 'Attitude', t: 'Vinyl sales keep rising.', m: 'Surprisingly, vinyl sales keep rising.' },
  { c: 'b', cn: 'Certainty', t: 'Cinema attendance is falling.', m: 'Clearly / Undoubtedly, cinema attendance is falling.' },
  { c: 'c', cn: 'Possibility', t: 'Live concerts will get even more expensive.', m: 'Live concerts will probably get even more expensive.' },
  { c: 'c', cn: 'Possibility', t: 'Anime will become even more popular.', m: 'Perhaps anime will become even more popular. · Anime will possibly become even more popular.' },
  { c: 'd', cn: 'Honesty', t: 'Superhero films are repetitive.', m: 'Frankly / Honestly, superhero films are repetitive.' },
  { c: 'b', cn: 'Certainty', t: 'Subtitled series are changing what we watch.', m: 'Obviously, subtitled series are changing what we watch.' },
  { c: 'd', cn: 'Honesty', t: 'I prefer reading the book to watching the film.', m: 'Personally / Honestly, I prefer reading the book to watching the film.' }
];

/* Slide 7: topics for the talk show. */
const TOPICS = [
  { id: 'streaming', pic: 'phones', t: 'Streaming', prompts: ['Is streaming better for listeners or for artists?', 'Will physical music (CDs, vinyl) disappear?', 'Playlists or full albums?'], credit: 'Jacek Halicki · CC BY-SA 4.0' },
  { id: 'vinyl', pic: 'vinyl', t: 'The vinyl comeback', prompts: ['Why do people buy records again?', 'Is it a real trend or a fashion?', 'Will it last?'], credit: 'Silar · CC BY-SA 4.0' },
  { id: 'concert', pic: 'concert', t: 'Live concerts and festivals', prompts: ['Are tickets too expensive?', 'Is a live show better than a recording?', 'Will festivals keep growing?'], credit: 'PinkBeachPlanet · CC BY-SA 4.0' },
  { id: 'cinema', pic: 'cinema', t: 'The future of cinema', prompts: ['Will cinemas survive streaming?', 'What would bring you back to the cinema?', 'Big screen or sofa?'], credit: 'JIP · CC BY-SA 4.0' },
  { id: 'global', pic: cartGlobe, t: 'Global pop', prompts: ['Why do songs in other languages become hits?', 'Does it matter if you understand the lyrics?', 'Which country will lead the next trend?'], credit: 'Cartoon' },
  { id: 'subs', pic: cartTV, t: 'Series and films with subtitles', prompts: ['Why are subtitled series so popular now?', 'Subtitles or dubbing?', 'Will English stop dominating screens?'], credit: 'Cartoon' },
  { id: 'anime', pic: 'anime', t: 'Anime around the world', prompts: ['Why is anime growing so fast?', 'Is it just for young people?', 'Will it change Hollywood?'], credit: 'Marek Ślusarczyk (Tupungato) · CC BY 3.0' },
  { id: 'sequels', pic: cartHero, t: 'Sequels, remakes and superhero films', prompts: ['Are there too many sequels?', 'Why do studios love remakes?', 'Will audiences get tired of them?'], credit: 'Cartoon' }
];
const TRACK = ['an attitude adverb', 'a certainty adverb', 'a possibility adverb', 'an honesty / directness adverb', 'a prediction', 'my own opinion'];

const VOTES = [['😟', 'Not yet'], ['🙂', 'Almost'], ['🤩', 'I’ve got it!']];

const SLIDES = [
  /* ---------------- 1 ---------------- */
  {
    section: 'warm', start: 0, dur: 2, title: 'Welcome to SMART ONLINE',
    body: () => `
      <div class="so-hero">
        <img class="so-hero-logo" src="../shared/img/smart-online-logo.png" alt="SMART ONLINE">
        <h1>Welcome to SMART ONLINE!</h1>
        <div class="so-class"><span>Advanced · Week 3.2</span><span class="topic">Global issues</span></div>
        <div style="margin-top:18px">${faceRow(['laura', 'omar', 'sofia', 'luis', 'amira', 'alex'], 78, false)}</div>
      </div>
      <h3 style="margin:6px 0 0">${ic('target')} Today’s objective</h3>
      <div class="grid-1">
        ${OBJECTIVES.map(([icon, t], i) => `<div class="card center objective-one"><div class="icon-badge" style="margin:0 auto 14px">${ic(icon)}</div><p>${t}</p></div>`).join('')}
      </div>`,
    mount: root => {
      $$('[data-roster]', root).forEach(inp => {
        inp.value = App.roster[+inp.dataset.roster] || '';
        inp.addEventListener('input', () => { App.roster[+inp.dataset.roster] = inp.value.trim(); App.saveRoster(); });
      });
    },
    notes: `
      <p class="when">0:00–0:02 · 2 min · a shorter class (40 minutes)</p>
      <ul>
        <li>Welcome students to SMART ONLINE. Type the names in the roster, open the wheel (<kbd>R</kbd>) and click “Class list” to load them.</li>
        <li>Spin the wheel: one student reads the objective.</li>
        <li>Link with week 3.1: “Last class we reported news about global issues. Today the global trends come from music and movies, and you will say what you think of them.” Hook: “What is one music or movie trend you have noticed this year?” Take two quick answers. Don’t explain any grammar.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Natural answers: “Everybody is watching series with subtitles.” Cameras on, “Hello!” in the chat.</li></ul>
      <h4>Materials</h4>
      <ul><li>None. Students only need the video call and the chat.</li></ul>`
  },

  /* ---------------- 2 ---------------- */
  {
    section: 'warm', start: 2, dur: 4, title: 'Global trends in pop culture',
    body: () => `
      <h1>Trends in <em>music and movies</em></h1>
      <p class="lead big"><b>Look at the pictures and notice each global trend.</b> Is it rising or falling? Is it the same in your country? Give your opinion.</p>
      ${trendMasonry()}
      <p class="pf-credit" style="text-align:center">Photos: Wikimedia Commons, free licences (credits in the teacher notes). Illustrations: cartoons.</p>
      ${picker('trends', { label: 'Who answers?' })}`,
    notes: `
      <p class="when">0:02–0:06 · 4 min · warm-up: notice global trends in music and movies (no grammar explanation)</p>
      <ul>
        <li>Spin the wheel: the student chooses a card, says what the trend is, whether it is rising or falling and answers the question under the card.</li>
        <li>Ask: “Is it the same in your country? How do you feel about it?” Let them express opinions freely: this is the need that the sentence adverbs will fill.</li>
        <li>Note any adverbs you hear (<i>honestly, sadly, probably…</i>); they come back on slide 4. Don’t correct yet.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>streaming · vinyl comeback · live concerts · cinema attendance falling · global pop · subtitled series · anime · sequels and remakes. The facts are general trends; accept personal opinions.</li></ul>
      <h4>Photo credits (Wikimedia Commons)</h4>
      <ul><li>Streaming (earbuds): Jacek Halicki, CC BY-SA 4.0 · Vinyl: Silar, CC BY-SA 4.0 · Concert: PinkBeachPlanet, CC BY-SA 4.0 · Cinema: JIP, CC BY-SA 4.0 · Anime (manga shop in Kyoto): Marek Ślusarczyk (Tupungato), CC BY 3.0. The other three pictures are cartoons.</li></ul>`
  },

  /* ---------------- 3 ---------------- */
  {
    section: 'pres', start: 6, dur: 4, title: 'Remember: what are adverbs?',
    body: () => `
      <h1>What are <em>adverbs?</em></h1>
      <p class="lead big"><b>Look at the highlighted words.</b> What do they tell us? What are they describing: a verb, an adjective, another adverb or the whole sentence?</p>
      <div class="card">
        <p class="ex">Fans queue ${hl('patiently')} outside the cinema. <span class="small muted">(describes the verb <i>queue</i>)</span></p>
        <p class="ex">The new album is ${hl('incredibly')} good. <span class="small muted">(describes the adjective <i>good</i>)</span></p>
        <p class="ex">Tickets sell ${hl('really')} quickly. <span class="small muted">(describes the adverb <i>quickly</i>)</span></p>
        <p class="ex">${hl('Sadly')}, the festival was cancelled. <span class="small muted">(describes the whole sentence)</span></p>
      </div>
      <h3>Sort the adverbs: click a word, then click its type</h3>
      <div class="row"><span class="scoreboard">Sorted <b id="ad-score">0/10</b></span><button class="btn ghost" id="ad-reset">${ic('arrow-counter-clockwise')} Reset</button></div>
      <div class="ad-chips" id="ad-chips"></div>
      <div class="ad-zones" id="ad-zones"></div>
      ${reveal('Show what we remembered', `<div class="card tint discovery"><h4>${ic('lightbulb')} What we remembered: adverbs</h4>
        <p><b>An adverb</b> describes <b>a verb, an adjective, another adverb or a whole sentence</b>. It gives extra information.</p>
        <div class="table-wrap"><table>
          <tr><th>Type</th><th>Answers</th><th>Examples</th></tr>
          <tr><td><b>Manner</b></td><td>How?</td><td><i>slowly, loudly, patiently, well, carefully</i></td></tr>
          <tr><td><b>Place</b></td><td>Where?</td><td><i>abroad, everywhere, here, nearby, outside</i></td></tr>
          <tr><td><b>Time</b></td><td>When?</td><td><i>recently, soon, yesterday, already, nowadays</i></td></tr>
          <tr><td><b>Frequency</b></td><td>How often?</td><td><i>often, rarely, always, never, occasionally</i></td></tr>
          <tr><td><b>Degree</b></td><td>How much?</td><td><i>extremely, quite, really, very, almost</i></td></tr>
          <tr><td><b>Sentence adverbs</b></td><td>What does the speaker think or feel?</td><td><i>sadly, probably, frankly, obviously, perhaps</i></td></tr>
        </table></div>
        <p class="note">Most adverbs of manner end in <b>-ly</b>, but not all (<i>fast, hard, well</i>), and not all <b>-ly</b> words are adverbs (<i>friendly, lovely</i>). <b>Sentence adverbs</b> are the type we study today: they don’t describe the verb, they show <b>the speaker’s attitude</b> to the whole sentence.</p>
      </div>`)}`,
    mount: root => {
      const chipsEl = $('#ad-chips', root), zonesEl = $('#ad-zones', root), score = $('#ad-score', root);
      let sel = null, done = 0;
      const shuffle = a => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(x => x[1]);
      const build = () => {
        sel = null; done = 0; score.textContent = '0/10';
        chipsEl.innerHTML = shuffle(AD_TYPES.flatMap(([t, , w]) => w.map(x => [x, t]))).map(([w, t]) => `<button class="ad-chip" data-t="${t}">${w}</button>`).join('');
        zonesEl.innerHTML = AD_TYPES.map(([t, q]) => `<button class="ad-zone" data-t="${t}"><b>${t}</b><small>${q}</small><span class="got"></span></button>`).join('');
        $$('.ad-chip', chipsEl).forEach(c => c.addEventListener('click', () => {
          if (c.disabled) return;
          $$('.ad-chip', chipsEl).forEach(x => x.classList.remove('sel')); c.classList.add('sel'); sel = c;
        }));
        $$('.ad-zone', zonesEl).forEach(z => z.addEventListener('click', () => {
          if (!sel) return;
          if (sel.dataset.t === z.dataset.t) {
            const sp = document.createElement('span'); sp.textContent = sel.textContent; $('.got', z).appendChild(sp);
            sel.disabled = true; sel.classList.remove('sel'); sel = null; score.textContent = `${++done}/10`;
            if (done === 10) confetti(40);
          } else { z.classList.add('shake'); setTimeout(() => z.classList.remove('shake'), 350); }
        }));
      };
      $('#ad-reset', root).addEventListener('click', build);
      build();
    },
    notes: `
      <p class="when">0:06–0:10 · 4 min · presentation: remember what adverbs are and their types</p>
      <ul>
        <li><b>Notice (1 min):</b> read the four sentences. Ask: “What do the highlighted words describe?” (a verb, an adjective, an adverb, the whole sentence). Collect ideas before confirming.</li>
        <li><b>Sort (2 min):</b> spin the wheel; the student clicks a word, says its type and clicks the box. A wrong box shakes. Ask for one example sentence from the trends on slide 2.</li>
        <li><b>Remember (1 min):</b> click <b>Show what we remembered</b>: the table of types. Mention that the last type, <b>sentence adverbs</b>, is today’s topic.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>manner: slowly, loudly · place: abroad, everywhere · time: recently, soon · frequency: often, rarely · degree: extremely, quite. Students may say <i>quite</i> and <i>extremely</i> are adjectives: they modify adjectives and adverbs, so they are adverbs of degree.</li></ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 4 ---------------- */
  {
    section: 'pres', start: 10, dur: 5, title: 'Discover: sentence adverbs',
    body: () => `
      <h1>Sentence <em>adverbs</em></h1>
      ${toonSays(['Honestly, the film', 'was too long!'], ['Frankly, I prefer', 'the soundtrack.'])}
      <p class="lead big"><b>Read each sentence and notice the highlighted adverb.</b> What does it tell us about the speaker? Match each sentence with what the speaker shows.</p>
      ${match('sa-m', [
        ['<span class="mk mk-key">Sadly</span>, many cinemas have closed.', 'The speaker feels sorry about it.'],
        ['<span class="mk mk-key">Surprisingly</span>, vinyl sales are rising.', 'The speaker did not expect it.'],
        ['<span class="mk mk-key">Undoubtedly</span>, streaming has changed the music industry.', 'The speaker has no doubt at all.'],
        ['Cinema attendance has <span class="mk mk-key">clearly</span> fallen.', 'The speaker thinks it is obvious.'],
        ['Streaming will <span class="mk mk-key">probably</span> keep growing.', 'The speaker thinks it is likely.'],
        ['<span class="mk mk-key">Perhaps</span> vinyl will never disappear.', 'The speaker is only considering a possibility.'],
        ['<span class="mk mk-key">Frankly</span>, the soundtrack was disappointing.', 'The speaker is being direct and honest.'],
        ['<span class="mk mk-key">Personally</span>, I think live music is better.', 'The speaker is giving their own view.']
      ], { left: 'Sentence', right: 'What the speaker shows' })}
      <div class="card"><h4>${ic('lightbulb')} Think and talk</h4><p class="small">Which adverbs show the speaker’s <b>feelings</b>, how <b>sure</b> the speaker is, how <b>possible</b> something is, or how the speaker is <b>talking</b>? Which sentences express feelings, certainty, possibility or honesty? Where do the adverbs appear, and what punctuation do you see? Don’t answer yet: click <b>Show what we discovered</b>.</p></div>
      ${reveal('Show what we discovered', `<div class="card tint discovery"><h4>${ic('lightbulb')} What we discovered: sentence adverbs</h4>
        <div class="pt-grid">
          <div class="card rule-card"><h4>Type A: attitude / opinion</h4><span class="formula">the speaker’s feelings</span><p class="ex"><b>sadly, unfortunately, fortunately, surprisingly, understandably, ironically, strangely, luckily</b></p></div>
          <div class="card rule-card r2"><h4>Type B: certainty</h4><span class="formula">the speaker is sure</span><p class="ex"><b>obviously, clearly, undoubtedly, definitely, certainly, evidently</b></p></div>
          <div class="card rule-card r3"><h4>Type C: possibility and probability</h4><span class="formula">the speaker is less sure</span><p class="ex"><b>probably, possibly, perhaps, maybe, presumably, apparently, supposedly</b></p></div>
          <div class="card rule-card r4"><h4>Type D: honesty and directness</h4><span class="formula">how or why the speaker speaks</span><p class="ex"><b>honestly, frankly, personally, seriously, basically, briefly, to be honest</b></p></div>
        </div>
        <h4 style="margin-top:14px">How sure is the speaker?</h4>
        <div class="cl-lad"><div class="cl-rung l1"><span>definitely · certainly · undoubtedly · obviously · clearly</span><span>100%</span></div><div class="cl-rung l2"><span>probably · presumably</span><span>about 75%</span></div><div class="cl-rung l3"><span>possibly · perhaps · maybe</span><span>about 50%</span></div><div class="cl-rung l4"><span>apparently · supposedly (reported, not checked)</span><span>?</span></div></div>
        <div class="table-wrap"><table>
          <tr><th>Position</th><th>Example</th></tr>
          <tr><td>Start of the sentence + comma</td><td><i><b>Frankly,</b> the soundtrack was disappointing.</i></td></tr>
          <tr><td>Middle (before the main verb, after <i>be</i>)</td><td><i>Streaming will <b>probably</b> keep growing. · It is <b>clearly</b> a trend.</i></td></tr>
          <tr><td>End of the sentence + comma</td><td><i>Vinyl is more expensive, <b>unfortunately</b>.</i></td></tr>
        </table></div>
        <p class="note">A sentence adverb comments on <b>the whole sentence</b>. Compare: <i>She answered <b>honestly</b></i> (manner: how she answered) and <i><b>Honestly</b>, she answered well</i> (the speaker is being frank). <b>Perhaps</b> and <b>maybe</b> usually go at the start; <b>probably</b> and <b>definitely</b> go before the main verb (after <i>be</i> and after the first auxiliary).</p>
      </div>`)}
      <h3>Now check: which type is it?</h3>
      ${choices('sa', [
        { t: '<b class="sn">1.</b> <b>Sadly,</b> many cinemas have closed.', a: 'A', fb: 'Attitude: the speaker feels sad about it.' },
        { t: '<b class="sn">2.</b> <b>Undoubtedly,</b> streaming has changed the music industry.', a: 'B', fb: 'Certainty: the speaker is completely sure.' },
        { t: '<b class="sn">3.</b> <b>Perhaps</b> vinyl will never disappear.', a: 'C', fb: 'Possibility: the speaker is not sure.' },
        { t: '<b class="sn">4.</b> <b>Frankly,</b> I find most remakes boring.', a: 'D', fb: 'Honesty and directness: the speaker is being frank.' },
        { t: '<b class="sn">5.</b> Streaming will <b>probably</b> keep growing.', a: 'C', fb: 'Probability: likely, but not certain.' },
        { t: '<b class="sn">6.</b> <b>Surprisingly,</b> live music is more popular than ever.', a: 'A', fb: 'Attitude: it surprises the speaker.' }
      ], ['Type A', 'Type B', 'Type C', 'Type D'])}
      ${resetBtn('sa', 'Reset')}`,
    notes: `
      <p class="when">0:10–0:15 · 5 min · presentation (inductive): sentence adverbs</p>
      <ul>
        <li><b>Notice (2 min):</b> look at the cartoon: “<i>Honestly</i>, the film was too long!”. Spin the wheel: each student matches one sentence with what the speaker shows (the stopwatch times the group). Ask: which adverbs show feelings? Which show how sure the speaker is? Collect ideas <b>without</b> confirming.</li>
        <li><b>Discover (2 min):</b> click <b>Show what we discovered</b>: the four types (A attitude, B certainty, C possibility and probability, D honesty and directness), the certainty ladder and the three positions. Contrast <i>She answered honestly</i> and <i>Honestly, she answered well</i>.</li>
        <li><b>Check (1 min):</b> spin the wheel; the student reads the sentence and says the group before clicking.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Matches: 1 feelings (sorry) · 2 surprise · 3 no doubt · 4 obvious · 5 likely · 6 possibility · 7 direct and honest · 8 own view. Types: A attitude / opinion · B certainty · C possibility and probability · D honesty and directness. Check answers: A, B, C, D, C, A. Typical errors: no comma after a sentence adverb at the start, “Frankly speaking, honestly” overuse, <i>maybe</i> before the verb (“It maybe will…”), confusing <i>hopefully</i> and <i>I hope</i>.</li></ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 5 ---------------- */
  {
    section: 'prac', start: 15, dur: 5, title: 'Controlled practice: choose the adverb',
    body: () => `
      <h1>Choose the <em>right adverb</em></h1>
      <p class="lead big"><b>Complete the sentences. Click the adverb that fits the meaning.</b></p>
      ${gapfill('sg', [
        { t: '___, many small record shops have closed down.', opts: ['Sadly', 'Slowly', 'Daily'], a: 'Sadly' },
        { t: 'Vinyl will ___ keep growing, but nobody is sure.', opts: ['possibly', 'definitely', 'honestly'], a: 'possibly' },
        { t: '___, I think the sequel was a waste of money.', opts: ['Frankly', 'Quickly', 'Recently'], a: 'Frankly' },
        { t: '___, the little film won five awards. Nobody expected that.', opts: ['Surprisingly', 'Probably', 'Carefully'], a: 'Surprisingly' },
        { t: 'Streaming is ___ here to stay. It is obvious.', opts: ['clearly', 'perhaps', 'sadly'], a: 'clearly' },
        { t: '___ you will love the new album, but I am not sure.', opts: ['Perhaps', 'Obviously', 'Frankly'], a: 'Perhaps' },
        { t: 'The festival has ___ sold out. The tickets are gone.', opts: ['definitely', 'possibly', 'honestly'], a: 'definitely' },
        { t: '___, how many superhero sequels do we really need?', opts: ['Seriously', 'Slowly', 'Fortunately'], a: 'Seriously' },
        { t: 'The director is ___ working on a sequel, according to some fans.', opts: ['apparently', 'undoubtedly', 'frankly'], a: 'apparently' },
        { t: '___, I would rather see a live show than watch a stream.', opts: ['Personally', 'Probably', 'Surprisingly'], a: 'Personally' }
      ], { buttons: true })}`,
    notes: `
      <p class="when">0:15–0:20 · 5 min · controlled practice: choose the sentence adverb by meaning</p>
      <ul>
        <li><b>Think (45 s):</b> everyone reads silently and decides. No answers yet.</li>
        <li><b>Student turns:</b> spin the wheel; the student says the whole sentence and explains the choice (“<i>Sadly</i>, because the speaker feels sad about it”). Click the option.</li>
        <li>For each answer ask: “Is it attitude, certainty, possibility or honesty? How sure is the speaker?”</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Sadly · possibly · Frankly · Surprisingly · clearly · Perhaps · definitely · Seriously · apparently · Personally. Common errors: “Probably vinyl will…” (needs before the verb), no comma after the opening adverb, “It maybe is”.</li></ul>
      <h4>Materials</h4>
      <ul><li>None: the answer buttons are visible when sharing the screen.</li></ul>`
  },

  /* ---------------- 6 ---------------- */
  {
    section: 'prac', start: 20, dur: 5, title: 'Semi-controlled practice: react to the trend',
    body: () => `
      <h1>React to the <em>trend</em></h1>
      <p class="lead big"><b>Spin for a student.</b> Read the trend and react using a sentence adverb from the category shown. Then click <b>Model</b> to compare.</p>
      ${picker('react', { label: 'Who answers?' })}
      <div class="rp-grid">${REACT.map((r, i) => `
        <div class="card rp-card" style="--k:${i}">
          <span class="rp-cat ${r.c}">${r.cn}</span>
          <p><b>${r.t}</b></p>
          ${reveal('Model', `<p class="model">${r.m}</p>`, 'btn ghost')}
        </div>`).join('')}</div>`,
    notes: `
      <p class="when">0:20–0:25 · 5 min · semi-controlled practice: add the speaker’s attitude to a trend (speaking)</p>
      <ul>
        <li>Spin the wheel: the student reads the trend and the category tag (Attitude, Certainty, Possibility or Honesty), and says a new sentence with a suitable adverb, in any position.</li>
        <li>Click <b>Model</b>. Accept any adverb of the right group and any correct position. Ask the class: “Do you agree? How sure are you?”</li>
        <li>Extension: the student says the same trend with a different adverb to change the speaker’s attitude.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Models are on each card. Typical errors: missing commas, wrong position of <i>probably</i> / <i>definitely</i>, using <i>maybe</i> before the verb.</li></ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 7 ---------------- */
  {
    section: 'prod', start: 25, dur: 11, title: 'Production: the pop culture talk show',
    body: () => `
      <h1>The pop culture <em>talk show</em></h1>
      <p class="lead big"><b>One guest at a time.</b> 1) Show a trend and read the questions. 2) Prepare your opinion. 3) Speak: describe the trend and express your attitude with sentence adverbs. 4) The class votes: <b>will it last?</b></p>
      <div class="pf-stage">
        <div class="pf-left">
          <div class="pf-photo" id="pf-photo"><span class="pf-q">?</span></div>
          <div class="row" style="justify-content:center;margin-top:14px">
            <button class="btn" id="pf-show">${ic('microphone-stage')} Show a trend</button>
            <button class="btn line" id="pf-names">${ic('users-three')} Wheel of names</button>
          </div>
          <p class="small muted" style="text-align:center;margin-top:6px" id="pf-left">0/${TOPICS.length} trends shown</p>
          <div class="card pf-info" id="pf-info" hidden></div>
        </div>
        <div class="pf-right" style="display:grid;gap:14px">
          <div class="card"><h4>${ic('chat-circle-dots')} Useful language</h4><p class="small">
            <b>Attitude:</b> sadly · fortunately · surprisingly · understandably · ironically<br>
            <b>Certainty:</b> obviously · clearly · undoubtedly · definitely<br>
            <b>Possibility:</b> probably · possibly · perhaps · maybe · apparently<br>
            <b>Honesty:</b> honestly · frankly · personally · seriously · basically</p></div>
          ${timerDemo(60, '1 · Prepare your opinion (1 min)', 'Make notes: one adverb of each type: attitude, certainty, possibility, honesty')}
          ${timerDemo(90, '2 · Speak (1 min 30 s)', 'Describe the trend and say what you think. Use at least three sentence adverbs')}
        </div>
      </div>
      <div class="card"><h4>${ic('star')} Class challenge: tick what you hear <span class="small muted">(the class listens)</span></h4>${tracker('pf', TRACK)}</div>
      <div class="card"><h4>${ic('push-pin')} Best sentences</h4>${chips('pfwall', 'e.g. Frankly, I think vinyl will probably stay popular.')}</div>
      <div class="card"><h4>${ic('number-circle-three')} Will this trend last? Vote!</h4>${poll('pflast', ['Definitely', 'Probably', 'Possibly', 'Probably not'])}
        <p class="small"><b>Say it:</b> I think it will definitely last because… · It will probably… · Perhaps it will… · Frankly, I doubt it…</p></div>`,
    mount: root => {
      const photo = $('#pf-photo', root), info = $('#pf-info', root), btnShow = $('#pf-show', root), left = $('#pf-left', root);
      let deck = [], shown = 0;
      const shuffle = a => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(x => x[1]);
      const reset = () => { deck = shuffle(TOPICS.map((_, i) => i)); shown = 0; photo.innerHTML = '<span class="pf-q">?</span>'; info.hidden = true; left.textContent = `0/${TOPICS.length} trends shown`; };
      btnShow.addEventListener('click', () => {
        if (!deck.length) reset();
        const s = TOPICS[deck.pop()]; shown++;
        photo.innerHTML = typeof s.pic === 'function' ? s.pic() : `<img src="assets/img/${s.pic}.jpg" alt="${s.t}">`;
        info.hidden = false;
        info.innerHTML = `<h3 class="pf-name">${s.t}</h3><ul class="pf-src">${s.prompts.map(x => `<li>${x}</li>`).join('')}</ul><p class="pf-credit">${s.credit === 'Cartoon' ? 'Illustration: cartoon' : 'Photo: ' + s.credit + ' · Wikimedia Commons'}</p>`;
        left.textContent = `${shown}/${TOPICS.length} trends shown`;
        confetti(15);
      });
      $('#pf-names', root).addEventListener('click', () => { if (typeof Wheel !== 'undefined') Wheel.open(); });
      reset();
    },
    notes: `
      <p class="when">0:25–0:36 · 11 min · production: the pop culture talk show (individual talks, class vote)</p>
      <ul>
        <li><b>Model (1 min):</b> click <b>Show a trend</b> yourself, start the 1-minute timer and think aloud: “Vinyl is back. <i>Surprisingly</i>, young people buy it. <i>Honestly</i>, I love it. It will <i>probably</i> last, <i>but perhaps</i> it is just a fashion.”</li>
        <li><b>Turns (9 min):</b> click <b>Wheel of names</b> to choose the guest, then <b>Show a trend</b>. <b>Step 1:</b> start the <b>1-minute preparation timer</b>; everyone notes an adverb for each type. <b>Step 2:</b> start the <b>90-second speaking timer</b>: the guest describes the trend and says what they think using at least three sentence adverbs (attitude + certainty or possibility + honesty). The class ticks the adverb types they hear. <b>Step 3:</b> the class votes (+ buttons): will this trend last? One student explains their vote with a certainty adverb. Aim for 3 guests.</li>
        <li><b>Feedback (1 min):</b> correct only the key points (commas, position of <i>probably</i> / <i>definitely</i>, <i>perhaps</i> at the start). Add the best sentences to the wall.</li>
        <li><b>Short on time:</b> everyone prepares at the same time and two guests speak; the rest write one sentence with a sentence adverb in the chat (waterfall <kbd>W</kbd>).</li>
        <li><b>Photo credits (Wikimedia Commons):</b> Jacek Halicki (CC BY-SA 4.0) · Silar (CC BY-SA 4.0) · PinkBeachPlanet (CC BY-SA 4.0) · JIP (CC BY-SA 4.0) · Marek Ślusarczyk (Tupungato) (CC BY 3.0). The other three pictures are cartoons.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>“Cinemas are struggling. Sadly, attendance has clearly fallen since the pandemic. Frankly, I prefer watching films at home, but I think cinemas will probably survive, because a big screen is a different experience. Perhaps they will become more like events.”</li></ul>
      <h4>Materials</h4>
      <ul><li>The photos are in assets/img (phones, vinyl, concert, cinema, anime). You can swap them for other topics.</li></ul>`
  },

  /* ---------------- 8 ---------------- */
  {
    section: 'prod', start: 36, dur: 4, title: 'Exit ticket, homework & class feedback',
    body: () => `
      <h1>Exit ticket, <em>homework & feedback</em></h1>
      <div class="grid-2">
        <div class="card" style="display:grid;gap:14px">
          <h4>${ic('target')} Today’s objective: can you do it? Vote!</h4>
          ${OBJECTIVES.map(([icon, t], i) => `<div class="obj-vote" data-objvote="${i}">
            <p><span class="icon-badge">${ic(icon)}</span><span>${t}</span></p>
            <div class="obj-vote-btns">${VOTES.map(([e, label], k) => `<button data-v="${k}" title="Add a vote"><span>${e}</span><small>${label}</small><b>0</b><i class="obj-vote-bar"></i></button>`).join('')}</div>
          </div>`).join('')}
          <div class="row"><button class="btn ghost" data-act="votes-reset">${ic('arrow-counter-clockwise')} Reset votes</button><span class="small muted">Click a face to add one vote.</span></div>
        </div>
        <div class="card" style="display:grid;gap:12px;align-content:start">
          <h4>${ic('house-line')} Homework</h4>
          <ul class="check-list">
            <li><label><input type="checkbox" data-hw="a"><span><b>Practice online:</b> <a href="https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference/adverbials" target="_blank" rel="noopener">British Council: Adverbials</a>. Review the types of adverbs and where they go in a sentence.</span></label></li>
            <li><label><input type="checkbox" data-hw="b"><span><b>Listen and write:</b> <a href="https://www.bbc.co.uk/learningenglish/english/features/6-minute-english" target="_blank" rel="noopener">BBC Learning English: 6 Minute English</a>. Choose an episode about music, films or series, and write 6 sentences with your opinion using sentence adverbs (at least one of each type).</span></label></li>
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
        <div style="margin-bottom:16px">${faceRow(['laura', 'omar', 'sofia', 'luis', 'amira', 'alex', 'mia', 'leo', 'ana', 'kenji'], 72, false)}</div>
        <p style="font-size:clamp(22px,2.6vw,30px);font-weight:800;color:var(--ink);margin-bottom:10px">Thank you for participating in this class!</p>
        <h4 style="justify-content:center;font-size:clamp(24px,3vw,36px);font-weight:900">Honestly, you were great! See you at SMART ONLINE! 🎬🎶</h4>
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
      $('[data-act=download]', root).addEventListener('click', () => downloadText('Advanced-Week-3-2-Homework.txt', HOMEWORK_TEXT));
    },
    notes: `
      <p class="when">0:36–0:40 · 4 min</p>
      <ul>
        <li><b>Vote:</b> one student reads the objective. Students send 😟, 🙂 or 🤩 in the chat (or show 1, 2 or 3 fingers). Click the face once for each vote; the bars show the class result. If many say “Not yet”, give one more example.</li>
        <li>Share 2–3 errors you noted on slides 5–7 (commas after the opening adverb, position of <i>probably</i> / <i>definitely</i>, <i>maybe</i> before the verb) and let the class correct them.</li>
        <li><b>Class feedback:</b> share the feedback link (the button opens the form) and give students one minute to answer.</li>
        <li>Show the two websites; send the downloaded sheet with the links after class.</li>
      </ul>
      <h4>Materials</h4>
      <ul><li>Homework sheet (download button), the websites and the class feedback link.</li></ul>`
  }
];

const HOMEWORK_TEXT = `SMART ONLINE · ADVANCED · WEEK 3.2 · GLOBAL ISSUES: POP CULTURE · HOMEWORK

PRACTICE ONLINE (free)
   1) British Council - Adverbials
      https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference/adverbials
      Review the types of adverbs and where they go in a sentence.
   2) BBC Learning English - 6 Minute English
      https://www.bbc.co.uk/learningenglish/english/features/6-minute-english
      Choose an episode about music, films or series. Write 6 sentences with your opinion using sentence adverbs (at least one of each type).

Useful patterns
   Types of adverbs: manner (how), place (where), time (when), frequency (how often), degree (how much), sentence adverbs.
   Sentence adverbs comment on the whole sentence:
      attitude / opinion       sadly, unfortunately, fortunately, surprisingly, understandably, ironically
      certainty                obviously, clearly, undoubtedly, definitely, certainly
      possibility / probability probably, possibly, perhaps, maybe, presumably, apparently
      honesty / directness     honestly, frankly, personally, seriously, basically
   Position: Frankly, the soundtrack was disappointing.  /  Streaming will probably keep growing.  /  Vinyl is expensive, unfortunately.
   Compare: She answered honestly (manner)  vs.  Honestly, she answered well (the speaker is frank).
`;
