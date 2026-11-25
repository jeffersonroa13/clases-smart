'use strict';

/* ============================================================
   Audio: one short fictional news bulletin (synthetic voices;
   drop audio/NB.mp3 next to index.html to use a recording)
   ============================================================ */
const CLIPS = {
  NB: {
    title: 'The world tonight: the water crisis', level: 'C1', length: '65 s', rate: .95,
    lines: [
      { s: 'Clara', v: 'f3', t: 'Good evening. Our top story tonight is the global water crisis. [[key|It is estimated that]] more than two billion people still lack safe drinking water.' },
      { s: 'Ben', v: 'm2', t: 'That’s right, Clara. [[key|The UN has warned that]] demand for water could soon outstrip supply, and [[key|experts are said to be]] deeply worried about the next decade.' },
      { s: 'Clara', v: 'f3', t: 'And what are governments doing about it?' },
      { s: 'Ben', v: 'm2', t: 'Several governments [[key|have promised to invest]] in new reservoirs, but critics [[key|accuse them of ignoring]] small farmers. A spokesperson [[key|denied ignoring]] anyone and [[key|insisted on]] the plan being fair.' },
      { s: 'Clara', v: 'f3', t: 'What about the drought in the south?' },
      { s: 'Ben', v: 'm2', t: 'Thousands of families [[key|are believed to have left]] their villages, and the main river [[key|is reported to be]] at its lowest level in fifty years. Officials [[key|expect the rains to return]] in March, but [[key|nobody is thought to be]] confident.' }
    ]
  }
};

const SECTIONS = {
  warm: { name: 'Warm-up', color: '#B56576', icon: 'fire' },
  pres: { name: 'Presentation', color: '#355070', icon: 'magnifying-glass' },
  prac: { name: 'Practice', color: '#6D597A', icon: 'pencil-simple-line' },
  prod: { name: 'Production', color: '#E56B6F', icon: 'chats-teardrop' }
};

// Palette (placeholder, same as Advanced 1.1, 1.2 and week 2): Dusk Blue #355070 · Dusty Lavender #6D597A · Rosewood #B56576 · Light Coral #E56B6F · Light Bronze #EAAC8B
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
  const L = 'body.smart[data-lesson="advanced_week_three_point_one"]';
  const dark = { warm: '#8E3F52', pres: '#2A4059', prac: '#574766', prod: '#B04C50' };
  const css = Object.entries(dark).map(([k, v]) => `${L}[data-section="${k}"] { --accent-dark: ${v}; }`).join('\n') + `
${L}[data-section="prod"] .btn:not(.ghost):not(.line), ${L}[data-section="prod"] .tool:not(.ghost), ${L}[data-section="prod"] .nav-btn.primary,
${L}[data-section="prod"] .kicker-chip, ${L}[data-section="prod"] .notes-body .when, ${L}[data-section="prod"] .prow.top .num,
${L}[data-section="prod"] .steps li.done::before, ${L}[data-section="prod"] .mcard.sel .tagnum, ${L}[data-section="prod"] .progress button.current > span,
${L}[data-section="prod"] .tile-head .tile-n { color: var(--ink); text-shadow: none; }
${L} .scoreboard b { color: var(--ink); }
${L} .toon { display: block; width: 100%; height: auto; }
${L} .toon-wide { max-width: 640px; margin: 4px auto 14px; border-radius: 18px; }
${L} .is-masonry { columns: 4 220px; column-gap: 14px; }
${L} .is-card { break-inside: avoid; margin: 0 0 14px; border-radius: 18px; overflow: hidden; background: #fff; border: 2px solid var(--line-strong); box-shadow: 0 4px 0 var(--line-strong); }
${L} .is-card img { display: block; width: 100%; height: auto; }
${L} .is-card .is-body { padding: 8px 12px 10px; display: grid; gap: 6px; }
${L} .is-card h4 { margin: 0; font-size: 17px; color: #355070; }
${L} .is-card p { margin: 0; font-size: 13.5px; color: var(--muted); }
${L} .is-loc { display: inline-block; background: #E6DDEC; color: #574766; border-radius: 999px; padding: 2px 10px; font-weight: 800; font-size: 12.5px; }
${L} .nw-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }
${L} .nw-card { display: grid; gap: 8px; padding: 12px; }
${L} .nw-card .tag { display: inline-block; background: #355070; color: #fff; border-radius: 6px; padding: 2px 10px; font-weight: 800; font-size: 12.5px; letter-spacing: .06em; justify-self: start; }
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
${L} .pt-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 14px; }
${L} .cl-chips { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; margin: 4px 0 10px; }
${L} .cl-chips span { border-radius: 8px; padding: 5px 12px; font-weight: 800; color: #fff; }
${L} .cl-chips .a { background: #355070; }
${L} .cl-chips .b { background: #B56576; }
${L} .cl-chips .c { background: #6D597A; }
${L} .fact-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; }
${L} .fact-card { display: grid; gap: 8px; align-content: start; padding: 12px 14px; }
${L} .fact-ico { width: 64px; height: 64px; border-radius: 18px; background: #F6DCCB; color: #355070; display: grid; place-items: center; font-size: 34px; }
${L} .fact-card p { margin: 0; font-size: 16px; }
${L} .rp-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
${L} .rp-card { display: grid; gap: 8px; padding: 12px 14px; }
${L} .rp-src { display: inline-flex; gap: 6px; align-items: center; background: #D8E2EE; color: #2A4059; border-radius: 999px; padding: 2px 12px; font-weight: 800; font-size: 13px; justify-self: start; }
${L} .pf-stage { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 6fr); gap: 22px; align-items: start; }
${L} .pf-photo { position: relative; border-radius: 20px; overflow: hidden; background: #F6DCCB; border: 4px solid #fff; box-shadow: 0 8px 0 #D9BFC6; aspect-ratio: 4 / 3; display: grid; place-items: center; width: 100%; }
${L} .pf-photo img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
${L} .pf-q { font-family: var(--title-font); font-weight: 700; font-size: 96px; color: #B56576; }
${L} .pf-info { background: #F6DCCB; border-color: #EAAC8B; display: grid; gap: 6px; }
${L} .pf-info[hidden] { display: none; }
${L} .pf-name { margin: 0; font-size: clamp(22px, 2.4vw, 30px); color: #355070; }
${L} .pf-credit { font-size: 12px; color: var(--muted); margin: 0; }
${L} .pf-hint { background: #E6DDEC; border-radius: 14px; padding: 10px 14px; font-size: 15.5px; }
${L} .pf-src li { margin: 4px 0; }
${L} .fb-card { border: 3px dashed #355070; background: #F6DCCB; text-align: center; display: grid; gap: 10px; justify-items: center; }
@media (max-width: 1000px) { ${L} .nw-grid, ${L} .pt-grid, ${L} .fact-grid, ${L} .rp-grid, ${L} .pf-stage { grid-template-columns: 1fr; } }
`;
  const st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);
})();

const EXPLAINER_LABEL = 'Student';
const EXPLAINER_ICON = 'student';

const hl = w => `<span class="mk mk-key">${w}</span>`;

const OBJECTIVES = [
  ['globe-hemisphere-east', 'Explore issues from different parts of the world'],
  ['chats-circle', 'Debate news stories and share opinions about interesting facts']
];

