'use strict';

/* No audio in this class: the story is a comic strip on screen. */
const CLIPS = {};

/* Sofía is moving to Toronto; Leo has lived there for three years (slide 3).
   Each panel: a picture (people + props) and speech bubbles. [[key|…]] = today's language. */
const COMIC = [
  { place: 'Bogotá · October', c: '#FF5400', people: ['sofia'], props: ['💻', '🎉'], says: [
    ['Sofía', 'I [[key|applied for]] a job in Toronto in March… and I GOT IT! It’s a [[key|well-paid job]] with a [[key|two-year contract]]!'] ] },
  { place: 'Bogotá · December', c: '#FFBD00', people: ['sofia'], props: ['📦', '🚗'], says: [
    ['Sofía', 'By the time I get on the plane, I [[key|will have sold]] my car and I [[key|will have packed]] my whole life into two suitcases!'] ] },
  { place: 'Video call · Toronto ↔ Bogotá', c: '#390099', people: ['leo', 'sofia'], props: ['📱'], says: [
    ['Leo', 'Congratulations! I’m so [[key|proud of]] you! Where are you going to live?'],
    ['Sofía', 'In a [[key|two-bedroom apartment]] downtown. I can [[key|pay for]] it with my new salary.'] ] },
  { place: 'Toronto · −20°C', c: '#FF0054', people: ['sofia', 'leo'], props: ['🥶', '❄️'], says: [
    ['Sofía', 'I’m a little [[key|worried about]] the winter… and I’m [[key|afraid of]] feeling lonely.'],
    ['Leo', 'You’ll [[key|adapt to]] it! [[key|If I had bought]] my coat in Toronto, I [[key|wouldn’t be freezing]] in this cheap one now!'] ] },
  { place: 'Leo’s top tips', c: '#9E0059', people: ['leo'], props: ['🛂', '🏃'], says: [
    ['Leo', '[[key|If I were]] more organized, I [[key|wouldn’t have lost]] my passport on my first day!'],
    ['Leo', 'And [[key|if I hadn’t joined]] a running club, I [[key|wouldn’t have]] so many Canadian friends today.'] ] },
  { place: 'El Dorado Airport · January 10', c: '#390099', people: ['sofia'], props: ['✈️', '🧳'], says: [
    ['Sofía', 'It’s a [[key|14-hour trip]]. I’ll be exhausted when I land because I [[key|will have been traveling]] all day!'],
    ['Leo', '[[key|If you had told]] me earlier, I [[key|would be picking]] you up… but I’ll be in Mexico! By June, you [[key|will have been living]] there for six months! 💪'] ] }
];
const comicPanel = (p, i) => `
  <figure class="comic-panel" data-panel="${i}" style="--c:${p.c};--k:${i}">
    <span class="comic-n">${i + 1}</span>
    <div class="comic-pic">
      <span class="wonder-place">${ic('map-pin', 'fill')} ${p.place}</span>
      <span class="comic-props">${p.props.map((e, k) => `<span style="--k:${k}">${e}</span>`).join('')}</span>
      <span class="comic-people">${p.people.map(n => face(n)).join('')}</span>
    </div>
    <div class="comic-says">${p.says.map(([who, t]) => `<p class="comic-bub ${who === 'Leo' ? 'leo' : ''}"><b>${who}:</b> ${parseMarks(t)}</p>`).join('')}</div>
    <button class="comic-cover" data-open>${ic('eye', 'fill')} What do they say?</button>
  </figure>`;

/* Slide 3: Leo’s notes. Some are wrong: students flip the card to check. */
const NOTES = [
  ['Sofía applied for the job in March.', true, 'Correct!'],
  ['Her new apartment has three bedrooms.', false, 'It’s a <b>two-bedroom</b> apartment.'],
  ['By January 10, she will have sold her car.', true, 'Correct!'],
  ['She’s worried about the food in Canada.', false, 'She’s worried about <b>the winter</b> and afraid of <b>feeling lonely</b>.'],
  ['Leo is cold now because his coat is cheap.', true, 'Correct! He didn’t buy it in Toronto.'],
  ['Leo lost his passport because he isn’t very organized.', true, 'Correct!'],
  ['Leo will pick Sofía up at the airport.', false, 'No: he’ll be <b>in Mexico</b> that week.'],
  ['By June, she will have been living in Toronto for a year.', false, 'For <b>six months</b>.']
];
const flipCards = () => `<div class="flip-grid">${NOTES.map(([t, ok, fb], i) => `
  <button class="flip" data-flip style="--k:${i}">
    <span class="flip-in">
      <span class="flip-front"><span class="flip-pin">📌</span>${t}</span>
      <span class="flip-back ${ok ? 'ok' : 'no'}"><b>${ok ? '✔ True' : '✘ False'}</b><span>${fb}</span></span>
    </span>
  </button>`).join('')}</div>`;

/* ============================================================
   Slides
   section: warm | pres | prac | prod
   start / dur in minutes from lesson start
   ============================================================ */
const SECTIONS = {
  warm: { name: 'Warm-up', color: '#FF5400', icon: 'fire' },
  pres: { name: 'Presentation', color: '#390099', icon: 'magnifying-glass' },
  prac: { name: 'Practice', color: '#FF0054', icon: 'pencil-simple-line' },
  prod: { name: 'Production', color: '#9E0059', icon: 'chats-teardrop' }
};

// Palette: Navy Electric #390099 · Dark Raspberry #9E0059 · Hot Fuchsia #FF0054 · Blaze Orange #FF5400 · Amber Gold #FFBD00
const THEME = {
  '--bg': '#FFFFFF',
  '--dots': '#E4DAF3',
  '--surface-2': '#FFF7E0',
  '--line': '#E6DCF3',
  '--line-strong': '#D2C2EA',
  '--muted': '#5E5670',
  '--ink': '#1C1233',
  '--sun': '#FFBD00',
  '--key-bg': '#FFE8A3',
  '--brand': '#390099',
  '--brand-dark': '#22005C',
  '--blob-2': '#FF0054',
  '--title-font': '"Fredoka", "Nunito", system-ui, sans-serif',
  '--title-weight': '600'
};

// Top-bar rotation button: "Student: S1" (press E for the next student).
const EXPLAINER_LABEL = 'Student';
const EXPLAINER_ICON = 'student';

const hl = w => `<span class="mk mk-key">${w}</span>`;

const OBJECTIVES = [
  ['calendar-check', 'Talk about an event or action that will be completed in the future.'],
  ['airplane-tilt', 'Provide travel tips using mixed conditionals in context for explaining different experiences while traveling.']
];

const faceRow = (names, size = 84, labels = true) => `<div class="face-row pop" style="--size:${size}px">${names.map((n, k) => `<div class="face" style="--k:${k}">${face(n)}${labels ? CAST[n].label : ''}</div>`).join('')}</div>`;
const resetBtn = (id, label = 'Reset answers') => `<div class="row"><button class="btn ghost" data-reset-choices="${id}">${ic('arrow-counter-clockwise')} ${label}</button></div>`;

