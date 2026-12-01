'use strict';

/* ============================================================
   Audio: one short fictional radio interview (synthetic voices;
   audio/FL.mp3 is a neural-voice recording; the browser voices are the fallback)
   ============================================================ */
const CLIPS = {
  FL: {
    title: 'Fit Lives', level: 'C1', length: '30 s', rate: .95,
    lines: [
      { s: 'Clara', v: 'f3', t: 'Welcome to Fit Lives. Today my guest is Ben, a coach [[key|whose]] gym has doubled in size this year.' },
      { s: 'Ben', v: 'm2', t: 'Thanks, Clara. Thirty years ago, the people [[key|whom]] I trained were mostly athletes. Now the clients I see are office workers [[key|whose]] days are spent sitting down.' },
      { s: 'Clara', v: 'f3', t: 'And what are these new clients choosing?' },
      { s: 'Ben', v: 'm2', t: 'Running, cycling and CrossFit: activities [[key|which]] feel social. But the habit [[key|that]] matters most is still sleep!' }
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

/* Fitness background: a faint pattern of heartbeat lines, dumbbells, stopwatches and water drops. */
const FIT_TILE = `<svg xmlns="http://www.w3.org/2000/svg" width="420" height="320" viewBox="0 0 420 320" fill="none" stroke-linecap="round" stroke-linejoin="round">
<g stroke="#B60025" stroke-width="3" opacity=".11"><path d="M10 60 H70 l12 -26 18 52 16 -40 10 14 H190"/><path d="M230 262 H280 l10 -22 14 44 14 -34 8 12 H410"/></g>
<g stroke="#65006E" stroke-width="3" opacity=".10"><path d="M250 54 h54 M262 36 v36 M292 36 v36 M256 44 v20 M298 44 v20"/><path d="M40 196 h54 M52 178 v36 M82 178 v36 M46 186 v20 M88 186 v20"/></g>
<g stroke="#88004C" stroke-width="3" opacity=".10"><circle cx="346" cy="170" r="22"/><path d="M346 170 v-12 M346 170 l9 6 M338 140 h16 M346 140 v8"/><circle cx="150" cy="256" r="22"/><path d="M150 256 v-12 M150 256 l9 6 M142 226 h16 M150 226 v8"/></g>
<g stroke="#FF4643" stroke-width="3" opacity=".13"><path d="M170 120 q-14 22 0 34 q14 -12 0 -34z"/><path d="M380 300 q-10 16 0 24 q10 -8 0 -24z"/><path d="M20 292 q-10 16 0 24 q10 -8 0 -24z"/></g>
</svg>`;
const HEART = `<svg xmlns="http://www.w3.org/2000/svg" width="360" height="40" viewBox="0 0 360 40" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M4 22 H120 l10 -16 14 32 12 -26 8 10 H356" stroke="#FF4643" stroke-width="3.5"/></svg>`;

(() => {
  const L = 'body.smart[data-lesson="advanced_week_five_point_one"]';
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
@media (max-width: 1000px) { ${L} .strip, ${L} .hero-strip, ${L} .pt-grid3, ${L} .pt-grid2, ${L} .so-zones { grid-template-columns: 1fr 1fr; } ${L} .pf-stage { grid-template-columns: 1fr; } }
`;
  const st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);
})();

const FC = [
  { q: 'Who are Ben’s clients now?', o: { A: 'Mostly office workers.', B: 'Mostly professional athletes.', C: 'Mostly students.' }, a: 'A', why: '“office workers whose days are spent sitting down”.' },
  { q: 'Which activities does Ben mention?', o: { A: 'Running, cycling and CrossFit.', B: 'Swimming, rowing and fencing.', C: 'Yoga, golf and tennis.' }, a: 'A', why: '“Running, cycling and CrossFit: activities which feel social.”' },
  { q: 'What does Ben say matters most?', o: { A: 'A gym membership.', B: 'Running speed.', C: 'Sleep.' }, a: 'C', why: '“the habit that matters most is still sleep!”' }
];

const EXPLAINER_LABEL = 'Student';
const EXPLAINER_ICON = 'student';

const hl = w => `<span class="mk mk-key">${w}</span>`;

const OBJECTIVES = [
  ['barbell', 'Identify and contrast changing lifestyles with current trends']
];

/* Link for the class feedback form. */
const FEEDBACK_URL = 'https://docs.google.com/forms/d/e/1FAIpQLScuz0ovf_TUslSzZCjXWaKK6EDWyrTCGSREfmb0o3rgUoAasA/viewform';

const resetBtn = (id, label = 'Reset answers') => `<div class="row"><button class="btn ghost" data-reset-choices="${id}">${ic('arrow-counter-clockwise')} ${label}</button></div>`;
const cueRow = (cue, model) => `<div class="prompt"><span class="cue">${cue}</span>${reveal('Model', `<p class="model">${model}</p>`, 'btn ghost')}</div>`;

/* ============================================================
   Photos: Wikimedia Commons, free licences
   ============================================================ */
const CR = {
  sprint: ['Nick Webb', 'CC BY 2.0'], running: ['Julian Mason', 'CC BY 2.0'], marathon: ['Bratislavská župa', 'CC BY 2.0'],
  roadrace: ['Chabe01', 'CC BY-SA 4.0'], cycling: ['Roman Bonnefoy', 'CC BY-SA 4.0'], swimming: ['Jmex60', 'CC BY-SA 3.0'],
  gym: ['Fernando Frazão / Agência Brasil', 'CC BY 2.0'], rowing: ['Wikimedia Commons', 'Public domain'], fencing: ['Marie-Lan Nguyen', 'CC BY 2.5'],
  kettlebell: ['Knuckles', 'CC BY-SA 3.0'], pullup: ['Cpl. C.J. Yard, USMC', 'Public domain'], weight: ['Wikimedia Commons', 'CC BY-SA 3.0'],
  fruit: ['روتانا (Wikimedia Commons user)', 'CC BY 4.0']
};
const credit = k => `${CR[k][0]} · ${CR[k][1]}`;
const img = (k, alt = '') => `<img src="assets/img/${k}.jpg" alt="${alt}">`;
const CREDITS_NOTE = `<li><b>Photo credits (Wikimedia Commons):</b> ${Object.keys(CR).map(k => `${k}: ${credit(k)}`).join(' · ')}.</li>`;

/* ============================================================
   Content data
   ============================================================ */
/* Slide 2: warm-up. */
const WARM = [
  { k: 'running', tag: '🏃 Running', q: 'Is running more popular now than ten years ago? Why?', a: '<b>Then:</b> running was mostly for athletes. <b>Now:</b> running clubs and city marathons attract thousands of beginners.' },
  { k: 'cycling', tag: '🚴 Cycling', q: 'How do people get to work in your city? Is it changing?', a: '<b>Then:</b> the car was the first choice. <b>Now:</b> bike lanes and bike commuting are growing in many cities.' },
  { k: 'kettlebell', tag: '🏋️ CrossFit', q: 'Why are short group workouts like CrossFit so popular?', a: '<b>Then:</b> a gym meant machines and long solo sessions. <b>Now:</b> short, social, high-intensity workouts are a trend.' },
  { k: 'fruit', tag: '🥗 Healthy habits', q: 'How have eating habits changed in your country?', a: '<b>Then:</b> big meals and fast food. <b>Now:</b> more balanced diets, plant-based food and healthy snacks.' },
  { k: 'sprint', tag: '🥇 Olympic sports', q: 'Which Olympic athlete or sport do you admire most?', a: '<b>Then:</b> Olympic sports were mainly something to watch. <b>Now:</b> many people try them: rowing, fencing, athletics clubs.' },
  { k: 'weight', tag: '💪 Training', q: 'Do you train at a gym or at home? Has that changed?', a: '<b>Then:</b> you needed a gym membership. <b>Now:</b> home workouts, apps and wearable gadgets are common.' }
];
const warmMasonry = () => `<div class="ph-masonry">${WARM.map((c, i) => `<figure class="ph-card" style="--k:${i}">${img(c.k, c.tag)}<div class="ph-body"><span class="ph-tag">${c.tag}</span><p><b>${c.q}</b></p>${reveal('Then → Now', `<p class="small">${c.a}</p>`, 'btn ghost')}</div></figure>`).join('')}</div>`;

/* Slide 3: vocabulary. */
const OLYMPIC = [
  ['sprint', 'Athletics', 'running, jumping and throwing events'], ['swimming', 'Swimming', 'freestyle, backstroke, breaststroke, butterfly'],
  ['gym', 'Gymnastics', 'floor, beam, rings and vault'], ['roadrace', 'Cycling', 'road, track, mountain bike and BMX'],
  ['rowing', 'Rowing', 'crews race in long, narrow boats'], ['fencing', 'Fencing', 'duels with swords: foil, épée and sabre'],
  ['weight', 'Weightlifting', 'the snatch and the clean and jerk'], ['marathon', 'Marathon', 'a road race of 42.195 km']
];
const TERMS = {
  run: [['pace', 'how fast you run, in minutes per kilometre'], ['stamina', 'the energy to keep going for a long time'], ['sprint', 'to run as fast as you can over a short distance'],
    ['endurance', 'the ability to continue an effort for a long time'], ['personal best', 'your fastest or strongest result so far'], ['interval training', 'alternating fast and slow efforts']],
  cyc: [['peloton', 'the main group of riders in a race'], ['cadence', 'how many times you turn the pedals per minute'], ['time trial', 'a race against the clock, rider by rider'],
    ['climb', 'a steep road that goes uphill'], ['bike lane', 'a road lane for cyclists only'], ['commuting', 'travelling to work every day']],
  cf: [['WOD', 'workout of the day'], ['burpee', 'a squat, a jump and a push-up in one move'], ['kettlebell', 'a heavy iron ball with a handle'],
    ['reps', 'the number of times you repeat an exercise'], ['box', 'the name for a CrossFit gym'], ['AMRAP', 'as many rounds as possible in a set time']],
  hh: [['balanced diet', 'eating a healthy mix of foods'], ['hydration', 'drinking enough water'], ['sleep routine', 'going to bed and waking up at regular times'],
    ['mindfulness', 'paying attention to the present moment, to reduce stress'], ['active recovery', 'light exercise on rest days'], ['step count', 'the number of steps you walk each day']]
};
const chipRow = (id, list) => `<div class="mv-chips" id="${id}">${list.map(([t, d]) => `<button class="mv-chip" data-d="${d}">${t}</button>`).join('')}</div>`;

/* Slide 4 and 5 data. */
const SORT_ZONES = [['r', 'Pronoun required', 'the pronoun is the subject of the relative clause'], ['o', 'Pronoun can be left out', 'the pronoun is the object of the relative clause']];
const SORT = [
  ['The runner who won the race trains at dawn.', 'r'], ['The sport that I love most is cycling.', 'o'], ['A habit which improves your sleep is worth keeping.', 'r'],
  ['The programme which she follows is online.', 'o'], ['The athletes whom we admire train twice a day.', 'o'], ['Cyclists who ride daily live longer.', 'r']
];

/* Slide 8: combine the sentences. */
const COMBINE = [
  ['Marta is a runner. Her coach is a former Olympian.', 'Marta is a runner whose coach is a former Olympian.'],
  ['The programme is simple. I follow it.', 'The programme (that / which) I follow is simple.'],
  ['Ana is a coach. I trained with her.', 'Ana is a coach with whom I trained. / Ana is a coach (who) I trained with.'],
  ['The athletes train twice a day. We admire them.', 'The athletes (whom / who / that) we admire train twice a day.'],
  ['CrossFit boxes are growing. They offer group classes.', 'CrossFit boxes, which offer group classes, are growing.'],
  ['Many people choose cycling. Their commute is long.', 'Many people whose commute is long choose cycling.']
];

/* Slide 9: production topics. */
const SUBJECTS = [
  { k: 'running', t: 'The running boom', prompts: ['Then: how did people exercise a generation ago? Who ran, and why?', 'Now: describe the runners <i>whom</i> you see today, or the people <i>whose</i> lifestyle has changed.', 'Contrast and opinion: is this a lasting lifestyle change or a passing trend?'] },
  { k: 'cycling', t: 'Cycling to work', prompts: ['Then: how did people in your city commute?', 'Now: describe the cyclists <i>who</i> use bike lanes, or the cities <i>whose</i> streets have changed.', 'Contrast and opinion: will cycling replace cars?'] },
  { k: 'kettlebell', t: 'CrossFit and group workouts', prompts: ['Then: what was a typical gym session like?', 'Now: describe the people <i>whom</i> CrossFit attracts, and the classes (<i>that</i>) they join.', 'Contrast and opinion: is group training better than training alone?'] },
  { k: 'fruit', t: 'Healthy habits', prompts: ['Then: how did your parents or grandparents eat and sleep?', 'Now: which habits (<i>that</i>) people follow today are new? Describe someone <i>whose</i> routine is very healthy.', 'Contrast and opinion: are we really healthier, or just more aware?'] },
  { k: 'sprint', t: 'Olympic sports for everyone', prompts: ['Then: who practised Olympic sports in the past?', 'Now: which sports (<i>which</i>) ordinary people try today? Name athletes <i>whom</i> you admire.', 'Contrast and opinion: do the Olympics inspire people to exercise?'] },
  { k: 'swimming', t: 'Swimming then and now', prompts: ['Then: how did people learn to swim or train?', 'Now: describe a swimmer <i>whose</i> training is very modern, or pools <i>that</i> are always busy.', 'Contrast and opinion: why do some sports become popular again?'] },
  { k: 'weight', t: 'Home workouts and gadgets', prompts: ['Then: what did you need to get fit?', 'Now: describe the apps or gadgets (<i>that</i>) people use, and users <i>whose</i> habits have changed.', 'Contrast and opinion: do gadgets help or distract us?'] },
  { k: 'marathon', t: 'Marathons for everyone', prompts: ['Then: who ran marathons a few decades ago?', 'Now: describe the participants <i>whom</i> you see in city races, and runners <i>whose</i> goals are personal.', 'Contrast and opinion: is the marathon a lifestyle or a fashion?'] }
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
        <div class="so-class"><span>Advanced · Week 5.1</span><span class="topic">Health and fitness</span></div>
        <div class="hero-strip">${['sprint', 'roadrace', 'swimming', 'running'].map(k => img(k, '')).join('')}</div>
      </div>
      <h3 style="margin:6px 0 0">${ic('target')} Today’s objective</h3>
      <div class="grid-1">
        ${OBJECTIVES.map(([icon, t]) => `<div class="card center objective-one"><div class="icon-badge" style="margin:0 auto 14px">${ic(icon)}</div><p>${t}</p></div>`).join('')}
      </div>`,
    notes: `
      <p class="when">0:00–0:02 · 2 min · a 40-minute class</p>
      <ul>
        <li>Welcome students to SMART ONLINE. Spin the wheel (<kbd>R</kbd>): one student reads the objective.</li>
        <li>Hook: “How did your grandparents stay fit? And you? What has changed?” Take two quick answers. Don’t explain any grammar.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Natural answers about lifestyle change: “They walked everywhere; I go to the gym.” Cameras on, “Hello!” in the chat.</li></ul>
      <h4>Materials</h4>
      <ul>${CREDITS_NOTE}</ul>`
  },

  /* ---------------- 2 ---------------- */
  {
    section: 'warm', start: 2, dur: 3, title: 'Warm-up: changing lifestyles',
    body: () => `
      <h1>Lifestyles <em>then and now</em></h1>
      <p class="lead big"><b>Look at the photos and answer the questions.</b> What was life like before? What is the trend now? Click <b>Then → Now</b> to compare.</p>
      ${warmMasonry()}
      <p class="pf-credit" style="text-align:center">Photos: Wikimedia Commons, free licences (credits in the teacher notes).</p>
      ${picker('warm', { label: 'Who answers?' })}`,
    notes: `
      <p class="when">0:02–0:05 · 3 min · warm-up: identify changing lifestyles and current trends (no grammar explanation)</p>
      <ul>
        <li>Spin the wheel: the student chooses a photo, answers the question and says what changed.</li>
        <li>Click <b>Then → Now</b> to show a general contrast. Ask: “Do you agree? Is it the same in your country?”</li>
        <li>Don’t correct grammar. Note any relative clauses you hear (<i>people who…, something that…</i>); they come back on slides 4 and 5.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Running clubs · cycling to work · CrossFit and group workouts · balanced diets · Olympic sports · home workouts. The “then → now” lines are general trends: accept personal examples and opinions.</li></ul>
      <h4>Materials</h4>
      <ul>${CREDITS_NOTE}</ul>`
  },

  /* ---------------- 3 ---------------- */
  {
    section: 'pres', start: 5, dur: 3, title: 'Vocabulary: Olympic sports, running, cycling, CrossFit, healthy habits',
    body: () => `
      <h1>Sports and <em>healthy habits</em></h1>
      <h3>🥇 Olympic sports</h3>
      <div class="strip">${OLYMPIC.map(([k, n, d]) => `<figure>${img(k, n)}<figcaption>${n}<small>${d}</small></figcaption></figure>`).join('')}</div>
      <h3>🏃 Running · click a word!</h3>${chipRow('t-run', TERMS.run)}
      <h3>🚴 Cycling · click a word!</h3>${chipRow('t-cyc', TERMS.cyc)}
      <h3>🏋️ CrossFit · click a word!</h3>${chipRow('t-cf', TERMS.cf)}
      <h3>🥗 Healthy habits · click a word!</h3>${chipRow('t-hh', TERMS.hh)}
      <div class="term-def" id="tm-def">${ic('hand-pointing')} Click a word to see what it means.</div>
      <p class="pf-credit" style="text-align:center">Photos: Wikimedia Commons, free licences (credits in the teacher notes).</p>`,
    mount: root => {
      const def = $('#tm-def', root);
      $$('.mv-chip', root).forEach(b => b.addEventListener('click', () => {
        $$('.mv-chip', root).forEach(x => x.classList.remove('on')); b.classList.add('on');
        def.innerHTML = `<b>${b.textContent}</b>: ${b.dataset.d}`;
      }));
    },
    notes: `
      <p class="when">0:05–0:08 · 3 min · presentation: vocabulary</p>
      <ul>
        <li><b>Olympic sports (1 min):</b> read the names chorally. Ask: “Which have you tried? Which would you like to watch live?”</li>
        <li><b>Terms (2 min):</b> click each chip to read the meaning. Ask for one personal sentence: “What is your <i>personal best</i>? Do you follow a <i>sleep routine</i>?”</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Students use the words in context: “My pace is slow but my stamina is good.” “I commute by bike.” “I do burpees on my WOD days.”</li></ul>
      <h4>Materials</h4>
      <ul>${CREDITS_NOTE}</ul>`
  },

  /* ---------------- 4 ---------------- */
  {
    section: 'pres', start: 8, dur: 5, title: 'Discover: required and optional relative pronouns',
    body: () => `
      <h1>Relative pronouns: <em>required or optional?</em></h1>
      <p class="lead big"><b>Dani and Sofia are talking about a new gym.</b> Click <b>Next message</b> and read their chat. Which pronouns do they use?</p>
      ${chat('gym', [
        { s: 'Dani', t: 'Have you met the coach [[key|who]] runs the new gym?' },
        { s: 'Sofia', t: 'The one [[key|whom]] everybody admires? I joined a class he teaches.' },
        { s: 'Dani', t: 'Great! The clients he trains are mostly office workers [[key|whose]] jobs keep them sitting all day.' },
        { s: 'Sofia', t: 'That’s the trend! The habits [[key|which]] changed my lifestyle started there.' }
      ], { right: 'Sofia', avatars: { Dani: 'barbell', Sofia: 'person-simple-run' }, title: 'Dani and Sofia', compact: true })}

      <p class="lead big" style="margin-top:20px"><b>Look at the examples in each group.</b> In which group can we leave out the pronoun?</p>
      <div class="pt-grid2">
        <div class="card rule-card"><h4>${ic('users-three')} Group A</h4>
          <p class="ex"><b class="sn">A1.</b> An athlete ${hl('who')} trains every morning needs good sleep.</p>
          <p class="ex"><b class="sn">A2.</b> A habit ${hl('which')} improves your sleep is worth keeping.</p>
          <p class="ex"><b class="sn">A3.</b> The coach ${hl('who')} designed the plan is Italian.</p></div>
        <div class="card rule-card r2"><h4>${ic('users-three')} Group B</h4>
          <p class="ex"><b class="sn">B1.</b> The routine ${hl('(that)')} she follows is simple.</p>
          <p class="ex"><b class="sn">B2.</b> The sport ${hl('(which)')} I love most is cycling.</p>
          <p class="ex"><b class="sn">B3.</b> The runners ${hl('(whom)')} we admire train twice a day.</p></div>
      </div>
      <div class="card"><h4>${ic('lightbulb')} Think and talk</h4><p class="small">What comes <b>after</b> the pronoun in Group A (a verb or a new subject)? What comes after the pronoun in Group B? Why can we leave the pronoun out in one group but not in the other? Don’t answer yet: click <b>Show what we discovered</b>.</p></div>
      ${reveal('Show what we discovered', `<div class="card tint discovery"><h4>${ic('lightbulb')} What we discovered: required and optional relative pronouns</h4>
        <div class="table-wrap"><table>
          <tr><th>The pronoun is…</th><th>Pronoun</th><th>Example</th></tr>
          <tr><td><b>the subject</b> of the relative clause (a verb follows)</td><td><b>required</b>: who, which, that</td><td><i>An athlete <b>who</b> trains every morning…</i></td></tr>
          <tr><td><b>the object</b> of the relative clause (a new subject follows)</td><td><b>optional</b>: it can be left out</td><td><i>The routine (<b>that</b>) <u>she</u> follows is simple.</i></td></tr>
          <tr><td>in a <b>non-defining</b> clause (with commas)</td><td><b>always required</b>; never <i>that</i></td><td><i>Ben, <b>who</b> is a coach, has a gym.</i></td></tr>
        </table></div>
        <p class="note">Quick test: if a <b>verb</b> comes right after the pronoun, you need it; if a <b>noun or pronoun</b> comes next, you can leave it out. <b>Whom</b> is the formal object pronoun (<i>the runners whom we admire</i>); in speech we use <i>who, that</i> or nothing.</p>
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
      <p class="when">0:08–0:13 · 5 min · presentation (inductive): required and optional relative pronouns</p>
      <ul>
        <li><b>Situation (1 min):</b> click <b>Next message</b> to read the chat between Dani and Sofia, then <b>Highlight today’s words</b>. Ask: “Which pronouns do you see? Which one is new for you: <i>whom</i> or <i>whose</i>?” Don’t explain yet.</li>
        <li><b>Notice (1 min 30 s):</b> groups A and B. Students discuss in pairs (breakout) or in the chat what comes after the pronoun. Collect ideas <b>without</b> confirming.</li>
        <li><b>Discover (1 min):</b> click <b>Show what we discovered</b>. Give the quick test: verb after the pronoun = required; new subject = optional.</li>
        <li><b>Sort (1 min 30 s):</b> spin the wheel; the student reads a sentence, says “required” or “can be left out”, clicks the sentence and then its box. A wrong box shakes.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>A: pronoun = subject, a verb follows, required · B: pronoun = object, a subject follows, optional. Sorting: required – runner who won, habit which improves, cyclists who ride · can be left out – sport that I love, programme which she follows, athletes whom we admire. Typical errors: “the routine she follows it”, “the athlete who he trains”, leaving out a subject pronoun.</li></ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 5 ---------------- */
  {
    section: 'pres', start: 13, dur: 5, title: 'Discover: whom and whose',
    body: () => `
      <h1><em>Whom</em> and <em>whose</em></h1>
      <div class="banner">${img('swimming', 'Swimmers at an Olympic pool')}</div>
      <p class="lead big"><b>Look at the examples in each group.</b> What does each highlighted word replace? What kind of word follows <i>whose</i>?</p>
      <div class="pt-grid3">
        <div class="card rule-card"><h4>${ic('users-three')} Group A</h4>
          <p class="ex"><b class="sn">A1.</b> The coach ${hl('whom')} she trusts designed the plan.</p>
          <p class="ex"><b class="sn">A2.</b> The athletes ${hl('whom')} we admire train twice a day.</p>
          <p class="ex"><b class="sn">A3.</b> He is the cyclist ${hl('whom')} the team chose.</p></div>
        <div class="card rule-card r2"><h4>${ic('users-three')} Group B</h4>
          <p class="ex"><b class="sn">B1.</b> The coach ${hl('with whom')} I trained is retired.</p>
          <p class="ex"><b class="sn">B2.</b> The athlete ${hl('to whom')} she wrote answered at once.</p>
          <p class="ex"><b class="sn">B3.</b> The people ${hl('for whom')} the programme is designed are beginners.</p></div>
        <div class="card rule-card r3"><h4>${ic('users-three')} Group C</h4>
          <p class="ex"><b class="sn">C1.</b> A runner ${hl('whose')} shoes are light runs faster.</p>
          <p class="ex"><b class="sn">C2.</b> Clients ${hl('whose')} jobs keep them sitting need breaks.</p>
          <p class="ex"><b class="sn">C3.</b> The app ${hl('whose')} data tracks my sleep is new.</p></div>
      </div>
      <div class="card"><h4>${ic('lightbulb')} Think and talk</h4><p class="small">Which group refers to <b>possession</b> (his / her / their / its)? In Groups A and B, is <i>whom</i> the subject or the object? What comes <b>before</b> <i>whom</i> in Group B? Don’t answer yet: click <b>Show what we discovered</b>.</p></div>
      ${reveal('Show what we discovered', `<div class="card tint discovery"><h4>${ic('lightbulb')} What we discovered: whom and whose</h4>
        <div class="pt-grid3">
          <div class="card rule-card"><h4>Group A: whom</h4><span class="formula">noun + whom + subject + verb</span><p class="ex"><b>Whom</b> is the formal <b>object</b> pronoun for people. It can be replaced by <i>who</i> or <i>that</i>, or left out: <i>The coach she trusts…</i></p></div>
          <div class="card rule-card r2"><h4>Group B: preposition + whom</h4><span class="formula">preposition + whom</span><p class="ex">After a preposition, formal English needs <b>whom</b>: <i>the coach with whom I trained</i>. In speech: <i>the coach (who) I trained with</i>.</p></div>
          <div class="card rule-card r3"><h4>Group C: whose</h4><span class="formula">noun + whose + noun</span><p class="ex"><b>Whose</b> shows possession (his, her, their, its) and is always followed by a <b>noun</b>. It is <b>never left out</b>.</p></div>
        </div>
        <p class="note"><b>Whom</b> and <b>whose</b> are used for people; <b>whose</b> can also be used for things (<i>the app whose data tracks sleep</i>). Don’t use an article after <i>whose</i>: <s>whose the shoes</s> → <i>whose shoes</i>. In a <b>non-defining</b> clause, whom and whose are used with commas: <i>Ben, whose gym is new, is a coach.</i></p>
      </div>`)}
      <h3>Now write it: type the missing word in each gap</h3>
      ${opengap('wg', `Years ago, the people ___ we saw in gyms were mostly athletes. Today, the clients ___ jobs keep them sitting all day are the main trend. I talked to a coach with ___ I trained years ago. The app ___ data tracks my sleep is very popular. The runners ___ she trains are mostly beginners.`, [
        { a: ['whom', 'who', 'that'], fb: 'object pronoun: whom (formal) / who / that' },
        { a: ['whose'], fb: 'possession: whose jobs' },
        { a: ['whom'], fb: 'after a preposition: with whom' },
        { a: ['whose'], fb: 'possession: whose data' },
        { a: ['whom', 'who', 'that'], fb: 'object pronoun: whom (formal) / who / that' }
      ])}`,
    notes: `
      <p class="when">0:13–0:18 · 5 min · presentation (inductive): whom and whose</p>
      <ul>
        <li><b>Notice (2 min):</b> look at the three groups. Students discuss in pairs (breakout) or in the chat: what does each word replace? What follows <i>whose</i>? What comes before <i>whom</i> in Group B? Collect ideas <b>without</b> confirming.</li>
        <li><b>Discover (1 min 30 s):</b> click <b>Show what we discovered</b>. Link with slide 4: <i>whom</i> is an object, so it can be left out; <i>whose</i> is possessive and never left out.</li>
        <li><b>Write (1 min 30 s):</b> each student types one or two gaps (use the wheel) and explains the choice. Click <b>Check answers</b>.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>A: whom = object for people · B: preposition + whom · C: whose + noun = possession. Gaps: whom / who / that · whose · whom · whose · whom / who / that. Typical errors: “whose the”, “the coach with who I trained” (formal), “whom” as a subject (“the man whom lives”), using <i>that</i> after a comma.</li></ul>
      <h4>Materials</h4>
      <ul>${CREDITS_NOTE}</ul>`
  },

  /* ---------------- 6 ---------------- */
  {
    section: 'pres', start: 18, dur: 3, title: 'Listen: Fit Lives',
    body: () => `
      <h1>Fit <em>Lives</em></h1>
      <p class="lead big"><b>Clara interviews Ben, a coach.</b> Listen and answer: how have Ben’s clients changed? Which activities and habits does he mention?</p>
      ${player('FL')}
      <div class="row"><span class="scoreboard">Card <b id="fc-n">1/3</b></span><button class="btn ghost" id="fc-reset">${ic('arrow-counter-clockwise')} Restart</button></div>
      <div class="fc-stage" id="fc-stage"></div>
      ${reveal('Show the script', `<div class="card tint"><p>${CLIPS.FL.lines.map(l => `<b>${l.s}:</b> ${l.t.replace(MARK_RE, '<span class="mk mk-key">$2</span>')}`).join('<br>')}</p></div>`, 'btn ghost')}`,
    mount: root => {
      const stage = $('#fc-stage', root), nEl = $('#fc-n', root);
      let i = 0, ok = 0;
      const show = () => {
        nEl.textContent = `${Math.min(i + 1, FC.length)}/${FC.length}`;
        if (i >= FC.length) {
          stage.innerHTML = `<div class="card fc-end"><h2>${ok}/${FC.length} correct</h2><p class="muted">Now read the script and find the relative pronouns.</p></div>`;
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
      <p class="when">0:18–0:21 · 3 min · listening: relative pronouns in a short radio interview (about 30 seconds)</p>
      <ul>
        <li><b>First listening:</b> gist. Ask: “What has changed in Ben’s gym?”</li>
        <li><b>Second listening:</b> students answer each flying card (A / B / C); after the answer the card flies away and the next one comes.</li>
        <li>Show the script and ask students to find the relative pronouns (<i>whose, whom, whose, which, that</i>) and the one that has been left out (<i>the clients (that) I see</i>).</li>
        <li>The clip is short and fictional (natural neural voices, recorded as audio/FL.mp3). If it does not play, read the script aloud.</li>
      </ul>
      <h4>Script</h4>
      <ul><li><b>Clara:</b> Welcome to Fit Lives. Today my guest is Ben, a coach whose gym has doubled in size this year.</li>
      <li><b>Ben:</b> Thanks, Clara. Thirty years ago, the people whom I trained were mostly athletes. Now the clients I see are office workers whose days are spent sitting down.</li>
      <li><b>Clara:</b> And what are these new clients choosing?</li>
      <li><b>Ben:</b> Running, cycling and CrossFit: activities which feel social. But the habit that matters most is still sleep!</li></ul>
      <h4>Expected responses</h4>
      <ul><li>1-A, 2-A, 3-C.</li></ul>
      <h4>Materials</h4>
      <ul><li>Audio plays from audio/FL.mp3. Use headphones or share the computer sound in the video call.</li></ul>`
  },

  /* ---------------- 7 ---------------- */
  {
    section: 'prac', start: 21, dur: 4, title: 'Controlled practice: choose the right pronoun',
    body: () => `
      <h1>Choose the <em>right pronoun</em></h1>
      <p class="lead big"><b>Complete the sentences. Click the right option for each gap.</b></p>
      ${gapfill('cp', [
        { t: 'A coach ___ trains Olympic athletes needs patience.', opts: ['who', 'whom', 'whose'], a: 'who' },
        { t: 'The athletes ___ we admire train twice a day.', opts: ['whom', 'whose', 'which'], a: 'whom' },
        { t: 'The runner ___ shoes were light won the race.', opts: ['whose', 'who', 'that'], a: 'whose' },
        { t: 'The routine ___ she follows is simple.', opts: ['that', 'whose', 'whom'], a: 'that' },
        { t: 'The sport ___ most people choose is running.', opts: ['which', 'whom', 'whose'], a: 'which' },
        { t: 'The coach with ___ I trained is retired.', opts: ['whom', 'who', 'whose'], a: 'whom' },
        { t: 'Cyclists ___ ride daily live longer.', opts: ['who', 'whom', 'whose'], a: 'who' },
        { t: 'She is a swimmer ___ speed is amazing.', opts: ['whose', 'who', 'whom'], a: 'whose' },
        { t: 'My coach, ___ is sixty, runs every day.', opts: ['who', 'that', 'whom'], a: 'who' },
        { t: 'The app, ___ data tracks my sleep, is new.', opts: ['whose', 'which', 'whom'], a: 'whose' }
      ], { buttons: true })}`,
    notes: `
      <p class="when">0:21–0:25 · 4 min · controlled practice: required and optional relative pronouns, whom and whose</p>
      <ul>
        <li><b>Think (30 s):</b> everyone reads silently and decides. No answers yet.</li>
        <li><b>Student turns:</b> spin the wheel; the student says the whole sentence and explains the choice (“<i>whose</i>, because it shows possession: her speed”). Click the option.</li>
        <li>For each answer ask: “Subject or object? Can the pronoun be left out? Is it possession?”</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>who · whom · whose · that · which · whom · who · whose · who · whose. Common errors: “whom” for a subject, “that” in a non-defining clause, “who’s” for “whose”.</li></ul>
      <h4>Materials</h4>
      <ul><li>None: the answer buttons are visible when sharing the screen.</li></ul>`
  },

  /* ---------------- 8 ---------------- */
  {
    section: 'prac', start: 25, dur: 4, title: 'Semi-controlled practice: combine the sentences',
    body: () => `
      <h1>Combine the <em>sentences</em></h1>
      <p class="lead big"><b>Join each pair of sentences with a relative pronoun.</b> Say it aloud, then click <b>Model</b>. More than one answer can be correct.</p>
      <div class="prompt-set">${COMBINE.map(([c, m]) => cueRow(c, m)).join('')}</div>
      <div class="card tint"><h4>${ic('chat-circle-dots')} Now about you</h4><p class="small">Say one sentence about your own lifestyle with <b>whom</b> or <b>whose</b>: <i>I have a friend whose…</i> · <i>The person with whom I train…</i></p></div>
      ${picker('combine', { label: 'Who answers?' })}`,
    notes: `
      <p class="when">0:25–0:29 · 4 min · semi-controlled practice: combine sentences with relative pronouns</p>
      <ul>
        <li>Spin the wheel: the student reads a pair, says the combined sentence aloud, then clicks <b>Model</b> to compare. Accept other correct answers (<i>who / that</i> for <i>whom</i>, a pronoun left out when it is an object).</li>
        <li>Ask which pronoun is required or optional in each answer.</li>
        <li>Finish with “Now about you”: two or three students say a personal sentence.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Models are on each row. Typical errors: “the routine which I follow it”, “a runner who his coach…”, “whose the coach”.</li></ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 9 ---------------- */
  {
    section: 'prod', start: 29, dur: 8, title: 'Production: then and now',
    body: () => `
      <h1>Then and now: <em>lifestyles and trends</em></h1>
      <p class="lead big"><b>One student at a time.</b> 1) Show a topic and read the three prompts. 2) Prepare your ideas. 3) Speak: <b>contrast</b> how people lived before with the current trend. Use relative pronouns, including <b>whom</b> and <b>whose</b>.</p>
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
          ${timerDemo(60, '1 · Prepare your ideas (1 min)', 'Make notes: then, now, and your opinion')}
          ${timerDemo(90, '2 · Speak (1 min 30 s)', 'Contrast then and now. Use at least one whom or whose and one optional pronoun')}
        </div>
      </div>
      <div class="card"><h4>${ic('chat-circle-dots')} Useful language</h4><p class="small">
        <b>Contrast:</b> Years ago… whereas nowadays… · While my parents used to…, people today… · By contrast, … · Unlike in the past, …<br>
        <b>Relative clauses:</b> people whom I know · a runner whose coach… · the habits (that) people follow · the coach with whom I trained<br>
        <b>Opinion:</b> I’d say it is a lasting change because… · It looks more like a passing trend, since…</p></div>`,
    mount: root => {
      const box = $('#pf-photo', root), info = $('#pf-info', root), btn = $('#pf-show', root), left = $('#pf-left', root);
      let deck = [], shown = 0;
      const shuffle = a => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(x => x[1]);
      const reset = () => { deck = shuffle(SUBJECTS.map((_, i) => i)); shown = 0; box.innerHTML = '<span class="pf-q">?</span>'; left.textContent = `0/${SUBJECTS.length} topics shown`; };
      btn.addEventListener('click', () => {
        if (!deck.length) reset();
        const s = SUBJECTS[deck.pop()]; shown++;
        box.innerHTML = img(s.k, s.t);
        info.innerHTML = `<h3 class="pf-name">${s.t}</h3><ol class="pf-src">${s.prompts.map(x => `<li>${x}</li>`).join('')}</ol><p class="pf-credit">Photo: ${credit(s.k)} · Wikimedia Commons</p>`;
        left.textContent = `${shown}/${SUBJECTS.length} topics shown`;
        confetti(15);
      });
      $('#pf-names', root).addEventListener('click', () => { if (typeof Wheel !== 'undefined') Wheel.open(); });
      reset();
    },
    notes: `
      <p class="when">0:29–0:37 · 8 min · production: then and now (individual speaking)</p>
      <ul>
        <li><b>Model (1 min):</b> click <b>Show a topic</b> yourself, start the 1-minute timer and think aloud: “A generation ago, people whose jobs were physical rarely exercised for fun. Nowadays the runners whom I see in the park are office workers. Running is a habit (that) people follow to relax…”. Then speak for 30 seconds.</li>
        <li><b>Turns (6 min):</b> click <b>Wheel of names</b> to choose the student, then <b>Show a topic</b>. <b>Step 1:</b> start the <b>1-minute preparation timer</b>; the student notes then, now and an opinion. <b>Step 2:</b> start the <b>90-second speaking timer</b>: the student contrasts the past lifestyle with the current trend, using <i>whom</i> or <i>whose</i> and an optional pronoun. Aim for 3–4 students.</li>
        <li><b>Feedback (1 min):</b> correct only the key structures (<i>whose</i> + noun, <i>whom</i> as an object, no pronoun after a subject pronoun). Give each student one positive comment.</li>
        <li><b>Short on time:</b> everyone prepares at the same time and two students speak; the rest write one contrast sentence with <i>whose</i> in the chat (waterfall <kbd>W</kbd>).</li>
        <li>The prompts are speaking prompts, not facts: the student may add personal knowledge and opinions.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>“A generation ago, people whose jobs were physical rarely went running for fun, whereas nowadays the office workers whom I see in the park run before work. Cycling is a habit (that) more and more people follow. I’d say it is a lasting change, since cities whose streets are safer keep attracting cyclists.”</li></ul>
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
          <h4>${ic('target')} Today’s objective: can you do it? Vote!</h4>
          ${OBJECTIVES.map(([icon, t], i) => `<div class="obj-vote" data-objvote="${i}">
            <p><span class="icon-badge">${ic(icon)}</span><span>${t}</span></p>
            <div class="obj-vote-btns">${VOTES.map(([e, label], k) => `<button data-v="${k}" title="Add a vote"><span>${e}</span><small>${label}</small><b>0</b><i class="obj-vote-bar"></i></button>`).join('')}</div>
          </div>`).join('')}
          <div class="row"><button class="btn ghost" data-act="votes-reset">${ic('arrow-counter-clockwise')} Reset votes</button><span class="small muted">Click a button to add one vote.</span></div>
        </div>
        <div class="card" style="display:grid;gap:12px;align-content:start">
          <h4>${ic('house-line')} Homework</h4>
          <ul class="check-list">
            <li><label><input type="checkbox" data-hw="a"><span><b>Practice online:</b> <a href="https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference/relative-pronouns-relative-clauses" target="_blank" rel="noopener">British Council: Relative pronouns and relative clauses</a>. Read about <i>whom</i>, <i>whose</i> and leaving out the pronoun, then do the exercises.</span></label></li>
            <li><label><input type="checkbox" data-hw="b"><span><b>Practice online:</b> <a href="https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/relative-clauses-non-defining-relative-clauses" target="_blank" rel="noopener">British Council: Relative clauses: non-defining relative clauses</a>. Then write 6 sentences about lifestyles then and now, using <i>whom</i> and <i>whose</i>.</span></label></li>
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
        <h4 style="justify-content:center;font-size:clamp(24px,3vw,36px);font-weight:900">Keep moving, sleep well and see you at SMART ONLINE! 🏃🚴💪</h4>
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
      $('[data-act=download]', root).addEventListener('click', () => downloadText('Advanced-Week-5-1-Homework.txt', HOMEWORK_TEXT));
    },
    notes: `
      <p class="when">0:37–0:40 · 3 min</p>
      <ul>
        <li><b>Vote:</b> one student reads the objective. Students tell you in the chat (or with 1, 2 or 3 fingers) if it is <i>Not yet</i>, <i>Almost</i> or <i>I’ve got it</i>. Click the button once for each vote; the bars show the class result. If many say “Not yet”, give one more example.</li>
        <li>Share 2–3 errors you noted on slides 7–9 and let the class correct them.</li>
        <li><b>Class feedback:</b> share the feedback link (the button opens the form) and give students one minute to answer.</li>
        <li>Show the two websites; send the downloaded sheet with the links after class.</li>
      </ul>
      <h4>Materials</h4>
      <ul><li>Homework sheet (download button), the websites and the class feedback link.</li></ul>`
  }
];

const HOMEWORK_TEXT = `SMART ONLINE · ADVANCED · WEEK 5.1 · HEALTH AND FITNESS · HOMEWORK

PRACTICE ONLINE (free)
   1) British Council - Relative pronouns and relative clauses
      https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference/relative-pronouns-relative-clauses
      Read about whom, whose and leaving out the pronoun, then do the exercises.
   2) British Council - Relative clauses: non-defining relative clauses
      https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/relative-clauses-non-defining-relative-clauses
   Then write 6 sentences about lifestyles then and now, using whom and whose.

Useful patterns
   Required or optional pronoun:
      subject of the clause (a verb follows)        required: An athlete who trains every morning... / A habit which improves your sleep...
      object of the clause (a subject follows)      optional: The routine (that) she follows is simple. / The runners (whom) we admire...
      non-defining clause (commas)                  always required, never "that": Ben, who is a coach, has a new gym.
   Whom: the formal object pronoun for people     The coach whom she trusts... / the coach with whom I trained (informal: the coach (who) I trained with)
   Whose: possession (his, her, their, its) + noun  A runner whose shoes are light... / The app whose data tracks my sleep...  (never left out; no article after whose)
   Contrast then and now: Years ago... whereas nowadays... · While my parents used to..., people today... · By contrast, ...
   Vocabulary: Olympic sports (athletics, swimming, gymnastics, cycling, rowing, fencing, weightlifting, marathon); running (pace, stamina, endurance, personal best);
      cycling (peloton, cadence, time trial, bike lane); CrossFit (WOD, burpee, kettlebell, reps, box, AMRAP); healthy habits (balanced diet, hydration, sleep routine, mindfulness, active recovery, step count).
`;
