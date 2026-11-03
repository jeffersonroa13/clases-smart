'use strict';

/* ============================================================
   Audio scripts
   v = voice role: f (American female), m (British male),
       f3 (American female 2), m2 (American male)
   Recorded MP3s live in audio/
   (node shared/tools/generate-audio.js intermediate_two_week_six).
   ============================================================ */
const CLIPS = {
  N1: {
    title: 'Culture Swap podcast: Lucía’s story', level: 'B1+', length: '2 min', rate: .95,
    lines: [
      { s: 'Mark', v: 'm', t: 'Welcome back to Culture Swap. Today I’m talking to Lucía, who moved from Colombia to Canada three years ago. Lucía, what was your biggest culture shock?' },
      { s: 'Lucía', v: 'f', t: "Oh, the greetings! [[key|While]] people in Colombia greet everyone with a kiss on the cheek, people here just say hi, or shake hands. In my first week, I tried to kiss my boss. That was a cultural misconception, let's say." },
      { s: 'Mark', v: 'm', t: 'And what about food?' },
      { s: 'Lucía', v: 'f', t: "Totally different. [[key|Unlike]] in Bogotá, where lunch is the big meal, here dinner is the main meal, and it's at six o'clock! [[key|In contrast to]] my family's long lunches, my colleagues eat a sandwich at their desks in ten minutes." },
      { s: 'Mark', v: 'm', t: "Didn't you use to live with your grandparents?" },
      { s: 'Lucía', v: 'f', t: "Yes! I [[key|used to]] live with them in Medellín. Every Sunday, my grandma [[key|would]] cook a huge sancocho, and all my cousins [[key|would]] come over. I [[key|used to]] love those Sundays." },
      { s: 'Mark', v: 'm', t: 'Did you use to cook too?' },
      { s: 'Lucía', v: 'f', t: "No, I [[key|didn't use to]] cook at all! Now I cook every day, to [[key|keep expenses down]]." },
      { s: 'Mark', v: 'm', t: 'So how do you stay connected with your family?' },
      { s: 'Lucía', v: 'f', t: 'We video-call every weekend, so I [[key|keep in touch]] with everyone. And I read Colombian news online to [[key|keep up with current events]].' },
      { s: 'Mark', v: 'm', t: "Is there anything you don't like about Canada?" },
      { s: 'Lucía', v: 'f', t: "Honestly, I love everything here, [[key|except for]] the winter. Well, [[key|except for the fact that]] it gets dark at four o'clock! And people are lovely, [[key|except that]] they're a bit reserved at first, [[key|with the exception of]] my neighbour, who talks to me every morning." },
      { s: 'Mark', v: 'm', t: 'Any advice for people moving abroad?' },
      { s: 'Lucía', v: 'f', t: 'Be open. Every country has its own values and beliefs. [[key|Whereas]] some people focus on stereotypes, I try to [[key|keep things in perspective]]. And learn the local rules: [[key|stay aware]] of cultural differences, and you will [[key|stay out of trouble]]!' }
    ]
  }
};

/* ============================================================
   Slides
   section: warm | pres | prac | prod
   start / dur in minutes from lesson start
   ============================================================ */
const SECTIONS = {
  warm: { name: 'Warm-up', color: '#FF9F1C', icon: 'fire' },
  pres: { name: 'Presentation', color: '#3D7BFF', icon: 'magnifying-glass' },
  prac: { name: 'Practice', color: '#12B886', icon: 'pencil-simple-line' },
  prod: { name: 'Production', color: '#9B5CF6', icon: 'chats-teardrop' }
};

const hl = w => `<span class="mk mk-key">${w}</span>`;

const KEEP_STAY = ['keep up with current events', 'keep in touch', 'stay connected', 'keep expenses down', 'keep things in perspective', 'stay aware', 'stay out of trouble'];