/* ---------- Pictures ---------- */
/* Slide 2: four destinations, each with a compound adjective in the caption. */
const DESTINATIONS = [
  { city: 'Toronto, Canada', emoji: '🍁', c: '#FF0054', who: 'sofia', cap: 'a <b>14-hour</b> trip · a <b>two-bedroom</b> apartment' },
  { city: 'Madrid, Spain', emoji: '💃', c: '#FF5400', who: 'luis', cap: 'a <b>10-hour</b> flight · a <b>well-paid</b> job' },
  { city: 'Tokyo, Japan', emoji: '🗼', c: '#390099', who: 'kenji', cap: 'a <b>two-year</b> contract · a <b>world-famous</b> city' },
  { city: 'Sydney, Australia', emoji: '🦘', c: '#9E0059', who: 'amira', cap: 'a <b>30-hour</b> trip · a <b>sun-loving</b> lifestyle' }
];
const destCard = (d, i) => `
  <figure class="wonder-card dest-card" style="--c:${d.c};--k:${i}">
    <div class="wonder-pic"><span class="wonder-place">${ic('map-pin', 'fill')} ${d.city}</span><span class="dest-plane">${ic('airplane-tilt', 'fill')}</span><span class="dest-emoji">${d.emoji}</span><span class="scene-face">${face(d.who)}</span></div>
    <figcaption>${d.cap}</figcaption>
  </figure>`;

/* Slide 4: Sofía's timeline. */
const timeline = () => `
  <div class="card tl">
    <div class="tl-line"><span class="tl-fill"></span>
      <span class="tl-dot" style="--x:2%"></span>
      <span class="tl-dot" style="--x:40%;--dc:#FF5400"></span>
      <span class="tl-dot" style="--x:96%;--dc:#FF0054"></span>
      <span class="tl-span" style="--x1:40%;--x2:96%;--dc:#FF0054"></span>
      <span class="tl-label up" style="--x:6%"><span class="tl-ic">📍</span>NOW<small>October</small></span>
      <span class="tl-label up" style="--x:40%"><span class="tl-ic">✈️</span>January 10<small>Sofía flies</small></span>
      <span class="tl-label up" style="--x:90%"><span class="tl-ic">☀️</span>June<small>six months later</small></span>
      <span class="tl-label down" style="--x:22%"><small>sell the car · pack · say goodbye</small></span>
      <span class="tl-label down" style="--x:68%"><small>living in Toronto… living… living…</small></span>
    </div>
  </div>`;

/* Slide 5: Leo's travel stories (mixed conditionals). */
const STORIES = [
  { icon: 'identification-card', emoji: '😱', c: '#390099', who: 'leo', place: 'Day 1 · the airport', cap: `If I ${hl('were')} more organized, I ${hl('wouldn’t have lost')} my passport.` },
  { icon: 'plug', emoji: '🔋', c: '#FF5400', who: 'leo', place: 'The hotel · no adapter', cap: `If I ${hl('had packed')} an adapter, my phone ${hl('wouldn’t be')} dead now.` },
  { icon: 'snowflake', emoji: '🥶', c: '#FF0054', who: 'leo', place: 'Toronto · −20°C', cap: `If I ${hl('had bought')} a good coat, I ${hl('wouldn’t be')} freezing now.` },
  { icon: 'train', emoji: '🤷', c: '#9E0059', who: 'leo', place: 'Montreal · the train', cap: `If I ${hl('spoke')} French, I ${hl('would have understood')} the announcement.` }
];
const storyCard = (s, i) => `
  <figure class="wonder-card" style="--c:${s.c};--k:${i}">
    <div class="wonder-pic"><span class="wonder-place">${ic('map-pin', 'fill')} ${s.place}</span><span class="wonder-ic">${ic(s.icon, 'fill')}</span><span class="pic-emoji" style="--k:${i}">${s.emoji}</span>${face(s.who)}</div>
    <figcaption>${s.cap}</figcaption>
  </figure>`;

/* Slide 8: picture prompts (semi-controlled speaking). */
const PROMPTS = [
  { icon: 'calendar-dots', emoji: '🗓️', c: '#390099', who: 'luis', place: 'Madrid · Dec 31', cue: 'Luis moved to Madrid on July 1. → <b>By December 31…</b> (live / six months)', model: 'By December 31, Luis will have been living in Madrid for six months.' },
  { icon: 'suitcase-rolling', emoji: '💸', c: '#FF5400', who: 'omar', place: 'Check-in desk', cue: 'Omar packed 35 kilos. Now he has to pay $100. → <b>If he had…</b>', model: 'If he had packed a lighter suitcase, he wouldn’t be paying $100 now.' },
  { icon: 'graduation-cap', emoji: '🎓', c: '#FF0054', who: 'laura', place: 'Online course · Week 9', cue: 'Laura’s German course finishes in May. → <b>By the time she moves…</b>', model: 'By the time she moves to Berlin, she will have finished her German course.' },
  { icon: 'subway', emoji: '🗺️', c: '#9E0059', who: 'ana', place: 'Tokyo · the subway', cue: 'Ana doesn’t speak Japanese. Yesterday she got lost. → <b>If she…</b>', model: 'If she spoke Japanese, she wouldn’t have gotten lost yesterday.' }
];
const promptCard = (p, i) => `
  <figure class="wonder-card" style="--c:${p.c};--k:${i}">
    <div class="wonder-pic"><span class="wonder-place">${ic('map-pin', 'fill')} ${p.place}</span><span class="wonder-ic">${ic(p.icon, 'fill')}</span><span class="pic-emoji" style="--k:${i}">${p.emoji}</span>${face(p.who)}</div>
    <p class="pic-cue">${p.cue}</p>
    <figcaption>${reveal('Model', `<p class="model" style="margin:0">${p.model}</p>`, 'btn ghost')}</figcaption>
  </figure>`;

/* Slide 9: the expat meetup. */
const meetupScene = () => `
  <figure class="wonder-card scene-card meetup" style="--c:#9E0059">
    <div class="wonder-pic">
      <span class="wonder-place">${ic('users-three', 'fill')} The Expat Meetup · Bogotá</span>
      ${[['sofia', '🇨🇦'], ['luis', '🇪🇸']].map(([n, f], k) => `<span class="scene-face" style="--k:${k}"><span class="flag" style="--k:${k}">${f}</span>${face(n)}</span>`).join('')}
      <span class="globe">🌍</span>
      ${[['leo', '🇯🇵'], ['amira', '🇦🇺']].map(([n, f], k) => `<span class="scene-face" style="--k:${k + 2}"><span class="flag" style="--k:${k + 2}">${f}</span>${face(n)}</span>`).join('')}
      <span class="bubble-tip" style="left:6%">By June, I’ll have…</span>
      <span class="bubble-tip" style="right:6%;animation-delay:-1.5s">If I had known…</span>
    </div>
    <figcaption>Plan your move. Get real tips from people who have done it!</figcaption>
  </figure>`;