/* Link for the class feedback form: paste it here (e.g. 'https://forms.gle/...'). */
const FEEDBACK_URL = 'https://docs.google.com/forms/d/e/1FAIpQLScuz0ovf_TUslSzZCjXWaKK6EDWyrTCGSREfmb0o3rgUoAasA/viewform';

const faceRow = (names, size = 84, labels = true) => `<div class="face-row pop" style="--size:${size}px">${names.map((n, k) => `<div class="face" style="--k:${k}">${face(n)}${labels ? CAST[n].label : ''}</div>`).join('')}</div>`;
const resetBtn = (id, label = 'Reset answers') => `<div class="row"><button class="btn ghost" data-reset-choices="${id}">${ic('arrow-counter-clockwise')} ${label}</button></div>`;

/* ============================================================
   Cartoon illustrations (inline SVG)
   ============================================================ */
const INKC = '#271F36';
const SK = ['#F6D0A8', '#E8B88A', '#CFA582', '#A9764F'];
const pers = (x, y, o = {}) => {
  const skin = o.skin || SK[0], shirt = o.shirt || '#355070', hair = o.hair || '#3B2314', f = o.face || 'smile', sc = o.s || 1;
  const mouth = { smile: `<path d="M-8 9 Q0 17 8 9" stroke="${INKC}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`, neutral: `<path d="M-7 11 h14" stroke="${INKC}" stroke-width="2.5" stroke-linecap="round"/>`, wow: `<ellipse cx="0" cy="12" rx="4" ry="5" fill="#7A0020"/>`, talk: `<ellipse cx="0" cy="11" rx="6" ry="4" fill="#7A0020"/>` }[f];
  const extra = o.glasses ? `<circle cx="-8" cy="0" r="7" fill="none" stroke="${INKC}" stroke-width="2"/><circle cx="8" cy="0" r="7" fill="none" stroke="${INKC}" stroke-width="2"/><path d="M-1 0 h2" stroke="${INKC}" stroke-width="2"/>` : '';
  const hairBack = o.long ? `<rect x="-26" y="-10" width="52" height="46" rx="20" fill="${hair}"/>` : '';
  return `<g transform="translate(${x} ${y}) scale(${sc})">${hairBack}<path d="M-26 66 Q-26 30 0 30 Q26 30 26 66Z" fill="${shirt}"/><rect x="-5" y="22" width="10" height="10" fill="${skin}"/><circle r="22" fill="${skin}"/><path d="M-23 -4 Q-22 -26 0 -26 Q22 -26 23 -4 Q10 -16 -23 -4Z" fill="${hair}"/><circle cx="-8" cy="0" r="3" fill="${INKC}"/><circle cx="8" cy="0" r="3" fill="${INKC}"/>${extra}${mouth}</g>`;
};
const bub = (x, y, w, h, lines, col = '#fff', ink = INKC) => `<g><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="${col}" stroke="#355070" stroke-width="2.5"/>${lines.map((t, i) => `<text x="${x + w / 2}" y="${y + 22 + i * 18}" text-anchor="middle" font-family="Nunito, Arial, sans-serif" font-weight="800" font-size="14" fill="${ink}">${t}</text>`).join('')}</g>`;

const globeSvg = (cx, cy, r) => `<g><circle cx="${cx}" cy="${cy}" r="${r}" fill="#D8E2EE" stroke="#355070" stroke-width="3"/>
  <path d="M${cx - r * .55} ${cy - r * .5} q${r * .25} -${r * .25} ${r * .5} -${r * .05} q${r * .2} ${r * .25} ${r * .1} ${r * .5} q-${r * .3} ${r * .2} -${r * .55} ${r * .1}z" fill="#6D9F7A"/>
  <path d="M${cx + r * .1} ${cy + r * .05} q${r * .35} -${r * .15} ${r * .45} ${r * .15} q-${r * .05} ${r * .35} -${r * .3} ${r * .5} q-${r * .25} -${r * .25} -${r * .15} -${r * .65}z" fill="#6D9F7A"/>
  <ellipse cx="${cx}" cy="${cy}" rx="${r * .45}" ry="${r}" fill="none" stroke="#355070" stroke-width="1.6" opacity=".5"/><path d="M${cx - r} ${cy} h${2 * r}" stroke="#355070" stroke-width="1.6" opacity=".5"/></g>`;

const toonNews = () => `<svg class="toon toon-wide" viewBox="0 0 520 190" role="img" aria-label="Cartoon of a news studio with a globe"><rect width="520" height="190" rx="18" fill="#D8E2EE"/>
  <rect x="300" y="14" width="200" height="110" rx="10" fill="#271F36"/><rect x="306" y="20" width="188" height="98" rx="6" fill="#355070"/>
  ${globeSvg(400, 66, 36)}
  <rect x="306" y="96" width="188" height="22" fill="#E56B6F"/><text x="400" y="112" text-anchor="middle" font-family="Nunito, Arial" font-weight="900" font-size="14" fill="#fff" letter-spacing="2">BREAKING NEWS</text>
  ${pers(130, 62, { face: 'talk', shirt: '#6D597A', hair: '#271F36', s: 1.1, skin: SK[1] })}
  <rect x="20" y="132" width="320" height="50" rx="8" fill="#6D597A"/><rect x="20" y="128" width="320" height="10" rx="5" fill="#574766"/>
  <g transform="translate(205 118)"><rect x="-3" y="0" width="6" height="18" fill="#271F36"/><circle cy="-4" r="8" fill="#271F36"/></g></svg>`;

const toonSays = (l, r) => `<svg class="toon toon-wide" viewBox="0 0 520 172" role="img" aria-label="Cartoon of two people reporting news"><rect width="520" height="172" rx="18" fill="#F6DCCB"/>
  ${pers(100, 94, { face: 'talk', shirt: '#B56576', s: 1.05, hair: '#6B3B1E', glasses: true })}${pers(420, 94, { face: 'wow', shirt: '#6D597A', skin: SK[2], hair: '#271F36', s: 1.05 })}
  ${bub(14, 8, 250, 14 + l.length * 20, l)}${bub(272, 8, 236, 14 + r.length * 20, r, '#D8E2EE')}</svg>`;

const toonSpeaker = (o, lines) => `<svg class="toon" viewBox="0 0 360 120" role="img" aria-label="Cartoon of a person speaking"><rect width="360" height="120" rx="14" fill="#F6DCCB"/>
  ${pers(56, 40, { ...o, face: 'talk', s: .85 })}${bub(104, 12, 242, 14 + lines.length * 20, lines)}</svg>`;

/* ============================================================
   Content data
   ============================================================ */
