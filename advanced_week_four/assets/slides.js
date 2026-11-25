'use strict';

/* ============================================================
   Audio: one short fictional radio report (synthetic voices;
   drop audio/AR.mp3 next to index.html to use a recording)
   ============================================================ */
const CLIPS = {
  AR: {
    title: 'Culture Hour', level: 'C1', length: '40 s', rate: .95,
    lines: [
      { s: 'Clara', v: 'f3', t: 'Welcome to Culture Hour. A new Impressionism exhibition has opened in Madrid, and it is getting [[key|more and more popular]] every day.' },
      { s: 'Ben', v: 'm2', t: 'It is! [[key|The more]] critics praise it, [[key|the longer]] the queues get. Visitors [[key|will wait]] for hours, and in the first week some [[key|would come]] back every single morning.' },
      { s: 'Clara', v: 'f3', t: 'And what about the artists?' },
      { s: 'Ben', v: 'm2', t: '[[key|Both]] Monet and Renoir were rejected at first. [[key|Neither]] of them sold much, but [[key|either]] of them could fill a museum today.' }
    ]
  }
};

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
  const L = 'body.smart[data-lesson="advanced_week_four"]';
  const dark = { warm: '#8A001B', pres: '#4E0055', prac: '#6A003B', prod: '#B60025' };
  const css = Object.entries(dark).map(([k, v]) => `${L}[data-section="${k}"] { --accent-dark: ${v}; }`).join('\n') + `
${L}[data-section="prod"] .btn:not(.ghost):not(.line), ${L}[data-section="prod"] .tool:not(.ghost), ${L}[data-section="prod"] .nav-btn.primary,
${L}[data-section="prod"] .kicker-chip, ${L}[data-section="prod"] .notes-body .when, ${L}[data-section="prod"] .prow.top .num,
${L}[data-section="prod"] .steps li.done::before, ${L}[data-section="prod"] .mcard.sel .tagnum, ${L}[data-section="prod"] .progress button.current > span,
${L}[data-section="prod"] .tile-head .tile-n { color: var(--ink); text-shadow: none; }
${L} .scoreboard b { color: #fff; }
${L}[data-section="prod"] .scoreboard b { color: var(--ink); }
${L} .passage { display: block; line-height: 2.6; font-size: 18px; }
${L} .og-gap { display: inline-flex; vertical-align: middle; margin: 0 4px; }
${L} .og-gap input { width: 110px; text-align: center; }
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
${L} .so-chips { display: flex; flex-wrap: wrap; gap: 10px; margin: 8px 0 12px; }
${L} .so-chip { border: 2px solid #88004C; background: #EBD9F0; color: var(--ink); border-radius: 14px; padding: 8px 16px; font: inherit; font-weight: 700; cursor: pointer; box-shadow: 0 3px 0 #6A003B; text-align: left; }
${L} .so-chip.sel { background: #65006E; color: #fff; border-color: #65006E; transform: translateY(-2px); }
${L} .so-chip:disabled { opacity: .3; cursor: default; box-shadow: none; }
${L} .so-zones { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; }
${L} .so-zone { border: 3px dashed #B60025; border-radius: 16px; background: #fff; padding: 12px; min-height: 140px; display: grid; gap: 6px; align-content: start; text-align: left; font: inherit; cursor: pointer; }
${L} .so-zone b { color: #65006E; font-size: 17px; }
${L} .so-zone small { color: var(--muted); font-size: 12.5px; }
${L} .so-zone .got { display: grid; gap: 6px; }
${L} .so-zone .got span { background: #65006E; color: #fff; border-radius: 10px; padding: 4px 10px; font-weight: 700; font-size: 14px; }
${L} .so-zone.shake { animation: soshake .3s; border-color: #FF4643; background: #F8C9D2; }
@keyframes soshake { 25% { transform: translateX(-5px); } 75% { transform: translateX(5px); } }
${L} .banner { width: 100%; height: 170px; border-radius: 18px; overflow: hidden; border: 3px solid #fff; box-shadow: 0 6px 0 #D9AFC0; max-width: 760px; margin: 4px auto 16px; }
${L} .banner img { width: 100%; height: 100%; object-fit: cover; display: block; }
${L} .ph-masonry { columns: 4 220px; column-gap: 14px; }
${L} .ph-card { break-inside: avoid; margin: 0 0 14px; border-radius: 18px; overflow: hidden; background: #fff; border: 2px solid var(--line-strong); box-shadow: 0 4px 0 var(--line-strong); }
${L} .ph-card img { display: block; width: 100%; height: auto; }
${L} .ph-card .ph-body { padding: 8px 12px 10px; display: grid; gap: 6px; }
${L} .ph-card h4 { margin: 0; font-size: 16px; color: #65006E; }
${L} .ph-card p { margin: 0; font-size: 13.5px; color: var(--muted); }
${L} .ph-tag { display: inline-block; justify-self: start; background: #65006E; color: #fff; border-radius: 6px; padding: 1px 9px; font-weight: 800; font-size: 12px; letter-spacing: .04em; }
${L} .ph-tag.b { background: #88004C; } ${L} .ph-tag.c { background: #B60025; } ${L} .ph-tag.d { background: #FF4643; color: var(--ink); }
${L} .strip { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 10px; }
${L} .strip.five { grid-template-columns: repeat(5, minmax(0, 1fr)); }
${L} .strip.three { grid-template-columns: repeat(3, minmax(0, 1fr)); max-width: 640px; margin: 0 auto; }
${L} .strip figure { margin: 0; border-radius: 14px; overflow: hidden; background: #fff; border: 2px solid var(--line-strong); }
${L} .strip img { width: 100%; aspect-ratio: 4 / 3; object-fit: cover; display: block; }
${L} .strip.tall img { aspect-ratio: 3 / 4; object-position: center top; }
${L} .strip figcaption { padding: 6px 8px 8px; font-weight: 800; font-size: 13px; color: #65006E; line-height: 1.25; }
${L} .strip figcaption small { display: block; font-weight: 600; color: var(--muted); font-size: 11.5px; }
${L} .gal { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 6fr); gap: 16px; align-items: stretch; }
${L} .gal-pic { border-radius: 16px; overflow: hidden; background: #F9D9DF; min-height: 220px; position: relative; }
${L} .gal-pic img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: contain; background: #F9D9DF; }
${L} .gal-info { background: #F9D9DF; border: 2px solid #FF4643; border-radius: 16px; padding: 14px 18px; display: grid; gap: 6px; align-content: center; }
${L} .gal-info h3 { margin: 0; color: #65006E; }
${L} .gal-info p { margin: 0; }
${L} .mv-chips { display: flex; flex-wrap: wrap; gap: 8px; margin: 8px 0 10px; }
${L} .mv-chip { border: 2px solid #C9A0D4; background: #EBD9F0; color: var(--ink); border-radius: 999px; padding: 6px 16px; font: inherit; font-weight: 800; cursor: pointer; }
${L} .mv-chip:hover { transform: translateY(-2px); }
${L} .mv-chip.on { background: #65006E; color: #fff; border-color: #65006E; }
${L} .term-def { background: #F9D9DF; border: 2px solid #FF4643; border-radius: 14px; padding: 12px 16px; font-size: 17px; min-height: 28px; }
${L} .rule-card { border-left: 8px solid #65006E; }
${L} .rule-card.r2 { border-left-color: #88004C; }
${L} .rule-card.r3 { border-left-color: #B60025; }
${L} .formula { display: inline-block; background: #65006E; color: #fff; padding: 3px 14px; border-radius: 8px; font-weight: 800; margin: 2px 0 6px; }
${L} .r2 .formula { background: #88004C; }
${L} .r3 .formula { background: #B60025; }
${L} .ex { margin: 4px 0; font-size: 16.5px; }
${L} .ex b { color: #65006E; }
${L} b.sn { display: inline-block; min-width: 28px; color: #fff; background: #65006E; border-radius: 6px; padding: 0 6px; margin-right: 6px; font-size: 13px; text-align: center; }
${L} .pt-grid3 { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; }
${L} .pf-stage { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 6fr); gap: 22px; align-items: start; }
${L} .pf-photo { position: relative; border-radius: 20px; overflow: hidden; background: #F9D9DF; border: 4px solid #fff; box-shadow: 0 8px 0 #D9AFC0; aspect-ratio: 4 / 5; display: grid; place-items: center; width: 100%; max-width: 440px; margin: 0 auto; }
${L} .pf-photo img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: center top; }
${L} .pf-q { font-family: var(--title-font); font-weight: 700; font-size: 96px; color: #B60025; }
${L} .pf-info { background: #F9D9DF; border-color: #FF4643; display: grid; gap: 6px; }
${L} .pf-info[hidden] { display: none; }
${L} .pf-name { margin: 0; font-size: clamp(22px, 2.4vw, 30px); color: #65006E; }
${L} .pf-credit { font-size: 12px; color: var(--muted); margin: 0; }
${L} .pf-src li { margin: 5px 0; }
${L} .fb-card { border: 3px dashed #65006E; background: #F9D9DF; text-align: center; display: grid; gap: 10px; justify-items: center; }
@media (max-width: 1000px) { ${L} .so-zones, ${L} .pt-grid3, ${L} .pf-stage, ${L} .gal, ${L} .strip, ${L} .strip.five { grid-template-columns: 1fr 1fr; } ${L} .pf-stage, ${L} .gal { grid-template-columns: 1fr; } }
`;
  const st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);
})();

