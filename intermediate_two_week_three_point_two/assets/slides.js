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

/* Background: a faint pattern of clocks, speech bubbles, newspapers and stars (stories and news). */
const STORY_TILE = `<svg xmlns="http://www.w3.org/2000/svg" width="440" height="340" viewBox="0 0 440 340" fill="none" stroke-linecap="round" stroke-linejoin="round">
<g stroke="#023047" stroke-width="3" opacity=".09"><circle cx="70" cy="80" r="30"/><path d="M70 62 v18 l12 8"/><circle cx="330" cy="270" r="26"/><path d="M330 254 v16 l10 7"/></g>
<g stroke="#FB8500" stroke-width="3" opacity=".17"><path d="M250 60 h70 a10 10 0 0 1 10 10 v28 a10 10 0 0 1 -10 10 h-40 l-16 14 v-14 h-14 a10 10 0 0 1 -10 -10 v-28 a10 10 0 0 1 10 -10z"/><path d="M60 250 h56 a8 8 0 0 1 8 8 v22 a8 8 0 0 1 -8 8 h-12 v12 l-14 -12 h-30 a8 8 0 0 1 -8 -8 v-22 a8 8 0 0 1 8 -8z"/></g>
<g stroke="#219EBC" stroke-width="3" opacity=".16"><path d="M180 150 h56 v50 h-56z M188 162 h18 M188 172 h40 M188 182 h40 M236 160 h10 v40 a6 6 0 0 1 -12 0"/><path d="M370 80 h44 a6 6 0 0 1 6 6 v34 a6 6 0 0 1 -6 6 h-44 a6 6 0 0 1 -6 -6 v-34 a6 6 0 0 1 6 -6z M374 94 h20 M374 104 h34"/></g>
<g stroke="#023047" stroke-width="3" opacity=".08"><path d="M20 170 q26 -30 52 0 q-26 30 -52 0 M46 170 h0.1"/><path d="M390 200 l6 -10 6 10 -6 10z"/></g>
<g stroke="#FFB703" stroke-width="3" opacity=".28"><path d="M130 190 l5 11 12 1 -9 8 3 12 -11 -6 -11 6 3 -12 -9 -8 12 -1z"/><path d="M410 310 l4 9 10 1 -7 7 2 10 -9 -5 -9 5 2 -10 -7 -7 10 -1z"/></g>
</svg>`;
const TIMELINE = `<svg xmlns="http://www.w3.org/2000/svg" width="360" height="40" viewBox="0 0 360 40" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M4 22 H156 M204 22 H356" stroke="#FB8500" stroke-width="3.5"/><circle cx="180" cy="20" r="14" stroke="#219EBC" stroke-width="3" fill="#FFF1CC"/><path d="M180 11 v9 l6 4" stroke="#219EBC" stroke-width="2.8"/></svg>`;