/* Slide 2: global issues (photos: Wikimedia Commons, free licences). */
const ISSUES = [
  { k: 'plastic', t: 'Plastic pollution', q: 'Is plastic a problem where you live?', loc: 'Bali, Indonesia' },
  { k: 'drought', t: 'Drought', q: 'How would a long drought change daily life?', loc: 'León, Spain' },
  { k: 'flood', t: 'Floods', q: 'Are floods becoming more frequent?', loc: 'New Orleans, USA' },
  { k: 'deforest', t: 'Deforestation', q: 'Who should protect the world’s forests?', loc: 'The Amazon, Brazil' },
  { k: 'wind', t: 'Renewable energy', q: 'Would you live near a wind farm?', loc: 'The Netherlands' },
  { k: 'glacier', t: 'Melting glaciers', q: 'What happens when glaciers disappear?', loc: 'Everest region, Nepal' },
  { k: 'water', t: 'Access to clean water', q: 'Can you imagine walking an hour for water?', loc: 'Mozambique' }
];
const issueMasonry = () => `<div class="is-masonry">${ISSUES.map((c, i) => `<figure class="is-card" style="--k:${i}"><img src="assets/img/${c.k}.jpg" alt="${c.t}"><div class="is-body"><h4>${c.t}</h4><p>${c.q}</p>${reveal('Where?', `<span class="is-loc">${ic('map-pin')} ${c.loc}</span>`, 'btn ghost')}</div></figure>`).join('')}</div>`;

/* Slide 3: what did they say? */
const SAYS = [
  { tag: 'NEPAL', o: { shirt: '#355070', glasses: true, skin: SK[0] }, q: ['“The glaciers are melting', 'faster than ever!”'], r: 'Scientists claim that the glaciers are melting faster than ever.' },
  { tag: 'MOZAMBIQUE', o: { shirt: '#B56576', skin: SK[3], hair: '#271F36' }, q: ['“We will build new wells', 'in every village.”'], r: 'The minister promised to build new wells in every village.' },
  { tag: 'BRAZIL', o: { shirt: '#6D597A', skin: SK[1], hair: '#B35A1F' }, q: ['“We did not dump any', 'waste in the river.”'], r: 'A company spokesperson denied dumping waste in the river.' },
  { tag: 'SPAIN', o: { shirt: '#E56B6F', skin: SK[2], hair: '#271F36' }, q: ['“The river might flood', 'your homes tonight!”'], r: 'Officials warned residents that the river might flood their homes that night.' }
];

/* Slide 8: facts to report. a = active model, p = passive model. */
const FACTS = [
  { icon: 'drop', src: 'a UN report', t: 'More than two billion people lack safe drinking water.', a: 'A UN report claims that more than two billion people lack safe drinking water.', p: 'More than two billion people are estimated to lack safe drinking water.' },
  { icon: 'snowflake', src: 'scientists', t: 'Glaciers are melting faster than expected.', a: 'Scientists warn that glaciers are melting faster than expected.', p: 'Glaciers are reported to be melting faster than expected.' },
  { icon: 'buildings', src: 'the government', t: 'New reservoirs will be built next year.', a: 'The government has promised to build new reservoirs next year.', p: 'New reservoirs are expected to be built next year.' },
  { icon: 'factory', src: 'witnesses', t: 'A factory dumped waste in the river last year.', a: 'Witnesses claim that a factory dumped waste in the river last year.', p: 'A factory is said to have dumped waste in the river last year.' },
  { icon: 'waves', src: 'officials', t: 'The flood affected thousands of homes.', a: 'Officials report that the flood affected thousands of homes.', p: 'Thousands of homes are reported to have been affected by the flood.' },
  { icon: 'fish', src: 'experts', t: 'Plastic pollution reaches even the deepest oceans.', a: 'Experts believe that plastic pollution reaches even the deepest oceans.', p: 'Plastic pollution is believed to reach even the deepest oceans.' },
  { icon: 'newspaper', src: 'a newspaper', t: 'The mayor will resign next week.', a: 'A newspaper reports that the mayor will resign next week.', p: 'The mayor is expected to resign next week.' },
  { icon: 'wind', src: 'researchers', t: 'Wind farms are producing more energy every year.', a: 'Researchers say that wind farms are producing more energy every year.', p: 'Wind farms are said to be producing more energy every year.' }
];

/* Slide 9: believe it or not? */
const BIN = [
  { icon: 'lightning', t: 'Iceland produces almost all of its electricity from renewable energy.', truth: 'True: it comes mainly from geothermal energy and hydropower.', m: 'Iceland is known to produce almost all of its electricity from renewable sources.' },
  { icon: 'bowl-food', t: 'About one third of all the food produced in the world is lost or wasted.', truth: 'True, according to the FAO.', m: 'It is estimated that about a third of the world’s food is lost or wasted.' },
  { icon: 'buildings', t: 'More than half of the world’s population lives in cities.', truth: 'True: more than half of people now live in urban areas.', m: 'More than half of the world’s population is said to live in cities.' },
  { icon: 'tree', t: 'Bhutan is considered one of the few carbon-negative countries.', truth: 'True: it is said to absorb more carbon than it produces.', m: 'Bhutan is believed to absorb more carbon than it produces.' },
  { icon: 'snowflake', t: 'Antarctica is the driest continent on Earth.', truth: 'True: it is a cold desert with very little precipitation.', m: 'Antarctica is known to be the driest continent on Earth.' },
  { icon: 'rocket', t: 'The Great Wall of China can be seen from space with the naked eye.', truth: 'A myth! Astronauts say it is extremely difficult to see.', m: 'It is often claimed that the Great Wall can be seen from space, but astronauts deny seeing it.' }
];

/* Slide 10: stories for the newsroom (photos: Wikimedia Commons). */
const STORIES = [
  { k: 'plastic', head: 'Plastic is choking the world’s beaches', loc: 'Bali, Indonesia', credit: 'Russs95 · CC BY-SA 4.0',
    src: ['Volunteers: the beaches fill with plastic every rainy season', 'Scientists: plastic breaks into microplastics that enter the food chain', 'Local authorities: they want to reduce single-use plastic'], debate: 'Should governments ban single-use plastic?' },
  { k: 'drought', head: 'A reservoir dries up as drought hits the region', loc: 'León, Spain (2017)', credit: 'Rodelar · CC BY-SA 4.0',
    src: ['Meteorologists: rainfall has been below average for years', 'Farmers: crops are failing in several regions', 'Officials: water restrictions may be introduced'], debate: 'Should farmers get priority for water?' },
  { k: 'flood', head: 'Heavy rain floods city streets', loc: 'New Orleans, USA', credit: 'Bart Everson · CC BY 2.0',
    src: ['Residents: the streets flooded within hours', 'Engineers: older drainage systems cannot cope with heavy rain', 'The city council: it will invest in flood defences'], debate: 'Should cities pay to protect low-lying areas?' },
  { k: 'deforest', head: 'Forest disappears along new roads', loc: 'The Amazon, Brazil', credit: 'Public domain (satellite image)',
    src: ['Satellite images: the forest is cleared in a fishbone pattern along roads', 'Environmental groups: deforestation threatens biodiversity', 'Local farmers: they need land to make a living'], debate: 'Should rich countries pay poorer countries to protect forests?' },
  { k: 'wind', head: 'Wind farms power millions of homes', loc: 'The Netherlands', credit: 'Denkrahm · CC BY 4.0',
    src: ['Engineers: wind farms can power millions of homes', 'Some residents: the turbines spoil the landscape', 'The government: it wants more renewable energy'], debate: 'Are wind farms the best answer to the energy crisis?' },
  { k: 'glacier', head: 'Melting glaciers threaten mountain villages', loc: 'Everest region, Nepal', credit: 'Nirojsedhai · CC BY-SA 4.0',
    src: ['Scientists: glaciers are melting faster than before', 'Local communities: glacial lakes may flood villages', 'Tour operators: visitors come for the mountain landscape'], debate: 'Should tourism near fragile glaciers be limited?' },
  { k: 'water', head: 'Walking for hours to find water', loc: 'Mozambique', credit: 'Ton Rulkens · CC BY-SA 2.0',
    src: ['The UN: millions of people lack safe drinking water', 'Villagers: women and children walk for hours to collect water', 'Charities: new wells are being built'], debate: 'Who is responsible for providing clean water?' }
];
const TRACK = ['active + that-clause', 'active + to-infinitive', 'active + object + that-clause', 'active + -ing', 'It is said / believed that…', 'X is reported to be…', 'X is thought to have…', 'my own opinion'];