const EXPLAINER_LABEL = 'Student';
const EXPLAINER_ICON = 'student';

const hl = w => `<span class="mk mk-key">${w}</span>`;

const OBJECTIVES = [
  ['frame-corners', 'Recognize people’s opinions of works of art and entertainment'],
  ['star', 'Share your ideas about celebrities’ success stories, as well as habits and general truths in context'],
  ['trend-up', 'Notice different global trends and express your attitude towards them']
];

/* Link for the class feedback form. */
const FEEDBACK_URL = 'https://docs.google.com/forms/d/e/1FAIpQLScuz0ovf_TUslSzZCjXWaKK6EDWyrTCGSREfmb0o3rgUoAasA/viewform';

const resetBtn = (id, label = 'Reset answers') => `<div class="row"><button class="btn ghost" data-reset-choices="${id}">${ic('arrow-counter-clockwise')} ${label}</button></div>`;

/* ============================================================
   Photos: Wikimedia Commons, free licences (author · licence)
   ============================================================ */
const CR = {
  louvre: ['Benh LIEU SONG (Flickr)', 'CC BY-SA 3.0'], prado: ['Emilio J. Rodríguez Posada', 'CC BY-SA 2.0'], guggenheim: ['Naotake Murayama', 'CC BY 2.0'],
  met: ['Hugo Schneider', 'CC BY-SA 2.0'], uffizi: ['Arek N.', 'CC BY-SA 3.0'], britishmuseum: ['Ham', 'CC BY-SA 3.0'],
  mona: ['Leonardo da Vinci', 'Public domain'], starry: ['Vincent van Gogh', 'Public domain'], impression: ['Claude Monet', 'Public domain'],
  scream: ['Edvard Munch', 'Public domain'], venus: ['Sandro Botticelli', 'Public domain'], meninas: ['Diego Velázquez', 'Public domain'],
  david: ['Commonists', 'CC BY-SA 4.0'], thinker: ['Kaisching', 'Public domain'],
  swift: ['iHeartRadioCA', 'CC BY 3.0'], beyonce: ['Raph_PH', 'CC BY 2.0'], mj: ['Matthew Rolston (Epic Records)', 'Public domain'],
  madonna: ['Raph_PH', 'CC BY 2.0'], brunomars: ['slgckgc', 'CC BY 4.0'], katyperry: ['Colleen Sturtevant', 'CC BY-SA 4.0'],
  bunny: ['Toglenn', 'CC BY-SA 4.0'], yankee: ['Jorge Jaramillo', 'CC BY-SA 4.0'], balvin: ['Jeff Pinilla', 'CC BY 3.0'],
  karolg: ['Junta de Andalucía', 'CC BY-SA 2.0'], wisin: ['Lunchbox LP', 'CC BY 2.0'], walk: ['Fabio Achilli', 'CC BY 2.0'], broadway: ['Corey Seeman', 'CC BY-SA 4.0']
};
const credit = k => `${CR[k][0]} · ${CR[k][1]}`;
const img = (k, alt = '') => `<img src="assets/img/${k}.jpg" alt="${alt}">`;
const banner = k => `<div class="banner">${img(k, '')}</div>`;
const CREDITS_NOTE = `<li><b>Photo credits (Wikimedia Commons):</b> ${Object.keys(CR).map(k => `${k}: ${credit(k)}`).join(' · ')}.</li>`;

/* ============================================================
   Content data
   ============================================================ */
/* Slide 2: warm-up cards. */
const WARM = [
  { k: 'louvre', tag: 'Museum', c: '', q: 'Would you visit it? What would you expect to see?', a: 'The Louvre, Paris' },
  { k: 'mona', tag: 'Painting', c: 'b', q: 'Why is this painting so famous?', a: 'Mona Lisa · Leonardo da Vinci' },
  { k: 'swift', tag: 'Pop singer', c: 'c', q: 'Which of her songs do you know?', a: 'Taylor Swift' },
  { k: 'guggenheim', tag: 'Museum', c: '', q: 'Does a building count as a work of art?', a: 'The Guggenheim Museum, Bilbao' },
  { k: 'bunny', tag: 'Reggaeton singer', c: 'd', q: 'Why is Latin music so popular worldwide?', a: 'Bad Bunny' },
  { k: 'starry', tag: 'Painting', c: 'b', q: 'What do you feel when you look at it?', a: 'The Starry Night · Vincent van Gogh' },
  { k: 'walk', tag: 'Show business', c: 'c', q: 'Would you like to be famous? Why or why not?', a: 'The Hollywood Walk of Fame, Los Angeles' },
  { k: 'broadway', tag: 'Theatre', c: 'd', q: 'Do you prefer theatre or cinema?', a: 'Broadway, New York' }
];
const warmMasonry = () => `<div class="ph-masonry">${WARM.map((c, i) => `<figure class="ph-card" style="--k:${i}">${img(c.k, c.tag)}<div class="ph-body"><span class="ph-tag ${c.c}">${c.tag}</span><p><b>${c.q}</b></p>${reveal('Who or what?', `<p><b>${c.a}</b></p>`, 'btn ghost')}</div></figure>`).join('')}</div>`;