/* ---------- Custom activities ---------- */
/* Sorter: click a word, then click the right suitcase. */
const BAG_WORDS = [
  ['adapt', 'to'], ['look forward', 'to'], ['apply', 'for'], ['pay', 'for'], ['prepare', 'for'],
  ['worried', 'about'], ['dream', 'about'], ['afraid', 'of'], ['proud', 'of'], ['tired', 'of'],
  ['interested', 'in'], ['succeed', 'in'], ['deal', 'with'], ['communicate', 'with'], ['depend', 'on'], ['rely', 'on']
];
const BAGS = [['to', '#390099'], ['for', '#FF5400'], ['about', '#9E0059'], ['of', '#FF0054'], ['in', '#2A9D8F'], ['with', '#3A86FF'], ['on', '#B07800']];
const sorter = id => {
  const words = BAG_WORDS.map((w, i) => ({ w: w[0], p: w[1], i })).sort((a, b) => ((a.i * 7) % 16) - ((b.i * 7) % 16));
  return `<div class="sorter" data-sorter="${id}">
    <div class="sorter-pool">${words.map(x => `<button class="sorter-word" data-p="${x.p}">${x.w}</button>`).join('')}</div>
    <div class="sorter-bins">${BAGS.map(([p, c]) => `<div class="sorter-bin" data-bin="${p}" style="--bc:${c}"><b>${ic('suitcase-rolling', 'fill')} ${p}</b></div>`).join('')}</div>
    <div class="row" style="justify-content:center;margin-top:10px"><span class="scoreboard sorter-score">${ic('suitcase-rolling')} <b>0</b> / ${BAG_WORDS.length}</span><button class="btn ghost" data-act="sort-reset">${ic('arrow-counter-clockwise')} Reset</button></div>
  </div>`;
};
function bindSorter(root) {
  const box = $('[data-sorter]', root);
  if (!box) return;
  const pool = $('.sorter-pool', box), html = pool.innerHTML;
  let sel = null;
  const score = () => { $('.sorter-score b', box).textContent = $$('.sorter-bin .sorter-word', box).length; };
  box.addEventListener('click', e => {
    const w = e.target.closest('.sorter-pool .sorter-word');
    if (w) { $$('.sorter-word.sel', box).forEach(x => x.classList.remove('sel')); sel = w; w.classList.add('sel'); return; }
    if (e.target.closest('[data-act=sort-reset]')) { pool.innerHTML = html; $$('.sorter-bin .sorter-word', box).forEach(x => x.remove()); sel = null; score(); return; }
    const bin = e.target.closest('[data-bin]');
    if (!bin || !sel) return;
    if (bin.dataset.bin === sel.dataset.p) {
      sel.classList.remove('sel');
      sel.textContent = `${sel.textContent} ${sel.dataset.p}`;
      bin.appendChild(sel); sel = null; score();
      if (!$('.sorter-pool .sorter-word', box)) confetti(60);
    } else { shake(bin); shake(sel); }
  });
}

/* Word tiles: click the words in the right order. */
const TILES = [
  ['By January 10,', 'I', 'will have', 'sold', 'my car.'],
  ['She', 'found', 'a', 'well-paid', 'job', 'in Toronto.'],
  ['By June,', 'he', 'will have been', 'living', 'there', 'for six months.'],
  ['If I', 'had packed', 'an adapter,', 'my phone', 'wouldn’t be', 'dead now.']
];
const shuffleFixed = (arr, seed) => arr.map((w, i) => [w, (i * 5 + seed * 3 + 2) % 7]).sort((a, b) => a[1] - b[1] || a[0].localeCompare(b[0])).map(x => x[0]);
const tiles = id => `<div class="tiles" data-tiles="${id}">${TILES.map((t, k) => {
  let bank = shuffleFixed(t, k);
  if (bank.join(' ') === t.join(' ')) bank = [...t].reverse();
  return `<div class="tile-item" data-k="${k}" data-answer="${esc(t.join(' '))}">
    <div class="tile-head"><span class="tile-n">${k + 1}</span><div class="tile-line"></div></div>
    <div class="tile-bank">${bank.map(w => `<button class="tile">${w}</button>`).join('')}</div>
    <div class="tile-actions"><button class="btn" data-act="check">${ic('check')} Check</button><button class="btn ghost" data-act="undo">${ic('arrow-counter-clockwise')} Start again</button><span class="tile-fb"></span></div>
  </div>`;
}).join('')}</div>`;
function bindTiles(root) {
  $$('.tile-item', root).forEach(item => {
    const line = $('.tile-line', item), bank = $('.tile-bank', item), start = bank.innerHTML, fb = $('.tile-fb', item);
    item.addEventListener('click', e => {
      const t = e.target.closest('.tile');
      if (t) { (t.parentElement === bank ? line : bank).appendChild(t); fb.textContent = ''; item.classList.remove('ok'); return; }
      const act = e.target.closest('[data-act]');
      if (!act) return;
      if (act.dataset.act === 'undo') { line.innerHTML = ''; bank.innerHTML = start; fb.textContent = ''; item.classList.remove('ok'); return; }
      const said = $$('.tile', line).map(x => x.textContent).join(' ');
      if (said === item.dataset.answer) { item.classList.add('ok'); fb.textContent = '✔ Perfect! Read it aloud.'; confetti(30); }
      else { shake(item); fb.textContent = $('.tile', bank) ? 'Use all the words!' : 'Not yet: check the order.'; }
    });
  });
}

const MOVES = ['Toronto · a two-year contract · moving in March', 'Madrid · a master’s degree · moving in September', 'Tokyo · a six-month internship · moving in April', 'Sydney · a working-holiday visa · moving in January', 'Berlin · a well-paid IT job · moving in June', 'New York · a one-year exchange · moving in August', 'Buenos Aires · a remote job · moving next month', 'Dublin · an English course · moving in May'];
const EXPERIENCES = ['lost luggage', 'a missed flight', 'freezing weather', 'a language problem', 'very expensive rent', 'feeling homesick', 'a visa problem', 'no adapter / dead phone', 'getting lost in the city', 'strange local food'];