const VOTES = [['😟', 'Not yet'], ['🙂', 'Almost'], ['🤩', 'I’ve got it!']];

const SLIDES = [
  /* ---------------- 1 ---------------- */
  {
    section: 'warm', start: 0, dur: 2, title: 'Welcome to SMART ONLINE',
    body: () => `
      <div class="so-hero">
        <img class="so-hero-logo" src="../shared/img/smart-online-logo.png" alt="SMART ONLINE">
        <h1>Welcome to SMART ONLINE!</h1>
        <div class="so-class"><span>Advanced · Week 3.1</span><span class="topic">Global issues</span></div>
        <div style="margin-top:18px">${faceRow(['laura', 'omar', 'sofia', 'luis', 'amira', 'alex'], 78, false)}</div>
      </div>
      <h3 style="margin:6px 0 0">${ic('target')} Today’s objectives</h3>
      <div class="grid-2">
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
        <li>Spin the wheel: two students read one objective each.</li>
        <li>Hook: “What was the most interesting news story you read or heard this week? Where in the world did it happen?” Take two quick answers. Don’t explain any grammar.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Natural answers about a news story. Cameras on, “Hello!” in the chat.</li></ul>
      <h4>Materials</h4>
      <ul><li>None. Students only need the video call and the chat.</li></ul>`
  },

  /* ---------------- 2 ---------------- */
  {
    section: 'warm', start: 2, dur: 4, title: 'Around the world: which issue is it?',
    body: () => `
      <h1>Issues <em>around the world</em></h1>
      <p class="lead big"><b>Look at the photos and talk about each global issue.</b> What is happening? Have you read or heard about it? Click <b>Where?</b> to find out the place.</p>
      ${issueMasonry()}
      <p class="pf-credit" style="text-align:center">Photos: Wikimedia Commons, free licences (credits in the teacher notes).</p>
      ${picker('issues', { label: 'Who answers?' })}`,
    notes: `
      <p class="when">0:02–0:06 · 4 min · warm-up: global issues (no grammar explanation)</p>
      <ul>
        <li>Spin the wheel: the student chooses a photo, says what the issue is and answers the question underneath.</li>
        <li>Ask: “Is this a problem in your country too?” and click <b>Where?</b> to show the place. Notice how many different parts of the world appear.</li>
        <li>Don’t correct yet. Note any good sentences such as <i>It is said that…</i> or <i>Experts claim…</i>; they appear again on slide 3.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>plastic pollution · drought · floods · deforestation · renewable energy · melting glaciers · access to clean water. Any reasonable opinion is fine.</li></ul>
      <h4>Photo credits (Wikimedia Commons)</h4>
      <ul><li>Plastic: Russs95, CC BY-SA 4.0 · Drought: Rodelar, CC BY-SA 4.0 · Floods: Bart Everson, CC BY 2.0 · Deforestation: public domain (satellite image) · Wind farm: Denkrahm, CC BY 4.0 · Glacier: Nirojsedhai, CC BY-SA 4.0 · Water: Ton Rulkens, CC BY-SA 2.0.</li></ul>`
  },

  /* ---------------- 3 ---------------- */
  {
    section: 'pres', start: 6, dur: 4, title: 'Breaking news: what did they say?',
    body: () => `
      <h1>Breaking <em>news!</em></h1>
      ${toonNews()}
      <p class="lead big"><b>Four people have spoken to the press.</b> Read what each person said and report it to the class. Then click <b>Model</b> to see how a journalist wrote it.</p>
      <div class="nw-grid">${SAYS.map((c, i) => `
        <div class="card nw-card" style="--k:${i}">
          <span class="tag">${c.tag}</span>
          ${toonSpeaker(c.o, c.q)}
          ${reveal('Model', `<p class="model">${c.r}</p>`, 'btn ghost')}
        </div>`).join('')}</div>
      ${picker('says', { label: 'Who answers?' })}`,
    notes: `
      <p class="when">0:06–0:10 · 4 min · presentation lead-in: reporting what people say</p>
      <ul>
        <li>Spin the wheel: the student reads the quote in the speech bubble and reports it (“The scientist said that…”). Accept any reporting verb.</li>
        <li>Click <b>Model</b> and compare: <i>claim that, promise to, deny + -ing, warn someone that</i>. Ask: “Which verbs did the journalist choose? Are they all followed by the same pattern?” Don’t explain yet; slide 4 discovers the patterns.</li>
        <li>Point out the places (Nepal, Mozambique, Brazil, Spain): the issues are global.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Scientists claim that… · The minister promised to build… · A spokesperson denied dumping… · Officials warned residents that… (These are fictional news-style examples.)</li></ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 4 ---------------- */
  {
    section: 'pres', start: 10, dur: 5, title: 'Discover: reporting clauses (active)',
    body: () => `
      <h1>Reporting clauses: <em>active</em></h1>
      ${toonSays(['Experts claim that', 'the problem is growing.'], ['The minister promised', 'to act immediately.'])}
      <p class="lead big"><b>Look at the examples in each group.</b> What comes after the reporting verb? Is there a person (an object) after it?</p>
      <div class="pt-grid">
        <div class="card rule-card"><h4>${ic('users-three')} Group A</h4>
          <p class="ex">Scientists ${hl('claim that')} the glaciers are melting faster.</p>
          <p class="ex">The UN ${hl('has warned that')} millions could lose their homes.</p>
          <p class="ex">Officials ${hl('admitted that')} the data was incomplete.</p></div>
        <div class="card rule-card r2"><h4>${ic('users-three')} Group B</h4>
          <p class="ex">The minister ${hl('promised to build')} new reservoirs.</p>
          <p class="ex">The company ${hl('refused to publish')} the figures.</p>
          <p class="ex">Villagers ${hl('threatened to protest')}.</p></div>
        <div class="card rule-card r3"><h4>${ic('users-three')} Group C</h4>
          <p class="ex">Officials ${hl('warned residents that')} the river might flood.</p>
          <p class="ex">The mayor ${hl('assured farmers that')} help would arrive.</p>
          <p class="ex">A report ${hl('told readers that')} the plan had failed.</p></div>
        <div class="card rule-card r4"><h4>${ic('users-three')} Group D</h4>
          <p class="ex">The company ${hl('denied dumping')} waste in the river.</p>
          <p class="ex">The minister ${hl('insisted on keeping')} the plan secret.</p>
          <p class="ex">Critics ${hl('accused the government of ignoring')} small farmers.</p></div>
      </div>
      <div class="card"><h4>${ic('lightbulb')} Think and talk</h4><p class="small">How is each group built? Which groups use <b>that</b>, <b>to + infinitive</b> or <b>-ing</b>? Which have a person right after the verb? Which need a preposition? Don’t answer yet: click <b>Show what we discovered</b>.</p></div>
      ${reveal('Show what we discovered', `<div class="card tint discovery"><h4>${ic('lightbulb')} What we discovered: active reporting clauses</h4>
        <div class="pt-grid">
          <div class="card rule-card"><h4>Group A: verb + that-clause</h4><span class="formula">reporting verb + (that) + clause</span><p class="ex"><b>say, claim, report, announce, suggest, argue, state, warn, admit, estimate…</b></p></div>
          <div class="card rule-card r2"><h4>Group B: verb + to-infinitive</h4><span class="formula">reporting verb + to + infinitive</span><p class="ex"><b>promise, refuse, threaten, agree, offer, claim…</b></p></div>
          <div class="card rule-card r3"><h4>Group C: verb + object + that-clause</h4><span class="formula">reporting verb + object + that + clause</span><p class="ex"><b>tell, warn, assure, inform, remind, convince…</b></p></div>
          <div class="card rule-card r4"><h4>Group D: verb + -ing (+ preposition)</h4><span class="formula">verb (+ prep.) + -ing</span><p class="ex"><b>deny, admit, suggest, recommend · insist on · accuse someone of</b></p></div>
        </div>
        <p class="note">Each reporting verb has its own pattern, so learn the verb with its pattern. Some verbs have more than one (<i>admit that / admit -ing, claim that / claim to</i>). After a past reporting verb the tense usually moves back: <i>Officials warned that the river <b>might</b> flood.</i></p>
      </div>`)}
      <h3>Now check: which group is it?</h3>
      ${choices('ra', [
        { t: 'The government <b>has promised to invest</b> in clean water.', a: 'B', fb: 'Reporting verb + to-infinitive.' },
        { t: 'Experts <b>warned the public that</b> the water was unsafe.', a: 'C', fb: 'Reporting verb + object + that-clause.' },
        { t: 'The spokesperson <b>denied taking</b> any money.', a: 'D', fb: 'Reporting verb + -ing.' },
        { t: 'Scientists <b>estimate that</b> sea levels will rise.', a: 'A', fb: 'Reporting verb + that-clause.' },
        { t: 'Critics <b>accused the mayor of lying</b>.', a: 'D', fb: 'Verb + object + of + -ing.' }
      ], ['Group A', 'Group B', 'Group C', 'Group D'])}
      ${resetBtn('ra', 'Reset')}`,
    notes: `
      <p class="when">0:10–0:15 · 5 min · presentation (inductive): active reporting clauses</p>
      <ul>
        <li><b>Notice (2 min):</b> students read the four groups aloud, then talk in pairs (breakout) or in the chat: what comes after the reporting verb? Is there an object? Collect their ideas <b>without</b> confirming. Link with slide 3: which group was <i>claim that, promise to, deny dumping, warn residents that</i>?</li>
        <li><b>Discover (2 min):</b> click <b>Show what we discovered</b> and compare with their ideas. Stress that each verb has its own pattern and that some verbs have two.</li>
        <li><b>Check (1 min):</b> spin the wheel; the student reads a sentence and says the group before clicking.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>A: that-clause · B: to-infinitive · C: object + that-clause · D: -ing, with a preposition for <i>insist on</i> and <i>accuse of</i>. Check answers: B, C, D, A, D. Typical errors: “denied to take”, “promised building”, “warned that residents…”, “accused him to lie”.</li></ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 5 ---------------- */
  {
    section: 'pres', start: 15, dur: 5, title: 'Discover: reporting clauses (passive)',
    body: () => `
      <h1>Reporting clauses: <em>passive</em></h1>
      <p class="lead big"><b>Compare each active sentence with the passive sentences next to it.</b> What happens to the subject? What does the passive begin with? What follows the participle?</p>
      <div class="table-wrap"><table>
        <tr><th>Active</th><th>Passive</th></tr>
        <tr><td>People say that the drought is the worst in decades.</td><td>${hl('It is said that')} the drought is the worst in decades.<br>The drought ${hl('is said to be')} the worst in decades.</td></tr>
        <tr><td>Experts believe that the glacier has lost a third of its ice.</td><td>${hl('It is believed that')} the glacier has lost a third of its ice.<br>The glacier ${hl('is believed to have lost')} a third of its ice.</td></tr>
        <tr><td>Reports suggest that thousands of families are leaving.</td><td>Thousands of families ${hl('are reported to be leaving')}.</td></tr>
        <tr><td>Officials expect that the rains will return in March.</td><td>The rains ${hl('are expected to return')} in March.</td></tr>
        <tr><td>Journalists reported that the minister had resigned.</td><td>${hl('It was reported that')} the minister had resigned.<br>The minister ${hl('was reported to have resigned')}.</td></tr>
        <tr><td>Everybody knows that the Amazon is vital for the planet.</td><td>The Amazon ${hl('is known to be')} vital for the planet.</td></tr>
      </table></div>
      <div class="card"><h4>${ic('lightbulb')} Think and talk</h4><p class="small">Who says or believes it in the passive sentences? Why might a journalist choose the passive? Which two patterns can you see (<b>It … that</b> and <b>subject … to</b>)? When do we use <b>to be</b>, <b>to be + -ing</b> and <b>to have + past participle</b>? Don’t answer yet: click <b>Show what we discovered</b>.</p></div>
      ${reveal('Show what we discovered', `<div class="card tint discovery"><h4>${ic('lightbulb')} What we discovered: passive reporting clauses</h4>
        <div class="cl-chips"><span class="a">It</span><span class="b">is said / believed / reported / thought / known / expected / estimated</span><span class="c">that + clause</span></div>
        <div class="cl-chips"><span class="a">Subject</span><span class="b">is said / believed / reported / thought…</span><span class="c">to + infinitive</span></div>
        <div class="table-wrap"><table>
          <tr><th>Infinitive</th><th>Meaning</th><th>Example</th></tr>
          <tr><td>to be / to do</td><td>the same time or the future</td><td><i>The drought <b>is said to be</b> the worst in decades.</i></td></tr>
          <tr><td>to be + -ing</td><td>happening now</td><td><i>Thousands of families <b>are reported to be leaving</b>.</i></td></tr>
          <tr><td>to have + past participle</td><td>an earlier time</td><td><i>The minister <b>was reported to have resigned</b>.</i></td></tr>
        </table></div>
        <p class="note">We use the passive when the source is <b>unknown, unimportant or general</b> (<i>people, experts, reports</i>), and it is typical of <b>news and formal writing</b>. The verbs: say, believe, think, report, know, expect, estimate, consider, understand, claim, allege.</p>
      </div>`)}
      <h3>Now check: which pattern is it?</h3>
      ${choices('rp', [
        { t: '<b>It is estimated that</b> two billion people lack safe water.', a: 'A', fb: 'It + passive + that-clause.' },
        { t: 'The river <b>is reported to be</b> at its lowest level in fifty years.', a: 'B', fb: 'Subject + passive + to-infinitive (same time).' },
        { t: 'The minister <b>is thought to have left</b> the country.', a: 'C', fb: 'Subject + passive + to have + past participle (earlier).' },
        { t: '<b>It was said that</b> the plan was too expensive.', a: 'A', fb: 'It + passive + that-clause (past).' },
        { t: 'Plastic <b>is believed to have reached</b> the deepest ocean.', a: 'C', fb: 'to have + past participle: it happened before now.' }
      ], ['It … that', 'Subject + to be', 'Subject + to have + p.p.'])}
      ${resetBtn('rp', 'Reset')}`,
    notes: `
      <p class="when">0:15–0:20 · 5 min · presentation (inductive): passive reporting clauses</p>
      <ul>
        <li><b>Notice (2 min):</b> students read the table aloud and compare each active sentence with the passive ones. Ask the guiding questions and collect ideas in the chat <b>without</b> confirming: what does the passive begin with? which infinitive forms appear?</li>
        <li><b>Discover (2 min):</b> click <b>Show what we discovered</b> and read the two patterns and the table of infinitives. Stress when to use the passive (unknown or general source, news style).</li>
        <li><b>Check (1 min):</b> spin the wheel; the student says which pattern each sentence uses before clicking.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Students notice: <i>It is said that…</i> and <i>X is said to…</i>; the subject of the that-clause moves to the front; <i>to have + p.p.</i> for an earlier action. Check answers: A, B, C, A, C. Typical errors: “It is said that the drought to be…”, “is believed to lost”, “is reported to leaving”.</li></ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 6 ---------------- */
  {
    section: 'pres', start: 20, dur: 4, title: 'Listen: the world tonight',
    body: () => `
      <h1>The world <em>tonight</em></h1>
      <p class="lead big"><b>Clara and Ben present a (fictional) news bulletin.</b> Listen and answer: what is the main story? What is said, reported or believed?</p>
      ${player('NB')}
      ${mcq({ id: 'nb1', n: 1, q: 'What is the main story?', options: { A: 'The global water crisis.', B: 'A new wind farm.', C: 'A plastic ban.' }, answer: 'A', key: 'Our top story tonight is the global water crisis.', why: { A: 'Correct: “the global water crisis”.', B: 'Wind farms are not mentioned.', C: 'There is no plastic ban in the bulletin.' } })}
      ${mcq({ id: 'nb2', n: 2, q: 'What has the UN warned?', options: { A: 'That demand for water could soon outstrip supply.', B: 'That the rains will return in March.', C: 'That small farmers are ignoring the plan.' }, answer: 'A', key: 'The UN has warned that demand for water could soon outstrip supply.', why: { A: 'Correct: reporting verb + that-clause.', B: 'Officials expect the rains in March.', C: 'Critics accuse the governments of ignoring small farmers.' } })}
      ${mcq({ id: 'nb3', n: 3, q: 'What is reported about the main river?', options: { A: 'It is at its lowest level in fifty years.', B: 'It is flooding villages.', C: 'It was cleaned last year.' }, answer: 'A', key: 'The main river is reported to be at its lowest level in fifty years.', why: { A: 'Correct: “is reported to be at its lowest level”.', B: 'There is a drought, not a flood.', C: 'The river is not cleaned in the bulletin.' } })}
      ${reveal('Show the script', `<div class="card tint"><p>${CLIPS.NB.lines.map(l => `<b>${l.s}:</b> ${l.t.replace(MARK_RE, '<span class="mk mk-key">$2</span>')}`).join('<br>')}</p></div>`, 'btn ghost')}`,
    notes: `
      <p class="when">0:20–0:24 · 4 min · listening: active and passive reporting clauses in a news bulletin</p>
      <ul>
        <li><b>First listening:</b> gist. Ask: “What is the main story? Where do the problems seem to be?”</li>
        <li><b>Second listening:</b> students answer in the chat (A / B / C); click <b>Check answer</b> for each.</li>
        <li>Show the script and ask students to find the reporting clauses and classify them as active or passive: <i>It is estimated that · The UN has warned that · experts are said to be · have promised to invest · accuse them of ignoring · denied ignoring · insisted on · are believed to have left · is reported to be · expect the rains to return · nobody is thought to be</i>.</li>
        <li>The clip is short (about 65 seconds) and fictional. If the voices don’t play, read the script aloud. It is the model for the newsroom task in the production.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>1-A, 2-A, 3-A. Active: has warned that, have promised to invest, accuse them of ignoring, denied ignoring, insisted on, expect the rains to return. Passive: is estimated that, are said to be, are believed to have left, is reported to be, is thought to be.</li></ul>
      <h4>Materials</h4>
      <ul><li>Audio plays in the browser (synthetic voices). Use headphones or share the computer sound in the video call.</li></ul>`
  },

  /* ---------------- 7 ---------------- */
  {
    section: 'prac', start: 24, dur: 4, title: 'Controlled practice: choose the right form',
    body: () => `
      <h1>Report it <em>correctly</em></h1>
      <p class="lead big"><b>Complete the news sentences. Click the right option for each gap.</b></p>
      ${gapfill('rg', [
        { t: 'Scientists claim ___ the glaciers are melting faster.', opts: ['that', 'to', 'of'], a: 'that' },
        { t: 'The minister promised ___ new wells in every village.', opts: ['to build', 'building', 'that build'], a: 'to build' },
        { t: 'The company denied ___ waste into the river.', opts: ['dumping', 'to dump', 'dump'], a: 'dumping' },
        { t: 'Officials warned residents ___ the river might flood.', opts: ['that', 'of', 'to'], a: 'that' },
        { t: 'Critics accused the government ___ ignoring small farmers.', opts: ['of', 'for', 'about'], a: 'of' },
        { t: 'It is estimated ___ two billion people lack safe water.', opts: ['that', 'to', 'of'], a: 'that' },
        { t: 'The river is reported ___ at its lowest level in fifty years.', opts: ['to be', 'that be', 'being'], a: 'to be' },
        { t: 'The minister is thought ___ the country last night.', opts: ['to have left', 'to leave', 'leaving'], a: 'to have left' },
        { t: 'Thousands of families are believed ___ their villages right now.', opts: ['to be leaving', 'to leaving', 'being leave'], a: 'to be leaving' },
        { t: 'The Amazon ___ to be vital for the planet.', opts: ['is known', 'knows', 'is knowing'], a: 'is known' }
      ], { buttons: true })}`,
    notes: `
      <p class="when">0:24–0:28 · 4 min · controlled practice: active and passive reporting clauses</p>
      <ul>
        <li><b>Think (45 s):</b> everyone reads silently and decides. No answers yet.</li>
        <li><b>Student turns:</b> spin the wheel; the student says the whole sentence and explains the choice (“<i>to build</i>, because promise + to-infinitive”). Click the option.</li>
        <li>For each answer ask: “Active or passive? Which pattern?”</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>that · to build · dumping · that · of · that · to be · to have left · to be leaving · is known. Common errors: “denied to dump”, “promised building”, “accused of”→“accused for”, “is thought to leave” for an earlier action.</li></ul>
      <h4>Materials</h4>
      <ul><li>None: the answer buttons are visible when sharing the screen.</li></ul>`
  },

  /* ---------------- 8 ---------------- */
  {
    section: 'prac', start: 28, dur: 4, title: 'Semi-controlled practice: report the facts',
    body: () => `
      <h1>Report the <em>facts</em></h1>
      <p class="lead big"><b>Spin for a student, choose a fact and report it to the class.</b> Use an <b>active</b> reporting clause, then a <b>passive</b> one. Click <b>Active</b> or <b>Passive</b> to compare with a model.</p>
      ${picker('facts', { label: 'Who answers?' })}
      <div class="rp-grid">${FACTS.map((f, i) => `
        <div class="card rp-card" style="--k:${i}">
          <span class="rp-src">${ic(f.icon)} Source: ${f.src}</span>
          <p><b>${f.t}</b></p>
          <div class="row">${reveal('Active', `<p class="model">${f.a}</p>`, 'btn ghost')}${reveal('Passive', `<p class="model">${f.p}</p>`, 'btn ghost')}</div>
        </div>`).join('')}</div>`,
    notes: `
      <p class="when">0:28–0:32 · 4 min · semi-controlled practice: report facts from different sources (speaking)</p>
      <ul>
        <li>Spin the wheel: the student chooses a fact card, reads the source and the statement, and reports it with an <b>active</b> clause (<i>Experts believe that…</i>) and then a <b>passive</b> clause (<i>It is believed that… / X is believed to…</i>).</li>
        <li>Click <b>Active</b> or <b>Passive</b> to show a model. Accept other correct reporting verbs.</li>
        <li>Ask the class: “Do you agree? Is this fact surprising?” This prepares the debate.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Models are on each card. Typical errors: “is said that”, “is reported leaving”, “denied to…”, forgetting <i>to have + p.p.</i> for an earlier event.</li></ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 9 ---------------- */
  {
    section: 'prac', start: 32, dur: 4, title: 'Freer practice: believe it or not?',
    body: () => `
      <h1>Believe it <em>or not?</em></h1>
      <p class="lead big"><b>Vote for each fact</b> (click + on your answer). Give your opinion: is it surprising? Then click <b>The truth</b> and report it with an active or a passive clause.</p>
      <div class="fact-grid">${BIN.map((b, i) => `
        <div class="card fact-card" style="--k:${i}">
          <div class="fact-ico">${ic(b.icon)}</div>
          <p><b>${i + 1}.</b> ${b.t}</p>
          ${poll('bn' + i, ['I believe it', 'Hard to believe'])}
          ${reveal('The truth', `<p class="small"><b>${b.truth}</b></p><p class="model">${b.m}</p>`, 'btn ghost')}
        </div>`).join('')}</div>
      ${picker('bin', { label: 'Who answers?' })}`,
    notes: `
      <p class="when">0:32–0:36 · 4 min · freer practice: share opinions about interesting facts</p>
      <ul>
        <li>For each fact the class votes (+ button). Spin the wheel: one student explains their opinion (“I find it hard to believe because…”).</li>
        <li>Click <b>The truth</b>. The student reports the fact: “It is estimated that…”, “Iceland is known to…”, “It is often claimed that… but experts deny…”. The Great Wall is a popular myth.</li>
        <li>Ask: “Which fact surprised you most? Why do news stories sometimes spread facts that are not true?”</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Five facts are true and one (Great Wall seen from space) is a myth. Models are on each card.</li></ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 10 ---------------- */
  {
    section: 'prod', start: 36, dur: 11, title: 'Production: newsroom report and debate',
    body: () => `
      <h1>Newsroom: <em>report and debate</em></h1>
      ${toonNews()}
      <p class="lead big"><b>One journalist at a time.</b> 1) Show a story and read the sources. 2) Prepare your report. 3) Report the news with active and passive reporting clauses. 4) The class debates and shares opinions.</p>
      <div class="pf-stage">
        <div class="pf-left">
          <div class="pf-photo" id="pf-photo"><span class="pf-q">?</span></div>
          <div class="row" style="justify-content:center;margin-top:14px">
            <button class="btn" id="pf-show">${ic('newspaper')} Show a story</button>
            <button class="btn line" id="pf-names">${ic('users-three')} Wheel of names</button>
          </div>
          <p class="small muted" style="text-align:center;margin-top:6px" id="pf-left">0/${STORIES.length} stories shown</p>
          <div class="card pf-info" id="pf-info" hidden></div>
        </div>
        <div class="pf-right" style="display:grid;gap:14px">
          ${timerDemo(60, '1 · Prepare your report (1 min)', 'Make notes: which source says what? Choose active and passive reporting clauses')}
          ${timerDemo(90, '2 · Report the news (1 min 30 s)', 'Use at least one active and one passive reporting clause')}
          <div class="card"><h4>${ic('number-circle-three')} Debate: what do you think?</h4><p id="pf-debate" class="small muted">Show a story to see the debate question.</p>${poll('pfdeb', ['I agree', 'I disagree'])}
            <p class="small"><b>Opinion starters:</b> In my opinion… · I’m convinced that… · It could be argued that… · I see your point, but… · What worries me is…</p></div>
        </div>
      </div>
      <div class="grid-2" style="align-items:start">
        <div class="card"><h4>${ic('chat-circle-dots')} Useful language</h4><p class="small">
          <b>Active:</b> Scientists claim that… · The minister promised to… · Officials warned residents that… · The company denied -ing…<br>
          <b>Passive:</b> It is estimated that… · X is said / believed / reported to be… · X is thought to have…<br>
          <b>Debate:</b> I agree because… · On the other hand… · That might be true, but…</p></div>
        <div class="card"><h4>${ic('star')} Class challenge: tick what you hear <span class="small muted">(the class listens)</span></h4>${tracker('pf', TRACK)}</div>
      </div>
      <div class="card"><h4>${ic('push-pin')} Best sentences</h4>${chips('pfwall', 'e.g. The river is reported to be at its lowest level in fifty years.')}</div>`,
    mount: root => {
      const photo = $('#pf-photo', root), info = $('#pf-info', root), btnShow = $('#pf-show', root), left = $('#pf-left', root), deb = $('#pf-debate', root);
      let deck = [], shown = 0;
      const shuffle = a => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(x => x[1]);
      const reset = () => { deck = shuffle(STORIES.map((_, i) => i)); shown = 0; photo.innerHTML = '<span class="pf-q">?</span>'; info.hidden = true; left.textContent = `0/${STORIES.length} stories shown`; deb.textContent = 'Show a story to see the debate question.'; };
      btnShow.addEventListener('click', () => {
        if (!deck.length) reset();
        const s = STORIES[deck.pop()]; shown++;
        photo.innerHTML = `<img src="assets/img/${s.k}.jpg" alt="${s.head}">`;
        info.hidden = false;
        info.innerHTML = `<h3 class="pf-name">${s.head}</h3><p><b>${ic('map-pin')} ${s.loc}</b></p><ul class="pf-src">${s.src.map(x => `<li>${x}</li>`).join('')}</ul><p class="pf-credit">Photo: ${s.credit} · Wikimedia Commons. Sources adapted for speaking practice.</p>`;
        deb.innerHTML = `<b>${s.debate}</b>`;
        left.textContent = `${shown}/${STORIES.length} stories shown`;
        confetti(15);
      });
      $('#pf-names', root).addEventListener('click', () => { if (typeof Wheel !== 'undefined') Wheel.open(); });
      reset();
    },
    notes: `
      <p class="when">0:36–0:47 · 11 min · production: newsroom report and debate (individual reports, class debate)</p>
      <ul>
        <li><b>Model (1 min):</b> click <b>Show a story</b> yourself, start the 1-minute timer and think aloud: “The Amazon is losing forest. Satellite images show… Environmental groups claim that… Farmers are said to need…”. Then report it in 30 seconds.</li>
        <li><b>Turns (9 min):</b> click <b>Wheel of names</b> to choose the journalist, then <b>Show a story</b>. <b>Step 1:</b> start the <b>1-minute preparation timer</b>; everyone reads the three sources and makes notes. <b>Step 2:</b> start the <b>90-second report timer</b>: the journalist reports the news with at least one active and one passive reporting clause (the sources are only notes: the student must report them, not read them). The class ticks the structures they hear. <b>Step 3:</b> read the debate question; the class votes (+ buttons) and two students give and defend their opinion. Aim for 3 stories.</li>
        <li><b>Feedback (1 min):</b> correct only the key structures (pattern after the reporting verb, <i>to have + p.p.</i> for earlier events, <i>It is said that</i>). Add the best sentences to the wall.</li>
        <li><b>Short on time:</b> everyone prepares at the same time and two journalists report; the rest write one passive sentence in the chat (waterfall <kbd>W</kbd>).</li>
        <li><b>Photo credits (Wikimedia Commons):</b> Russs95 (CC BY-SA 4.0) · Rodelar (CC BY-SA 4.0) · Bart Everson (CC BY 2.0) · public domain satellite image · Denkrahm (CC BY 4.0) · Nirojsedhai (CC BY-SA 4.0) · Ton Rulkens (CC BY-SA 2.0). The source statements are adapted and general: they are speaking prompts, not quotations.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>“Satellite images show that the forest is being cleared along new roads. Environmental groups claim that deforestation threatens biodiversity, and farmers are said to need land to make a living. In my opinion, rich countries should help protect the forest.”</li></ul>
      <h4>Materials</h4>
      <ul><li>The photos are in assets/img (plastic, drought, flood, deforest, wind, glacier, water). You can swap them for other stories.</li></ul>`
  },

  /* ---------------- 11 ---------------- */
  {
    section: 'prod', start: 47, dur: 3, title: 'Exit ticket, homework & class feedback',
    body: () => `
      <h1>Exit ticket, <em>homework & feedback</em></h1>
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
            <li><label><input type="checkbox" data-hw="a"><span><b>Practice online:</b> <a href="https://learnenglish.britishcouncil.org/free-resources/grammar/c1/patterns-reporting-verbs" target="_blank" rel="noopener">British Council: Patterns with reporting verbs</a>. Do the exercises, then read the explanation.</span></label></li>
            <li><label><input type="checkbox" data-hw="b"><span><b>Practice online:</b> <a href="https://learnenglish.britishcouncil.org/free-resources/grammar/c1/advanced-passives-review" target="_blank" rel="noopener">British Council: Advanced passives review</a> (impersonal passives: <i>It is said that…</i>).</span></label></li>
            <li><label><input type="checkbox" data-hw="c"><span><b>Listen and read:</b> <a href="https://www.bbc.co.uk/learningenglish/english/features/6-minute-english" target="_blank" rel="noopener">BBC Learning English: 6 Minute English</a>. Choose an episode about a global issue and write 5 sentences with active and passive reporting clauses.</span></label></li>
          </ul>
          <button class="btn" data-act="download">${ic('download-simple')} Download homework sheet</button>
        </div>
      </div>
      <div class="card fb-card" style="padding:26px 24px">
        <h4 style="justify-content:center;font-size:clamp(20px,2.4vw,28px)">${ic('chat-teardrop-text')} Class feedback</h4>
        <p style="margin:0;font-size:17px">Your opinion helps us improve. It takes one minute!</p>
        ${FEEDBACK_URL ? `<a class="btn" href="${FEEDBACK_URL}" target="_blank" rel="noopener">${ic('arrow-square-out')} Give your feedback</a>` : `<span class="small muted">The feedback link will be added here.</span>`}
      </div>
      <div class="card tint" style="text-align:center;padding:36px 32px">
        <div style="margin-bottom:16px">${faceRow(['laura', 'omar', 'sofia', 'luis', 'amira', 'alex', 'mia', 'leo', 'ana', 'kenji'], 72, false)}</div>
        <p style="font-size:clamp(22px,2.6vw,30px);font-weight:800;color:var(--ink);margin-bottom:10px">Thank you for participating in this class!</p>
        <h4 style="justify-content:center;font-size:clamp(24px,3vw,36px);font-weight:900">It is believed that you will keep reading the news! See you at SMART ONLINE! 🌍</h4>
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
      $('[data-act=download]', root).addEventListener('click', () => downloadText('Advanced-Week-3-1-Homework.txt', HOMEWORK_TEXT));
    },
    notes: `
      <p class="when">0:47–0:50 · 3 min</p>
      <ul>
        <li><b>Vote:</b> spin the wheel; two students read one objective each. Students send 😟, 🙂 or 🤩 in the chat (or show 1, 2 or 3 fingers). Click the face once for each vote; the bars show the class result. If many say “Not yet”, give one more example.</li>
        <li>Share 2–3 errors you noted on slides 7–10 (pattern after the reporting verb, <i>to have + p.p.</i>, <i>It is said that</i>) and let the class correct them.</li>
        <li><b>Class feedback:</b> share the feedback link (add it to <code>FEEDBACK_URL</code> at the top of assets/slides.js) and give students one minute to answer.</li>
        <li>Show the websites; send the downloaded sheet with the links after class.</li>
      </ul>
      <h4>Materials</h4>
      <ul><li>Homework sheet (download button), the websites and the class feedback link.</li></ul>`
  }
];