/* Slide 3: vocabulary. */
const MUSEUMS = [['louvre', 'The Louvre', 'Paris'], ['prado', 'The Prado', 'Madrid'], ['guggenheim', 'The Guggenheim', 'Bilbao'], ['met', 'The Met', 'New York'], ['uffizi', 'The Uffizi', 'Florence'], ['britishmuseum', 'The British Museum', 'London']];
const ARTWORKS = [
  { id: 'a1', mv: 'Renaissance', k: 'mona', t: 'Mona Lisa', who: 'Leonardo da Vinci', where: 'The Louvre, Paris', d: 'The Renaissance (14th–16th centuries, Italy) brought back classical ideas: realism, perspective and harmony.' },
  { id: 'a2', mv: 'High Renaissance sculpture', k: 'david', t: 'David', who: 'Michelangelo', where: 'The Galleria dell’Accademia, Florence', d: 'A marble sculpture of more than five metres, a symbol of the Renaissance ideal of the human body.' },
  { id: 'a3', mv: 'Baroque', k: 'meninas', t: 'Las Meninas', who: 'Diego Velázquez', where: 'The Prado, Madrid', d: 'Baroque art (17th century) is dramatic, rich and emotional, with strong light and shadow.' },
  { id: 'a4', mv: 'Impressionism', k: 'impression', t: 'Impression, Sunrise', who: 'Claude Monet', where: 'Musée Marmottan Monet, Paris', d: 'The painting that gave the movement its name: quick brushstrokes that capture light and everyday moments (France, 1870s).' },
  { id: 'a5', mv: 'Post-Impressionism', k: 'starry', t: 'The Starry Night', who: 'Vincent van Gogh', where: 'MoMA, New York', d: 'Bold colour and personal emotion: artists went beyond Impressionism (late 19th century).' },
  { id: 'a6', mv: 'Expressionism', k: 'scream', t: 'The Scream', who: 'Edvard Munch', where: 'Norway', d: 'Early 20th century art that shows strong emotion with distorted forms and intense colour.' },
  { id: 'a7', mv: 'Modern sculpture', k: 'thinker', t: 'The Thinker', who: 'Auguste Rodin', where: 'Paris and many museums', d: 'A bronze figure that shows thought and emotion, one of the most famous sculptures in the world.' }
];
const POPS = [['mj', 'Michael Jackson'], ['brunomars', 'Bruno Mars'], ['katyperry', 'Katy Perry']];
const REGS = [['bunny', 'Bad Bunny'], ['karolg', 'Karol G'], ['yankee', 'Daddy Yankee']];
const TERMS = [
  ['blockbuster', 'a film that is hugely successful and earns a lot of money'], ['box office', 'the money a film earns from ticket sales'],
  ['red carpet', 'the carpet at premieres and award ceremonies where celebrities arrive'], ['award ceremony', 'an event where prizes are given, such as the Oscars or the Grammys'],
  ['chart-topping', 'a song or album that is number one in the music charts'], ['sold-out tour', 'a series of concerts where all the tickets have been sold'],
  ['fan base', 'the group of people who support a celebrity'], ['breakthrough', 'the moment or work that makes an artist famous'],
  ['endorsement deal', 'a contract where a celebrity promotes a brand'], ['paparazzi', 'photographers who follow celebrities to take pictures'],
  ['cameo', 'a short appearance of a famous person in a film or show'], ['premiere', 'the first public showing of a film or a play']
];

/* Slide 9: production subjects. */
const SUBJECTS = [
  { k: 'swift', t: 'Taylor Swift', role: 'American pop singer-songwriter', prompts: ['Success story: she started as a teenager in country music in Nashville and became one of the biggest pop stars in the world. What do you think explains her success?', 'Habits: what do fans do for a ticket? (<i>Fans will…</i>)', 'Opinion: is her music better than before? (<i>the more…, the more…</i>)'] },
  { k: 'beyonce', t: 'Beyoncé', role: 'American singer and performer', prompts: ['Success story: she began in a girl group in Houston and became a solo star with many Grammy awards. What does a star need to last so long?', 'General truths: what will a great performer always do?', 'Trend: are live shows more and more spectacular? What is your attitude?'] },
  { k: 'mj', t: 'Michael Jackson', role: 'American pop singer', prompts: ['Success story: he started as a child in the Jackson 5, and “Thriller” is one of the best-selling albums ever. Is early fame an advantage?', 'Past habits: what would a child star do every day? (<i>He would…</i>)', 'Opinion: neither / both: which of his hits do you prefer?'] },
  { k: 'bunny', t: 'Bad Bunny', role: 'Puerto Rican reggaeton and Latin trap artist', prompts: ['Success story: he started by sharing songs online while working in a supermarket and became one of the most streamed artists in the world. What does it show?', 'Trend: Latin music is more and more global. What is your attitude?', 'Habits: what will fans of reggaeton always do at a concert?'] },
  { k: 'yankee', t: 'Daddy Yankee', role: 'Puerto Rican reggaeton artist', prompts: ['Success story: songs such as “Gasolina” helped take reggaeton to the whole world. Why did it spread so fast?', 'Opinion: either / neither: do you prefer old reggaeton or the new sound?', 'Comparatives: the more popular a genre becomes, the more… (what?)'] },
  { k: 'karolg', t: 'Karol G', role: 'Colombian reggaeton and pop singer', prompts: ['Success story: she grew up in Medellín and became a headliner at major festivals. What obstacles do female artists face?', 'Habits: what would you do every day to become a star? (<i>I would…</i>)', 'Trend: more and more women lead the Latin charts. What do you think?'] },
  { k: 'mona', t: 'Mona Lisa', role: 'Painting by Leonardo da Vinci, the Louvre', prompts: ['Opinion: it is one of the most visited works of art in the world. Do you think it deserves it?', 'Habits: what will visitors always do in front of it? (<i>Visitors will…</i>)', 'Comparatives: the more famous a painting is, the more… (what?)'] },
  { k: 'starry', t: 'The Starry Night', role: 'Painting by Vincent van Gogh, MoMA', prompts: ['Success story: Van Gogh sold very few paintings in his lifetime, and today he is a global star. Why do artists become famous late?', 'Opinion: both / either / neither: is it better than the Mona Lisa?', 'General truths: what will a great painting always do to the viewer?'] }
];