(() => {
  const L = 'body.smart[data-lesson="intermediate_two_week_three_point_two"]';
  const dark = { warm: '#176F86', pres: '#011F30', prac: '#B35C00', prod: '#8A5A00' };
  const css = `${L} { background-color: #FFFFFF; background-image: url("data:image/svg+xml,${encodeURIComponent(STORY_TILE)}"); background-size: 440px 340px; }
${L} h1::after { content: ''; display: block; height: 30px; width: min(340px, 70%); margin: 8px auto 0; background: url("data:image/svg+xml,${encodeURIComponent(TIMELINE)}") center / contain no-repeat; }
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
/* big text for the talk questions (readable when the screen is shared) */
${L} .talk { padding: 22px 28px; border-width: 3px; border-color: #FB8500; background: #FFF9E6; }
${L} .talk h4 { font-size: 30px; margin: 0 0 8px; color: #023047; }
${L} .talk h4 svg, ${L} .talk h4 i { font-size: 34px; width: 34px; height: 34px; }
${L} .talk p.small { font-size: 26px; line-height: 1.5; font-weight: 600; color: var(--ink); margin: 0; }
${L} .talk p.small b, ${L} .talk p.small i { font-size: inherit; }
${L} .tbl-rep td:first-child { font-weight: 700; }
${L} .tbl-rep td, ${L} .tbl-rep th { font-size: 17px; }
${L} .formula { display: inline-block; background: #023047; color: #fff; padding: 3px 14px; border-radius: 8px; font-weight: 800; margin: 2px 0 6px; }
${L} .pp-b { background: #8ECAE6; border-radius: 6px; padding: 0 6px; font-weight: 800; }
${L} .ps-b { background: #FFB703; border-radius: 6px; padding: 0 6px; font-weight: 800; }
@keyframes soshake { 25% { transform: translateX(-5px); } 75% { transform: translateX(5px); } }
/* Slide 2: have you ever tiles */
${L} .ht-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; }
${L} .ht-tile { border: 3px solid #219EBC; background: #fff; border-radius: 20px; font-size: 56px; line-height: 1; padding: 18px 0; cursor: pointer; box-shadow: 0 5px 0 #023047; transition: transform .12s; }
${L} .ht-tile:hover { transform: translateY(-3px); }
${L} .ht-tile.seen { background: #DCEFF8; opacity: .75; }
${L} .ht-tile.on { background: #FFE08A; border-color: #FB8500; box-shadow: 0 5px 0 #B35C00; opacity: 1; }
${L} .ht-show { min-height: 150px; display: grid; gap: 8px; align-content: center; text-align: center; border: 3px solid #FB8500; background: #FFF9E6; }
${L} .ht-q { margin: 0; font-family: var(--title-font); font-weight: 700; font-size: clamp(30px, 4vw, 48px); color: #023047; line-height: 1.2; }
${L} .ht-q b { color: #FB8500; }
${L} .ht-f { margin: 0; font-size: clamp(22px, 2.6vw, 30px); font-weight: 700; color: var(--ink); }
/* Slide 4: which happened first */
${L} .wf-list { display: grid; gap: 12px; }
${L} .wf-row { display: grid; gap: 8px; padding: 10px 14px; border: 2px solid var(--line-strong); border-radius: 16px; background: #fff; }
${L} .wf-s { margin: 0; font-weight: 800; font-size: 20px; color: #023047; line-height: 1.35; }
${L} .wf-opts { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; }
${L} .wf-opt { border: 2px solid #219EBC; background: #DCEFF8; color: var(--ink); border-radius: 12px; padding: 8px 12px; font: inherit; font-weight: 700; font-size: 16.5px; cursor: pointer; text-align: center; }
${L} .wf-opt small { display: block; font-size: 12px; font-weight: 800; letter-spacing: .05em; text-transform: uppercase; color: var(--muted); }
${L} .wf-opt:hover { transform: translateY(-1px); }
${L} .wf-opt.good { background: #8ECAE6; border-color: #023047; }
${L} .wf-opt.bad { background: #FFE08A; border-color: #FB8500; color: #6B3A00; animation: soshake .3s; }
${L} .wf-fb { margin: 0; font-weight: 700; color: #023047; min-height: 1.3em; font-size: 16px; }
${L} .ad-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; margin: 8px 0; }
${L} .ad-card { background: #fff; border: 2px solid var(--line-strong); border-radius: 16px; padding: 12px 14px; display: grid; gap: 8px; align-content: start; box-shadow: 0 4px 0 var(--line-strong); }
${L} .ad-card h4 { margin: 0; font-size: 19px; color: #023047; }
${L} .ad-tag { justify-self: start; background: #023047; color: #fff; border-radius: 8px; padding: 2px 12px; font-weight: 800; font-size: 14px; }
${L} .ad-chips { display: flex; flex-wrap: wrap; gap: 6px; }
${L} .ad-chips span { background: #FFE08A; border: 2px solid #FFB703; border-radius: 10px; padding: 2px 10px; font-weight: 800; font-size: 16px; color: #023047; }
${L} .ad-ex { margin: 0; background: #F1F9FD; border-radius: 12px; padding: 8px 12px; font-weight: 700; font-size: 16.5px; line-height: 1.4; }
${L} .ad-ex b { background: #8ECAE6; border-radius: 6px; padding: 0 5px; }
${L} .ad-ex em { font-style: normal; background: #FFB703; border-radius: 6px; padding: 0 5px; font-weight: 800; }
/* Slide 5: detective scenes */
${L} .dt-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
${L} .dt-card { background: #fff; border: 3px solid #023047; border-radius: 20px; padding: 14px 16px; display: grid; gap: 10px; box-shadow: 0 5px 0 #011F30; align-content: start; }
${L} .dt-top { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 12px; align-items: center; }
${L} .dt-em { font-size: 54px; line-height: 1; }
${L} .dt-sit { margin: 0; font-weight: 800; font-size: 19px; color: #023047; line-height: 1.35; }
${L} .dt-btns { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
${L} .dt-btn { border: 2px solid #219EBC; background: #DCEFF8; border-radius: 12px; padding: 7px 8px; font: inherit; font-weight: 800; font-size: 15px; cursor: pointer; color: var(--ink); }
${L} .dt-btn.on { background: #8ECAE6; border-color: #023047; }
${L} .dt-line { margin: 0; border-radius: 12px; padding: 7px 12px; font-weight: 800; font-size: 18.5px; min-height: 44px; border: 2px dashed var(--line-strong); color: var(--muted); }
${L} .dt-line small { display: block; font-size: 12px; letter-spacing: .05em; text-transform: uppercase; font-weight: 800; }
${L} .dt-line.pp.show { background: #DCEFF8; border: 2px solid #8ECAE6; color: var(--ink); }
${L} .dt-line.ppc.show { background: #FFF1CC; border: 2px solid #FFB703; color: var(--ink); }
/* Slide 6: order the story */
${L} .os-head { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; }
${L} .os-title { margin: 0; font-family: var(--title-font); font-weight: 700; font-size: 26px; color: #023047; }
${L} .os-pool { display: grid; gap: 8px; margin: 10px 0; }
${L} .os-opt { border: 2px solid #219EBC; background: #DCEFF8; border-radius: 14px; padding: 9px 14px; font: inherit; font-weight: 700; font-size: 18px; text-align: left; cursor: pointer; color: var(--ink); box-shadow: 0 3px 0 #023047; }
${L} .os-opt:hover { transform: translateY(-1px); }
${L} .os-opt.no { animation: soshake .3s; border-color: #FB8500; background: #FFE08A; }
${L} .os-story { margin: 0; padding: 12px 14px 12px 40px; display: grid; gap: 6px; min-height: 60px; background: #FFF9E6; border: 3px dashed #FB8500; border-radius: 16px; font-weight: 700; font-size: 18.5px; }
${L} .os-story li { padding: 2px 0; }
${L} .os-msg { min-height: 26px; font-weight: 800; color: #023047; margin: 6px 0; }
/* Slide 8: story cards */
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
${L} .pf-lines li small { display: block; font-size: 12px; letter-spacing: .05em; text-transform: uppercase; color: var(--muted); font-weight: 800; }
${L} .tally { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 10px; }
${L} .tally button { border: 2px solid #219EBC; background: #DCEFF8; border-radius: 14px; padding: 8px 6px; font: inherit; font-weight: 800; cursor: pointer; display: grid; gap: 2px; justify-items: center; color: var(--ink); }
${L} .tally button b { font-size: 28px; color: #023047; font-family: var(--title-font); }
${L} .tally button small { font-weight: 600; color: var(--muted); }
@media (max-width: 1000px) { ${L} .ad-grid, ${L} .dt-grid, ${L} .wf-opts { grid-template-columns: 1fr; } ${L} .pf-stage { grid-template-columns: 1fr; } ${L} .hero-strip, ${L} .ht-grid, ${L} .tally { grid-template-columns: 1fr 1fr; } }
`;
  const st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);
})();

const EXPLAINER_LABEL = 'Student';
const EXPLAINER_ICON = 'student';

const shuffle = a => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(x => x[1]);

/* Objectives (as written by the teacher) with the grammar inside each card. */
const OBJECTIVES = [
  ['newspaper', 'Be able to describe news or personal stories with or without a specific time reference', 'Grammar: present perfect vs simple past',
    '“I’ve found my wallet!” · “I found it on the bus on Monday.”'],
  ['clock-countdown', 'Use storytelling skills for giving details using adverbs of time', 'Grammar: adverbs with the simple past and the past perfect',
    '“Afterwards, we found the keys.” · “Up until then, I had never arrived late.”'],
  ['hourglass-medium', 'Talk about past experiences or news using the past perfect continuous', 'Grammar: past perfect vs past perfect continuous',
    '“She had made three cakes.” · “She had been baking all morning.”']
];

/* Link for the class feedback form. */
const FEEDBACK_URL = 'https://docs.google.com/forms/d/e/1FAIpQLScuz0ovf_TUslSzZCjXWaKK6EDWyrTCGSREfmb0o3rgUoAasA/viewform';

/* ============================================================
   Photos: Wikimedia Commons, free licences
   ============================================================ */