const HOMEWORK_TEXT = `SMART ONLINE · ADVANCED · WEEK 3.1 · GLOBAL ISSUES · HOMEWORK

PRACTICE ONLINE (free)
   1) British Council - Patterns with reporting verbs
      https://learnenglish.britishcouncil.org/free-resources/grammar/c1/patterns-reporting-verbs
      Do the exercises, then read the explanation.
   2) British Council - Advanced passives review (impersonal passives: It is said that...)
      https://learnenglish.britishcouncil.org/free-resources/grammar/c1/advanced-passives-review
   3) BBC Learning English - 6 Minute English
      https://www.bbc.co.uk/learningenglish/english/features/6-minute-english
      Choose an episode about a global issue and write 5 sentences with active and passive reporting clauses.

Useful patterns
   Active reporting clauses:
      verb + that-clause              claim / say / warn / admit / estimate that...
      verb + to-infinitive            promise / refuse / threaten / agree to...
      verb + object + that-clause     warn / tell / assure / inform someone that...
      verb + -ing (+ preposition)     deny / admit / suggest -ing, insist on -ing, accuse someone of -ing
   Passive reporting clauses:
      It + is said / believed / reported / thought / known / expected / estimated + that-clause
      Subject + is said / believed / reported... + to be / to be + -ing / to have + past participle
         The drought is said to be the worst in decades.
         Thousands of families are reported to be leaving.
         The minister was reported to have resigned.
   Opinions and debate: In my opinion... · I'm convinced that... · It could be argued that... · I see your point, but...
`;