/* Slide 4: sentences to build. Slide 5: sentences to sort (text, zone). */
const BUILD = [
  'The more famous a painting is, the more people want to see it.',
  'Museums are becoming more and more popular.',
  'The bigger the budget, the better the film.',
  'Her songs are getting better and better.',
  'The sooner you book, the cheaper the tickets.',
  'The older the painting, the more valuable it is.'
];
const SORT_ZONES = [['p', 'Present habit', 'typical behaviour of a person or group'], ['g', 'General truth', 'what is always or usually true'], ['x', 'Past habit', 'repeated actions in the past']];
const SORT = [
  ['Every summer, fans would camp outside the theatre.', 'x'], ['Good art will always divide opinion.', 'g'], ['Tom will arrive late to every premiere.', 'p'],
  ['When he was little, he would draw on every wall.', 'x'], ['A hit song will earn millions.', 'g'], ['Teenagers will spend hours watching trailers.', 'p']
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
        <div class="so-class"><span>Advanced · Week 4</span><span class="topic">Arts and Entertainment</span></div>
      </div>
      <h3 style="margin:6px 0 0">${ic('target')} Today’s objectives</h3>
      <div class="grid-3">
        ${OBJECTIVES.map(([icon, t], i) => `<div class="card center objective-one"><div class="icon-badge" style="margin:0 auto 14px">${ic(icon)}</div><h4>${i + 1}</h4><p>${t}</p></div>`).join('')}
      </div>`,
    notes: `
      <p class="when">0:00–0:02 · 2 min · a 40-minute class</p>
      <ul>
        <li>Welcome students to SMART ONLINE. Spin the wheel (<kbd>R</kbd>): three students read one objective each.</li>
        <li>Hook: “What is the last film, concert or exhibition you enjoyed? Who was in it?” Take two quick answers. Don’t explain any grammar.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Natural answers about a recent film, concert or exhibition. Cameras on, “Hello!” in the chat.</li></ul>
      <h4>Materials</h4>
      <ul><li>None. Students only need the video call and the chat.</li></ul>`
  },

  /* ---------------- 2 ---------------- */
  {
    section: 'warm', start: 2, dur: 3, title: 'Warm-up: arts and entertainment around the world',
    body: () => `
      <h1>Arts and entertainment <em>around the world</em></h1>
      <p class="lead big"><b>Look at the photos and give your opinion.</b> Do you recognize them? Click <b>Who or what?</b> to check.</p>
      ${warmMasonry()}
      <p class="pf-credit" style="text-align:center">Photos: Wikimedia Commons, free licences (credits in the teacher notes).</p>
      ${picker('warm', { label: 'Who answers?' })}`,
    notes: `
      <p class="when">0:02–0:05 · 3 min · warm-up: opinions about museums, paintings, singers and show business (no grammar explanation)</p>
      <ul>
        <li>Spin the wheel: the student chooses a photo, says whether they recognize it, answers the question and gives an opinion.</li>
        <li>Click <b>Who or what?</b> to check. Ask the class: “Do you agree with that opinion?”</li>
        <li>Don’t correct yet. Note any good structures you hear (<i>the more…, the more…</i>, <i>fans will…</i>); they appear on the next slides.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>The Louvre · Mona Lisa · Taylor Swift · the Guggenheim Museum in Bilbao · Bad Bunny · The Starry Night · the Hollywood Walk of Fame · Broadway. Accept any opinion.</li></ul>
      <h4>Materials</h4>
      <ul>${CREDITS_NOTE}</ul>`
  },

  /* ---------------- 3 ---------------- */
  {
    section: 'pres', start: 5, dur: 3, title: 'Vocabulary: museums, art movements, singers, show business',
    body: () => `
      <h1>Arts and entertainment: <em>vocabulary</em></h1>
      <h3>${ic('bank')} Famous museums</h3>
      <div class="strip">${MUSEUMS.map(([k, n, c]) => `<figure>${img(k, n)}<figcaption>${n}<small>${c}</small></figcaption></figure>`).join('')}</div>
      <h3>${ic('paint-brush')} Western works of art and art movements. Click a movement!</h3>
      <div class="mv-chips" id="mv-chips">${ARTWORKS.map(a => `<button class="mv-chip" data-id="${a.id}">${a.mv}</button>`).join('')}</div>
      <div class="gal"><div class="gal-pic" id="gal-pic"></div><div class="gal-info" id="gal-info"><p>${ic('hand-pointing')} Click a movement to see a famous work of art.</p></div></div>
      <h3>${ic('microphone-stage')} Famous pop singers (American)</h3>
      <div class="strip tall three">${POPS.map(([k, n]) => `<figure>${img(k, n)}<figcaption>${n}</figcaption></figure>`).join('')}</div>
      <h3>${ic('music-notes')} Famous reggaeton singers</h3>
      <div class="strip tall three">${REGS.map(([k, n]) => `<figure>${img(k, n)}<figcaption>${n}</figcaption></figure>`).join('')}</div>
      <h3>${ic('film-slate')} Show business. Click a word!</h3>
      <div class="mv-chips" id="tm-chips">${TERMS.map(([t, d]) => `<button class="mv-chip" data-d="${d.replace(/"/g, '&quot;')}">${t}</button>`).join('')}</div>
      <div class="term-def" id="tm-def">${ic('hand-pointing')} Click a word to see what it means.</div>
      <p class="pf-credit" style="text-align:center">Photos: Wikimedia Commons, free licences (credits in the teacher notes).</p>`,
    mount: root => {
      const pic = $('#gal-pic', root), info = $('#gal-info', root);
      $$('#mv-chips .mv-chip', root).forEach(b => b.addEventListener('click', () => {
        $$('#mv-chips .mv-chip', root).forEach(x => x.classList.remove('on')); b.classList.add('on');
        const a = ARTWORKS.find(x => x.id === b.dataset.id);
        pic.innerHTML = img(a.k, a.t);
        info.innerHTML = `<h3>${a.t}</h3><p><b>${a.who}</b> · ${a.where}</p><p><b>${a.mv}:</b> ${a.d}</p><p class="pf-credit">Photo: ${credit(a.k)} · Wikimedia Commons</p>`;
      }));
      $$('#mv-chips .mv-chip', root)[0].click();
      const def = $('#tm-def', root);
      $$('#tm-chips .mv-chip', root).forEach(b => b.addEventListener('click', () => {
        $$('#tm-chips .mv-chip', root).forEach(x => x.classList.remove('on')); b.classList.add('on');
        def.innerHTML = `<b>${b.textContent}</b>: ${b.dataset.d}`;
      }));
    },
    notes: `
      <p class="when">0:05–0:08 · 3 min · presentation: vocabulary</p>
      <ul>
        <li><b>Museums and singers (1 min):</b> read the names chorally. Ask: “Which have you visited / listened to?” Mention that pop singers and reggaeton singers are two different genres.</li>
        <li><b>Art movements (1 min):</b> click each chip: the photo, artist, place and a short description appear. Ask students to match movement and country.</li>
        <li><b>Show business (1 min):</b> click each word to read the meaning. Ask for one example: “Name a blockbuster / a chart-topping song.”</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Students link movement, artwork and artist: Renaissance – Mona Lisa; Baroque – Las Meninas; Impressionism – Monet; Post-Impressionism – Van Gogh; Expressionism – Munch.</li></ul>
      <h4>Materials</h4>
      <ul>${CREDITS_NOTE}</ul>`
  },

  /* ---------------- 4 ---------------- */
  {
    section: 'pres', start: 8, dur: 4, title: 'Discover: double comparatives',
    body: () => `
      <h1>Double <em>comparatives</em></h1>
      ${banner('louvre')}
      <p class="lead big"><b>Look at the examples in each group.</b> How are the comparatives used? What changes in each group?</p>
      <div class="pt-grid3">
        <div class="card rule-card"><h4>${ic('users-three')} Group A</h4>
          <p class="ex"><b class="sn">A1.</b> ${hl('The more')} famous a painting is, ${hl('the more')} people want to see it.</p>
          <p class="ex"><b class="sn">A2.</b> ${hl('The longer')} you look at it, ${hl('the more')} details you notice.</p>
          <p class="ex"><b class="sn">A3.</b> ${hl('The more')} she practises, ${hl('the better')} she plays.</p></div>
        <div class="card rule-card r2"><h4>${ic('users-three')} Group B</h4>
          <p class="ex"><b class="sn">B1.</b> Museums are becoming ${hl('more and more')} popular.</p>
          <p class="ex"><b class="sn">B2.</b> Her songs are getting ${hl('better and better')}.</p>
          <p class="ex"><b class="sn">B3.</b> Concert tickets are getting ${hl('more and more')} expensive.</p></div>
        <div class="card rule-card r3"><h4>${ic('users-three')} Group C</h4>
          <p class="ex"><b class="sn">C1.</b> ${hl('The bigger')} the budget, ${hl('the better')} the film.</p>
          <p class="ex"><b class="sn">C2.</b> ${hl('The sooner')} you book, ${hl('the cheaper')} the tickets.</p>
          <p class="ex"><b class="sn">C3.</b> ${hl('The more famous')} the artist, ${hl('the higher')} the prices.</p></div>
      </div>
      <div class="card"><h4>${ic('lightbulb')} Think and talk</h4><p class="small">What do the sentences in each group describe: two things that change <b>together</b>, or one thing that keeps <b>changing</b>? Which word comes before the comparatives in Groups A and C? Which group has no verbs? Don’t answer yet: click <b>Show what we discovered</b>.</p></div>
      ${reveal('Show what we discovered', `<div class="card tint discovery"><h4>${ic('lightbulb')} What we discovered: double comparatives</h4>
        <div class="pt-grid3">
          <div class="card rule-card"><h4>Group A: the more… the more…</h4><span class="formula">the + comparative + clause, the + comparative + clause</span><p class="ex">Two things change together: the first is the <b>cause</b>, the second the <b>result</b>.</p></div>
          <div class="card rule-card r2"><h4>Group B: more and more…</h4><span class="formula">comparative + and + comparative</span><p class="ex">One thing keeps <b>increasing</b> or <b>decreasing</b>: <i>better and better, more and more popular, less and less common</i>.</p></div>
          <div class="card rule-card r3"><h4>Group C: the … the … (short)</h4><span class="formula">the + comparative + noun, the + comparative + noun</span><p class="ex">The verb can be <b>omitted</b>: <i>The sooner, the better.</i></p></div>
        </div>
        <p class="note">Always use <b>the</b> before both comparatives in the first pattern. With long adjectives use <i>more / less</i> (<i>the more expensive, the less popular</i>); with short ones add <i>-er</i> (<i>the bigger, the cheaper</i>). In Group B, short adjectives repeat (<i>bigger and bigger</i>) and long ones use <i>more and more</i> (<i>more and more popular</i>): this is how we describe <b>trends</b>.</p>
      </div>`)}
      <h3>Now build it: click the words in the right order</h3>
      <div class="row"><span class="scoreboard">Built <b id="sb-score">0/${BUILD.length}</b></span><button class="btn ghost" id="sb-reset">${ic('arrow-counter-clockwise')} Reset</button></div>
      <div id="sb-list" class="sb-list"></div>`,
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
      <p class="when">0:08–0:12 · 4 min · presentation (inductive): double comparatives</p>
      <ul>
        <li><b>Notice (1 min 30 s):</b> students read the three groups aloud, then talk in pairs (breakout) or in the chat: do the two parts change together or does one thing keep changing? Collect ideas <b>without</b> confirming.</li>
        <li><b>Discover (1 min 30 s):</b> click <b>Show what we discovered</b>. Stress <i>the</i> before both comparatives and that <i>more and more</i> describes <b>trends</b> (link with objective 3).</li>
        <li><b>Build (1 min):</b> spin the wheel; the student says the sentence, then clicks the words in order. A full line turns green if it is right and red if not (undo with the arrow).</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>A: the more… the more… (clauses) · B: more and more / better and better · C: the… the… without verbs. Sentences: The more famous a painting is, the more people want to see it · Museums are becoming more and more popular · The bigger the budget, the better the film · Her songs are getting better and better · The sooner you book, the cheaper the tickets · The older the painting, the more valuable it is. Typical errors: “The more she practises, more she plays”, “more better”, “the more and more”.</li></ul>
      <h4>Materials</h4>
      <ul>${CREDITS_NOTE}</ul>`
  },

  /* ---------------- 5 ---------------- */
  {
    section: 'pres', start: 12, dur: 4, title: 'Discover: will and would for habits and general truths',
    body: () => `
      <h1><em>Will</em> and <em>would</em>: habits and general truths</h1>
      ${banner('walk')}
      <p class="lead big"><b>Look at the examples in each group.</b> What do they describe: something typical, something always true, or something repeated in the past?</p>
      <div class="pt-grid3">
        <div class="card rule-card"><h4>${ic('users-three')} Group A</h4>
          <p class="ex"><b class="sn">A1.</b> Fans ${hl('will queue')} for hours to get a ticket.</p>
          <p class="ex"><b class="sn">A2.</b> My sister ${hl('will watch')} the same film ten times.</p>
          <p class="ex"><b class="sn">A3.</b> Critics ${hl('will always find')} something to complain about.</p></div>
        <div class="card rule-card r2"><h4>${ic('users-three')} Group B</h4>
          <p class="ex"><b class="sn">B1.</b> A good song ${hl('will stay')} in your head for days.</p>
          <p class="ex"><b class="sn">B2.</b> The price of a painting ${hl('will rise')} when the artist dies.</p>
          <p class="ex"><b class="sn">B3.</b> Rain ${hl('will ruin')} an outdoor concert.</p></div>
        <div class="card rule-card r3"><h4>${ic('users-three')} Group C</h4>
          <p class="ex"><b class="sn">C1.</b> When she was a student, she ${hl('would sing')} in the metro every morning.</p>
          <p class="ex"><b class="sn">C2.</b> My grandfather ${hl('would take')} me to the museum every Sunday.</p>
          <p class="ex"><b class="sn">C3.</b> Before he was famous, he ${hl('would record')} songs in his bedroom.</p></div>
      </div>
      <div class="card"><h4>${ic('lightbulb')} Think and talk</h4><p class="small">Which group talks about <b>the present</b> and which about <b>the past</b>? Which sentences describe <b>typical behaviour</b> and which describe things that are <b>always true</b>? Can you replace <i>would</i> with <i>used to</i>? Don’t answer yet: click <b>Show what we discovered</b>.</p></div>
      ${reveal('Show what we discovered', `<div class="card tint discovery"><h4>${ic('lightbulb')} What we discovered: will and would</h4>
        <div class="pt-grid3">
          <div class="card rule-card"><h4>Group A: will, typical behaviour</h4><span class="formula">will + infinitive</span><p class="ex">What people <b>typically do</b> (a habit in the present): <i>She will always arrive late.</i></p></div>
          <div class="card rule-card r2"><h4>Group B: will, general truths</h4><span class="formula">will + infinitive</span><p class="ex">What is <b>generally true</b> or what usually happens: <i>Prices will rise when demand grows.</i></p></div>
          <div class="card rule-card r3"><h4>Group C: would, past habits</h4><span class="formula">would + infinitive</span><p class="ex">What <b>repeatedly happened</b> in the past: <i>He would practise every night.</i></p></div>
        </div>
        <p class="note"><b>Would</b> is only for repeated <b>actions</b>: for past <b>states</b> we use <i>used to</i> (<i>She used to be shy</i>, not <s>She would be shy</s>). We often add a time expression (<i>every morning, always, often</i>). A stressed <b>will</b> can show irritation: <i>He WILL talk during the film!</i></p>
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
      <p class="when">0:12–0:16 · 4 min · presentation (inductive): will and would for habits and general truths</p>
      <ul>
        <li><b>Notice (1 min 30 s):</b> students read the groups aloud and discuss: present or past? typical behaviour or general truth? Collect ideas <b>without</b> confirming.</li>
        <li><b>Discover (1 min 30 s):</b> click <b>Show what we discovered</b>. Contrast <i>would</i> and <i>used to</i> (actions vs. states) and mention the stressed <i>will</i>.</li>
        <li><b>Sort (1 min):</b> spin the wheel; the student reads a sentence, says whether it is a present habit, a general truth or a past habit, clicks the sentence and then its box. A wrong box shakes.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>A: will + infinitive, typical behaviour · B: will, general truths · C: would, repeated past actions. Sorting: past habit – every summer fans would camp, when he was little he would draw · general truth – good art will always divide opinion, a hit song will earn millions · present habit – Tom will arrive late, teenagers will spend hours. Typical errors: “would be shy” for a state, “will to”, “would arrived”.</li></ul>
      <h4>Materials</h4>
      <ul>${CREDITS_NOTE}</ul>`
  },

  /* ---------------- 6 ---------------- */
  {
    section: 'pres', start: 16, dur: 3, title: 'Discover: both, either and neither',
    body: () => `
      <h1><em>Both</em>, <em>either</em> and <em>neither</em></h1>
      ${banner('broadway')}
      <p class="lead big"><b>Look at the examples in each group.</b> How many people or things do the sentences talk about? Is the meaning positive or negative?</p>
      <div class="pt-grid3">
        <div class="card rule-card"><h4>${ic('users-three')} Group A</h4>
          <p class="ex"><b class="sn">A1.</b> ${hl('Both')} Taylor Swift ${hl('and')} Beyoncé have sold out stadiums.</p>
          <p class="ex"><b class="sn">A2.</b> ${hl('Both of the')} paintings are in the Louvre.</p>
          <p class="ex"><b class="sn">A3.</b> The two singers are ${hl('both')} Latin American.</p></div>
        <div class="card rule-card r2"><h4>${ic('users-three')} Group B</h4>
          <p class="ex"><b class="sn">B1.</b> ${hl('Either')} Bad Bunny ${hl('or')} Karol G could headline the festival.</p>
          <p class="ex"><b class="sn">B2.</b> You can use ${hl('either')} entrance.</p>
          <p class="ex"><b class="sn">B3.</b> I don’t like ${hl('either of')} the films.</p></div>
        <div class="card rule-card r3"><h4>${ic('users-three')} Group C</h4>
          <p class="ex"><b class="sn">C1.</b> ${hl('Neither')} Monet ${hl('nor')} Renoir was famous at first.</p>
          <p class="ex"><b class="sn">C2.</b> ${hl('Neither of the')} songs is a hit.</p>
          <p class="ex"><b class="sn">C3.</b> ${hl('Neither')} singer cancelled the concert.</p></div>
      </div>
      <div class="card"><h4>${ic('lightbulb')} Think and talk</h4><p class="small">Which group means <b>the two</b>, which means <b>one or the other</b>, and which means <b>not one and not the other</b>? What comes after <i>both</i>, <i>either</i> and <i>neither</i> (<i>and, or, nor, of</i>)? Is there a negative word in Group C? Don’t answer yet: click <b>Show what we discovered</b>.</p></div>
      ${reveal('Show what we discovered', `<div class="card tint discovery"><h4>${ic('lightbulb')} What we discovered: both, either, neither</h4>
        <div class="pt-grid3">
          <div class="card rule-card"><h4>Group A: both</h4><span class="formula">both A and B · both of the + plural</span><p class="ex"><b>Both</b> = the two together (positive). The verb is <b>plural</b>.</p></div>
          <div class="card rule-card r2"><h4>Group B: either</h4><span class="formula">either A or B · either of the + plural</span><p class="ex"><b>Either</b> = one or the other. After a negative, <b>either</b>: <i>I don’t like either.</i></p></div>
          <div class="card rule-card r3"><h4>Group C: neither</h4><span class="formula">neither A nor B · neither of the + plural</span><p class="ex"><b>Neither</b> = not one and not the other. It is already negative: <b>no extra “not”</b>.</p></div>
        </div>
        <p class="note">They refer to <b>two</b> people or things (for more than two we use <i>all, any, none</i>). With <i>either … or</i> and <i>neither … nor</i> the verb agrees with the <b>nearer</b> subject (<i>Neither Monet nor his friends were famous</i>). After <i>either of</i> and <i>neither of</i> we use a singular verb in formal English (<i>Neither of them is…</i>) and often a plural verb in informal speech.</p>
      </div>`)}
      <h3>Now write it: type the missing word in each gap</h3>
      ${opengap('bn', `Ana and Leo are two young singers. ___ of them started on YouTube, and ___ of them has signed with a big label yet. ___ Ana ___ Leo has cancelled a concert this year. This weekend you can go to ___ of the two concerts. ___ tickets cost the same.`, [
        { a: ['Both', 'both'], fb: 'both of them: the two together' },
        { a: ['neither', 'Neither'], fb: 'neither of them has: not one and not the other' },
        { a: ['Neither', 'neither'], fb: 'neither … nor' },
        { a: ['nor'], fb: 'neither … nor' },
        { a: ['either', 'Either'], fb: 'either of the two: one or the other' },
        { a: ['Both', 'both'], fb: 'both tickets: the two together' }
      ])}`,
    notes: `
      <p class="when">0:16–0:19 · 3 min · presentation (inductive): both, either and neither</p>
      <ul>
        <li><b>Notice (1 min):</b> students read the groups aloud and say how many things each group talks about and whether the meaning is positive or negative. Collect ideas <b>without</b> confirming.</li>
        <li><b>Discover (1 min):</b> click <b>Show what we discovered</b>: both… and, either… or, neither… nor, and the “of” pattern. Stress there is <b>no extra negative</b> after neither.</li>
        <li><b>Write (1 min):</b> each student types one or two gaps (use the wheel) and says why. Click <b>Check answers</b>.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>A: both = the two together · B: either = one or the other · C: neither = not one, not the other. Gaps: Both · neither · Neither · nor · either · Both. Typical errors: “neither of the films is not…”, “both of them is”, “either of them don’t”.</li></ul>
      <h4>Materials</h4>
      <ul>${CREDITS_NOTE}</ul>`
  },

  /* ---------------- 7 ---------------- */
  {
    section: 'pres', start: 19, dur: 3, title: 'Listen: Culture Hour',
    body: () => `
      <h1>Culture <em>Hour</em></h1>
      <p class="lead big"><b>Clara and Ben talk about a new exhibition.</b> Listen and answer: what is the exhibition? What do visitors do? What happened to the artists?</p>
      ${player('AR')}
      ${mcq({ id: 'ar1', n: 1, q: 'What kind of exhibition has opened in Madrid?', options: { A: 'An Impressionism exhibition.', B: 'A reggaeton festival.', C: 'A sculpture show.' }, answer: 'A', key: 'A new Impressionism exhibition has opened in Madrid.', why: { A: 'Correct: “an Impressionism exhibition”.', B: 'There is no festival in the report.', C: 'The report is about paintings by Monet and Renoir.' } })}
      ${mcq({ id: 'ar2', n: 2, q: 'What will visitors do?', options: { A: 'They will wait for hours.', B: 'They will buy the paintings.', C: 'They will leave quickly.' }, answer: 'A', key: 'Visitors will wait for hours.', why: { A: 'Correct: “Visitors will wait for hours.”', B: 'Nobody buys the paintings in the report.', C: 'The queues get longer, so visitors stay.' } })}
      ${mcq({ id: 'ar3', n: 3, q: 'What happened to Monet and Renoir at first?', options: { A: 'Both were rejected.', B: 'Both became rich.', C: 'Only Monet was rejected.' }, answer: 'A', key: 'Both Monet and Renoir were rejected at first.', why: { A: 'Correct: “Both Monet and Renoir were rejected at first.”', B: 'Neither of them sold much at the beginning.', C: 'Both artists were rejected.' } })}
      ${reveal('Show the script', `<div class="card tint"><p>${CLIPS.AR.lines.map(l => `<b>${l.s}:</b> ${l.t.replace(MARK_RE, '<span class="mk mk-key">$2</span>')}`).join('<br>')}</p></div>`, 'btn ghost')}`,
    notes: `
      <p class="when">0:19–0:22 · 3 min · listening: today’s structures in a short radio report (about 40 seconds)</p>
      <ul>
        <li><b>First listening:</b> gist. Ask: “What is the exhibition about? Is it popular?”</li>
        <li><b>Second listening:</b> students answer in the chat (A / B / C); click <b>Check answer</b> for each.</li>
        <li>Show the script and ask students to find: a double comparative (<i>more and more popular · the more… the longer…</i>), <i>will</i> and <i>would</i> for habits (<i>will wait · would come back</i>) and <i>both / neither / either</i>.</li>
        <li>The clip is short and fictional. If the voices don’t play, read the script aloud.</li>
      </ul>
      <h4>Script</h4>
      <ul><li><b>Clara:</b> Welcome to Culture Hour. A new Impressionism exhibition has opened in Madrid, and it is getting more and more popular every day.</li>
      <li><b>Ben:</b> It is! The more critics praise it, the longer the queues get. Visitors will wait for hours, and in the first week some would come back every single morning.</li>
      <li><b>Clara:</b> And what about the artists?</li>
      <li><b>Ben:</b> Both Monet and Renoir were rejected at first. Neither of them sold much, but either of them could fill a museum today.</li></ul>
      <h4>Expected responses</h4>
      <ul><li>1-A, 2-A, 3-A.</li></ul>
      <h4>Materials</h4>
      <ul><li>Audio plays in the browser (synthetic voices). Use headphones or share the computer sound in the video call.</li></ul>`
  },

  /* ---------------- 8 ---------------- */
  {
    section: 'prac', start: 22, dur: 5, title: 'Controlled practice: choose the right form',
    body: () => `
      <h1>Choose the <em>right form</em></h1>
      <p class="lead big"><b>Complete the sentences. Click the right option for each gap.</b></p>
      ${gapfill('cp', [
        { t: 'Museums are getting ___ popular every year.', opts: ['more and more', 'the more', 'most and most'], a: 'more and more' },
        { t: 'The ___ you look at the painting, the more you see.', opts: ['longer', 'long', 'longest'], a: 'longer' },
        { t: 'The bigger the budget, ___ the film.', opts: ['the better', 'better', 'the best'], a: 'the better' },
        { t: 'Fans ___ queue for hours to see their favourite star.', opts: ['will', 'would be', 'are used'], a: 'will' },
        { t: 'When he was young, he ___ sing in the street every morning.', opts: ['would', 'will', 'is going to'], a: 'would' },
        { t: 'A good song ___ stay in your head for days.', opts: ['will', 'would be', 'did'], a: 'will' },
        { t: '___ Monet and Renoir were rejected at first.', opts: ['Both', 'Either', 'Neither'], a: 'Both' },
        { t: '___ of the two singers has a new album yet.', opts: ['Neither', 'Both', 'Either'], a: 'Neither' },
        { t: 'You can choose ___ ticket: they cost the same.', opts: ['either', 'neither', 'both'], a: 'either' },
        { t: 'The sooner you book, ___ the tickets.', opts: ['the cheaper', 'cheaper', 'the cheapest'], a: 'the cheaper' }
      ], { buttons: true })}`,
    notes: `
      <p class="when">0:22–0:27 · 5 min · controlled practice: double comparatives, will / would, both / either / neither</p>
      <ul>
        <li><b>Think (45 s):</b> everyone reads silently and decides. No answers yet.</li>
        <li><b>Student turns:</b> spin the wheel; the student says the whole sentence and explains the choice (“<i>would</i>, because it is a repeated action in the past”). Click the option.</li>
        <li>For each answer ask: “Which pattern is it?”</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>more and more · longer · the better · will · would · will · Both · Neither · either · the cheaper. Common errors: “more better”, “the more cheaper”, “would be” for a habit, “neither… not”.</li></ul>
      <h4>Materials</h4>
      <ul><li>None: the answer buttons are visible when sharing the screen.</li></ul>`
  },

  /* ---------------- 9 ---------------- */
  {
    section: 'prod', start: 27, dur: 10, title: 'Production: the arts and entertainment panel',
    body: () => `
      <h1>The arts and entertainment <em>panel</em></h1>
      <p class="lead big"><b>One guest at a time.</b> 1) Show a subject and read the three prompts. 2) Prepare your ideas. 3) Speak: share your opinion, the success story and the habits or general truths. Use <b>double comparatives</b>, <b>will / would</b> and <b>both / either / neither</b>.</p>
      <div class="pf-stage">
        <div class="pf-left">
          <div class="pf-photo" id="pf-photo"><span class="pf-q">?</span></div>
          <div class="row" style="justify-content:center;margin-top:14px">
            <button class="btn" id="pf-show">${ic('image')} Show a subject</button>
            <button class="btn line" id="pf-names">${ic('users-three')} Wheel of names</button>
          </div>
          <p class="small muted" style="text-align:center;margin-top:6px" id="pf-left">0/${SUBJECTS.length} subjects shown</p>
        </div>
        <div class="pf-right" style="display:grid;gap:14px">
          <div class="card pf-info" id="pf-info"><h3 class="pf-name">Your subject</h3><p class="small muted">Click <b>Show a subject</b> to see a celebrity or a work of art and three prompts.</p></div>
          ${timerDemo(60, '1 · Prepare your ideas (1 min)', 'Make notes for the three prompts: opinion, success story, habits')}
          ${timerDemo(90, '2 · Speak (1 min 30 s)', 'Share your ideas. Use at least one double comparative, one will / would and both / either / neither')}
        </div>
      </div>
      <div class="card"><h4>${ic('chat-circle-dots')} Useful language</h4><p class="small">
        <b>Double comparatives:</b> The more famous she becomes, the less privacy she has. · Music is getting more and more global. · The sooner, the better.<br>
        <b>Will / would:</b> Fans will queue for hours. · A great artist will always find an audience. · When he was young, he would practise every night.<br>
        <b>Both / either / neither:</b> Both of them started young. · Either of them could be a star. · Neither of them gave up.</p></div>`,
    mount: root => {
      const photo = $('#pf-photo', root), info = $('#pf-info', root), btn = $('#pf-show', root), left = $('#pf-left', root);
      let deck = [], shown = 0;
      const shuffle = a => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(x => x[1]);
      const reset = () => { deck = shuffle(SUBJECTS.map((_, i) => i)); shown = 0; photo.innerHTML = '<span class="pf-q">?</span>'; left.textContent = `0/${SUBJECTS.length} subjects shown`; };
      btn.addEventListener('click', () => {
        if (!deck.length) reset();
        const s = SUBJECTS[deck.pop()]; shown++;
        photo.innerHTML = img(s.k, s.t);
        info.innerHTML = `<h3 class="pf-name">${s.t}</h3><p><b>${s.role}</b></p><ol class="pf-src">${s.prompts.map(x => `<li>${x}</li>`).join('')}</ol><p class="pf-credit">Photo: ${credit(s.k)} · Wikimedia Commons</p>`;
        left.textContent = `${shown}/${SUBJECTS.length} subjects shown`;
        confetti(15);
      });
      $('#pf-names', root).addEventListener('click', () => { if (typeof Wheel !== 'undefined') Wheel.open(); });
      reset();
    },
    notes: `
      <p class="when">0:27–0:37 · 10 min · production: the arts and entertainment panel (individual speaking)</p>
      <ul>
        <li><b>Model (1 min):</b> click <b>Show a subject</b> yourself, start the 1-minute timer and think aloud: “The more famous a painting is, the more people queue. Visitors will wait for hours. Both…”. Then speak for 30 seconds.</li>
        <li><b>Turns (8 min):</b> click <b>Wheel of names</b> to choose the guest, then <b>Show a subject</b>. <b>Step 1:</b> start the <b>1-minute preparation timer</b>; the guest makes notes for the three prompts (opinion, success story, habits or general truths). <b>Step 2:</b> start the <b>90-second speaking timer</b>: the guest shares their ideas using at least one double comparative, one <i>will / would</i> habit or general truth, and <i>both / either / neither</i>. Aim for 3–4 guests.</li>
        <li><b>Feedback (1 min):</b> correct only the key structures (<i>the</i> before both comparatives, <i>would</i> for actions only, <i>neither</i> without a second negative). Give each guest one positive comment.</li>
        <li><b>Short on time:</b> everyone prepares at the same time and two guests speak; the rest write one sentence with a double comparative in the chat (waterfall <kbd>W</kbd>).</li>
        <li>The facts in the prompts are brief and general. They are speaking prompts: the student may add their own knowledge or opinion.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>“Bad Bunny started by sharing songs online while he worked in a supermarket. The more people listened, the more famous he became. Fans will sing every word at his concerts, and Latin music is getting more and more global. Both reggaeton and pop are…”</li></ul>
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
            <li><label><input type="checkbox" data-hw="a"><span><b>Practice online:</b> <a href="https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference/comparative-superlative-adjectives" target="_blank" rel="noopener">British Council: Comparative and superlative adjectives</a>. Read how <i>the + comparative</i> and repeated comparatives work.</span></label></li>
            <li><label><input type="checkbox" data-hw="b"><span><b>Practice online:</b> <a href="https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference/will-would" target="_blank" rel="noopener">British Council: will and would</a>. Review habits and general truths.</span></label></li>
            <li><label><input type="checkbox" data-hw="c"><span><b>Practice online:</b> <a href="https://test-english.com/grammar-points/b1/both-either-neither/" target="_blank" rel="noopener">Test-English: Both, either, neither</a>. Do the exercises. Then write 6 sentences about a singer, a painting or a film using each structure from today.</span></label></li>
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
        <h4 style="justify-content:center;font-size:clamp(24px,3vw,36px);font-weight:900">The more you enjoy art, the more you will notice! See you at SMART ONLINE!</h4>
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
      $('[data-act=download]', root).addEventListener('click', () => downloadText('Advanced-Week-4-Homework.txt', HOMEWORK_TEXT));
    },
    notes: `
      <p class="when">0:37–0:40 · 3 min</p>
      <ul>
        <li><b>Vote:</b> spin the wheel; three students read one objective each. Students tell you in the chat (or with 1, 2 or 3 fingers) if it is <i>Not yet</i>, <i>Almost</i> or <i>I’ve got it</i>. Click the button once for each vote; the bars show the class result. If many say “Not yet”, give one more example.</li>
        <li>Share 2–3 errors you noted on slides 8 and 9 and let the class correct them.</li>
        <li><b>Class feedback:</b> share the feedback link (the button opens the form) and give students one minute to answer.</li>
        <li>Show the three websites; send the downloaded sheet with the links after class.</li>
      </ul>
      <h4>Materials</h4>
      <ul><li>Homework sheet (download button), the websites and the class feedback link.</li></ul>`
  }
];