/* Odd one out (slide 6): click the word that takes a different preposition. */
const ODD_SETS = [
  { words: ['worried', 'dream', 'afraid'], odd: 2, p: 'about', fb: 'worried <b>about</b> · dream <b>about</b> · but afraid <b>of</b>' },
  { words: ['interested', 'proud', 'succeed'], odd: 1, p: 'in', fb: 'interested <b>in</b> · succeed <b>in</b> · but proud <b>of</b>' },
  { words: ['adapt', 'apply', 'pay'], odd: 0, p: 'for', fb: 'apply <b>for</b> · pay <b>for</b> · but adapt <b>to</b>' },
  { words: ['depend', 'deal', 'rely'], odd: 1, p: 'on', fb: 'depend <b>on</b> · rely <b>on</b> · but deal <b>with</b>' },
  { words: ['tired', 'afraid', 'look forward'], odd: 2, p: 'of', fb: 'tired <b>of</b> · afraid <b>of</b> · but look forward <b>to</b> (+ -ing!)' }
];
const oddOne = (id, sets) => `<div class="odd-grid" data-odd="${id}">${sets.map((s, i) => `
  <div class="odd-set" data-odd-i="${i}" data-odd-a="${s.odd}" style="--k:${i}">
    <span class="odd-tag">${ic('suitcase-rolling', 'fill')} ${i + 1}</span>
    <div class="odd-words">${s.words.map((w, k) => `<button class="odd-word" data-k="${k}">${w}</button>`).join('')}</div>
    <p class="odd-fb">${s.fb}</p>
  </div>`).join('')}</div>`;
function bindOddOne(root) {
  $$('.odd-set', root).forEach(set => set.addEventListener('click', e => {
    const b = e.target.closest('.odd-word');
    if (!b || set.classList.contains('done')) return;
    if (b.dataset.k === set.dataset.oddA) { b.classList.add('odd-right'); set.classList.add('done'); if ($$('.odd-set.done', root).length === $$('.odd-set', root).length) confetti(60); }
    else { b.classList.add('odd-wrong'); shake(b); setTimeout(() => b.classList.remove('odd-wrong'), 700); }
  }));
}

/* Slide 10: vote on each objective. */
const VOTES = [['😟', 'Not yet'], ['🙂', 'Almost'], ['🤩', 'I’ve got it!']];

