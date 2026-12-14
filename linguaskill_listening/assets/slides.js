'use strict';

/* ============================================================
   Audio scripts
   v = voice role: f (American female), m (British male),
       f2 (Australian female), f3 (American female 2), m2 (American male)
   Recorded MP3s live in audio/ (python3 shared/tools/generate-audio-neural.py).
   ============================================================ */
const CLIPS = {
  W1: {
    title: 'Mystery clip: who, where, how?', level: 'B2', length: '25 s', rate: 1,
    lines: [{ v: 'f', t: "Right, so, if everyone could just [[key|grab a seat]]... I know some of you have come straight from the airport, so thanks for making it. Before we start, a quick bit of [[key|housekeeping]]: the fire exits are at the back, and coffee will be served outside at eleven. Our [[key|first speaker]] has been delayed, [[key|unfortunately]], so we're going to [[key|swap things round]] a little and start with the [[key|panel discussion]] instead." }]
  },
  G1: {
    title: 'Gist clip: a difficult decision', level: 'B2', length: '17 s', rate: .95,
    lines: [{ v: 'm2', t: "I've been [[key|going back and forth]] on this for weeks. The salary's better, no question, and the office is closer to home. But I'd be leaving a team I really like, and I'm not sure the new role would challenge me. I suppose I just need to [[key|make a decision]] and stop overthinking it." }]
  },
  S1: {
    title: 'Detail clip: when is the meeting?', level: 'B2', length: '14 s', rate: 1,
    lines: [{ v: 'm', t: "We'd pencilled it in for [[mr|Tuesday]], [[key|but]] half the team are at the trade fair then, so it's going to be [[mr|Thursday]]. [[key|Oh, no, sorry]], Thursday's the holiday. [[key|Friday morning, then]], first thing." }]
  },
  I1: {
    title: 'Inference clip: the new restaurant', level: 'C1', length: '8 s', rate: .95,
    lines: [
      { s: 'A', v: 'm', t: 'So how was the new restaurant?' },
      { s: 'B', v: 'f', t: '[[key|Well...]] the [[key|view]] was lovely.' }
    ]
  },
  P1: {
    title: 'Voicemail', level: 'B2', length: '26 s', rate: 1,
    lines: [{
      v: 'f3',
      t: "Hi, this is Laura Méndez. I've got a dental check-up booked with Dr Patel on Thursday at ten. I'm afraid something's come up at work and [[mr|I won't make it in the morning after all]]. [[key|I definitely still want to come in this week]], though. Is there any chance of [[key|something in the afternoon]], say after three? [[wm|Sorry for the short notice]]. You can reach me on 07700 900482. Thanks.",
      say: "Hi, this is Laura Méndez. I've got a dental check-up booked with Doctor Patel on Thursday at ten. I'm afraid something's come up at work and I won't make it in the morning after all. I definitely still want to come in this week, though. Is there any chance of something in the afternoon, say after three? Sorry for the short notice. You can reach me on oh seven seven oh oh, nine oh oh, four eight two. Thanks."
    }]
  },
  P2: {
    title: 'Training course', level: 'B2+', length: '26 s', rate: 1,
    lines: [{ v: 'm', t: "[[wm|Everyone told me the online modules would be the highlight]], and they were well designed, I'll give them that. [[ws|The group discussions were lively too, if a bit chaotic at times]]. But honestly, [[key|what made the difference for me]] was [[key|sitting down one-to-one with Marta]] at the end of each week. She'd go through everything I'd done and [[key|point out exactly where I was going wrong]]. That's what I've actually taken back to the office." }]
  },
  P3: {
    title: 'New office layout', level: 'C1', length: '33 s', rate: 1.05,
    lines: [
      { s: 'Man', v: 'm', t: 'So, what do you make of the open-plan thing, then?' },
      { s: 'Woman', v: 'f', t: "Well, it certainly looks impressive. Very light. [[key|I'm sure it'll photograph beautifully for the annual report]]." },
      { s: 'Man', v: 'm', t: 'But?' },
      { s: 'Woman', v: 'f', t: "Let's just say [[key|it would've been nice if someone had asked]] those of us who actually spend eight hours a day here. [[key|The survey went out after the builders had already started]]." },
      { s: 'Man', v: 'm', t: "Fair point. Though I reckon [[ws|we'll get more done without all those walls]]." },
      { s: 'Woman', v: 'f', t: "Maybe. [[mr|I'm not saying it won't work]]." }
    ]
  },
  E1: {
    title: 'Radio interview: the repair café', level: 'B2–C1', length: '2 min 7 s', rate: 1,
    lines: [
      { s: 'Interviewer', v: 'f', t: "My guest today is Tomás Ferreira, who set up one of the city's first repair cafés, places where volunteers help people fix broken things for free. Tomás, how did it all start?" },
      { s: 'Tomás', v: 'm2', t: "Honestly, by accident. [[wm|I'd been made redundant from an engineering firm]], so I had a lot of time on my hands. [[mr|My neighbour's toaster had died, and she was about to throw it away]]. I took it apart on my kitchen table, and [[key|it was a two-euro fuse. That got me thinking]] about how much we throw out simply because we don't know what's wrong." },
      { s: 'Interviewer', v: 'f', t: 'And now you run sessions every weekend.' },
      { s: 'Tomás', v: 'm2', t: "Every other Saturday, actually. We tried weekly at first, and [[mr|we had plenty of people coming]], but [[key|the volunteers burnt out pretty quickly]]. They've got jobs and families. Every two weeks turned out to be sustainable." },
      { s: 'Interviewer', v: 'f', t: 'What do people bring in most?' },
      { s: 'Tomás', v: 'm2', t: "[[mr|You'd expect phones and laptops]], and we do get those, but they're surprisingly hard to fix. [[key|Manufacturers glue everything shut]]. The bulk of what we see is lamps, small kitchen appliances and clothes. Our sewing table has the longest queue by far." },
      { s: 'Interviewer', v: 'f', t: 'Is there a moment that stands out for you?' },
      { s: 'Tomás', v: 'm2', t: "There was an [[ws|elderly man]] who brought in a radio that had belonged to his late wife. [[ws|It just needed a new wire]]. He didn't say much when it came back on, but he sat there listening to it for about half an hour. Moments like that remind you [[key|it's not really about the objects]]." },
      { s: 'Interviewer', v: 'f', t: 'Some critics say repair cafés are a nice idea but make no real difference to waste. How do you respond?' },
      { s: 'Tomás', v: 'm2', t: "[[key|They're not entirely wrong]], if you only count kilos. What we keep out of landfill in a year is a drop in the ocean. But every person who leaves knowing how to change a fuse or sew on a button is less likely to bin the next thing. [[key|That's where the change happens]], slowly." },
      { s: 'Interviewer', v: 'f', t: "What's next?" },
      { s: 'Tomás', v: 'm2', t: "We're talking to two secondary schools about running sessions with teenagers. If we can reach people [[key|before the habit of throwing things away sets in]], I think that's worth more than anything we fix on a Saturday." }
    ]
  },
  A1: { title: 'Clip 1', level: 'C1', length: '6 s', rate: .9, lines: [{ v: 'm', t: 'Oh, brilliant. Another meeting that could have been an email.' }] },
  A2: { title: 'Clip 2', level: 'C1', length: '5 s', rate: .95, lines: [{ v: 'f', t: "I wouldn't go so far as to call it a disaster, but I won't be recommending it." }] },
  A3: { title: 'Clip 3', level: 'C1', length: '4 s', rate: .95, lines: [{ v: 'f3', t: "I'd been dreading it, to be honest, but it was over before I knew it." }] },
  A4: { title: 'Clip 4', level: 'C1', length: '7 s', rate: .85, lines: [{ v: 'm2', t: "Well... it's certainly... ambitious." }] },
  A5: { title: 'Clip 5', level: 'C1', length: '5 s', rate: 1, lines: [{ v: 'f', t: "You could've told me you'd already booked it. I've just spent an hour comparing prices." }] }
};