const SLIDES = [
  /* ---------------- 1 ---------------- */
  {
    section: 'warm', start: 0, dur: 3, title: 'Welcome',
    body: () => `
      <h1>Here & there, <em>then & now</em></h1>
      <p class="lead">Today we compare customs in different countries and talk about how life used to be.</p>
      <div class="grid-3">
        <div class="card"><div class="icon-badge">${ic('globe-hemisphere-west')}</div><h4>Compare cultures</h4><p>“<b>While</b> people in Colombia… people in Canada…”</p></div>
        <div class="card"><div class="icon-badge">${ic('clock-counter-clockwise')}</div><h4>Past habits</h4><p>“I <b>used to</b>… My grandma <b>would</b>…”</p></div>
        <div class="card"><div class="icon-badge">${ic('link')}</div><h4>Keep & stay</h4><p>“<b>Keep in touch</b>, <b>stay connected</b>…”</p></div>
      </div>
      <h3>How we work today</h3>
      <div class="grid-3">
        <button class="routine" data-tool="waterfall"><div class="icon-badge">${ic('chats-circle')}</div><h4>Chat waterfall</h4><p class="muted">Type your answer. Wait. Everyone sends together on 3-2-1.</p><span class="try">Try it ${ic('arrow-right')}</span></button>
        <div class="routine"><div class="icon-badge">${ic('shuffle')}</div><h4>Who’s next?</h4><p class="muted">The wheel picks who speaks. Everybody gets a turn.</p></div>
        <div class="routine"><div class="icon-badge">${ic('microphone')}</div><h4>Say it together</h4><p class="muted">Unmute and repeat new phrases all at once.</p></div>
      </div>
      <div class="card">
        <h4>${ic('users-three')} Our class today</h4>
        <p style="margin-bottom:12px">Type the names; the wheel and the explainer button use them.</p>
        <div class="roster">${Array.from({ length: 10 }, (_, i) => `<label>S${i + 1}<input data-roster="${i}" placeholder="Name"></label>`).join('')}</div>
      </div>`,
    mount: root => {
      $$('[data-tool]', root).forEach(b => b.addEventListener('click', () => runFlash(b.dataset.tool)));
      $$('[data-roster]', root).forEach(inp => {
        inp.value = App.roster[+inp.dataset.roster] || '';
        inp.addEventListener('input', () => { App.roster[+inp.dataset.roster] = inp.value.trim(); App.saveRoster(); });
      });
    },
    notes: `
      <p class="when">0:00–0:03 · 3 min</p>
      <ul>
        <li>Greet each student by name and type the names in the roster (the wheel uses them).</li>
        <li>Rehearse the chat waterfall once: “Type the name of a country you’d love to live in… don’t send… 3-2-1!” (<kbd>W</kbd>)</li>
        <li>Read the three goals aloud. Don’t explain grammar: “By the end, you’ll use these naturally.”</li>
      </ul>`
  },

  /* ---------------- 2 ---------------- */
  {
    section: 'warm', start: 3, dur: 5, title: 'Culture quiz',
    body: () => `
      <h1>Culture quiz: <em>true or false?</em></h1>
      <p class="lead">Type T or F in the chat. Wait for 3-2-1… send! Then we check.</p>
      ${choices('quiz', [
        { t: 'In Japan, slurping your noodles is considered rude.', a: 'B', fb: '<b>False.</b> It’s culturally acceptable: it shows you’re enjoying the food.' },
        { t: 'In Germany, arriving ten minutes late to a meeting is normal.', a: 'B', fb: '<b>False.</b> Punctuality is an important value there.' },
        { t: 'In Brazil, friends often greet each other with a kiss on the cheek.', a: 'A', fb: '<b>True.</b> One, two or even three kisses, depending on the region!' },
        { t: 'In the UK, people usually wait in line patiently.', a: 'A', fb: '<b>True…</b> but careful, it’s also a stereotype. Not everyone does!' },
        { t: 'In India, many people eat with their right hand.', a: 'A', fb: '<b>True.</b> It’s common and culturally acceptable, especially at home.' }
      ])}
      <div class="row"><button class="btn ghost" data-reset-choices="quiz">${ic('arrow-counter-clockwise')} Reset answers</button></div>
      <div class="card">
        <h4>${ic('globe-hemisphere-west')} Your turn: what’s normal in your country but might surprise a visitor?</h4>
        ${chips('normal', 'e.g. In Colombia, we eat soup for lunch even when it’s hot')}
      </div>`,
    notes: `
      <p class="when">0:03–0:08 · 5 min</p>
      <ul>
        <li>Each statement: chat waterfall with T/F, then click the majority answer. ~30 s each.</li>
        <li>After statement 4, ask: “Is it a fact or a stereotype? What’s the difference?” Let 2 students answer. Don’t correct grammar yet.</li>
        <li>Wall: everyone types one custom, 3-2-1-send. Add 4–5 to the wall and ask follow-ups: “Really? Is that the same in your city?”</li>
      </ul>
      <h4>Listen for</h4>
      <ul><li>Students who already compare naturally (“but”, “in my country…”). Praise it: you’ll upgrade those sentences on slide 4.</li></ul>`
  },

  /* ---------------- 3 ---------------- */
  {
    section: 'pres', start: 8, dur: 4, title: 'Listen: Lucía’s story',
    body: () => `
      <h1>Listen: <em>Lucía’s story</em></h1>
      <p class="lead">Lucía moved from Colombia to Canada. Listen once for the main idea.</p>
      <div class="split">
        <div style="display:grid;gap:14px">
          ${player('N1')}
          <div class="card tint"><h4>${ic('ear')} While you listen</h4><p>Write down <b>one difference</b> Lucía mentions between Colombia and Canada.</p></div>
        </div>
        <div style="display:grid;gap:14px">
          ${mcq({ id: 'n1a', group: 'N1', n: 1, q: 'What is the conversation mainly about?', options: { A: 'Lucía’s new job in Canada', B: 'the differences Lucía noticed after moving abroad', C: 'how to cook Colombian food' }, answer: 'B', why: { A: 'Her boss appears in one story, but work isn’t the topic.', B: 'Greetings, food, family, weather: all differences.', C: 'Sancocho is a detail about her past.' } })}
          ${mcq({ id: 'n1b', group: 'N1', n: 2, q: 'What does Lucía NOT like about Canada?', options: { A: 'the people', B: 'the food', C: 'the winter' }, answer: 'C', why: { A: 'People are “lovely”, just a bit reserved at first.', B: 'Different, but she never says she dislikes it.', C: '“I love everything here, except for the winter.”' } })}
        </div>
      </div>`,
    notes: `
      <p class="when">0:08–0:12 · 4 min</p>
      <ul>
        <li>Play once. Chat waterfall: “One difference Lucía mentions.” Read 3–4 aloud.</li>
        <li>Questions 1 and 2: waterfall with A/B/C, then check. Ask the explainer: “What did she say exactly?”</li>
        <li>Don’t show the transcript yet: we use her exact sentences on the next two slides.</li>
      </ul>`
  },

  /* ---------------- 4 ---------------- */
  {
    section: 'pres', start: 12, dur: 5, title: 'Discover: contrast & exceptions',
    body: () => `
      <h1>Lucía’s sentences: <em>what do you notice?</em></h1>
      <h3 style="margin-top:0">1 · Is she comparing two things, or making an exception?</h3>
      ${choices('ce', [
        { t: `“${hl('While')} people in Colombia greet everyone with a kiss, people here just shake hands.”`, a: 'A', fb: 'Two different customs side by side.' },
        { t: `“${hl('Unlike')} in Bogotá, dinner here is the main meal.”`, a: 'A', fb: 'Bogotá vs Canada.' },
        { t: `“${hl('In contrast to')} my family’s long lunches, my colleagues eat in ten minutes.”`, a: 'A', fb: 'Long lunches vs quick sandwiches.' },
        { t: `“${hl('Whereas')} some people focus on stereotypes, I try to keep things in perspective.”`, a: 'A', fb: 'Some people vs Lucía.' },
        { t: `“I love everything here, ${hl('except for')} the winter.”`, a: 'B', fb: 'Everything… minus one thing.' },
        { t: `“People are lovely, ${hl('except that')} they’re a bit reserved at first.”`, a: 'B', fb: 'A general idea with one exception.' },
        { t: `“…${hl('except for the fact that')} it gets dark at four o’clock!”`, a: 'B', fb: 'The one thing she doesn’t love.' },
        { t: `“${hl('With the exception of')} my neighbour, who talks to me every morning.”`, a: 'B', fb: 'Everyone is reserved… minus one person.' }
      ], ['Contrast', 'Exception'])}
      <h3>2 · Look at the word after each one. What comes next?</h3>
      ${choices('next', [
        { t: `${hl('while')} people in Colombia greet…`, a: 'B', fb: 'subject (people) + verb (greet)' },
        { t: `${hl('whereas')} some people focus…`, a: 'B', fb: 'subject + verb' },
        { t: `${hl('unlike')} Bogotá / ${hl('unlike')} my brother`, a: 'A', fb: 'a noun (a place, a person, a thing)' },
        { t: `${hl('in contrast to')} my family’s long lunches`, a: 'A', fb: 'a noun phrase' },
        { t: `${hl('except for')} the winter`, a: 'A', fb: 'a noun' },
        { t: `${hl('with the exception of')} my neighbour`, a: 'A', fb: 'a noun' },
        { t: `${hl('except that')} they’re a bit reserved`, a: 'B', fb: 'subject + verb' },
        { t: `${hl('except for the fact that')} it gets dark`, a: 'B', fb: '“the fact that” lets you add subject + verb' }
      ], ['a noun', 'subject + verb'])}
      <div class="row">
        <button class="btn ghost" data-reset-choices="ce">${ic('arrow-counter-clockwise')} Reset part 1</button>
        <button class="btn ghost" data-reset-choices="next">${ic('arrow-counter-clockwise')} Reset part 2</button>
      </div>
      ${reveal('Show what we discovered', `<div class="table-wrap"><table>
        <tr><th></th><th>+ noun</th><th>+ subject + verb</th></tr>
        <tr><td><b>Contrast</b></td><td>unlike, in contrast to</td><td>while, whereas</td></tr>
        <tr><td><b>Exception</b></td><td>except for, with the exception of</td><td>except that, except for the fact that</td></tr>
      </table></div>`)}`,
    notes: `
      <p class="when">0:12–0:17 · 5 min · inductive: students find the rule</p>
      <ul>
        <li>Part 1: read each sentence (or ask a student to). Waterfall “C” or “E”, then click. Ask: “Why?” before revealing feedback.</li>
        <li>Part 2: “Look at the word after it. Is it a thing or a mini sentence with a verb?” Let students discuss aloud; click only after someone justifies it.</li>
        <li>Ask the group to build the table <i>before</i> revealing it: “So which ones need a verb after them?” Then reveal to confirm.</li>
        <li>Quick check: “Can I say ‘<i>Unlike people in Colombia greet…</i>’?” (No: unlike + noun.)</li>
      </ul>`
  },

  /* ---------------- 5 ---------------- */
  {
    section: 'pres', start: 17, dur: 5, title: 'Discover: used to & would',
    body: () => `
      <h1>Lucía’s childhood: <em>used to</em> or <em>would</em>?</h1>
      <div class="card tint">
        <p>“I ${hl('used to')} live with my grandparents in Medellín. Every Sunday, my grandma ${hl('would')} cook a huge sancocho, and all my cousins ${hl('would')} come over. I ${hl('used to')} love those Sundays.”</p>
      </div>
      <h3>Correct or wrong? Trust your ear!</h3>
      ${choices('uw', [
        { t: 'My grandma <b>used to cook</b> every Sunday.', a: 'A', fb: 'Correct. A repeated action: used to and would both work.' },
        { t: 'I <b>would live</b> in Medellín.', a: 'B', fb: 'Wrong. <i>Live</i> is a state, not a repeated action → <b>used to live</b>.' },
        { t: 'I <b>would love</b> those Sundays.', a: 'B', fb: 'Wrong (for the past). <i>Love</i> is a feeling/state → <b>used to love</b>.' },
        { t: 'We <b>would walk</b> to school together.', a: 'A', fb: 'Correct. Walking is a repeated action.' },
        { t: 'She <b>would have</b> long hair.', a: 'B', fb: 'Wrong. <i>Have</i> (possession) is a state → <b>used to have</b>.' },
        { t: '<b>Did you use to</b> cook?', a: 'A', fb: 'Correct. After <i>did</i>: <b>use</b> (no -d).' },
        { t: '<b>Did you used to</b> cook?', a: 'B', fb: 'Wrong. <i>Did</i> already shows the past → <b>use to</b>.' },
        { t: '<b>Didn’t you use to</b> live with your grandparents?', a: 'A', fb: 'Correct. A negative question: you think it’s true and want to check.' }
      ], ['Correct', 'Wrong'])}
      <div class="row"><button class="btn ghost" data-reset-choices="uw">${ic('arrow-counter-clockwise')} Reset answers</button></div>
      ${reveal('Show what we discovered', `<div class="grid-2">
        <div class="card"><h4>${ic('check-circle', 'fill')} used to</h4><p>Past habits <b>and</b> past states.<br>I used to <b>play</b> football. I used to <b>live / be / have / like</b>…</p></div>
        <div class="card"><h4>${ic('warning-circle', 'fill')} would</h4><p>Only repeated past <b>actions</b>.<br>Not with states: <b>live, be, have, like, love, know</b>.</p></div>
        <div class="card"><h4>${ic('question', 'fill')} Questions</h4><p><b>Did you use to</b> …? (no -d after did)</p></div>
        <div class="card"><h4>${ic('chat-centered-dots', 'fill')} Negative questions</h4><p><b>Didn’t you use to</b> …? When you think something is true and want to check.</p></div>
      </div>`)}`,
    notes: `
      <p class="when">0:17–0:22 · 5 min · inductive</p>
      <ul>
        <li>Choral reading of Lucía’s quote. Ask: “Are these things true now? (No.) So what do <i>used to</i> and <i>would</i> show?”</li>
        <li>Sentences: waterfall Correct/Wrong. When students disagree, ask: “What’s different between <i>cook</i> and <i>live</i>?” Lead them to actions vs states.</li>
        <li>Before revealing, ask: “When can’t we use <i>would</i>?” Let them say it. Then reveal.</li>
        <li>Drill the questions chorally with natural pronunciation: /ˈjuːstə/. “Did you use to…?” “Didn’t you use to…?”</li>
      </ul>`
  },

  /* ---------------- 6 ---------------- */
  {
    section: 'pres', start: 22, dur: 3, title: 'Keep & stay',
    body: () => `
      <h1>Keep & stay: <em>Lucía’s life now</em></h1>
      <p class="lead">She used these in the podcast. Which one fits each sentence?</p>
      ${gapfill('keep', [
        { t: 'I read the news app every morning to ___.', opts: KEEP_STAY, a: 'keep up with current events' },
        { t: 'We video-call every Sunday, so I ___ with my family.', opts: KEEP_STAY, a: 'keep in touch' },
        { t: 'When I travel, I buy a local SIM card to ___ with friends back home.', opts: KEEP_STAY, a: 'stay connected' },
        { t: 'I share a flat with two friends to ___.', opts: KEEP_STAY, a: 'keep expenses down' },
        { t: 'When something goes wrong, I try to ___: it’s not the end of the world.', opts: KEEP_STAY, a: 'keep things in perspective' },
        { t: 'In a new country, it’s important to ___ of local customs.', opts: KEEP_STAY, a: 'stay aware' },
        { t: 'My mum always told me to ___ when I went out at night.', opts: KEEP_STAY, a: 'stay out of trouble' }
      ], { bank: KEEP_STAY })}`,
    notes: `
      <p class="when">0:22–0:25 · 3 min</p>
      <ul>
        <li>Choral repetition of the bank. Point out: <i>keep in touch</i> = <i>stay in touch</i>; <i>keep connected</i> = <i>stay connected</i>.</li>
        <li>Fast round: explainer order, each student reads one sentence with their answer. Check all.</li>
        <li>Hold the personal questions for slide 9.</li>
      </ul>`
  },

  /* ---------------- 7 ---------------- */
  {
    section: 'prac', start: 25, dur: 5, title: 'Compare the customs',
    body: () => `
      <h1>Compare the <em>customs</em></h1>
      <p class="lead">Choose the best word. Remember: noun or subject + verb?</p>
      ${gapfill('connect', [
        { t: '___ in Spain, where dinner is at ten, people in the US usually eat at six.', opts: ['Unlike', 'While', 'Except that'], a: 'Unlike' },
        { t: '___ British people often queue, in some countries people just crowd around the counter.', opts: ['Unlike', 'While', 'Except for'], a: 'While' },
        { t: 'I loved living in Tokyo, ___ the tiny apartments.', opts: ['except for', 'except that', 'whereas'], a: 'except for' },
        { t: 'The trip was great, ___ we lost our luggage.', opts: ['except for', 'except that', 'unlike'], a: 'except that' },
        { t: '___ my brother, everyone in my family loves spicy food.', opts: ['With the exception of', 'Whereas', 'While'], a: 'With the exception of' },
        { t: 'In my country people are very direct, ___ in Japan people are often more indirect.', opts: ['unlike', 'whereas', 'except for'], a: 'whereas' },
        { t: '___ the busy city, life in my village is calm.', opts: ['In contrast to', 'Whereas', 'Except that'], a: 'In contrast to' },
        { t: 'The new job is perfect, ___ I have to work on Saturdays.', opts: ['except for', 'except for the fact that', 'unlike'], a: 'except for the fact that' }
      ])}
      <div class="card">
        <h4>${ic('pencil-simple-line')} Now you: one sentence comparing your country with another</h4>
        ${chips('mine', 'e.g. Unlike in Mexico, in Colombia we don’t eat spicy food every day.')}
      </div>`,
    notes: `
      <p class="when">0:25–0:30 · 5 min</p>
      <ul>
        <li>Give 90 seconds of silent thinking time, then go round: each student says one answer and <b>why</b> (“unlike + noun”). Others agree/disagree in chat with 👍/👎.</li>
        <li>Check all. For wrong answers, ask the group to fix them before showing the answer.</li>
        <li>Personal sentence: everyone writes, 3-2-1-send. Add the best to the wall. Correct one common error together (e.g. “unlike + verb”).</li>
      </ul>`
  },

  /* ---------------- 8 ---------------- */
  {
    section: 'prac', start: 30, dur: 4, title: 'Then and now',
    body: () => `
      <h1>Then <em>and</em> now</h1>
      <p class="lead">Used to, would, or both? Watch out for states!</p>
      ${gapfill('habits', [
        { t: 'When I was a child, I ___ in a small town.', opts: ['used to live', 'would live', 'Both are correct'], a: 'used to live', fb: 'live = state' },
        { t: 'Every summer, we ___ to the beach with my cousins.', opts: ['used to go', 'would go', 'Both are correct'], a: 'Both are correct', fb: 'go = repeated action' },
        { t: 'My dad ___ a big moustache.', opts: ['used to have', 'would have', 'Both are correct'], a: 'used to have', fb: 'have = state' },
        { t: '___ play video games when you were a teenager?', opts: ['Did you use to', 'Did you used to', 'Would you used to'], a: 'Did you use to' },
        { t: '___ have long hair? I’m sure I saw a photo!', opts: ['Didn’t you use to', 'Didn’t you used to', 'Wouldn’t you'], a: 'Didn’t you use to', fb: 'checking something you believe' },
        { t: 'My grandparents ___ tell us stories every night.', opts: ['used to', 'would', 'Both are correct'], a: 'Both are correct', fb: 'tell = repeated action' },
        { t: 'I ___ like vegetables, but now I love them.', opts: ['didn’t use to', 'wouldn’t', 'Both are correct'], a: 'didn’t use to', fb: 'like = state' }
      ])}
      <div class="card tint">
        <h4>${ic('detective')} Guessing game: “Didn’t you use to…?”</h4>
        <p>Guess something about a classmate’s past: “Maria, didn’t you use to play the guitar?” They answer: “Yes, I did!” or “No, I didn’t. I used to…”</p>
      </div>`,
    notes: `
      <p class="when">0:30–0:34 · 4 min</p>
      <ul>
        <li>Gap-fill round: students call out answers; for “Both are correct”, ask “Why can we use would here?”</li>
        <li>Guessing game (2 min): S1 guesses about S2, S2 answers and guesses about S3… Keep it moving; model the first one yourself.</li>
      </ul>`
  },

  /* ---------------- 9 ---------------- */
  {
    section: 'prac', start: 34, dur: 3, title: 'Question roulette',
    body: () => `
      <h1>Question <em>roulette</em></h1>
      <p class="lead">Spin. The student answers the question in 2–3 sentences, then spins for the next person.</p>
      ${picker('roulette', { label: 'Spin', topics: [
        'Did you use to play an instrument as a kid?',
        'What would you do every summer when you were a child?',
        'What did you use to eat as a kid that you don’t eat now?',
        'Did you use to be afraid of anything?',
        'How do you keep up with current events?',
        'Who do you still keep in touch with from school?',
        'How do you keep expenses down?',
        'What helps you keep things in perspective when you’re stressed?',
        'How do you stay connected with family or friends who live far away?',
        'What did your parents tell you to do to stay out of trouble?'
      ] })}`,
    notes: `
      <p class="when">0:34–0:37 · 3 min · 3–4 spins</p>
      <ul>
        <li>The chosen student answers; then any classmate asks one follow-up question (encourage “Didn’t you use to…?”).</li>
        <li>Listeners type in the chat one keep/stay expression they heard.</li>
        <li>Don’t interrupt for errors; note them for slide 12.</li>
      </ul>`
  },

  /* ---------------- 10 ---------------- */
  {
    section: 'prod', start: 37, dur: 13, title: 'Culture swap',
    body: () => `
      <h1>Culture <em>swap</em></h1>
      <p class="lead">Spin for a speaker and a topic. Talk for about one minute: compare your country with another one, and say how things used to be.</p>
      <div class="split">
        <div style="display:grid;gap:14px">
          ${picker('swap', { label: 'Spin speaker & topic', topics: ['Greetings', 'Meal times', 'Family Sundays', 'School life', 'Birthdays', 'Being on time', 'Personal space', 'Holidays & celebrations', 'Tipping', 'Weddings'] })}
          <div class="card">
            <h4>${ic('lightbulb')} Useful frames</h4>
            <p class="small">“<b>While</b> in ___ people ___, in ___ they ___.”<br>“<b>Unlike</b> in ___, we ___.”<br>“Everything is ___, <b>except for</b> ___.”<br>“When I was a kid, we <b>used to</b> / <b>would</b> ___.”</p>
          </div>
        </div>
        <div class="card">
          <h4>${ic('trophy')} Class challenge: collect them all!</h4>
          <p class="small" style="margin-bottom:12px">When you hear one of these, type it in the chat. The teacher ticks it.</p>
          ${tracker('swap', ['while', 'whereas', 'unlike', 'in contrast to', 'except for', 'except that', 'with the exception of', 'used to', 'would', 'Didn’t you use to…?', 'a keep / stay expression', 'a culture word'])}
        </div>
      </div>`,
    notes: `
      <p class="when">0:37–0:50 · 13 min · about 1 min per speaker + follow-up</p>
      <ul>
        <li>Model the first turn yourself (30 s) using two structures.</li>
        <li>Spin. The speaker talks ~1 minute. Listeners: (1) type in the chat any target structure they hear, (2) one listener asks a follow-up question.</li>
        <li>Tick the structures in the tracker as they appear. Goal: collect all 12 before the time is up.</li>
        <li>With 8–10 students, keep turns to 45 seconds so everyone speaks.</li>
      </ul>`
  },

  /* ---------------- 11 ---------------- */
  {
    section: 'prod', start: 50, dur: 6, title: 'Myth busters',
    body: () => `
      <h1>Myth <em>busters</em></h1>
      <p class="lead">What do people think about your country? Bust the myth with a contrast or an exception.</p>
      <div class="card tint"><p><b>Example:</b> “People think all Colombians drink coffee all day, <b>whereas</b> many of us prefer hot chocolate! And not everyone dances salsa, <b>with the exception of</b> my uncle…”</p></div>
      <div class="card">
        <h4>${ic('detective')} Stereotype → myth busted</h4>
        ${chips('myths', 'People think ___, but…')}
      </div>
      <div class="card">
        <h4>${ic('chart-bar')} Quick vote: stereotypes are…</h4>
        ${poll('stereo', ['Always harmful', 'Sometimes useful', 'Mostly funny', 'A starting point to learn more'])}
      </div>
      ${reveal('Discussion questions', `<ol class="steps">
        <li style="--n:0"><div><b>How can we keep things in perspective when we hear a stereotype?</b></div></li>
        <li style="--n:1"><div><b>Have you ever had a cultural misconception about another country?</b></div></li>
        <li style="--n:2"><div><b>How do you stay aware of cultural differences when you travel or work with people from other countries?</b></div></li>
      </ol>`)}`,
    notes: `
      <p class="when">0:50–0:56 · 6 min</p>
      <ul>
        <li>Everyone writes one myth-buster sentence, 3-2-1-send. Add them to the wall and ask 3–4 authors to say it aloud.</li>
        <li>Vote with raised hands or reactions; count with + buttons. Ask one student from the top option: “Why?”</li>
        <li>Discussion: one question per 2–3 students; use the wheel on slide 10 if nobody volunteers.</li>
      </ul>`
  },

  /* ---------------- 12 ---------------- */
  {
    section: 'prod', start: 56, dur: 4, title: 'Exit ticket & homework',
    body: () => `
      <h1>Exit ticket & <em>homework</em></h1>
      <div class="grid-2">
        <div class="card" style="display:grid;gap:12px">
          <h4>${ic('ticket')} Write two sentences in the chat</h4>
          <p>1. Compare your country with another one (while, unlike, whereas…).<br>2. A past habit with used to or would.</p>
          <textarea class="note" data-note="exit" placeholder="Unlike in Canada, we have lunch at 1 pm. When I was a kid, my dad would…"></textarea>
          <h4>How confident do you feel now?</h4>
          <div class="conf">${[1, 2, 3].map(n => `<button data-conf="${n}">${n}</button>`).join('')}</div>
        </div>
        <div class="card" style="display:grid;gap:12px">
          <h4>${ic('house-line')} Homework</h4>
          <ul class="check-list">
            <li><label><input type="checkbox" data-hw="a"><span><b>Write (120 words):</b> “Here and there, then and now.” Compare life in your country with another country, and describe how things used to be when you were a child. Use 3 contrast/exception phrases, used to and would, and 2 keep/stay expressions.</span></label></li>
            <li><label><input type="checkbox" data-hw="b"><span><b>Speak (1 minute):</b> Record a voice note telling a friend about a culture shock you had or imagine having. Send it to your teacher.</span></label></li>
            <li><label><input type="checkbox" data-hw="c"><span><b>Ask:</b> Interview an older family member: “What did you use to do on weekends when you were young?” Bring two answers to the next class.</span></label></li>
          </ul>
          <button class="btn" data-act="download">${ic('download-simple')} Download homework sheet</button>
        </div>
      </div>
      <div class="card tint" style="text-align:center"><div class="icon-badge" style="margin:0 auto 10px">${ic('hand-waving')}</div><h4 style="justify-content:center">Great work today! Keep in touch and stay curious.</h4></div>`,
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
      $('[data-act=download]', root).addEventListener('click', () => downloadText('Intermediate-2-Week-6-Homework.txt', HOMEWORK_TEXT));
    },
    notes: `
      <p class="when">0:56–1:00 · 4 min</p>
      <ul>
        <li>Exit ticket: students write both sentences, 3-2-1-send. Read 2–3 aloud and fix one error together (from your notes on slides 9–10).</li>
        <li>Confidence fingers 1–3.</li>
        <li>Explain the homework in 60 seconds; send the downloaded sheet after class.</li>
      </ul>`
  }
];

const HOMEWORK_TEXT = `INTERMEDIATE 2 · WEEK 6 · HOMEWORK

1. WRITE (120 words): "Here and there, then and now"
Compare life in your country with another country, and describe how things
used to be when you were a child. Use:
  - 3 contrast/exception phrases (while, whereas, unlike, in contrast to,
    except for, except that, except for the fact that, with the exception of)
  - used to AND would (remember: no "would" with live, be, have, like, love, know)
  - 2 keep/stay expressions (keep in touch, stay connected, keep up with current
    events, keep expenses down, keep things in perspective, stay aware,
    stay out of trouble)

2. SPEAK (1 minute)
Record a voice note telling a friend about a culture shock you had
(or imagine having). Send it to your teacher.

3. ASK
Interview an older family member:
"What did you use to do on weekends when you were young?"
Write down two answers and bring them to the next class.

Useful patterns
  While / Whereas + subject + verb
  Unlike / In contrast to + noun
  Except for / With the exception of + noun
  Except that / Except for the fact that + subject + verb
  Did you use to ...?   Didn't you use to ...?
`;