const SLIDES = [
  /* ---------------- 1 ---------------- */
  {
    section: 'warm', start: 0, dur: 3, title: 'Welcome to SMART ONLINE',
    body: () => `
      <div class="so-hero">
        <img class="so-hero-logo" src="../shared/img/smart-online-logo.png" alt="SMART ONLINE">
        <h1>Welcome to SMART ONLINE!</h1>
        <div class="so-class"><span>Intermediate 2 · Week 8</span><span class="topic">Moving abroad ✈️</span></div>
        <div style="margin-top:18px">${faceRow(['sofia', 'leo', 'luis', 'amira', 'kenji', 'laura'], 78, false)}</div>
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
      <p class="when">0:00–0:03 · 3 min</p>
      <ul>
        <li>Welcome students to SMART ONLINE. Type the 10 names in the roster.</li>
        <li><b>Wheel of names:</b> open it with the <b>Wheel</b> button in the top bar (or <kbd>R</kbd>). Click <b>Class list</b> to load the roster names, or type names directly (one per line). Click the wheel or press <kbd>Space</kbd> to spin. Tick “Remove the name after it wins” so everyone gets a turn.</li>
        <li>Spin once: the winner reads objective 1, spin again for objective 2. Ask: “Have you ever thought about living in another country?” No grammar yet.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>“Yes, I’d like to live in Canada.” “No, I love my city!”</li></ul>
      <h4>Materials</h4>
      <ul><li>None. Students only need the video call and the chat.</li></ul>`
  },

  /* ---------------- 2 ---------------- */
  {
    section: 'warm', start: 3, dur: 5, title: 'Where would you go?',
    body: () => `
      <h1>Pack your bags! <em>Where would you go?</em></h1>
      <p class="lead big"><b>You can move to one of these cities next year. Which one do you choose?</b> Why?</p>
      <div class="dest-grid">${DESTINATIONS.map(destCard).join('')}</div>
      <div class="grid-2" style="align-items:start">
        <div class="card">
          <h4>${ic('chart-bar')} Vote: my new home is…</h4>
          ${poll('dest', DESTINATIONS.map(d => d.city))}
        </div>
        <div class="card">
          <h4>${ic('heart-break')} What would you miss most from home?</h4>
          ${chips('miss', 'e.g. my mom’s food, my dog, sunny weather')}
        </div>
      </div>`,
    notes: `
      <p class="when">0:03–0:08 · 5 min · activate ideas, no grammar yet</p>
      <ul>
        <li>Read the four cards with energy. Don’t explain the bold words (14-hour, two-bedroom, well-paid…): we come back to them on slide 6.</li>
        <li><b>Vote:</b> students show 1–4 fingers at the same time; click + for each vote. Spin the wheel (<kbd>R</kbd>) twice: those students explain their choice in one or two sentences.</li>
        <li><b>Chat waterfall:</b> “What would you miss most from home?” Type, wait, 3-2-1-send. Add 6–8 answers to the board and react.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>“I’d choose Tokyo because I love Japanese culture.” “I’d miss my family / arepas / the weather.”</li></ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 3 ---------------- */
  {
    section: 'pres', start: 8, dur: 6, title: 'Read: Sofía’s big move',
    body: () => `
      <h1>Sofía’s <em>big move</em> ✈️</h1>
      <p class="lead big"><b>Look at the pictures first. What’s happening in Sofía’s life?</b> Then click each panel to read the story.</p>
      <div class="comic hide-marks">${COMIC.map(comicPanel).join('')}</div>
      <div class="row" style="justify-content:center">
        <button class="btn" data-act="open-all">${ic('book-open-text')} Show the whole story</button>
        <button class="btn line" data-act="marks">${ic('highlighter')} Highlight today’s words</button>
        <button class="btn ghost" data-act="close-all">${ic('arrow-counter-clockwise')} Cover again</button>
      </div>
      <h3>${ic('push-pin')} Leo wrote some notes about Sofía… but 4 are wrong!</h3>
      <p class="lead big"><b>Say “true” or “false” and correct it. Then flip the card.</b></p>
      ${flipCards()}`,
    mount: root => {
      const comic = $('.comic', root);
      $$('[data-open]', root).forEach(b => b.addEventListener('click', () => b.closest('.comic-panel').classList.add('open')));
      $('[data-act=open-all]', root).addEventListener('click', () => $$('.comic-panel', root).forEach(p => p.classList.add('open')));
      $('[data-act=close-all]', root).addEventListener('click', () => { $$('.comic-panel', root).forEach(p => p.classList.remove('open')); comic.classList.add('hide-marks'); });
      $('[data-act=marks]', root).addEventListener('click', () => comic.classList.toggle('hide-marks'));
      $$('[data-flip]', root).forEach(b => b.addEventListener('click', () => b.classList.toggle('flipped')));
    },
    notes: `
      <p class="when">0:08–0:14 · 6 min · reading for meaning: predict, read, check</p>
      <ul>
        <li><b>Predict (1 min):</b> the speech bubbles are covered. Students look only at the pictures. Chat waterfall: “What’s happening in Sofía’s life?” (a new job, packing, a video call, cold, the airport…).</li>
        <li><b>Read the comic (2 min):</b> spin the wheel for Sofía and Leo. Open the panels one by one; the two students read the bubbles with emotion. “Were your predictions right?”</li>
        <li><b>Leo’s notes (2 min):</b> the wheel picks a student for each note. The student says “true” or “false” and corrects it with words from the comic. Then flip the card.</li>
        <li><b>Highlight today’s words</b> and ask: “Which words talk about the future? Which are about Leo’s past and present?” Collect ideas only: the next slides answer them.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Notes: 1 T · 2 F (two-bedroom) · 3 T · 4 F (the winter, feeling lonely) · 5 T · 6 T · 7 F (in Mexico) · 8 F (six months).</li></ul>
      <h4>Materials</h4>
      <ul><li>The comic on screen (no audio).</li></ul>`
  },

  /* ---------------- 4 ---------------- */
  {
    section: 'pres', start: 14, dur: 6, title: 'Discover: will have done / will have been doing',
    body: () => `
      <h1>Finished… or <em>still going?</em></h1>
      <p class="lead big"><b>Look at Sofía’s timeline and the two groups of sentences. What’s the difference?</b></p>
      ${timeline()}
      <div class="grid-2" style="align-items:start">
        <div class="card tint">
          <h4>${ic('check-circle')} Group A</h4>
          <p>By January 10, Sofía ${hl('will have sold')} her car.<br>By the time she lands, she ${hl('will have watched')} three movies.<br>By March, she ${hl('will have opened')} a bank account.</p>
        </div>
        <div class="card tint">
          <h4>${ic('hourglass-medium')} Group B</h4>
          <p>By June, she ${hl('will have been living')} in Toronto for six months.<br>She’ll be tired because she ${hl('will have been traveling')} all day.<br>By 2027, Leo ${hl('will have been working')} in Canada for four years.</p>
        </div>
      </div>
      <h3>1 · Group A or group B?</h3>
      ${choices('fp1', [
        { t: 'The action is <b>complete</b> at that future time: the car is sold.', a: 'A', fb: 'Group A: <i>will have sold</i>.' },
        { t: 'It tells us <b>how long</b>: for six months, for four years.', a: 'B', fb: 'Group B: <i>will have been living / working</i> + for…' },
        { t: 'It explains <b>why</b> something will happen: she’ll be tired <b>because</b>…', a: 'B', fb: 'Group B: <i>will have been traveling</i> explains the reason.' },
        { t: 'The form is <b>will have + past participle</b> (sold, watched, opened).', a: 'A', fb: 'Group A.' },
        { t: 'The form is <b>will have been + verb-ing</b>.', a: 'B', fb: 'Group B.' }
      ], ['Group A ✅', 'Group B ⏳'])}
      ${resetBtn('fp1', 'Reset part 1')}
      <h3>2 · True or false?</h3>
      ${choices('fp2', [
        { t: 'In both groups, we often use <b>by + a time</b>: by June, by the time she lands.', a: 'A', fb: 'True: <b>by</b> = not later than that time.' },
        { t: '“She <b>will has</b> sold her car” is correct for she / he.', a: 'B', fb: 'False: <b>will have</b> for everyone.' },
        { t: '“By the time she <b>will land</b>…” is correct.', a: 'B', fb: 'False: after <i>by the time</i> we use the present: by the time she <b>lands</b>.' }
      ])}
      ${resetBtn('fp2', 'Reset part 2')}
      ${reveal('Show what we discovered', `<div class="card tint discovery">
        <h4>${ic('lightbulb')} What we discovered</h4>
        <div class="table-wrap"><table>
          <tr><th></th><th>Future perfect ✅</th><th>Future perfect continuous ⏳</th></tr>
          <tr><td><b>Form</b></td><td>will have + past participle</td><td>will have been + verb-ing</td></tr>
          <tr><td><b>Use</b></td><td>an action <b>complete</b> before a time in the future</td><td><b>how long</b> an action continues up to a time in the future · the <b>cause</b> of something in the future</td></tr>
          <tr><td><b>Example</b></td><td>By January 10, I’ll have sold my car.</td><td>By June, I’ll have been living there for six months. · I’ll be tired because I’ll have been traveling all day.</td></tr>
        </table></div>
        <p class="note">Time words: <b>by</b> June · <b>by the time</b> + present · <b>before</b> · <b>for</b> + a period (continuous)</p>
      </div>`)}`,
    notes: `
      <p class="when">0:14–0:20 · 6 min · inductive: students find the two forms and uses</p>
      <ul>
        <li>Walk along the timeline: “Now it’s October. Sofía flies on January 10. In June she’s still in Toronto.”</li>
        <li>Two students read group A and group B (wheel). Ask: “In group A, is the action finished at that time? And in group B?”</li>
        <li><b>Part 1:</b> chat waterfall: type A or B; then click. <b>Part 2:</b> thumbs up / down.</li>
        <li>Before revealing, ask the group to say the two forms aloud: “will have… / will have been…”. Then reveal.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Part 1: A, B, B, A, B. Part 2: T, F, F. Typical errors: “will has”, “by the time she will land”, forgetting <i>been</i>.</li></ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 5 ---------------- */
  {
    section: 'pres', start: 20, dur: 6, title: 'Discover: mixed conditionals',
    body: () => `
      <h1>Leo’s travel stories: <em>past or present?</em></h1>
      <p class="lead big"><b>Leo learned the hard way! Read his travel stories.</b> When did each thing happen? Is the result now or in the past?</p>
      <div class="pic-grid">${STORIES.map(storyCard).join('')}</div>
      <h3>1 · Look at the yellow sentences. Which mix is it?</h3>
      ${choices('mc1', [
        { t: 'If I <b>had packed</b> an adapter, my phone <b>wouldn’t be</b> dead <b>now</b>.', a: 'A', fb: 'He didn’t pack it (past) → his phone is dead (now).' },
        { t: 'If I <b>were</b> more organized, I <b>wouldn’t have lost</b> my passport.', a: 'B', fb: 'He isn’t an organized person (always, now) → he lost his passport (past).' },
        { t: 'If I <b>had bought</b> a good coat, I <b>wouldn’t be</b> freezing now.', a: 'A', fb: 'Past action → present result.' },
        { t: 'If I <b>spoke</b> French, I <b>would have understood</b> the announcement.', a: 'B', fb: 'He doesn’t speak French (now, in general) → he didn’t understand (past).' },
        { t: 'If I <b>hadn’t joined</b> a running club, I <b>wouldn’t have</b> so many friends today.', a: 'A', fb: 'Past action → present result.' }
      ], ['Past ➜ Now', 'Now (always) ➜ Past'])}
      ${resetBtn('mc1', 'Reset part 1')}
      <h3>2 · True or false?</h3>
      ${choices('mc2', [
        { t: '<b>If + had + past participle</b> talks about the past.', a: 'A', fb: 'True: if I had packed / had bought (but I didn’t).' },
        { t: '<b>If + past simple</b> (were, spoke) here describes a situation that is true <b>in general</b>.', a: 'A', fb: 'True: I’m not organized, I don’t speak French.' },
        { t: '“If you had told me earlier, I <b>would be picking</b> you up on the 10th” has a <b>future</b> result.', a: 'A', fb: 'True: past condition ➜ future result.' },
        { t: 'Mixed conditionals are real: the condition actually happened.', a: 'B', fb: 'False: they are imaginary. Leo <b>didn’t</b> pack an adapter.' }
      ])}
      ${resetBtn('mc2', 'Reset part 2')}
      ${reveal('Show what we discovered', `<div class="card tint discovery">
        <h4>${ic('lightbulb')} What we discovered</h4>
        <div class="table-wrap"><table>
          <tr><th>Mix</th><th>If… condition</th><th>Result</th><th>Travel example</th></tr>
          <tr><td><b>Past ➜ present</b><br><small>to talk about hypothetical situations in the past that have effects on the present</small></td><td>had + past participle</td><td>would + verb</td><td>If I had packed an adapter, my phone wouldn’t be dead now.</td></tr>
          <tr><td><b>Present ➜ past</b><br><small>to talk about hypothetical situations in the present (not true now or in general) that had effects on the past</small></td><td>past simple (were, spoke)</td><td>would have + past participle</td><td>If I were more organized, I wouldn’t have lost my passport.</td></tr>
          <tr><td><b>Past ➜ more recent past</b><br><small>to talk about hypothetical situations in the past that had effects on the more recent past</small></td><td>had + past participle</td><td>would have + past participle</td><td>If I had renewed my passport last year, I wouldn’t have missed my flight last week.</td></tr>
          <tr><td><b>Past ➜ future</b><br><small>to talk about hypothetical situations in the past that have effects on the future</small></td><td>had + past participle</td><td>would be + verb-ing</td><td>If you had told me earlier, I would be picking you up on the 10th.</td></tr>
          <tr><td><b>Past ➜ past</b><br><small>to talk about or describe true events in the past</small></td><td>simple past</td><td>simple past</td><td>When I lived in Toronto, if I missed the last train, I took a taxi home.</td></tr>
        </table></div>
        <p class="note">${ic('airplane-tilt')} Use them for <b>travel tips</b>: tell the experience, then give the advice. “If I had bought my coat in Toronto, I wouldn’t be freezing now. So buy yours there!”</p>
      </div>`)}`,
    notes: `
      <p class="when">0:20–0:26 · 6 min · inductive: students find the mixes</p>
      <ul>
        <li>Four students (wheel) read one card each. For each card ask: “Did Leo pack an adapter? Is his phone dead now?” Students discover the two times.</li>
        <li><b>Part 1:</b> chat waterfall: type “P” (past ➜ now) or “N” (now ➜ past). Click and let the student explain.</li>
        <li><b>Part 2:</b> thumbs up / down. Go back to the comic (panel 6): “If you had told me earlier, I would be picking you up…” Is it about the future? Yes!</li>
        <li>Before revealing, ask: “What form comes after <i>if</i> for the past? And for a general situation?”</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Part 1: A, B, A, B, A. Part 2: T, T, T, F. Errors: “If I would have packed…”, “If I was…” (accept <i>was</i> in speaking, model <i>were</i>).</li></ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 6 ---------------- */
  {
    section: 'pres', start: 26, dur: 6, title: 'Discover: word partners',
    body: () => `
      <h1>Word partners: <em>prepositions & compound adjectives</em></h1>
      <p class="lead big"><b>Look at Sofía’s words. What comes after each verb or adjective? How do we build the bold adjectives?</b></p>
      <div class="grid-2" style="align-items:start">
        <div class="card tint">
          <h4>${ic('link')} Verb or adjective + preposition</h4>
          <p>I ${hl('applied for')} the job. · I can ${hl('pay for')} it.<br>You’ll ${hl('adapt to')} it. · I’m ${hl('looking forward to')} moving.<br>I’m ${hl('worried about')} the winter. · I’m ${hl('afraid of')} feeling lonely.<br>I’m ${hl('interested in')} meeting locals. · I’m ${hl('proud of')} you!</p>
        </div>
        <div class="card tint">
          <h4>${ic('puzzle-piece')} Compound adjectives</h4>
          <p>The trip takes 14 hours. ➜ It’s a ${hl('14-hour trip')}.<br>The apartment has two bedrooms. ➜ a ${hl('two-bedroom apartment')}<br>The contract is for two years. ➜ a ${hl('two-year contract')}<br>The job pays well. ➜ a ${hl('well-paid job')}<br>Everybody knows the city. ➜ a ${hl('well-known city')}</p>
        </div>
      </div>
      <h3>1 · Odd one out! Which word doesn’t share the same preposition?</h3>
      <p class="lead big"><b>Click the odd word in each suitcase.</b> Then say the three partners aloud.</p>
      ${oddOne('odd', ODD_SETS)}
      <h3>2 · Shrink it! Make one compound adjective.</h3>
      <p class="lead big"><b>Type the compound adjective.</b> Remember the hyphen (-)!</p>
      ${opengap('shrink', `<p>1 · The flight takes ten hours. ➜ It’s a ___ flight.</p>
        <p>2 · The apartment has three bedrooms. ➜ It’s a ___ apartment.</p>
        <p>3 · The Spanish course lasts six weeks. ➜ It’s a ___ course.</p>
        <p>4 · The new job pays well. ➜ It’s a ___ job.</p>
        <p>5 · Everybody knows this restaurant. ➜ It’s a ___ restaurant.</p>`, [
        { a: ['ten-hour', '10-hour'], fb: 'no -s: hour, not hours' },
        { a: ['three-bedroom', '3-bedroom'], fb: 'number + singular noun' },
        { a: ['six-week', '6-week'], fb: 'number + singular noun' },
        { a: ['well-paid'], fb: 'well + past participle' },
        { a: ['well-known'], fb: 'well + past participle' }
      ])}
      ${reveal('Show what we discovered', `<div class="card tint discovery">
        <h4>${ic('lightbulb')} What we discovered</h4>
        <div class="grid-2" style="align-items:start">
          <div><p><b>Verb / adjective + preposition</b> (learn them as one word!)</p><p class="small">adapt <b>to</b> · look forward <b>to</b> · apply / pay / prepare <b>for</b> · worried / dream <b>about</b> · afraid / proud / tired <b>of</b> · interested / succeed <b>in</b> · deal <b>with</b> · depend / rely <b>on</b></p><p class="note">After a preposition ➜ verb-<b>ing</b>: afraid of fly<b>ing</b>.</p></div>
          <div><p><b>Compound adjectives</b></p><p class="small"><b>number + singular noun</b>: a 14-hour trip, a two-bedroom apartment<br><b>well + past participle</b>: a well-paid job, a well-known city<br><b>noun / adjective + -ing</b>: a sun-loving lifestyle, a good-looking city</p><p class="note">Order: <b>a + compound adjective + noun</b> · join with a <b>hyphen (-)</b> · no plural <b>-s</b>.</p></div>
        </div>
      </div>`)}`,
    mount: root => bindOddOne(root),
    notes: `
      <p class="when">0:26–0:32 · 6 min · inductive: word partners</p>
      <ul>
        <li><b>Prepositions card:</b> read it chorally; then cover the prepositions with your voice: “I’m worried… ?” The class says “about!”.</li>
        <li><b>Compound card:</b> ask: “The trip takes 14 <b>hours</b>… but it’s a 14-<b>hour</b> trip. What happened to the -s?” Let students find it.</li>
        <li><b>Part 1 · Odd one out:</b> the wheel picks a student for each suitcase. The student says the odd word and why (“<i>afraid</i>, because it’s afraid <b>of</b>”), then clicks. The class repeats the three partners aloud.</li>
        <li><b>Part 2 · Shrink it!:</b> chat waterfall: everyone types the five compound adjectives; 3-2-1-send. Then one student dictates them while you type, and click <b>Check</b>.</li>
        <li>Connect to slide 2: “Do you remember the bold words on the cards? Now you know how they work!”</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Part 1: afraid (of) · proud (of) · adapt (to) · deal (with) · look forward (to). Part 2: ten-hour · three-bedroom · six-week · well-paid · well-known. Errors: “ten-hours”, missing hyphen, “a job well-paid”, “worried for”.</li></ul>
      <h4>Materials</h4>
      <ul><li>The school charts: Dependent prepositions (verb + preposition and adjective + preposition).</li></ul>`
  },

  /* ---------------- 7 ---------------- */
  {
    section: 'prac', start: 32, dur: 7, title: 'Controlled practice: airport security & baggage drop',
    body: () => `
      <h1>Airport <em>security check</em></h1>
      <p class="lead big"><b>Each sentence is a passenger. Can it board, or does security stop it?</b> Find the mistake before you click.</p>
      ${choices('sec', [
        { t: 'By the time we land, we <b>will have been flying</b> for twelve hours.', a: 'A', fb: '✈️ Board: how long, up to a future time.' },
        { t: 'By May, I <b>will have finish</b> my visa application.', a: 'B', fb: '⛔ Stop → I <b>will have finished</b> (past participle).' },
        { t: 'She bought a <b>20-kilos</b> suitcase.', a: 'B', fb: '⛔ Stop → a <b>20-kilo</b> suitcase (no -s).' },
        { t: 'If I <b>had learned</b> English as a child, I <b>would be</b> more confident now.', a: 'A', fb: '✈️ Board: past ➜ present.' },
        { t: 'I’m really looking forward <b>to meet</b> my new colleagues.', a: 'B', fb: '⛔ Stop → looking forward to <b>meeting</b>.' },
        { t: 'If he <b>were</b> more careful, he <b>wouldn’t have missed</b> the flight.', a: 'A', fb: '✈️ Board: present (always) ➜ past.' },
        { t: 'By December, they <b>will have been live</b> in Sydney for a year.', a: 'B', fb: '⛔ Stop → will have been <b>living</b>.' },
        { t: 'It’s a <b>well-known</b> city with great food.', a: 'A', fb: '✈️ Board: well + past participle, before the noun.' },
        { t: 'If I <b>would have booked</b> earlier, I wouldn’t be paying so much now.', a: 'B', fb: '⛔ Stop → If I <b>had booked</b> earlier… (no <i>would</i> after <i>if</i>).' },
        { t: 'Leo is very proud <b>of</b> his Canadian friends.', a: 'A', fb: '✈️ Board: proud <b>of</b>.' }
      ], ['✈️ Board', '⛔ Stop'])}
      ${resetBtn('sec', 'Reset security')}
      <h3>${ic('suitcase-rolling')} Baggage drop: put each word in the right suitcase!</h3>
      <p class="lead big"><b>Click a word, then click the suitcase with its preposition.</b></p>
      ${sorter('bags')}`,
    mount: root => bindSorter(root),
    notes: `
      <p class="when">0:32–0:39 · 7 min · controlled: all four grammar points</p>
      <ul>
        <li><b>Security check (4 min):</b> spin the wheel for each sentence. The student decides “board” or “stop” and, if stop, corrects it aloud. The group agrees with thumbs before you click.</li>
        <li><b>Baggage drop (3 min):</b> spin the wheel (<kbd>R</kbd>): each student says “<i>adapt… to!</i>” and clicks (or tells you where to click). A wrong suitcase shakes: the next student tries.</li>
        <li>When all 16 words are in, the confetti appears. Read each suitcase aloud as a chant: “to: adapt to, look forward to…”.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Security: B, S, S, B, S, B, S, B, S, B. Suitcases: <b>to</b> adapt, look forward · <b>for</b> apply, pay, prepare · <b>about</b> worried, dream · <b>of</b> afraid, proud, tired · <b>in</b> interested, succeed · <b>with</b> deal, communicate · <b>on</b> depend, rely.</li></ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 8 ---------------- */
  {
    section: 'prac', start: 39, dur: 8, title: 'Semi-controlled practice: build it & say it',
    body: () => `
      <h1>Build it & <em>say it!</em></h1>
      <p class="lead big"><b>1 · Click the words in the right order to build each sentence.</b> Watch the compound adjectives!</p>
      ${tiles('build')}
      <h3>2 · Picture talk: what can you say?</h3>
      <p class="lead big"><b>The wheel picks a student. Look at the picture and the cue, and say a complete sentence.</b> Then compare with the model.</p>
      <div class="pic-grid">${PROMPTS.map(promptCard).join('')}</div>`,
    mount: root => bindTiles(root),
    notes: `
      <p class="when">0:39–0:47 · 8 min · semi-controlled: students build the sentences and say their own</p>
      <ul>
        <li><b>Build it (4 min):</b> spin the wheel; the student tells you the order (“By June… he… will have been…”) and you click. Click <b>Check</b>; if correct, the student reads it aloud with good rhythm.</li>
        <li>After sentence 2, ask: “Why <i>well-paid</i> before <i>job</i>?” After sentence 4: “Why <i>been</i>?”</li>
        <li><b>Picture talk (4 min):</b> for each picture, the wheel picks one student to speak. Accept any correct sentence, then click <b>Model</b> to compare. Ask a second student for a different idea.</li>
        <li>Push for the travel tip after each mixed conditional: “So what’s your advice?” (“Pack light!”, “Learn some Japanese!”).</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Build: see the check button. Picture talk: By December 31, Luis will have been living in Madrid for six months. · If he had packed a lighter suitcase, he wouldn’t be paying $100 now. · By the time she moves to Berlin, she will have finished her German course. · If she spoke Japanese, she wouldn’t have gotten lost.</li></ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 9 ---------------- */
  {
    section: 'prod', start: 47, dur: 9, title: 'Production: the expat meetup',
    body: () => `
      <h1>The <em>expat meetup</em></h1>
      ${meetupScene()}
      <p class="lead big"><b>Half the class is moving abroad. The other half has lived abroad. Talk!</b> Movers share their plans and worries; travelers give tips from their experiences.</p>
      <div class="grid-2" style="align-items:start">
        <div class="card">
          <h4>${ic('airplane-takeoff')} Movers: spin your move</h4>
          ${picker('mover', { label: 'Spin a mover', topics: MOVES })}
          <p class="small" style="margin-top:10px">Say: By the time I leave, I’ll have… · By next year, I’ll have been… for… · I’m worried about / looking forward to… · It’s a … -year contract / a … -hour flight.</p>
        </div>
        <div class="card">
          <h4>${ic('globe-hemisphere-west')} Travelers: spin your experience</h4>
          ${picker('traveler', { label: 'Spin a traveler', topics: EXPERIENCES })}
          <p class="small" style="margin-top:10px">Say: When I lived in…, I had… · If I had…, I wouldn’t be… now. · If I were…, I wouldn’t have… · So my tip is…</p>
        </div>
      </div>
      <div class="grid-2" style="align-items:start">
        ${timerDemo(120, '2 minutes per pair', 'The mover talks first; the traveler gives a tip. Then swap partners.')}
        <div class="card">
          <h4>${ic('trophy')} Class challenge: collect them all!</h4>
          ${tracker('meet', ['will have + past participle', 'will have been + -ing', 'by the time / by + time', 'verb + preposition', 'adjective + preposition', 'number + noun adjective', 'well- + participle', 'past ➜ present conditional', 'present ➜ past conditional', 'a travel tip'])}
        </div>
      </div>`,
    notes: `
      <p class="when">0:47–0:56 · 9 min · freer speaking in pairs, the whole group listens</p>
      <ul>
        <li><b>Roles:</b> S1–S5 are movers, S6–S10 travelers (or let them choose). Movers can invent their plans; travelers can invent experiences.</li>
        <li><b>Each round (2 min):</b> spin a mover (gets a move) and a traveler (gets an experience). The mover describes the plan and one worry; the traveler tells the experience with a mixed conditional and gives a tip. The group listens and ticks the tracker in the chat.</li>
        <li>Do 4 rounds. After each round, ask the group one follow-up question: “Do you agree with the tip?”</li>
        <li>Note errors quietly for slide 10.</li>
      </ul>
      <h4>Expected responses</h4>
      <ul><li>Mover: “I’m moving to Berlin in June. By the time I leave, I’ll have finished my German course. By next June, I’ll have been working there for a year. I’m a bit worried about the rent.” Traveler: “When I lived in London, the rent was very expensive. If I had looked for a room outside the center, I wouldn’t have spent all my money. So my tip is: look for a place outside the center!”</li></ul>
      <h4>Materials</h4>
      <ul><li>None.</li></ul>`
  },

  /* ---------------- 10 ---------------- */
  {
    section: 'prod', start: 56, dur: 4, title: 'Exit ticket & homework',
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
            <li><label><input type="checkbox" data-hw="b"><span><b>Practice online:</b> <a href="https://www.englishpage.com/verbpage/verbs26.htm" target="_blank" rel="noopener">English Page: Future Perfect and Future Perfect Continuous Exercise</a>. Do the exercise and click “Check”.</span></label></li>
            <li><label><input type="checkbox" data-hw="c"><span><b>Practice online:</b> <a href="https://www.englishpage.com/conditional/conditional10.htm" target="_blank" rel="noopener">English Page: Mixed Conditionals (Exercise 10)</a>. Do the exercise and check your answers.</span></label></li>
          </ul>
          <button class="btn" data-act="download">${ic('download-simple')} Download homework sheet</button>
        </div>
      </div>
      <div class="card tint" style="text-align:center;padding:44px 32px">
        <div style="margin-bottom:16px">${faceRow(['sofia', 'leo', 'luis', 'amira', 'kenji', 'laura', 'omar', 'ana', 'alex', 'mia'], 72, false)}</div>
        <p style="font-size:clamp(22px,2.6vw,30px);font-weight:800;color:var(--ink);margin-bottom:10px">Thank you for participating in this class!</p>
        <h4 style="justify-content:center;font-size:clamp(24px,3vw,36px);font-weight:900">By next class, you will have practiced a lot. See you at SMART ONLINE! ✈️</h4>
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
      $('[data-act=download]', root).addEventListener('click', () => downloadText('Intermediate-2-Week-8-Homework.txt', HOMEWORK_TEXT));
    },
    notes: `
      <p class="when">0:56–1:00 · 4 min</p>
      <ul>
        <li><b>1 · Objectives:</b> spin the wheel; two students read one objective each and give one example sentence.</li>
        <li><b>Vote:</b> for each objective, students send 😟, 🙂 or 🤩 in the chat (or show 1, 2 or 3 fingers). Click the face once for each vote; the bars show the class result. If many say “Not yet”, give one more example before the homework.</li>
        <li>Share 2–3 errors you noted on slide 9 and let the class correct them.</li>
        <li>Show the two websites (students do both exercises and click “Check”); send the downloaded sheet with the links after class.</li>
      </ul>
      <h4>Materials</h4>
      <ul><li>Homework sheet (download button) and the two websites.</li></ul>`
  }
];

const HOMEWORK_TEXT = `SMART ONLINE · INTERMEDIATE 2 · WEEK 8 · MOVING ABROAD · HOMEWORK

1. PRACTICE ONLINE (free)
   a) English Page - Future Perfect and Future Perfect Continuous Exercise
      https://www.englishpage.com/verbpage/verbs26.htm
      Do the exercise and click "Check".
   b) English Page - Mixed Conditionals (Conditional Exercise 10)
      https://www.englishpage.com/conditional/conditional10.htm
      Do the exercise and check your answers.

Useful patterns
   Future perfect:             will have + past participle   (By May, I'll have finished.)
   Future perfect continuous:  will have been + -ing         (By June, I'll have been living there for 6 months.)
   Mixed conditionals:
     past -> present:  If I had packed an adapter, my phone wouldn't be dead now.
     present -> past:  If I were more organized, I wouldn't have lost my passport.
     past -> future:   If you had told me earlier, I would be picking you up tomorrow.
   Prepositions:  adapt to · look forward to (+ -ing) · apply/pay/prepare for · worried about
                  afraid/proud/tired of · interested/succeed in · deal with · depend/rely on
   Compound adjectives:  a 14-hour trip · a two-bedroom apartment · a well-paid job
                         (number + singular noun, hyphen, before the noun)
`;