/* Slide 17: the six extended-listening questions (also shown on the full-screen question wall). */
const E1Q = [
  { s: 'The idea for the café', q: 'What first gave Tomás the idea for the repair café?', o: { A: 'He wanted to use his engineering skills in a new career.', B: 'A neighbour asked him to help her with a broken appliance.', C: 'He found out how small the fault in a discarded item was.' }, a: 'C', k: 'it was a two-euro fuse. That got me thinking', w: { A: 'Redundancy gave him time, not a career plan.', B: 'She was about to throw it away; she didn’t ask.', C: 'A tiny fault, an item nearly thrown away: that started it.' } },
  { s: 'Why every other Saturday', q: 'Why are sessions held every other Saturday?', o: { A: 'There wasn’t enough demand for weekly sessions.', B: 'Volunteers couldn’t keep up a weekly schedule.', C: 'The venue is only available every two weeks.' }, a: 'B', k: 'the volunteers burnt out pretty quickly', w: { A: '“We had plenty of people coming” contradicts it.', B: '“Burnt out” = couldn’t keep it up.', C: 'The venue is never mentioned.' } },
  { s: 'Phones and laptops', q: 'What does Tomás say about phones and laptops?', o: { A: 'They are the items people bring most often.', B: 'The way they are made makes repair difficult.', C: 'Volunteers don’t have the skills to repair them.' }, a: 'B', k: 'Manufacturers glue everything shut', w: { A: '“You’d expect…” sets up an idea he rejects. Lamps and appliances are the bulk.', B: 'Design (glue) is the problem.', C: 'He blames the design, not the volunteers.' } },
  { s: 'The story of the radio', q: 'Tomás tells the story of the radio to show that…', o: { A: 'repairs can matter for emotional reasons.', B: 'most faults are simpler than people think.', C: 'older people benefit most from the café.' }, a: 'A', k: 'it’s not really about the objects', w: { A: 'The man’s silent half hour and the late wife: emotion is the point.', B: 'The simple wire is true but not the point of the story.', C: 'The man’s age is a detail, not the message.' } },
  { s: 'Reply to the critics', q: 'How does Tomás respond to critics of repair cafés?', o: { A: 'He questions the figures they use.', B: 'He accepts part of their point but stresses long-term impact.', C: 'He says reducing waste was never the café’s aim.' }, a: 'B', k: 'They’re not entirely wrong… That’s where the change happens', w: { A: 'He accepts the figures: “a drop in the ocean”.', B: '“Not entirely wrong” = partly agree; “but… slowly” = long-term change.', C: 'He never says waste isn’t the aim.' } },
  { s: 'Plans with schools', q: 'What does Tomás hope to achieve with schools?', o: { A: 'Train teenagers for jobs in the repair industry.', B: 'Stop wasteful habits before they develop.', C: 'Find a new generation of volunteers.' }, a: 'B', k: 'before the habit of throwing things away sets in', w: { A: 'Jobs are never mentioned.', B: '“Before the habit… sets in” = before it develops.', C: 'Volunteers aren’t mentioned here.' } }
];

/* Full-screen "question wall": all six questions at once, readable on a shared screen (Google Meet). */
const questionWall = (id, label) => `<button class="btn" data-wall="${id}">${ic('corners-out')} Show all 6 questions on one screen</button>
<div class="qwall" data-qwall="${id}" hidden>
  <div class="qw-top"><b class="qw-title">${label}</b>${timerDemo(45, 'Preparation · 45 s', 'Read all six questions and options.')}<button class="btn ghost" data-qw-close>${ic('x')} Close</button></div>
  <div class="qw-grid">${E1Q.map((x, i) => `<div class="qw-card"><p class="qw-q"><b>${i + 1}</b>${x.q}</p>${Object.entries(x.o).map(([k, t]) => `<p class="qw-o"><b>${k}</b><span>${t}</span></p>`).join('')}</div>`).join('')}</div>
</div>`;
function mountQuestionWall(root) {
  $$('[data-wall]', root).forEach(btn => {
    const wall = $(`[data-qwall="${btn.dataset.wall}"]`, root);
    const home = wall.parentNode;
    let watch = null;
    const esc = e => { if (e.key === 'Escape') { e.stopPropagation(); close(); } };
    function close() {
      wall.hidden = true;
      if (home.isConnected) home.appendChild(wall); else wall.remove();
      document.removeEventListener('keydown', esc, true);
      clearInterval(watch);
    }
    // The slide area is transformed, so the wall lives in <body> while it is open (a true full-screen overlay).
    btn.addEventListener('click', () => {
      document.body.appendChild(wall);
      wall.hidden = false;
      document.addEventListener('keydown', esc, true);
      watch = setInterval(() => { if (!btn.isConnected) close(); }, 300); // the slide changed while the wall was open
    });
    $('[data-qw-close]', wall).addEventListener('click', close);
  });
}
(() => {
  const css = `
.qwall { position: fixed; inset: 0; z-index: 45; background: var(--bg); display: grid; grid-template-rows: auto minmax(0, 1fr); gap: 12px; padding: 14px 20px 18px; }
.qwall[hidden] { display: none; }
.qw-top { display: flex; align-items: center; gap: 16px; }
.qw-top .timer { flex: 1; margin: 0; padding: 8px 16px; }
.qw-title { font-size: 20px; white-space: nowrap; }
.qw-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); grid-template-rows: repeat(2, minmax(0, 1fr)); gap: 14px; min-height: 0; }
.qw-card { background: var(--surface); border: 2px solid var(--line-strong); border-radius: 18px; box-shadow: 0 4px 0 var(--line-strong); padding: 12px 16px; display: grid; align-content: start; gap: 6px; overflow: hidden; font-size: clamp(13px, min(1.45vw, 2.5vh), 24px); line-height: 1.3; }
.qw-card p { margin: 0; }
.qw-q { font-weight: 800; color: var(--ink); display: flex; gap: 8px; align-items: flex-start; }
.qw-q b { flex: none; display: inline-grid; place-items: center; width: 1.6em; height: 1.6em; border-radius: 50%; background: var(--prac); color: #fff; font-size: .85em; }
.qw-o { display: flex; gap: 8px; align-items: flex-start; background: var(--surface-2); border-radius: 10px; padding: 4px 10px; }
.qw-o b { flex: none; color: var(--prac); }
`;
  const st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);
})();

/* ============================================================
   Distractors: every wrong option of the three "Listen and select" tasks (slides 13-15)
   and the trap type behind it. Used on slides 13, 14, 15 and again on the summary (16).
   ============================================================ */
const TRAPS = {
  wm: ['Word match', 'Repeats words you hear, but the meaning is different'],
  mr: ['Mentioned but rejected', 'Said, then corrected or contradicted'],
  ws: ['Wrong speaker / partial', 'The other speaker’s idea, or only a small part']
};
const DISTRACTORS = {
  P1: { slide: 13, title: 'Voicemail', q: 'Why is she calling?', answer: 'B · to change the time of an appointment', items: [
    { o: 'A', opt: 'to cancel a booking', trap: 'mr', hear: '“I won’t make it in the morning after all”', why: 'It sounds like cancelling, but she corrects it straight away: “I definitely still want to come in this week.”' },
    { o: 'C', opt: 'to complain about a service', trap: 'wm', hear: '“Sorry for the short notice”', why: 'Problem words (“something’s come up”, “sorry”) sound like a complaint, but she is apologizing, not complaining.' }] },
  P2: { slide: 14, title: 'Training course', q: 'What was the most useful part?', answer: 'B · the feedback from the trainer', items: [
    { o: 'A', opt: 'the online modules', trap: 'wm', hear: '“Everyone told me the online modules would be the highlight”', why: 'The exact words are in the audio, but they are other people’s opinion. He says what “made the difference” was something else.' },
    { o: 'C', opt: 'the group discussions', trap: 'ws', hear: '“The group discussions were lively too, if a bit chaotic at times”', why: 'Only a partial, mixed opinion (“lively… a bit chaotic”). It is not “the most useful”.' }] },
  P3: { slide: 15, title: 'New office layout', q: 'What is the woman’s main feeling?', answer: 'B · staff should have been consulted earlier', items: [
    { o: 'A', opt: 'wants to try it before judging', trap: 'mr', hear: '“I’m not saying it won’t work”', why: 'A polite softener at the end. Her main feeling is the complaint about not being asked.' },
    { o: 'C', opt: 'worried it will reduce productivity', trap: 'ws', hear: '“We’ll get more done without all those walls”', why: 'The man says this, and he says productivity will go up. The woman does not disagree about it.' }] }
};
const trapTag = t => `<span class="mk mk-${t}">${TRAPS[t][0]}</span>`;
/* A card with the clip's distractors, hidden behind a button so students answer first. */
const distractorCard = id => reveal('Show the distractors', `<div class="card tint"><h4>Distractors in this clip</h4>
  <p class="small">Correct answer: <b>${DISTRACTORS[id].answer}</b>. Each wrong option has a trap:</p>
  <div class="table-wrap"><table>
    <tr><th>Option</th><th>Trap</th><th>What you hear</th><th>Why it is wrong</th></tr>
    ${DISTRACTORS[id].items.map(d => `<tr><td><b>${d.o}</b> ${d.opt}</td><td>${trapTag(d.trap)}</td><td><i>${d.hear}</i></td><td>${d.why}</td></tr>`).join('')}
  </table></div></div>`, 'btn line');

/* ============================================================
   Slides
   section: warm | pres | prac | wrap
   start / dur in minutes from lesson start
   ============================================================ */