const CR = {
  news: ['Rob Bye', 'CC0'],
  luggage: ['Josh Baumgartner', 'CC BY-SA 4.0'],
  marathon: ['Larry D. Moore', 'CC BY 4.0'],
  cake: ['Brassluff', 'CC0']
};
const credit = k => `${CR[k][0]} · ${CR[k][1]}`;
const img = (k, alt = '') => `<img src="assets/img/${k}.jpg" alt="${alt}">`;
const CREDITS_NOTE = `<li><b>Photo credits (Wikimedia Commons):</b> ${Object.keys(CR).map(k => `${k}: ${credit(k)}`).join(' · ')}.</li>`;

/* Slide 2: have you ever (emoji tiles; no vocabulary teaching) */
const HAVE = [
  ['🏔️', 'climbed a mountain'], ['🐍', 'seen a snake'], ['🎤', 'sung in front of people'], ['🍣', 'eaten something strange'],
  ['✈️', 'missed a flight'], ['⭐', 'met a famous person'], ['🧭', 'gotten lost in a new city'], ['📰', 'been in the news']
];

/* Slide 3: headline (present perfect) + details (simple past) */
const NEWSPAIRS = [
  ['Scientists <b>have discovered</b> a new frog.', 'They <b>found</b> it in Ecuador last month.'],
  ['A student <b>has won</b> a national prize.', 'She <b>won</b> it on Friday with a robot she built.'],
  ['The city <b>has opened</b> a new library.', 'The mayor <b>opened</b> it yesterday morning.'],
  ['Our team <b>has reached</b> the final!', 'We <b>beat</b> Brazil 2–1 last night.'],
  ['My neighbor <b>has adopted</b> three dogs.', 'She <b>adopted</b> the first one in March.'],
  ['I’<b>ve lost</b> my phone.', 'I <b>left</b> it on the bus at eight o’clock.']
];

/* Slide 4: which happened first? (a = first event, b = second event as written; shuffled on screen) */
const WF = [
  { s: 'When I came to class, I had already eaten breakfast.', a: 'I ate breakfast', b: 'I came to class', ans: 'a', why: '<b>had already eaten</b> (past perfect) is the earlier event.' },
  { s: 'When I came to class, the teacher gave me my results.', a: 'I came to class', b: 'The teacher gave me my results', ans: 'a', why: 'Two simple pasts with <b>when</b>: one event follows the other.' },
  { s: 'I had washed my hands before I ate my sandwich.', a: 'I washed my hands', b: 'I ate my sandwich', ans: 'a', why: '<b>Before</b> makes the order clear. The past perfect is the earlier event.' },
  { s: 'We lost the keys on Monday. The next day, we found them.', a: 'We lost the keys', b: 'We found the keys', ans: 'a', why: '<b>The next day</b> + simple past: a later event.' },
  { s: 'The moment we got lost, we tried to call the police.', a: 'We got lost', b: 'We tried to call the police', ans: 's', why: '<b>The moment / as soon as / when</b> + simple past: two events almost at the same time.' },
  { s: 'Later, I laughed about it, but at the time I was really frustrated.', a: 'I was frustrated', b: 'I laughed about it', ans: 'a', why: '<b>Later</b> shows that the laughing came after the frustration.' }
];

/* Slide 5: detective scenes (pp = past perfect, ppc = past perfect continuous) */
const DET = [
  { em: '🍰🥣', sit: 'When Ana got home, the kitchen was a mess. There was flour everywhere.', pp: 'Her sister <span class="pp-b">had made</span> three cakes.', ppc: 'Her sister <span class="ps-b">had been baking</span> all morning.' },
  { em: '🏃💦', sit: 'Leo arrived at the finish line out of breath and covered in sweat.', pp: 'He <span class="pp-b">had run</span> ten miles.', ppc: 'He <span class="ps-b">had been running</span> for two hours.' },
  { em: '🌧️☂️', sit: 'We got to the hotel and the streets were completely wet.', pp: 'It <span class="pp-b">had rained</span> twice that week.', ppc: 'It <span class="ps-b">had been raining</span> for three days.' },
  { em: '📚😴', sit: 'Marta looked exhausted before her exam.', pp: 'She <span class="pp-b">had finished</span> two chapters.', ppc: 'She <span class="ps-b">had been studying</span> since six a.m.' }
];

/* Slide 6: order the story (correct order as written; shuffled on screen) */
const STORIES = [
  { title: 'The lost wallet', em: '👛', s: [
    'Guess what? I’ve found my lost wallet!',
    'Last Monday, I lost it on the bus.',
    'I had looked everywhere before I called the bus company.',
    'The next day, the driver found it under a seat.',
    'As soon as I got his call, I ran to the station.',
    'Afterwards, I bought the driver a coffee.'] },
  { title: 'The big race', em: '🏃', s: [
    'A local teacher has won the city marathon!',
    'Up until last year, she had never run in a race.',
    'She had been training for eight months before the big day.',
    'When the race started on Sunday, it was raining heavily.',
    'The moment she crossed the finish line, the crowd cheered.',
    'Later, she told reporters she wanted to run again.'] }
];

/* Slide 7: complete the news (one gap per line) */
const GAPS = [
  ['Headline', 'Scientists ___ (discover) a new planet!', ['have discovered']],
  ['Details', 'They ___ (find) it last week.', ['found']],
  ['Story', 'When we got to the airport, the plane ___ (already / leave).', ['had already left']],
  ['Story', 'I ___ (not / eat) yet when my friend called.', ['hadn’t eaten', 'had not eaten']],
  ['Clue: red eyes', 'Her eyes were red. She ___ (cry) for an hour.', ['had been crying']],
  ['Clue: dirty hands', 'My hands were dirty because I ___ (work) in the garden all morning.', ['had been working']],
  ['Question', '“Have you ever ___ (eat) sushi?”', ['eaten']],
  ['Answer', '“Yes, I ___ (eat) it in Tokyo in 2019.”', ['ate']]
];

/* Slide 8: story cards: [emoji, title, headline, background, details] */
const CARDS = [
  ['✈️', 'A trip that went wrong', '“I’ve had the worst trip!”', 'Where had you been going? How long had you been planning it?', 'What happened first? What did you do the next day?'],
  ['🎉', 'A surprise', '“You won’t believe it. I’ve just had a big surprise!”', 'What had you been doing before it happened?', 'What happened the moment you found out? Who did you call afterwards?'],
  ['📱', 'Something you lost and found', '“I’ve found my…!”', 'Where had you already looked? How long had you been searching?', 'When did you find it? What happened next?'],
  ['🍽️', 'A meal you will never forget', '“I’ve eaten something amazing (or terrible)!”', 'What had you been looking forward to? Had you tried it before?', 'What happened when the food arrived? How did you feel afterwards?'],
  ['😴', 'A day you were really tired', '“I’ve had a really long day!”', 'What had you been doing all day? How long had you been awake?', 'What happened later? What did you do the next day?'],
  ['🏆', 'Something you achieved', '“I’ve done it! I’ve…”', 'How long had you been working on it? Up until then, what had you never done?', 'When did it happen? What did people say?'],
  ['⏰', 'A day you were late', '“I’ve been late for something important!”', 'What had you been doing before you left home?', 'What happened when you arrived? What did you do afterwards?'],
  ['📰', 'A news story that surprised you', '“Have you heard? … has …!”', 'What had been happening before the news?', 'When did it happen? What did people do afterwards?']
];