const HOMEWORK_TEXT = `SMART ONLINE · ADVANCED · WEEK 4 · ARTS AND ENTERTAINMENT · HOMEWORK

PRACTICE ONLINE (free)
   1) British Council - Comparative and superlative adjectives
      https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference/comparative-superlative-adjectives
      Read how the + comparative and repeated comparatives work.
   2) British Council - will and would
      https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference/will-would
      Review habits and general truths.
   3) Test-English - Both, either, neither
      https://test-english.com/grammar-points/b1/both-either-neither/
      Do the exercises.
   Then write 6 sentences about a singer, a painting or a film using each structure from today.

Useful patterns
   Double comparatives:
      the + comparative + clause, the + comparative + clause    The more famous a painting is, the more people want to see it.
      comparative and comparative                              Museums are becoming more and more popular. / Her songs are getting better and better.
      the + comparative + noun, the + comparative + noun        The sooner, the better. / The bigger the budget, the better the film.
   Will and would:
      will + infinitive: typical behaviour and general truths   Fans will queue for hours. / A good song will stay in your head.
      would + infinitive: repeated past actions                 When she was a student, she would sing in the metro every morning.
      (for past states use used to: She used to be shy.)
   Both, either, neither (two people or things):
      both A and B · both of the + plural          Both Monet and Renoir were rejected at first.
      either A or B · either of the + plural       Either of them could fill a museum.
      neither A nor B · neither of the + plural    Neither of them sold much. (no second negative)
   Vocabulary: Renaissance, Baroque, Impressionism, Post-Impressionism, Expressionism; blockbuster, box office, red carpet, award ceremony,
      chart-topping, sold-out tour, fan base, breakthrough, endorsement deal, paparazzi, cameo, premiere.
`;