const SECTIONS = {
  warm: { name: 'Warm-up', color: '#FF9F1C', icon: 'fire' },
  pres: { name: 'Presentation', color: '#3D7BFF', icon: 'presentation-chart' },
  prac: { name: 'Practice', color: '#12B886', icon: 'headphones' },
  wrap: { name: 'Wrap-up & homework', color: '#FF5C8A', icon: 'flag-checkered' }
};

const SLIDES = [
  /* ---------------- 1 ---------------- */
  {
    section: 'warm', start: 0, dur: 3, title: 'Welcome & how we’ll work',
    body: () => `
      <h1>Hear more. <em>Score higher.</em></h1>
      <p class="lead">A 120-minute workshop on the Linguaskill Listening module for B2 and C1 candidates.</p>
      <div class="grid-3">
        <div class="card"><div class="icon-badge">${ic('exam')}</div><h4>Know the test</h4><p>Format, timing, and how B2 and C1 scores work.</p></div>
        <div class="card"><div class="icon-badge">${ic('lightbulb')}</div><h4>Master 4 strategies</h4><p>Predict, listen for gist, catch details, infer meaning.</p></div>
        <div class="card"><div class="icon-badge">${ic('target')}</div><h4>Practise like the exam</h4><p>Real task types, real timing, and every trap explained.</p></div>
      </div>
      <h3>How we answer today</h3>
      <div class="grid-3">
        <button class="routine" data-tool="waterfall"><div class="icon-badge">${ic('chats-circle')}</div><h4>Chat waterfall</h4><p class="muted">Type your answer (a letter or a word). Wait. Everyone sends together on 3-2-1.</p><span class="try">Try it ${ic('arrow-right')}</span></button>
        <div class="routine"><div class="icon-badge">${ic('hand-palm')}</div><h4>Confidence check</h4><p class="muted">Show 1, 2 or 3 fingers. 3 means “I’m sure”.</p></div>
        <div class="routine"><div class="icon-badge">${ic('chalkboard-teacher')}</div><h4>Explainer rotation</h4><p class="muted">After each answer, the next person on the list explains why.</p></div>
      </div>
      <h3>Before we start</h3>
      <div class="grid-2">
        <div class="card">
          <h4>${ic('speaker-high')} Sound check & voices</h4>
          <p style="margin-bottom:12px">Can everyone hear each accent clearly? Change a voice if it doesn't sound right.</p>
          <div class="voice-picker"></div>
        </div>
        <div class="card">
          <h4>${ic('users-three')} Explainer order</h4>
          <p style="margin-bottom:12px">After each question, the next person explains the answer.</p>
          <div class="roster">${[1, 2, 3, 4, 5].map(i => `<label>S${i}<input data-roster="${i - 1}" placeholder="Name"></label>`).join('')}</div>
        </div>
      </div>`,
    mount: root => {
      mountVoicePicker($('.voice-picker', root));
      $$('[data-tool]', root).forEach(b => b.addEventListener('click', () => runFlash(b.dataset.tool)));
      $$('[data-roster]', root).forEach(inp => {
        inp.value = App.roster[+inp.dataset.roster] || '';
        inp.addEventListener('input', () => { App.roster[+inp.dataset.roster] = inp.value.trim(); App.saveRoster(); });
      });
    },
    notes: `
      <p class="when">0:00–0:03 · 3 min</p>
      <h4>Do</h4>
      <ul>
        <li>Greet each student by name. Type their names in the explainer boxes (they appear in the top bar; press <kbd>E</kbd> to rotate).</li>
        <li>Sound check: press the speaker button for each accent. “Thumbs up if you hear it.” If an accent sounds wrong, pick another voice in its menu (saved for next time).</li>
        <li>Rehearse each routine once: “Type your favourite English word… don’t send… 3-2-1!” (click <b>Chat waterfall</b>). Then “Fingers: how ready do you feel, 1 to 3?”</li>
      </ul>
      <h4>If…</h4>
      <ul><li>Someone sends early: no problem, just remind them to wait for “send” next time.</li></ul>`
  },

  /* ---------------- 2 ---------------- */
  {
    section: 'warm', start: 3, dur: 5, title: 'What makes listening hard?',
    body: () => `
      <h1>What makes listening <em>hard</em> for you?</h1>
      <p class="lead">Type your top two numbers in the chat. Wait for 3-2-1. The teacher counts the votes here.</p>
      <div class="card">${poll('hard', ['Speed', 'Accents', 'Unknown words', 'Losing concentration', 'Answer options that all sound right', 'Hearing it only once or twice'])}</div>
      ${reveal('Good news…', `<div class="card tint"><h4>You don’t need to understand every word.</h4><p>You need the words that answer the question. Today’s strategies show you which words those are.</p></div>`)}`,
    notes: `
      <p class="when">0:03–0:08 · 5 min</p>
      <h4>Ask</h4>
      <ul>
        <li>Chat waterfall (<kbd>W</kbd>): “Type your top two numbers.” Click + on each vote.</li>
        <li>S1: “Give me an example from a real test or situation.” S2: “What did you do about it?”</li>
        <li>Link problems to later slides: accents → slides 15 and 17; options that sound right → slide 16.</li>
      </ul>
      <h4>Expect</h4>
      <ul><li>Most groups pick 1 and 5. If someone says “I don’t understand every word”, open “Good news…”.</li></ul>`
  },

  /* ---------------- 3 ---------------- */
  {
    section: 'warm', start: 8, dur: 7, title: '30-second detective',
    body: () => `
      <h1>30-second <em>detective</em></h1>
      <p class="lead">Listen twice. Type ONE word for each question, plus the clue word you heard.</p>
      <div class="split">
        <div style="display:grid;gap:14px">${player('W1')}${transcript('W1', 'Show transcript with clues')}</div>
        <div style="display:grid;gap:12px">
          ${[
            ['Where are they?', 'At a <b>conference</b> or event.', '“grab a seat”, “speaker”, “panel discussion”', 'Airport? They came <i>from</i> the airport.'],
            ['Who is speaking?', 'The <b>organiser</b> or host.', '“housekeeping”, “we’re going to swap things round”', 'Teacher? Would a teacher mention a panel?'],
            ['How does she feel?', '<b>Hurried, a bit apologetic.</b>', '“unfortunately”, “right, so”, the fast pace', 'Angry? Listen to “unfortunately” again.']
          ].map(([q, a, clue, trap]) => `
            <div class="card">
              <h4>${q}</h4>
              ${reveal('Reveal', `<p>${a}</p><p class="small muted" style="margin-top:6px">Clues: ${clue}</p><p class="small muted">Trap: ${trap}</p>`, 'btn ghost')}
            </div>`).join('')}
        </div>
      </div>
      <div class="card tint"><h4>You just used two strategies!</h4><p>You didn’t understand every word, but you knew where, who and how. That’s <b>gist</b> and <b>inference</b>.</p></div>`,
    notes: `
      <p class="when">0:08–0:15 · 7 min</p>
      <h4>Do</h4>
      <ul>
        <li>1st listening: just listen. 2nd listening: type 3 words + clues, then chat waterfall.</li>
        <li>S3, S4, S5 each take one question. Always ask: “Which words told you?”</li>
        <li>Close with the tinted card: name gist and inference.</li>
      </ul>`
  },

  /* ---------------- 4 ---------------- */
  {
    section: 'pres', start: 15, dur: 4, title: 'Linguaskill at a glance',
    body: () => `
      <h1>Linguaskill at a glance: <em>true or false?</em></h1>
      <p class="lead">Type T or F in the chat. Wait for 3-2-1… send! Then click to check.</p>
      ${choices('tf', [
        { t: 'The Listening test has a fixed number of questions.', a: 'B', fb: '<b>False.</b> It’s adaptive: it ends when your level is clear. A hard question is usually a good sign.' },
        { t: 'Listening comes before Reading.', a: 'A', fb: '<b>True.</b> Listening is first in the Reading and Listening module.' },
        { t: 'You hear each recording once.', a: 'B', fb: '<b>False.</b> Every recording plays twice, with a pause in between.' },
        { t: 'You can go back and change an answer on a previous screen.', a: 'B', fb: '<b>False.</b> You can change answers only on the same screen. Decide, click, move on.' },
        { t: 'In Extended listening, the questions follow the order of the recording.', a: 'A', fb: '<b>True.</b> If you hear the answer to question 3, question 2 has passed.' }
      ])}
      <div class="row"><button class="btn ghost" data-reset-choices="tf">${ic('arrow-counter-clockwise')} Reset answers</button></div>`,
    notes: `
      <p class="when">0:15–0:19 · 4 min</p>
      <ul>
        <li>For each statement: chat waterfall (<kbd>W</kbd>) with T or F, then click the majority answer.</li>
        <li>Ask the explainer: “Why does that matter for your strategy?”</li>
        <li>If many think statement 1 is true: “If the test adapts to you, can two people get the same number of questions?”</li>
      </ul>`
  },

  /* ---------------- 5 ---------------- */
  {
    section: 'pres', start: 19, dur: 5, title: 'The two task types',
    body: () => `
      <h1>Two task types, <em>three options</em> each</h1>
      <div class="grid-2">
        <div class="card">
          <div class="icon-badge">${ic('lightning')}</div>
          <h4>Listen and select</h4>
          <p>A short monologue or dialogue. <b>One</b> question with 3 options (text or pictures).</p>
          <ul class="small muted" style="padding-left:18px;margin:12px 0 0">
            <li>About <b>10 seconds</b> to read before the audio</li>
            <li>Plays <b>twice</b></li>
            <li>Tests gist, purpose, detail, attitude</li>
          </ul>
        </div>
        <div class="card">
          <div class="icon-badge">${ic('microphone-stage')}</div>
          <h4>Extended listening</h4>
          <p>A longer interview, talk or conversation. <b>Several</b> questions, in recording order.</p>
          <ul class="small muted" style="padding-left:18px;margin:12px 0 0">
            <li>About <b>45 seconds</b> to read before the audio</li>
            <li>Plays <b>twice</b></li>
            <li>Tests detail, opinion, inference, argument</li>
          </ul>
        </div>
      </div>
      <h3>Feel the preview time</h3>
      <div class="grid-2">${timerDemo(10, '10 seconds: Listen and select')}${timerDemo(45, '45 seconds: Extended listening')}</div>
      ${reveal('What should you do with those seconds?', `<div class="card tint"><p>Read the question → find the <b>difference</b> between the options → predict how each might sound. Slide 8 turns this into a routine.</p></div>`)}
      <p class="small muted">The whole Reading and Listening module takes about 60–85 minutes, Listening first. Recordings start automatically.</p>
      <div class="row"><button class="btn line" data-go="12">Try a real task: Listen and select 1 (slide 13) ${ic('arrow-right')}</button></div>`,
    notes: `
      <p class="when">0:19–0:24 · 5 min</p>
      <ul>
        <li>Start the 10 s timer. Ask: “What exactly do you do in these 10 seconds?” Chat waterfall.</li>
        <li>Start the 45 s timer: “Plan your 45 seconds for 5 questions.” Explainer answers aloud.</li>
        <li>Stress: “1st listening to choose, 2nd to check. Never stop listening after the first time.”</li>
      </ul>
      <h4>If…</h4>
      <ul><li>“I read the options and forget them” → “Read for differences, not memory. Slide 8.”</li></ul>`
  },

  /* ---------------- 6 ---------------- */
  {
    section: 'pres', start: 24, dur: 6, title: 'Scores: B2 vs C1',
    body: () => `
      <h1>Your score: <em>160</em> opens B2, <em>180</em> opens C1</h1>
      <div class="card scale">
        <div class="scale-bar">
          <div class="b1">B1<small>140–159</small></div>
          <div class="b2">B2<small>160–179</small></div>
          <div class="c1">C1<small>180–199</small></div>
          <div class="c2">C2<small>200–210</small></div>
        </div>
        <input type="range" min="140" max="210" value="170" aria-label="Score">
        <div class="scale-readout">Score <b data-out>170</b> → <span data-lvl>B2</span></div>
      </div>
      <div class="table-wrap"><table>
        <tr><th></th><th>B2 listener</th><th>C1 listener</th></tr>
        <tr><td><b>Speech</b></td><td>Standard speech at normal speed, familiar and some abstract topics</td><td>Extended speech even when it isn’t clearly structured</td></tr>
        <tr><td><b>Meaning</b></td><td>Main ideas and details stated directly</td><td>Meanings and relationships that are only implied</td></tr>
        <tr><td><b>Language</b></td><td>Paraphrase of common ideas</td><td>Idioms, colloquial language, changes in register</td></tr>
        <tr><td><b>Speakers</b></td><td>Follows an argument on a familiar topic</td><td>Hears attitude, irony, hedging and subtle disagreement</td></tr>
      </table></div>
      <h3>Game: which level?</h3>
      ${choices('lvl', [
        { t: '“I understood that the manager wants the report on Friday.”', a: 'A', fb: 'B2: a detail stated directly.' },
        { t: '“I realised he didn’t really agree, even though he said ‘fine’.”', a: 'B', fb: 'C1: implied attitude.' },
        { t: '“I followed a lecture on climate policy because I know the topic.”', a: 'A', fb: 'B2: an argument on a familiar topic.' },
        { t: '“I understood a fast, unstructured chat full of slang between friends.”', a: 'B', fb: 'C1: unstructured, colloquial speech.' }
      ], ['B2', 'C1'])}
      <div class="row"><button class="btn ghost" data-reset-choices="lvl">${ic('arrow-counter-clockwise')} Reset answers</button></div>
      <p class="small muted">Descriptors adapted from the CEFR listening scales. Every item is right or wrong; harder items carry you up the scale.</p>`,
    mount: root => {
      const range = $('input[type=range]', root);
      const out = $('[data-out]', root), lvl = $('[data-lvl]', root);
      const bands = $$('.scale-bar div', root);
      const draw = () => {
        const v = +range.value;
        const i = v >= 200 ? 3 : v >= 180 ? 2 : v >= 160 ? 1 : 0;
        out.textContent = v;
        lvl.textContent = ['B1', 'B2', 'C1', 'C2'][i];
        bands.forEach((b, k) => b.classList.toggle('dim', k !== i));
      };
      range.addEventListener('input', draw);
      draw();
    },
    notes: `
      <p class="when">0:24–0:30 · 6 min</p>
      <ul>
        <li>Drag the slider: “What’s your target score?” Let students call out numbers.</li>
        <li>Game: read each line, students type B2 or C1 in the chat, 3-2-1-send, then click.</li>
        <li>Round-robin: “Which line in the C1 column is your next step?” One sentence each.</li>
      </ul>
      <h4>If…</h4>
      <ul><li>“Is there a pass mark?” → No pass or fail. 160 is the B2 door, 180 the C1 door.</li></ul>`
  },

  /* ---------------- 7 ---------------- */
  {
    section: 'pres', start: 30, dur: 3, title: 'Skills the test checks',
    body: () => `
      <h1>Nine skills the test <em>checks</em></h1>
      <p class="lead">Type “strongest / weakest” in the chat (e.g. 2 / 5). Click a card once = strong, twice = weak.</p>
      <div class="skills">
        ${[
          ['Main idea (gist)', 'What is it mostly about?'],
          ['Specific information', 'Names, times, reasons, numbers'],
          ['Speaker’s purpose', 'Complaining, inviting, apologising…'],
          ['Opinion & attitude', 'What do they think or feel?'],
          ['Implied meaning', 'What do they mean but not say?'],
          ['Following an argument', 'Point, counterpoint, conclusion'],
          ['Paraphrase & synonyms', 'Same idea, different words'],
          ['Fact vs opinion', 'Is it true, or what they believe?'],
          ['Agreement between speakers', 'Do they agree, partly, or not?']
        ].map(([t, d], i) => `<button class="skill" data-skill="${i}"><span class="n">${i + 1}</span><b>${t}</b><span class="small muted">${d}</span><span class="state"></span></button>`).join('')}
      </div>`,
    mount: root => {
      const st = Store.get('skills', {});
      $$('.skill', root).forEach(b => {
        const k = b.dataset.skill;
        const apply = () => {
          b.classList.toggle('strong', st[k] === 1);
          b.classList.toggle('weak', st[k] === 2);
          $('.state', b).textContent = st[k] === 1 ? 'Strong' : st[k] === 2 ? 'Weak' : '';
        };
        b.addEventListener('click', () => { st[k] = ((st[k] || 0) + 1) % 3; Store.set('skills', st); apply(); });
        apply();
      });
    },
    notes: `
      <p class="when">0:30–0:33 · 3 min</p>
      <ul>
        <li>Chat waterfall: “strongest / weakest”.</li>
        <li>Mark the group pattern on the skill cards. Promise: “Skill 5 gets the most practice today.”</li>
        <li>Write down each student’s weakest skill; call on them first when it comes up.</li>
      </ul>`
  },

  /* ---------------- 8 ---------------- */
  {
    section: 'pres', start: 33, dur: 5, title: 'Strategy 1: Predicting',
    body: () => `
      <h1>Strategy 1: <em>Predicting</em></h1>
      <div class="split">
        ${steps([
          ['Read the context line', 'Who is speaking, where, and why?'],
          ['Underline the question word', '“why”, “feel”, “most useful”, “main reason”'],
          ['Find the difference between the options', 'What makes A, B and C different?'],
          ['Predict paraphrases', 'How might each option sound in natural speech?'],
          ['Predict the trap', 'Two options will probably be mentioned. Only one answers the question.']
        ])}
        <div class="card" style="display:grid;gap:14px">
          <span class="tag">Try it</span>
          <h4>You hear a woman talking about moving to a new city. What does she miss <u>most</u>?</h4>
          ${['A · the weather', 'B · her friends', 'C · the food'].map((o, i) => `<div><b>${o}</b>${chips('pred' + i, 'How might she say it?')}</div>`).join('')}
          ${reveal('Show example paraphrases', `<p class="small"><b>Weather:</b> “grey skies”, “it rains constantly”, “I need some sunshine”<br><b>Friends:</b> “the people I grew up with”, “my old crowd”<br><b>Food:</b> “my mum’s cooking”, “proper bread”</p>`, 'btn ghost')}
        </div>
      </div>`,
    notes: `
      <p class="when">0:33–0:38 · 5 min</p>
      <ul>
        <li>Click each step as you explain it.</li>
        <li>S1–S2 paraphrase “weather”, S3–S4 “friends”, S5 “food”. Everyone types two paraphrases, 3-2-1-send; add the best as chips.</li>
        <li>Ask: “Will she mention all three? Probably. So what are you listening for?” (the MOST)</li>
      </ul>
      <h4>If…</h4>
      <ul><li>A student just repeats the option: “Would a native speaker say ‘I miss the weather’? How else?”</li></ul>`
  },

  /* ---------------- 9 ---------------- */
  {
    section: 'pres', start: 38, dur: 4, title: 'Strategy 2: Gist',
    body: () => `
      <h1>Strategy 2: Listening for <em>gist</em></h1>
      <div class="split">
        ${steps([
          ['Ask the big question', 'Who, where, why, what is the topic?'],
          ['First listening: hands off', 'Hear the whole thing before deciding.'],
          ['Notice the signals', 'Stressed words, repeated ideas, tone.'],
          ['Summarise in 5 words', 'Make a headline.'],
          ['Match the headline', 'Cross out options that describe only one detail.']
        ])}
        <div style="display:grid;gap:14px">
          ${player('G1')}
          <div class="card">
            <h4>Your 5-word headline</h4>
            ${chips('headline', 'e.g. Man can’t decide about…')}
          </div>
          ${reveal('Compare headlines', `<div class="card tint"><p><b>✓ Covers everything:</b> “Can’t decide about job offer”</p><p><b>✗ Too narrow:</b> “New job pays more”. Only one detail. Narrow headlines are how detail options trap you in gist questions.</p></div>`)}
          ${transcript('G1')}
        </div>
      </div>`,
    notes: `
      <p class="when">0:38–0:42 · 4 min</p>
      <ul>
        <li>Play ONCE only. Students type a 5-word headline, 3-2-1-send. Add them as chips.</li>
        <li>Ask: “Which headline would also fit if he’d said only the first sentence? Which covers everything?”</li>
      </ul>`
  },

  /* ---------------- 10 ---------------- */
  {
    section: 'pres', start: 42, dur: 4, title: 'Strategy 3: Specific information',
    body: () => `
      <h1>Strategy 3: <em>Specific</em> information</h1>
      <div class="split">
        ${steps([
          ['Name the type of information', 'A person, reason, time, number, place?'],
          ['Expect paraphrase', 'Matching words are often the trap.'],
          ['Listen for signposts', '“what really made the difference”, “in the end”, “the main thing”'],
          ['Watch for corrections', '“but”, “actually”, “it turned out”, “oh, no, sorry”'],
          ['Confirm on the 2nd listening', 'Use it to check, not to relax.']
        ])}
        <div style="display:grid;gap:14px">
          ${player('S1')}
          ${mcq({ id: 's1', q: 'When is the meeting?', options: { A: 'Tuesday', B: 'Thursday', C: 'Friday' }, answer: 'C', key: 'Friday morning, then, first thing.', why: { A: 'Rejected with “but half the team are at the trade fair”.', B: 'Corrected with “oh, no, sorry, Thursday’s the holiday”.', C: 'The final decision. Every day is mentioned; the corrections decide it.' } })}
          ${reveal('Show the timeline', `<div class="timeline">
              <span class="tnode x" style="animation-delay:.0s">Tuesday<small>“but…”</small></span><span class="tarrow" style="animation-delay:.2s">${ic('arrow-right')}</span>
              <span class="tnode x" style="animation-delay:.4s">Thursday<small>“oh, no, sorry”</small></span><span class="tarrow" style="animation-delay:.6s">${ic('arrow-right')}</span>
              <span class="tnode ok" style="animation-delay:.8s">Friday ${ic('check-circle', 'fill')}<small>“then, first thing”</small></span></div>`)}
        </div>
      </div>`,
    notes: `
      <p class="when">0:42–0:46 · 4 min</p>
      <ul>
        <li>Play once, chat waterfall (<kbd>W</kbd>) with A, B or C, then check.</li>
        <li>Ask each explainer: “Which word killed Tuesday? Which killed Thursday?” Show the timeline.</li>
      </ul>
      <h4>If…</h4>
      <ul><li>Someone chose B: they stopped listening after “Thursday”. “That’s exactly why the recording keeps going.”</li></ul>`
  },

  /* ---------------- 11 ---------------- */
  {
    section: 'pres', start: 46, dur: 4, title: 'Strategy 4: Inferring',
    body: () => `
      <h1>Strategy 4: <em>Inferring</em></h1>
      <div class="split">
        ${steps([
          ['Ask what they mean, not what they say', 'The answer is often between the lines.'],
          ['Listen to tone', 'Stress, pauses, rising or flat intonation.'],
          ['Notice hedges and irony', '“I wouldn’t say…”, “it’s not that…”, “well, it’s certainly…”'],
          ['Notice what is NOT said', 'Praising a small thing can hide criticism of the big thing.'],
          ['Choose what the whole utterance supports', 'Not one single word.']
        ])}
        <div style="display:grid;gap:14px">
          ${player('I1')}
          <div class="card">
            <h4>What did B think of the <u>food</u>? One word.</h4>
            ${chips('infer', 'One word…')}
          </div>
          ${reveal('How do we know?', `<div class="card tint"><p>B never mentions the food. The <b>pause</b>, the <b>“well…”</b> and praising <b>only the view</b> tell us it was disappointing.</p><p class="small muted" style="margin-top:6px">C1 questions often work exactly like this.</p></div>`)}
        </div>
      </div>`,
    notes: `
      <p class="when">0:46–0:50 · 4 min</p>
      <ul>
        <li>Tip: perform B live with a long pause after “Well…” if the synthetic voice sounds too neutral.</li>
        <li>Chat waterfall: one word. Ask: “B never mentioned the food. How do you know?”</li>
      </ul>
      <h4>If…</h4>
      <ul><li>Someone writes “lovely”: play again and ask “Lovely what?”</li></ul>`
  },

  /* ---------------- 12 ---------------- */
  {
    section: 'prac', start: 50, dur: 2, title: 'Exam mode: the routine',
    body: () => `
      <h1>Exam mode: every question runs <em>like this</em></h1>
      <div class="flow">
        ${[
          ['timer', 'Preview', '10 s or 45 s. Predict in your head.'],
          ['number-circle-one', '1st listening', 'Type your letter, 3-2-1, send. No discussion.'],
          ['number-circle-two', '2nd listening', 'Send your letter again. Changing is good!'],
          ['hand-palm', 'Confidence', '1, 2 or 3 fingers.'],
          ['chalkboard-teacher', 'Explain', 'The explainer defends the answer.'],
          ['magnifying-glass', 'Transcript', 'See the key words and traps.']
        ].map(([b, t, d], i) => `<div class="card" style="animation-delay:${i * 90}ms"><div class="big">${ic(b)}</div><h4>${t}</h4><p class="small">${d}</p></div>`).join('')}
      </div>
      <div class="card tint"><h4>Why send twice?</h4><p>So we can see who corrected an answer on the second listening. That’s the skill that wins points.</p></div>`,
    notes: `
      <p class="when">0:50–0:52 · 2 min</p>
      <ul>
        <li>Walk through it in 60 seconds. Ask: “Why do we send our answer twice?”</li>
        <li>Students write answers on Handout 2 as they go.</li>
        <li>On the next slides use <b>Exam mode</b> on the player: preview → play → 5 s pause → play.</li>
      </ul>`
  },

  /* ---------------- 13 ---------------- */
  {
    section: 'prac', start: 52, dur: 6, title: 'Listen and select 1',
    body: () => `
      <div class="row"><span class="tag b2">B2</span><span class="tag">Gist & purpose</span></div>
      <h1>Listen and select <em>1</em></h1>
      <div class="split">
        <div style="display:grid;gap:14px">${timerDemo(10, 'Preparation · 10 s', 'Read the question and options. At the chime, play the clip.')}${player('P1', { preview: 10 })}${transcript('P1')}</div>
        ${mcq({
          id: 'p1', q: 'You hear a woman leaving a voicemail. Why is she calling?',
          options: { A: 'to cancel a booking', B: 'to change the time of an appointment', C: 'to complain about a service' },
          answer: 'B', key: 'I definitely still want to come in this week… something in the afternoon',
          why: { A: '“I won’t make it” sounds like cancelling, but “I definitely still want to come in” rules it out.', B: 'She keeps the appointment but asks for a different time.', C: '“Sorry” is her apology, not a complaint about the service.' }
        })}
      </div>
      ${distractorCard('P1')}
      <div class="row"><button class="btn ghost" data-go="4">${ic('arrow-left')} Back to the task types (slide 5)</button></div>`,
    notes: `
      <p class="when">0:52–0:58 · 6 min · Explainer S1</p>
      <ul>
        <li>Before playing: “Which option will probably be the trap?” (most say A)</li>
        <li><b>Exam timing:</b> click <b>Start</b> on the 10-second preparation timer. Students read the question and options in silence. At the chime, press <b>Play</b> twice (or use <b>Exam mode</b> for the whole sequence: 10 s preview, listening, 5 s pause, listening). Chat waterfall after each listening. Confidence fingers.</li>
        <li>Reveal transcript: green = key, pink = mentioned but rejected, yellow = word match.</li>
        <li>Click <b>Show the distractors</b>: option A is a <i>mentioned but rejected</i> trap, option C is a <i>word match</i> trap. Ask: “Which words almost made you choose it?”</li>
      </ul>
      <h4>If…</h4>
      <ul><li>Someone switched from A to B on the 2nd send: ask what made them change. Their answer teaches the group.</li></ul>`
  },

  /* ---------------- 14 ---------------- */
  {
    section: 'prac', start: 58, dur: 6, title: 'Listen and select 2',
    body: () => `
      <div class="row"><span class="tag b2">B2+</span><span class="tag">Specific information</span></div>
      <h1>Listen and select <em>2</em></h1>
      <div class="split">
        <div style="display:grid;gap:14px">
          ${timerDemo(10, 'Preparation · 10 s', 'Read the question and options. At the chime, play the clip.')}
          ${player('P2', { preview: 10 })}
          <div class="card"><h4>Which words mean “feedback”?</h4>${chips('feedback', 'Type the words you heard…')}</div>
          ${transcript('P2')}
        </div>
        ${mcq({
          id: 'p2', q: 'You hear a man talking about a training course. What does he say was the <u>most useful</u> part?',
          options: { A: 'the online modules', B: 'the feedback from the trainer', C: 'the group discussions' },
          answer: 'B', key: 'what made the difference for me was sitting down one-to-one with Marta… point out exactly where I was going wrong',
          why: { A: 'Praised, but “everyone told me” shows it’s other people’s opinion. Exact word match = classic trap.', B: '“One-to-one with Marta… point out where I was going wrong” paraphrases “feedback from the trainer”.', C: '“Lively, if a bit chaotic” is a mixed opinion, not “most useful”.' }
        })}
      </div>
      ${distractorCard('P2')}`,
    notes: `
      <p class="when">0:58–1:04 · 6 min · Explainer S2</p>
      <ul>
        <li><b>Exam timing:</b> start the 10-second preparation timer; students read the question and options in silence. At the chime, play the clip twice (or press <b>Exam mode</b>).</li>
        <li>Ask: “What’s the key question word?” (most useful)</li>
        <li>After answering: “The word ‘feedback’ never appears. Type the words that mean feedback.”</li>
        <li>Link to Strategy 3, step 2: matching words are often the trap.</li>
        <li>Click <b>Show the distractors</b>: A is a <i>word match</i> trap (“online modules”), C is a <i>wrong speaker / partial</i> trap (a mixed opinion).</li>
      </ul>`
  },

  /* ---------------- 15 ---------------- */
  {
    section: 'prac', start: 64, dur: 6, title: 'Listen and select 3',
    body: () => `
      <div class="row"><span class="tag c1">C1</span><span class="tag">Attitude & inference</span></div>
      <h1>Listen and select <em>3</em></h1>
      <div class="split">
        <div style="display:grid;gap:14px">
          ${timerDemo(10, 'Preparation · 10 s', 'Read the question and options. At the chime, play the clip.')}
          ${player('P3', { preview: 10 })}
          <div class="card">
            <h4>“I’m sure it’ll photograph beautifully for the annual report.”</h4>
            ${choices('irony', [{ t: 'Compliment or criticism?', a: 'B', fb: 'Criticism. It praises how it <i>looks</i>, not how it <i>works</i>. That’s irony.' }], ['Compliment', 'Criticism'])}
            <div class="row"><button class="btn ghost" data-reset-choices="irony">${ic('arrow-counter-clockwise')} Reset</button></div>
          </div>
          ${transcript('P3')}
        </div>
        ${mcq({
          id: 'p3', q: 'You hear two colleagues talking about a new office layout. What is the woman’s <u>main feeling</u> about it?',
          options: { A: 'She wants to try it before judging it.', B: 'She thinks staff should have been consulted earlier.', C: 'She is worried it will reduce productivity.' },
          answer: 'B', key: 'it would’ve been nice if someone had asked… The survey went out after the builders had already started',
          why: { A: '“I’m not saying it won’t work” is a polite softener at the end, not her main feeling.', B: 'Two lines say staff weren’t asked in time.', C: 'Productivity is the man’s topic (“we’ll get more done”). She doesn’t disagree.' }
        })}
      </div>
      ${distractorCard('P3')}`,
    notes: `
      <p class="when">1:04–1:10 · 6 min · Explainer S3</p>
      <ul>
        <li><b>Exam timing:</b> start the 10-second preparation timer. Use only these 10 s to ask: “What’s the difference between A, B and C?” (A = wait, B = process, C = result). At the chime, play the clip twice (or press <b>Exam mode</b>).</li>
        <li>After answering, do the irony question.</li>
        <li>Click <b>Show the distractors</b>: A is a <i>mentioned but rejected</i> trap (a polite softener), C is a <i>wrong speaker</i> trap (the man’s idea).</li>
      </ul>
      <h4>If the group splits</h4>
      <ul><li>Don’t reveal. One A-voter and one B-voter argue for 30 s each, then everyone sends again. Then check.</li></ul>`
  },

  /* ---------------- 16 ---------------- */
  {
    section: 'prac', start: 70, dur: 8, title: 'Distractor clinic',
    body: () => `
      <h1>Distractor <em>clinic</em></h1>
      <p class="lead">Click every phrase that supports a <b>wrong</b> option. Then reveal the traps.</p>
      <p class="small">Three trap types: ${Object.keys(TRAPS).map(t => `${trapTag(t)} ${TRAPS[t][1].toLowerCase()}`).join(' · ')}.</p>
      <div class="clinic" style="display:grid;gap:14px">
        ${['P1', 'P2', 'P3'].map(id => `<div class="card"><span class="tag">${CLIPS[id].title}</span><div style="margin-top:10px">${transcriptHTML(id, true)}</div></div>`).join('')}
        <div class="row"><button class="btn" data-act="clinic">Reveal traps</button><button class="btn ghost" data-act="clinic-reset">Clear</button><span class="result" aria-live="polite"></span></div>
        <div style="display:none" data-legend>${legend()}</div>
      </div>
      <div class="card tint" data-summary style="display:none"><h4>Summary: every distractor in slides 13, 14 and 15</h4>
      <div class="table-wrap"><table>
        <tr><th>Clip</th><th>Wrong option</th><th>Trap</th><th>What you hear</th></tr>
        ${['P1', 'P2', 'P3'].map(id => DISTRACTORS[id].items.map((d, i) => `<tr>${i ? '' : `<td rowspan="${DISTRACTORS[id].items.length}"><b>${DISTRACTORS[id].title}</b><br><span class="small muted">slide ${DISTRACTORS[id].slide}</span></td>`}<td><b>${d.o}</b> ${d.opt}</td><td>${trapTag(d.trap)}</td><td><i>${d.hear}</i></td></tr>`).join('')).join('')}
      </table></div>
      </div>
      <div class="card"><h4>My personal rule</h4>${chips('rules', 'e.g. Wait for the “but”…')}</div>`,
    mount: root => {
      const clinic = $('.clinic', root);
      const result = $('.result', clinic);
      const targets = $$('.mk, .cl', clinic);
      targets.forEach(t => {
        const toggle = () => { if (!clinic.classList.contains('revealed')) t.classList.toggle('marked'); };
        t.addEventListener('click', toggle);
        t.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
      });
      $('[data-act=clinic]', clinic).addEventListener('click', () => {
        clinic.classList.add('revealed');
        $('[data-legend]', clinic).style.display = 'block';
        $('[data-summary]', root).style.display = 'block';
        const traps = $$('.mk:not(.mk-key)', clinic);
        const found = traps.filter(t => t.classList.contains('marked')).length;
        const extra = $$('.marked', clinic).length - found;
        result.textContent = `You found ${found} of ${traps.length} traps${extra ? ` (${extra} other phrase${extra > 1 ? 's' : ''} marked)` : ''}.`;
        if (found === traps.length) confetti(80);
      });
      $('[data-act=clinic-reset]', clinic).addEventListener('click', () => {
        clinic.classList.remove('revealed');
        $('[data-legend]', clinic).style.display = 'none';
        $('[data-summary]', root).style.display = 'none';
        targets.forEach(t => t.classList.remove('marked'));
        result.textContent = '';
      });
    },
    notes: `
      <p class="when">1:10–1:18 · 8 min · Explainers S4, S5</p>
      <ul>
        <li>Give students annotation rights in your platform; each uses one colour and underlines trap phrases on your shared screen (2 min). Mirror their marks here by clicking.</li>
        <li>Reveal. The summary table appears with <b>every wrong option</b> of the three clips (two per clip: slides 13, 14 and 15) and its trap type. For each trap: “Which trap type is this? Which words almost made you choose it?”</li>
        <li>Chat waterfall: “Write your personal rule in one sentence.” Add the best as chips.</li>
      </ul>
      <h4>Push C1 students</h4>
      <ul><li>“Who said it, and do they mean it?”</li></ul>`
  },

  /* ---------------- 17 ---------------- */
  {
    section: 'prac', start: 78, dur: 18, title: 'Extended listening',
    body: () => `
      <div class="row"><span class="tag b2">B2</span><span class="tag c1">C1</span><span class="tag">Extended listening · 6 questions</span></div>
      <h1>The <em>repair café</em> interview</h1>
      <p class="lead">You hear a radio interview with Tomás Ferreira, who set up a repair café. You have 45 seconds to read the questions.</p>
      ${timerDemo(45, 'Preparation · 45 s', 'Read the six questions and options. At the chime, play the clip.')}
      <div class="row" style="align-items:center">${questionWall('E1', 'The repair café interview · 6 questions')}<span class="small muted">Sharing your screen? Open the wall so everyone can read all six questions at once. Press Esc to close it.</span></div>
      <div class="row" style="justify-content:space-between">
        <div style="flex:1;min-width:280px">${player('E1', { preview: 45 })}</div>
        <div class="scoreboard" data-score="E1">Score <b>0/6</b></div>
      </div>
      <div class="grid-2">
        ${E1Q.map((x, i) => mcq({ id: 'e1q' + (i + 1), group: 'E1', n: i + 1, q: x.q, options: x.o, answer: x.a, key: x.k, why: x.w })).join('')}
      </div>
      ${transcript('E1', 'Reveal full transcript')}`,
    mount: root => mountQuestionWall(root),
    notes: `
      <p class="when">1:18–1:36 · 18 min</p>
      <p class="small"><b>Sharing your screen (Google Meet):</b> only two questions fit on a shared screen at a time. Click <b>Show all 6 questions on one screen</b>: a full-screen wall shows all six questions and options in a 3 × 2 grid, with its own 45-second preparation timer. Start the timer, let students read, then press <b>Close</b> (or Esc) and play the clip. Use the wall again between the listenings if students want to re-read.</p>
      <ul>
        <li><b>1:18–1:21</b> Click <b>Start</b> on the 45-second preparation timer (students read the six questions and options in silence); at the chime, press <b>Play</b> twice, or use Exam mode, which runs the 45 s preview, the two listenings and the 5 s pause by itself. Stop after the preview if you want 2 extra min of group prediction: S1 owns Q1–2, S2 Q3, S3 Q4, S4 Q5, S5 Q6 (“What’s the difference between the options?”), then press Exam mode again.</li>
        <li><b>1:21–1:24</b> 1st listening. No pausing.</li>
        <li><b>1:24–1:25</b> First chat waterfall: everyone types all six letters in one message (e.g. “C B B A B B”), 3-2-1-send. Note split questions; don’t comment.</li>
        <li><b>1:25–1:28</b> 2nd listening: “Focus on your split questions.”</li>
        <li><b>1:28–1:29</b> Second chat waterfall + confidence fingers.</li>
        <li><b>1:29–1:36</b> Question owner explains first, anyone may challenge, then click Check.</li>
      </ul>
      <h4>Expect</h4>
      <ul>
        <li>Q1 splits B/C (the neighbour appears in the story).</li>
        <li>Q5 splits A/B. Replay “not entirely wrong”: “Is that a yes or a no?”</li>
      </ul>
      <p class="small">Q1, Q2, Q3, Q6 = B2 detail & paraphrase. Q4, Q5 = C1 inference & argument.</p>`
  },

  /* ---------------- 18 ---------------- */
  {
    section: 'prac', start: 96, dur: 8, title: 'Transcript forensics',
    body: () => `
      <h1>Transcript <em>forensics</em></h1>
      <p class="lead">Each question owner finds the signpost, the paraphrase and the trap. Reveal row by row.</p>
      ${timerDemo(45, 'Preparation · 45 s', 'Read the questions again. At the chime, listen and check the signposts.')}
      ${player('E1', { preview: 45 })}
      <div class="table-wrap"><table>
        <tr><th>Q</th><th>Signpost</th><th>Paraphrase</th><th>Trap</th></tr>
        ${[
          ['1', '“That got me thinking”', '“two-euro fuse” = small fault', 'Neighbour (mentioned, didn’t ask)'],
          ['2', '“actually”, “but”', '“burnt out” = couldn’t keep up', '“plenty of people coming” (demand)'],
          ['3', '“You’d expect… but”', '“glue everything shut” = how they’re made', '“phones and laptops” said first'],
          ['4', '“Moments like that remind you”', '“not about the objects” = emotional', '“just needed a new wire” (partial)'],
          ['5', '“not entirely wrong… But”', '“where the change happens, slowly” = long-term', '“drop in the ocean” (sounds like disagreeing)'],
          ['6', '“If we can… I think that’s worth more”', '“before the habit sets in” = before it develops', 'Teenagers ≠ jobs or volunteers']
        ].map(r => `<tr><td><b>${r[0]}</b></td>${r.slice(1).map(c => `<td>${reveal('Reveal', c, 'btn ghost')}</td>`).join('')}</tr>`).join('')}
      </table></div>
      <div class="card"><h4>Which question changed between your 1st and 2nd answer? Why?</h4>${chips('changed', 'e.g. Q5: I heard “but” the second time')}</div>
      ${transcript('E1', 'Show transcript')}`,
    notes: `
      <p class="when">1:36–1:44 · 8 min</p>
      <ul>
        <li>Start the 45-second timer: students re-read the questions and the signposts they noted before replaying the clip if you want a third listen.</li>
        <li>Same owners as slide 17. Each fills the three columns aloud or by annotating (3 min).</li>
        <li>Round-robin report, 45 s each; others add one thing they would have missed.</li>
        <li>Chat waterfall on the “changed” question: shows the value of the 2nd listening.</li>
      </ul>
      <h4>C1 point</h4>
      <ul><li>“You’d expect” and “not entirely wrong” both set up an idea the speaker is about to reject or limit.</li></ul>`
  },

  /* ---------------- 19 ---------------- */
  {
    section: 'prac', start: 104, dur: 6, title: 'Attitude speed round',
    body: () => `
      <div class="row"><span class="tag c1">C1 push</span><span class="tag">One listening only!</span></div>
      <h1>Attitude <em>speed round</em></h1>
      <p class="lead">How does the speaker feel? Type A, B or C in the chat after ONE listening. 3-2-1, send!</p>
      ${timerDemo(45, 'Preparation · 45 s', 'Read the five questions and options. At the chime, play each clip once.')}
      <div class="grid-2">
        ${[
          ['A1', ['pleased', 'annoyed', 'surprised'], 'B', 'Sarcasm: “brilliant” said flat + “could have been an email”.'],
          ['A2', ['critical', 'neutral', 'enthusiastic'], 'A', 'Hedge: “wouldn’t go so far as…” + “won’t be recommending it”.'],
          ['A3', ['relieved', 'nervous', 'bored'], 'A', 'Contrast: “dreading it… but it was over before I knew it”.'],
          ['A4', ['confused', 'impressed', 'doubtful'], 'C', 'Pauses + “certainly… ambitious” = polite doubt (about a colleague’s plan).'],
          ['A5', ['apologetic', 'grateful', 'irritated'], 'C', '“You could’ve told me” + wasted hour = irritation.']
        ].map(([id, o, a, why], i) => `
          <div class="card" style="display:grid;gap:10px">
            ${player(id, { compact: true })}
            ${mcq({ id: 'att' + i, group: 'ATT', options: { A: o[0], B: o[1], C: o[2] }, answer: a, q: 'How does the speaker feel?', why: { [a]: why } })}
          </div>`).join('')}
        <div class="card tint" style="align-self:start">
          <div class="scoreboard" data-score="ATT" style="margin-bottom:12px">Score <b>0/5</b></div>
          <h4>At C1, words and meaning often point in different directions.</h4>
          <p>Trust the tone.</p>
        </div>
      </div>`,
    notes: `
      <p class="when">1:44–1:50 · 6 min · one clip per explainer</p>
      <ul>
        <li><b>Exam timing:</b> start the 45-second preparation timer; students read the five questions and options in silence. At the chime, start the clips.</li>
        <li>Synthetic voices can’t do sarcasm well: <b>perform these live</b> or record your own (see README).</li>
        <li>Play once, chat waterfall (A, B or C), check: ~1 min per clip. The explainer names the clue (a word, a hedge, a contrast, a pause).</li>
      </ul>
      <h4>If…</h4>
      <ul><li>Clip 1 heard as “pleased”: say a sincere “Oh, brilliant!” right after, so they hear the difference.</li></ul>`
  },

  /* ---------------- 20 ---------------- */
  {
    section: 'wrap', start: 110, dur: 5, title: 'Tips for B2 and C1',
    body: () => `
      <h1>Tips to reach <em>your</em> level</h1>
      <p class="lead">Star the ONE tip you’ll use in your next practice test. Copy it into the chat.</p>
      <div class="grid-2">
        <div>
          <h3 style="margin-top:0"><span class="tag b2">B2 · 160+</span> Secure your B2</h3>
          <div class="tips">${[
            'Use every second of the preview to find the differences between options',
            'Never choose an option just because you heard its words',
            'Use the second listening to check, not to relax',
            'Never leave a question blank: a guess has a 1-in-3 chance',
            'Decide and move on: you can’t go back to earlier screens',
            'Practise with headphones and a range of accents'
          ].map((t, i) => `<button class="tip" data-tip="b${i}">${ic('star')}${ic('star', 'fill')}<span>${t}</span></button>`).join('')}</div>
        </div>
        <div>
          <h3 style="margin-top:0"><span class="tag c1">C1 · 180+</span> Reach C1</h3>
          <div class="tips">${[
            'Listen for attitude markers: hedges, irony, flat praise',
            'In dialogues, track who said what',
            'Expect speakers to reject the “expected” idea (“you’d expect…”, “people assume…”)',
            'Treat hard questions as good news: the test is adapting upwards',
            'Build stamina with 20+ minutes of unscripted audio, no subtitles',
            'Practise with fast, natural speech: panels, interviews, podcasts'
          ].map((t, i) => `<button class="tip" data-tip="c${i}">${ic('star')}${ic('star', 'fill')}<span>${t}</span></button>`).join('')}</div>
        </div>
      </div>`,
    mount: root => {
      const picked = Store.get('tips', {});
      $$('.tip', root).forEach(t => {
        t.classList.toggle('picked', !!picked[t.dataset.tip]);
        t.addEventListener('click', () => {
          picked[t.dataset.tip] = !picked[t.dataset.tip];
          Store.set('tips', picked);
          t.classList.toggle('picked', picked[t.dataset.tip]);
        });
      });
    },
    notes: `
      <p class="when">1:50–1:55 · 5 min</p>
      <ul>
        <li>Chat waterfall: “Copy the ONE tip you will use.” Read all 5 aloud and star them.</li>
        <li>Match tips to weakest skills from slide 7: “S3, you chose inferring. Which C1 tip helps you most?”</li>
      </ul>`
  },

  /* ---------------- 21 ---------------- */
  {
    section: 'wrap', start: 115, dur: 5, title: 'Exit ticket & homework',
    body: () => `
      <h1>Exit ticket & <em>homework</em></h1>
      <div class="grid-2">
        <div class="card" style="display:grid;gap:12px">
          <h4>Complete: “Before I choose an answer, I will…”</h4>
          <textarea class="note" data-note="exit" placeholder="…wait for the ‘but’ and check who said it."></textarea>
          <h4>How ready do you feel now?</h4>
          <div class="conf">${[1, 2, 3].map(n => `<button data-conf="${n}">${n}</button>`).join('')}</div>
          <p class="small muted">Compare with slide 1!</p>
        </div>
        <div class="card" style="display:grid;gap:12px">
          <h4>Homework · about 60 minutes · before next class</h4>
          <ul class="check-list">
            <li><label><input type="checkbox" data-hw="a"><span><b>A · Official practice (20 min).</b> Do the Listening part of the free Linguaskill sample test on the <a href="https://www.cambridgeenglish.org/exams-and-tests/linguaskill/" target="_blank" rel="noopener">Cambridge English website</a>. Headphones on, two plays only. For each wrong answer, write the trap type.</span></label></li>
            <li><label><input type="checkbox" data-hw="b"><span><b>B · Strategy log (25 min).</b> A 5–10 min unscripted interview or podcast (B2: BBC Learning English “6 Minute English”; C1: a radio or podcast interview). Write 3 predictions, a 5-word headline, 5 facts with the exact words, 2 inferences with evidence, 3 signpost phrases.</span></label></li>
            <li><label><input type="checkbox" data-hw="c"><span><b>C · Write a trap (15 min).</b> Pick 20–30 seconds of your clip. Write one question with 3 options: one correct, two traps of different types. Send the timestamp and question to your teacher. It becomes our next warm-up!</span></label></li>
          </ul>
          <button class="btn" data-act="download">${ic('download-simple')} Download homework sheet</button>
        </div>
      </div>
      <div class="card tint" style="text-align:center"><div class="icon-badge" style="margin:0 auto 10px">${ic('headphones')}</div><h4>Great work today!</h4><p>Remember: predict, listen for the “but”, and trust the tone.</p></div>`,
    mount: root => {
      const ta = $('[data-note=exit]', root);
      ta.value = Store.get('note:exit', '');
      ta.addEventListener('input', () => Store.set('note:exit', ta.value));
      const conf = Store.get('conf', 0);
      $$('[data-conf]', root).forEach(b => {
        b.classList.toggle('on', +b.dataset.conf === conf);
        b.addEventListener('click', () => {
          Store.set('conf', +b.dataset.conf);
          $$('[data-conf]', root).forEach(x => x.classList.toggle('on', x === b));
          if (+b.dataset.conf === 3) confetti(60);
        });
      });
      $$('[data-hw]', root).forEach(c => {
        c.checked = Store.get('hw:' + c.dataset.hw, false);
        c.addEventListener('change', () => Store.set('hw:' + c.dataset.hw, c.checked));
      });
      $('[data-act=download]', root).addEventListener('click', downloadHomework);
    },
    notes: `
      <p class="when">1:55–2:00 · 5 min</p>
      <ul>
        <li>Chat waterfall for the exit ticket, then confidence fingers. Compare with slide 1 aloud.</li>
        <li>Walk through the homework in 90 s. Stress Part C: “Your classmates will try to fall into your trap.”</li>
        <li>Finish on time. Email the homework sheet (download button) within the hour.</li>
      </ul>
      <h4>If…</h4>
      <ul><li>A vague ticket (“…listen carefully”): “Listen carefully for what? Make it one action.”</li></ul>`
  }
];