/* This class has no listening, so there are no audio clips. */
const CLIPS = {};

const VOTES = [[ic('smiley-sad', 'fill'), 'Not yet'], [ic('smiley', 'fill'), 'Almost'], [ic('smiley-wink', 'fill'), 'I’ve got it!']];

const SLIDES = [
  /* ---------------- 1 ---------------- */
  {
    section: 'warm', start: 0, dur: 2, title: 'Welcome to SMART ONLINE',
    body: () => `
      <div class="so-hero">
        <img class="so-hero-logo" src="../shared/img/smart-online-logo.png" alt="SMART ONLINE">
        <h1>Welcome to SMART ONLINE!</h1>
        <div class="so-class"><span>Intermediate 2 · Week 3.2</span><span class="topic">What do you know about it?</span></div>
        <div class="hero-strip">${['news', 'luggage', 'marathon', 'cake'].map(k => img(k, '')).join('')}</div>
      </div>
      <h3 style="margin:6px 0 0">${ic('target')} Today’s objectives</h3>
      <div class="grid-3">
        ${OBJECTIVES.map(([icon, t, g, ex]) => `<div class="card center objective-one"><div class="icon-badge" style="margin:0 auto 14px">${ic(icon)}</div><p>${t}</p><p class="small" style="margin:10px 0 0"><span class="obj-g">${g}</span></p><p style="margin:8px 0 0;font-size:17px;font-weight:600;color:var(--muted);line-height:1.4"><i>${ex}</i></p></div>`).join('')}
      </div>`,
    notes: `
      <p class="when">0:00–0:02 · 2 min · a 40-minute class</p>
      <ul>
        <li>Welcome students to SMART ONLINE. Spin the wheel (<kbd>R</kbd>): one student reads each objective, including the grammar and the examples.</li>
        <li>Hook: “Look at the four photos. Which one could be a story or a piece of news?” Take two quick answers (reading the news, a trip, a race, a party). Don’t explain any grammar.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Someone reading the news at a café = news; luggage = a trip; a marathon = an achievement; a cake = a celebration. Cameras on, “Hello!” in the chat.</li></ul>
      <h4>Materials</h4>
      <ul>${CREDITS_NOTE}</ul>`
  },

  /* ---------------- 2 ---------------- */
  {
    section: 'warm', start: 2, dur: 3, title: 'Warm-up: have you ever…?',
    body: () => `
      <h1>Have you <em>ever…?</em></h1>
      <p class="lead big"><b>Click a picture.</b> Answer the question, then tell us more.</p>
      <div class="ht-grid">${HAVE.map(([e], i) => `<button class="ht-tile" data-i="${i}" aria-label="Question ${i + 1}">${e}</button>`).join('')}</div>
      <div class="card ht-show" id="ht-show"><p class="ht-q">Pick a picture ☝️</p></div>
      <div class="row"><button class="btn ghost" id="ht-reset">${ic('arrow-counter-clockwise')} Reset pictures</button></div>`,
    mount: root => {
      const tiles = $$('.ht-tile', root), show = $('#ht-show', root);
      tiles.forEach(t => t.addEventListener('click', () => {
        tiles.forEach(x => x.classList.remove('on'));
        t.classList.add('on', 'seen');
        const h = HAVE[+t.dataset.i];
        show.innerHTML = `<p class="ht-q">Have you ever <b>${h[1]}</b>?</p><p class="ht-f">If yes: when did it happen? What happened?</p>`;
      }));
      $('#ht-reset', root).addEventListener('click', () => { tiles.forEach(x => x.classList.remove('on', 'seen')); show.innerHTML = '<p class="ht-q">Pick a picture ☝️</p>'; });
    },
    notes: `
      <p class="when">0:02–0:05 · 3 min · warm-up: personal experiences (no grammar explanation, no vocabulary teaching)</p>
      <ul>
        <li>Spin the wheel (<kbd>R</kbd>). The student clicks a picture, answers <i>Yes, I have / No, I haven’t / Never</i>, and if yes tells the story: when? what happened? Do 3 or 4 pictures.</li>
        <li>Listen for the two verb forms students already use: <i>I’ve climbed…</i> (no time) and <i>I climbed it in 2019</i> (with a time). Don’t correct or explain: this comes back on slide 3.</li>
        <li>Others can type their answers in the chat (waterfall <kbd>W</kbd>).</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>“Yes, I have. I climbed a mountain in Colombia two years ago.” · “No, never. I’ve never seen a snake.” · “I’ve been lost in Bogotá. It happened last summer.”</li></ul>`
  },

  /* ---------------- 3 ---------------- */
  {
    section: 'pres', start: 5, dur: 6, title: 'Discover: news and details',
    body: () => `
      <h1>News and <em>details</em></h1>
      <p class="lead big"><b>A news story starts with a headline.</b> Then it gives more details. Match each headline with its details: number on the left, letter on the right.</p>
      ${match('news', NEWSPAIRS, { left: 'Headline', right: 'More details' })}
      <div class="card talk"><h4>${ic('lightbulb')} Think and talk</h4><p class="small">Look at the matched pairs. Which sentences have a time (<i>last month, on Friday</i>)? Which have no time? What verb form does each type use? Which one starts a story? Don’t answer yet: click <b>Show what we discovered</b>.</p></div>
      ${reveal('Show what we discovered', `<div class="card tint discovery"><h4>${ic('lightbulb')} What we discovered: present perfect vs simple past</h4>
        <div class="table-wrap"><table class="tbl-rep">
          <tr><th><span class="formula">have / has + past participle</span><br>Present perfect</th><th><span class="formula">verb + -ed / irregular</span><br>Simple past</th></tr>
          <tr><td>The time is <b>not specific</b> or not important: <i>I’ve been to Peru.</i></td><td>A <b>finished action at a specific time</b>: <i>I went to Peru in 2019.</i></td></tr>
          <tr><td>News or a result that matters <b>now</b>: <i>She’s lost her keys.</i></td><td>The <b>details</b> of the story: <i>She lost them on the bus at eight o’clock.</i></td></tr>
          <tr><td><b>Time words:</b> ever, never, just, already, yet, recently, so far, for, since, today, this week</td><td><b>Time words:</b> yesterday, last night, last month, on Friday, in 2019, two years ago, when…?</td></tr>
        </table></div>
        <div class="grid-2" style="margin-top:8px">
          <div class="card rule-card"><h4>${ic('newspaper')} The story pattern</h4><p class="small" style="margin:0"><b>Headline</b> in the present perfect → <b>details</b> in the simple past. <i>I’<span class="pp-b">ve found</span> my wallet! I <span class="ps-b">lost</span> it on Monday and a driver <span class="ps-b">found</span> it.</i></p></div>
          <div class="card rule-card r2"><h4>${ic('question')} Questions</h4><p class="small" style="margin:0"><i><span class="pp-b">Have you ever</span> missed a flight?</i> (any time in your life) → <i><span class="ps-b">When did</span> it happen?</i> (a specific time)</p></div>
        </div>
        <p class="note"><b>Unfinished time</b> (<i>today, this week, this year</i>) takes the present perfect: <i>I’ve had three coffees today.</i> <b>Finished time</b> (<i>yesterday, last week</i>) takes the simple past: <i>I had a coffee yesterday.</i></p>
      </div>`)}`,
    notes: `
      <p class="when">0:05–0:11 · 6 min · presentation (inductive): present perfect vs simple past</p>
      <ul>
        <li><b>Notice (2.5 min):</b> a matching game: students call out matches (number + letter) in the chat or aloud. Each headline matches the sentence that gives its details. Don’t explain yet.</li>
        <li><b>Think and talk (1.5 min):</b> collect ideas <b>without</b> confirming: the headlines have no time and use <i>have / has</i> + a participle; the details have a time and use the simple past; the headline starts the story.</li>
        <li><b>Discover (1.5 min):</b> click <b>Show what we discovered</b>. Go through the table row by row. Then the story pattern, <i>Have you ever…? → When did…?</i> and unfinished vs finished time.</li>
        <li><b>Check (30 s):</b> spin the wheel: “Give me a headline about your week.” (I’ve started a new job!) · “Now give a detail with a time.” (I started on Monday.)</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Each headline matches the details about the same news (frog, prize, library, final, dogs, phone). The letters change every time, so check on screen. Typical errors: <i>I have lost it yesterday</i> (use the simple past with a finished time), <i>Did you ever…?</i> (use <i>Have you ever…?</i>), <i>I’ve seen him last week</i>.</li></ul>`
  },

  /* ---------------- 4 ---------------- */
  {
    section: 'pres', start: 11, dur: 6, title: 'Discover: what happened first?',
    body: () => `
      <h1>What happened <em>first?</em></h1>
      <p class="lead big"><b>Good storytellers show the order of events.</b> Read each sentence and click the event that happened <b>first</b>. Some events happen at about the same time.</p>
      <div class="card" id="wf">
        <div class="row"><span class="scoreboard">First try <b id="wf-n">0/${WF.length}</b></span><button class="btn ghost" id="wf-reset">${ic('arrow-counter-clockwise')} Reset</button></div>
        <div class="wf-list" style="margin-top:10px">${WF.map((g, i) => `<div class="wf-row" data-i="${i}"><p class="wf-s">${i + 1}. ${g.s}</p><div class="wf-opts"></div><p class="wf-fb"></p></div>`).join('')}</div>
      </div>
      <div class="card talk"><h4>${ic('lightbulb')} Think and talk</h4><p class="small">Which sentences needed the past perfect to show the earlier event? Which words show a <b>later</b> event? Which show the <b>same time</b>? What does <i>when</i> do in sentences 1 and 2? Don’t answer yet: click <b>Show what we discovered</b>.</p></div>
      ${reveal('Show what we discovered', `<div class="card tint discovery"><h4>${ic('lightbulb')} What we discovered: adverbs with the simple past and the past perfect</h4>
        <div class="ad-grid">
          <div class="card ad-card"><span class="ad-tag">Simple past · later</span><h4>${ic('arrow-right')} Something happened later</h4><div class="ad-chips"><span>afterwards</span><span>later</span><span>the next day</span></div><p class="ad-ex">We looked everywhere. <em>Afterwards</em>, we <b>found</b> the keys.</p></div>
          <div class="card ad-card"><span class="ad-tag">Simple past · same time</span><h4>${ic('equals')} At the same time</h4><div class="ad-chips"><span>when</span><span>as soon as</span><span>the moment</span></div><p class="ad-ex"><em>The moment</em> we <b>got</b> lost, we <b>tried</b> to call the police.</p></div>
          <div class="card ad-card"><span class="ad-tag">Past perfect · earlier</span><h4>${ic('arrow-u-up-left')} Something happened earlier</h4><div class="ad-chips"><span>up until then</span><span>before that</span><span>until that time</span></div><p class="ad-ex"><em>Up until then</em>, I <b>had never arrived</b> late.</p></div>
        </div>
        <div class="grid-2">
          <div class="card rule-card"><h4>${ic('arrows-left-right')} when and before</h4><p class="small" style="margin:0"><b>When</b> can show different time relationships: <i>When I came to class, I <b>had already eaten</b> breakfast</i> (earlier) · <i>When I came to class, the teacher <b>gave</b> me the results</i> (after). <b>Before</b> makes the sequence clear: <i>I <b>had washed</b> my hands <em>before</em> I ate.</i></p></div>
          <div class="card rule-card r2"><h4>${ic('check-circle')} already and yet</h4><p class="small" style="margin:0">With the past perfect (and the present perfect) they show that an event took place earlier: <i>I <b>had already saved</b> the document before the computer crashed.</i> · <i>She <b>hadn’t eaten yet</b> when she came to the office.</i></p></div>
        </div>
      </div>`)}`,
    mount: root => {
      const rows = $$('.wf-row', root), nEl = $('#wf-n', root);
      let first = 0;
      const build = () => {
        first = 0; nEl.textContent = `0/${WF.length}`;
        rows.forEach(r => {
          const g = WF[+r.dataset.i], flip = Math.random() < .5;
          r.dataset.tries = '0'; delete r.dataset.done;
          $('.wf-fb', r).textContent = '';
          const opts = [['a', g.a], ['b', g.b]];
          if (flip) opts.reverse();
          opts.push(['s', 'Almost at the same time']);
          const box = $('.wf-opts', r); box.innerHTML = '';
          opts.forEach(([k, t]) => {
            const bt = document.createElement('button');
            bt.className = 'wf-opt'; bt.innerHTML = k === 's' ? `<small>or</small>${t}` : `<small>First?</small>${t}`;
            bt.addEventListener('click', () => {
              if (r.dataset.done) return;
              if (k === g.ans) {
                bt.classList.add('good'); r.dataset.done = '1';
                if (r.dataset.tries === '0') { first++; nEl.textContent = `${first}/${WF.length}`; if (first === WF.length) confetti(30); }
                $('.wf-fb', r).innerHTML = 'Yes! ' + g.why;
              } else {
                r.dataset.tries = String(+r.dataset.tries + 1);
                bt.classList.remove('bad'); void bt.offsetWidth; bt.classList.add('bad');
                $('.wf-fb', r).textContent = 'Think again. Look at the time words and the verb forms.';
              }
            });
            box.appendChild(bt);
          });
        });
      };
      $('#wf-reset', root).addEventListener('click', build);
      build();
    },
    notes: `
      <p class="when">0:11–0:17 · 6 min · presentation (inductive): adverbs with the simple past and the past perfect</p>
      <ul>
        <li><b>Notice (2.5 min):</b> for each sentence students click the event that happened first (or “almost at the same time”). Wrong clicks shake; the right answer turns blue with a short reason. Spin the wheel for each sentence.</li>
        <li><b>Think and talk (1.5 min):</b> collect ideas <b>without</b> confirming: the past perfect marks the earlier event; <i>afterwards, later, the next day</i> mean later; <i>when, as soon as, the moment</i> mean almost at the same time; <i>when</i> can mean “earlier” (with the past perfect) or “after” (with two simple pasts).</li>
        <li><b>Discover (1.5 min):</b> click <b>Show what we discovered</b>. Go through the three cards (later · same time · earlier), then <i>when / before</i> and <i>already / yet</i>.</li>
        <li><b>Check (30 s):</b> spin the wheel: “Finish the story: <i>We got lost. Afterwards, we…</i>” · “<i>Up until then, I had never…</i>”</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>1 I ate breakfast · 2 I came to class · 3 I washed my hands · 4 We lost the keys · 5 almost at the same time · 6 I was frustrated. Typical errors: <i>When I came, I already ate</i> (use <i>had already eaten</i>), <i>Before that, I never arrived late</i> (use <i>had never arrived</i>), <i>She hadn’t eaten already</i> (use <i>yet</i> in negatives).</li></ul>`
  },

  /* ---------------- 5 ---------------- */
  {
    section: 'pres', start: 17, dur: 5, title: 'Discover: what had been happening?',
    body: () => `
      <h1>What had been <em>happening?</em></h1>
      <p class="lead big"><b>Be a detective.</b> Look at each scene. Say what you think happened before. Then click the buttons to compare.</p>
      <div class="dt-grid">${DET.map((d, i) => `<div class="dt-card" data-i="${i}">
        <div class="dt-top"><span class="dt-em">${d.em}</span><p class="dt-sit">${d.sit}</p></div>
        <div class="dt-btns"><button class="dt-btn" data-k="pp">${ic('check-circle')} What had happened?</button><button class="dt-btn" data-k="ppc">${ic('hourglass-medium')} What had been happening?</button></div>
        <p class="dt-line pp"><small>Result / how many</small>…</p>
        <p class="dt-line ppc"><small>Activity / how long</small>…</p>
      </div>`).join('')}</div>
      <div class="row"><button class="btn ghost" id="dt-all">${ic('eye')} Show all</button><button class="btn ghost" id="dt-hide">${ic('eye-slash')} Hide all</button></div>
      <div class="card talk"><h4>${ic('lightbulb')} Think and talk</h4><p class="small">Compare the two sentences in each scene. What does each one focus on: the <b>result</b> or the <b>activity</b>? Which one says <b>how long</b>? Which one says <b>how many</b>? How do you form each one? Don’t answer yet: click <b>Show what we discovered</b>.</p></div>
      ${reveal('Show what we discovered', `<div class="card tint discovery"><h4>${ic('lightbulb')} What we discovered: past perfect vs past perfect continuous</h4>
        <div class="grid-2">
          <div class="card rule-card"><h4>${ic('check-circle')} Past perfect</h4><span class="formula">had + past participle</span><p class="small" style="margin:0">A <b>finished action</b> or its <b>result</b>. We can say <b>how many</b>: <i>Her sister <span class="pp-b">had made</span> three cakes.</i> · <i>How many cakes had she made?</i></p></div>
          <div class="card rule-card r2"><h4>${ic('hourglass-medium')} Past perfect continuous</h4><span class="formula">had been + verb-ing</span><p class="small" style="margin:0">An <b>activity</b> that continued up to a moment in the past, often the <b>cause</b> of what we saw. We say <b>how long</b>: <i>Her sister <span class="ps-b">had been baking</span> all morning.</i> · <i>How long had she been baking?</i></p></div>
        </div>
        <div class="card rule-card r3" style="margin-top:8px"><h4>${ic('clock')} Useful signals</h4><p class="small" style="margin:0"><b>Continuous:</b> for two hours · since six a.m. · all morning · all day · how long? &nbsp; <b>Past perfect:</b> three cakes · ten miles · twice · how many?</p></div>
        <p class="note"><b>Negatives and questions:</b> <i>I <b>hadn’t been sleeping</b> well.</i> · <i><b>Had</b> you <b>been waiting</b> long?</i> <b>Stative verbs</b> (<i>know, like, love, want, be</i>) don’t take the continuous: <i>I <b>had known</b> him for years.</i> (not <i>had been knowing</i>)</p>
      </div>`)}`,
    mount: root => {
      const cards = $$('.dt-card', root);
      const set = (c, k, on) => { $(`.dt-btn[data-k=${k}]`, c).classList.toggle('on', on); const ln = $(`.dt-line.${k}`, c); ln.classList.toggle('show', on); const d = DET[+c.dataset.i]; ln.innerHTML = `<small>${k === 'pp' ? 'Result / how many' : 'Activity / how long'}</small>${on ? d[k] : '…'}`; };
      cards.forEach(c => $$('.dt-btn', c).forEach(b => b.addEventListener('click', () => set(c, b.dataset.k, !b.classList.contains('on')))));
      $('#dt-all', root).addEventListener('click', () => cards.forEach(c => { set(c, 'pp', true); set(c, 'ppc', true); }));
      $('#dt-hide', root).addEventListener('click', () => cards.forEach(c => { set(c, 'pp', false); set(c, 'ppc', false); }));
    },
    notes: `
      <p class="when">0:17–0:22 · 5 min · presentation (inductive): past perfect vs past perfect continuous</p>
      <ul>
        <li><b>Notice (2 min):</b> read each scene aloud. Spin the wheel: the student guesses what had happened before (“Her sister baked…”). Then click the two buttons to compare the sentences. Do all four scenes quickly or use “Show all”.</li>
        <li><b>Think and talk (1.5 min):</b> collect ideas <b>without</b> confirming: <i>had made</i> = result and number; <i>had been baking</i> = the activity and how long; <i>had + participle</i> vs <i>had been + -ing</i>.</li>
        <li><b>Discover (1 min):</b> click <b>Show what we discovered</b>: the two forms and their focus, the useful signals, negatives and questions, and stative verbs.</li>
        <li><b>Check (30 s):</b> spin the wheel: “Her hands were dirty. Why?” (She had been working in the garden.) · “He had ___ three books. / He had been ___ for hours.”</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Typical errors: <i>She had been making three cakes</i> (a number of finished things takes the past perfect), <i>She has been baking all morning when I arrived</i> (use <i>had been</i>), <i>had been knowing</i>, <i>had been baked</i>.</li></ul>`
  },

  /* ---------------- 6 ---------------- */
  {
    section: 'prac', start: 22, dur: 4, title: 'Practice: put the story in order',
    body: () => `
      <h1>Put the story <em>in order</em></h1>
      <p class="lead big"><b>Click the sentences in the order the story happened.</b> Use the time words and the verb forms to decide. Then read the story aloud.</p>
      <div class="card" id="os">
        <div class="os-head"><span class="scoreboard">Story <b id="os-n">1/${STORIES.length}</b></span><p class="os-title" id="os-title"></p><button class="btn ghost" id="os-reset">${ic('arrow-counter-clockwise')} Restart</button></div>
        <div class="os-pool" id="os-pool"></div>
        <p class="os-msg" id="os-msg"></p>
        <ol class="os-story" id="os-story"></ol>
        <div class="row" style="margin-top:10px"><button class="btn" id="os-next" hidden>${ic('arrow-right')} Next story</button></div>
      </div>`,
    mount: root => {
      const pool = $('#os-pool', root), story = $('#os-story', root), msg = $('#os-msg', root), nEl = $('#os-n', root), title = $('#os-title', root), nextBtn = $('#os-next', root);
      let i = 0;
      const render = () => {
        const st = STORIES[i]; let k = 0;
        nEl.textContent = `${i + 1}/${STORIES.length}`; title.textContent = `${st.em} ${st.title}`;
        story.innerHTML = ''; msg.textContent = ''; nextBtn.hidden = true; pool.innerHTML = '';
        let order = shuffle(st.s.map((t, n) => ({ t, n })));
        if (order.every((x, n) => x.n === n)) order.reverse();
        order.forEach(o => {
          const b = document.createElement('button');
          b.className = 'os-opt'; b.textContent = o.t;
          b.addEventListener('click', () => {
            if (o.n === k) {
              const li = document.createElement('li'); li.textContent = o.t; story.appendChild(li); b.remove(); k++; msg.textContent = '';
              if (k === st.s.length) {
                msg.textContent = 'Great! Now read the story aloud with a lot of expression.'; confetti(30);
                if (i < STORIES.length - 1) nextBtn.hidden = false;
              }
            } else {
              b.classList.remove('no'); void b.offsetWidth; b.classList.add('no');
              msg.textContent = 'Not yet. Which event happened earlier? Look at the time words.';
            }
          });
          pool.appendChild(b);
        });
      };
      nextBtn.addEventListener('click', () => { i++; render(); });
      $('#os-reset', root).addEventListener('click', () => { i = 0; render(); });
      render();
    },
    notes: `
      <p class="when">0:22–0:26 · 4 min · controlled practice: adverbs of time and story order</p>
      <ul>
        <li>Spin the wheel: the student chooses the next sentence and says why. A wrong click shakes. When the story is complete, a student reads it aloud as a real story.</li>
        <li>If students get stuck, ask: “Which sentence is the headline? Which event happened first? What does <i>up until then</i> tell you?”</li>
        <li>If time is short, do only the first story and let students tell the second one themselves in the chat.</li>
      </ul>
      <h4>Answers</h4>
      <ul>${STORIES.map(s => `<li><b>${s.title}:</b> ${s.s.join(' ')}</li>`).join('')}</ul>`
  },

  /* ---------------- 7 ---------------- */
  {
    section: 'prac', start: 26, dur: 4, title: 'Practice: complete the news',
    body: () => `
      <h1>Complete the <em>news</em></h1>
      <p class="lead big"><b>Write the verb in the correct tense.</b> Think: present perfect, simple past, past perfect or past perfect continuous? Use the clue in each line.</p>
      ${opengap('gaps', GAPS.map(([t, s]) => `<p><span class="og-q">${t}:</span> ${s}</p>`).join(''), GAPS.map(g => ({ a: g[2] })))}`,
    notes: `
      <p class="when">0:26–0:30 · 4 min · controlled practice: all the tenses</p>
      <ul>
        <li>Students type the missing verb in each gap (or answer aloud: spin the wheel for each line). Click <b>Check answers</b>.</li>
        <li>For each wrong answer ask: “Is there a specific time? Which event came first? Is it a result or an activity? Is there <i>for</i>, <i>since</i> or <i>all morning</i>?”</li>
        <li>Accept <i>had not eaten</i> and <i>hadn’t eaten</i>.</li>
      </ul>
      <h4>Answers</h4>
      <ul><li>have discovered · found · had already left · hadn’t eaten · had been crying · had been working · eaten · ate.</li></ul>`
  },

  /* ---------------- 8 ---------------- */
  {
    section: 'prod', start: 30, dur: 7, title: 'Production: tell your story',
    body: () => `
      <h1>Tell your <em>story</em></h1>
      <p class="lead big"><b>Tell a friend a story about the card you draw.</b> Start with a <b>present perfect</b> headline. Give details in the <b>simple past</b> with <b>two time adverbs</b>. Use the <b>past perfect continuous</b> once.</p>
      <div class="pf-stage">
        <div class="pf-left">
          <div class="pf-scene" id="pf-scene"><span class="pf-q">?</span><p>Click <b>Draw a story card</b></p></div>
          <div class="row" style="justify-content:center;margin-top:14px">
            <button class="btn" id="pf-show">${ic('cards')} Draw a story card</button>
            <button class="btn line" id="pf-names">${ic('users-three')} Wheel of names</button>
          </div>
          <p class="small muted" style="text-align:center;margin-top:6px" id="pf-left">0/${CARDS.length} cards drawn</p>
        </div>
        <div class="pf-right" style="display:grid;gap:14px">
          <div class="card pf-info" id="pf-info"><h3 class="pf-name">Your story card</h3><p class="small muted">Draw a card to see three ideas for your story.</p></div>
          ${timerDemo(60, '1 · Prepare (1 min)', 'Plan: headline · what had been happening · the details')}
          ${timerDemo(90, '2 · Speak (1 min 30 s)', '“I’ve… · I had been… · Afterwards, I…”')}
        </div>
      </div>
      <div class="grid-2">
        <div class="card"><h4>${ic('chat-circle-dots')} Useful language</h4><p class="small">
          <b>Headline:</b> I’ve just… · You won’t believe it! I’ve… · Have you heard? …has…<br>
          <b>Background:</b> I had been + verb-ing for… / since… · Up until then, I had never… · Before that, I had already…<br>
          <b>Details:</b> Last Monday, I… · The next day, … · The moment I…, … · As soon as…, … · Afterwards, … · Later, …<br>
          <b>Ending:</b> How did you feel? What did you learn?</p></div>
        <div class="card"><h4>${ic('magnifying-glass')} Listeners: count what you hear</h4>
          <div class="tally">
            <button data-t="p"><b>0</b><small>Present perfect</small></button>
            <button data-t="a"><b>0</b><small>Time adverbs</small></button>
            <button data-t="c"><b>0</b><small>Had been + -ing</small></button>
            <button data-t="e"><b>0</b><small>Mistakes to fix together</small></button>
          </div></div>
      </div>`,
    mount: root => {
      const sc = $('#pf-scene', root), info = $('#pf-info', root), btn = $('#pf-show', root), left = $('#pf-left', root);
      let deck = [], shown = 0;
      const reset = () => { deck = shuffle(CARDS.map((_, i) => i)); shown = 0; sc.innerHTML = '<span class="pf-q">?</span><p>Click <b>Draw a story card</b></p>'; left.textContent = `0/${CARDS.length} cards drawn`; };
      btn.addEventListener('click', () => {
        if (!deck.length) reset();
        const c = CARDS[deck.pop()]; shown++;
        sc.innerHTML = `<span class="pf-em">${c[0]}</span><h3>${c[1]}</h3><p>Tell the story of a time this happened to you</p>`;
        info.innerHTML = `<h3 class="pf-name">${c[0]} ${c[1]}</h3>
          <ul class="pf-lines"><li><small>1 · Headline (present perfect)</small>${c[2]}</li><li><small>2 · Background (past perfect continuous)</small>${c[3]}</li><li><small>3 · Details (simple past + time adverbs)</small>${c[4]}</li></ul>
          <p class="small" style="margin:0">The story can be true or invented. Use <b>two time adverbs</b>.</p>`;
        left.textContent = `${shown}/${CARDS.length} cards drawn`;
        confetti(15);
      });
      $('#pf-names', root).addEventListener('click', () => { if (typeof Wheel !== 'undefined') Wheel.open(); });
      $$('.tally button', root).forEach(b => b.addEventListener('click', () => { const n = $('b', b); n.textContent = +n.textContent + 1; }));
      reset();
    },
    notes: `
      <p class="when">0:30–0:37 · 7 min · production: tell a personal story or a piece of news</p>
      <ul>
        <li><b>Model (1 min):</b> click <b>Draw a story card</b> yourself and think aloud: “I’ve lost my phone! Last Monday, I left it on the bus. I had been talking to my sister for an hour, so I didn’t notice. The moment I got home, I looked in my bag. Afterwards, I called the bus company. The next day, a driver found it!”</li>
        <li><b>Turns (5 min):</b> click <b>Wheel of names</b>, then <b>Draw a story card</b>. <b>Step 1:</b> start the <b>1-minute preparation timer</b>. <b>Step 2:</b> start the <b>90-second speaking timer</b>: the student starts with a present perfect headline, gives the background (<i>had been + -ing</i>) and the details (simple past with two time adverbs). Aim for 3 students.</li>
        <li><b>Listeners:</b> the rest of the class clicks the counters. After each turn ask: “What was the headline? Which time adverbs did you hear? Which sentence needs a fix?”</li>
        <li><b>Feedback (1 min):</b> correct only the key language (<i>have</i> + participle vs the simple past with a specific time, order of events, <i>had been + -ing</i> with <i>for / since</i>). Give each student one positive comment.</li>
        <li><b>Short on time:</b> everyone prepares together; two students speak; the rest write their headline and two details in the chat (waterfall <kbd>W</kbd>).</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>“I’ve missed a flight! Last summer, I was going to Cartagena. I had been waiting at the wrong gate for an hour. The moment I realized, the plane was closing its doors. Afterwards, I took a later flight. The next day, I laughed about it.”</li></ul>`
  },

  /* ---------------- 9 ---------------- */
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
            <li><label><input type="checkbox" data-hw="a"><span><b>Read and practice:</b> <a href="https://www.perfect-english-grammar.com/present-perfect-or-past-simple.html" target="_blank" rel="noopener">Perfect English Grammar: present perfect or past simple</a>. Then write 5 headlines with the present perfect and add one detail with a time in the simple past.</span></label></li>
            <li><label><input type="checkbox" data-hw="b"><span><b>Read and practice:</b> <a href="https://www.perfect-english-grammar.com/past-perfect-continuous.html" target="_blank" rel="noopener">Perfect English Grammar: past perfect continuous</a>. Then write 5 sentences about a story from your life with <i>had been + -ing</i> and <i>for, since</i> or <i>all day</i>.</span></label></li>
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
        <h4 style="justify-content:center;font-size:clamp(24px,3vw,36px);font-weight:900">Now you know about it! See you at SMART ONLINE! 📰✨</h4>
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
        <li><b>Vote:</b> one student reads each objective. Students tell you in the chat (or with thumbs up or down) if it is <i>Not yet</i>, <i>Almost</i> or <i>I’ve got it</i>. Click the button once for each vote; the bars show the class result.</li>
        <li>Share 2–3 errors you noted on slides 6–8 (for example “I have lost it yesterday” or “She was baking all morning when I arrived”) and let the class correct them.</li>
        <li><b>Class feedback:</b> share the feedback link (the button opens the form) and give students one minute to answer.</li>
        <li><b>Homework:</b> show the two websites. Remind students to write the sentences.</li>
      </ul>
      <h4>Materials</h4>
      <ul><li>The two websites and the class feedback link. There is no file to download.</li></ul>`
  }
];