function downloadHomework() {
  const text = `LINGUASKILL LISTENING · HOMEWORK (about 60 minutes, due before next class)

PART A · Official practice (20 min)
Do the Listening part of the free Linguaskill sample test:
https://www.cambridgeenglish.org/exams-and-tests/linguaskill/
Use headphones and play each recording only twice.
For each wrong answer, write the trap type:
  - Word match
  - Mentioned but rejected
  - Wrong speaker / partial truth

PART B · Strategy log (25 min)
Choose a 5-10 minute unscripted interview or podcast.
(B2: BBC Learning English "6 Minute English". C1: a radio or podcast interview between native speakers.)
1. PREDICT: from the title only, 3 things you expect to hear.
   1) ______________________ 2) ______________________ 3) ______________________
2. GIST: after the 1st listening, a 5-word headline: ______________________________
3. SPECIFIC INFORMATION: on the 2nd listening, 5 facts with the exact words you heard.
   1) ____________________________________________
   2) ____________________________________________
   3) ____________________________________________
   4) ____________________________________________
   5) ____________________________________________
4. INFER: 2 things the speaker means but doesn't say, with your evidence.
   1) ____________________________________________
   2) ____________________________________________
5. SIGNPOSTS: 3 phrases ("actually", "the thing is", "you'd think...").
   ______________________________________________

PART C · Write a trap (15 min)
Pick 20-30 seconds of your clip. Write one Linguaskill-style question:
Timestamp: ________
Question: ____________________________________________
A) ______________________  (correct / trap type: ____________)
B) ______________________  (correct / trap type: ____________)
C) ______________________  (correct / trap type: ____________)
Send it to your teacher. It becomes the next class's warm-up!
`;
  const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'Linguaskill-Listening-Homework.txt';
  document.body.appendChild(a);
  a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
}
