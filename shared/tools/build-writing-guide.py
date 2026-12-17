#!/usr/bin/env python3
"""Builds linguaskill_writing/Linguaskill_Writing_Student_Guide.pdf from the class slides.

It reads the sample tasks, model texts and linking words from linguaskill_writing/assets/slides.js (through
headless Chrome), adds the exercises and answers, and prints an A4 PDF with Chrome. Run it again after the slides change:

    python3 shared/tools/build-writing-guide.py
"""
import html, json, os, re, subprocess, sys, tempfile

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
CLASS = os.path.join(ROOT, 'linguaskill_writing')
OUT = os.path.join(CLASS, 'Linguaskill_Writing_Student_Guide.pdf')
CHROME = os.environ.get('CHROME', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome')
tmp = tempfile.mkdtemp(prefix='wguide-')


def chrome(*args):
    return subprocess.run([CHROME, '--headless=new', '--disable-gpu', '--no-sandbox', *args], capture_output=True, text=True, encoding='utf-8')


# ---- 1. read the shared texts from slides.js -------------------------------------------------------------------
page = open(os.path.join(CLASS, 'index.html'), encoding='utf-8').read().replace('<head>', f'<head><base href="file://{CLASS}/">', 1)
dump = os.path.join(tmp, 'dump.js')
open(dump, 'w').write("""setTimeout(() => { const o = { SAM: SAM_EMAIL, T1: PART1_TASK, T2: PART2_TASK, ME: MODEL_EMAIL, EO: EMAIL_OPENING, ES: ESSAY_START,
 PLAIN: essay(w => w, w => w), ANS: ANSWER_ESSAY, LINK: LINKERS, HW: HOMEWORK_TEXT, FEAT: ESS_FEATURES, CC: CONC_CHECK };
 const pre = document.createElement('pre'); pre.id = 'out'; pre.textContent = JSON.stringify(o); document.body.appendChild(pre); }, 800);""")
open(os.path.join(tmp, 'd.html'), 'w', encoding='utf-8').write(page.replace('</body>', f'<script src="file://{dump}"></script></body>'))
dom = chrome('--virtual-time-budget=4000', '--dump-dom', f'file://{tmp}/d.html').stdout
m = re.search(r'<pre id="out">(.*?)</pre>', dom, re.S)
if not m:
    sys.exit('Could not read the slide data')
K = json.loads(html.unescape(m.group(1)))

# ---- 2. helpers --------------------------------------------------------------------------------------------------
def lines(n, label=''):
    return f'<div class="write">{f"<span class=wl>{label}</span>" if label else ""}<div class="lines" style="--n:{n}"></div></div>'


def table(rows, head, widths=None):
    h = ''.join(f'<th>{c}</th>' for c in head)
    return f'<table><tr>{h}</tr>' + ''.join('<tr>' + ''.join(f'<td>{c}</td>' for c in r) + '</tr>' for r in rows) + '</table>'


def tf(items, opts=('True', 'False'), head='Statement'):
    return table([(i + 1, t, '   '.join(f'☐ {o}' for o in opts)) for i, t in enumerate(items)], ('#', head, ' / '.join(opts)))


def answers(items):
    return '<div class="ans"><h4>✔ Answers</h4><ol>' + ''.join(f'<li>{a}</li>' for a in items) + '</ol></div>'


def gaps(items):
    out = '<ol class="gaps">'
    for t, opts in items:
        out += '<li>' + t.replace('___', '<span class="gap"></span>') + f'<br><span class="opts">( {" / ".join(opts)} )</span></li>'
    return out + '</ol>'


def box(title, body, cls=''):
    return f'<div class="box {cls}"><h4>{title}</h4>{body}</div>'


def writeit(label, mins, title, task, tips, n, starters=None):
    t = ''.join(f'<li>{x}</li>' for x in tips)
    s = f'<p class="starters"><b>Starters:</b> {" ".join(f"<span>{x}</span>" for x in starters)}</p>' if starters else ''
    return f'<div class="writeit"><div class="wi-top"><span>✍ {label}</span><b>{mins}</b></div><h4>{title}</h4><p>{task}</p><ul>{t}</ul>{s}{lines(n)}</div>'


sections = []


def sec(n, title, badge, body):
    sections.append((n, title, badge, f'<section><div class="sh"><span class="sn">{n}</span><div><small>{badge}</small><h2>{title}</h2></div></div>{body}</section>'))


# ---- 3. sections ---------------------------------------------------------------------------------------------------
sec(1, 'What kind of writer are you?', 'Warm-up',
    '<p class="lead">Be honest! There are no wrong answers here.</p>'
    + box('When I write in English, my biggest problem is…', lines(2))
    + box('One word: what makes a piece of writing “great”?', lines(1)))

sec(2, 'Answer Sam, then compare', 'Warm-up',
    '<p class="lead">Your turn: answer Sam! <i>“What did you do last weekend? Would you recommend it?”</i> Write a short answer to Sam (3–4 sentences). Don’t send it yet!</p>'
    + lines(4)
    + '<div class="cols"><div class="card"><h4>Answer A · Laura</h4><p>Hi. Last weekend I go to a new restaurant. It was good. The food was good and the waiter was good. I recommend it. Bye.</p></div>'
      '<div class="card"><h4>Answer B · Daniel</h4><p>Hi Sam! Last weekend I finally tried the new Thai restaurant near the station, and I loved it. The green curry was amazing, although it was a bit spicy for me! The staff were really friendly, too. I’d definitely recommend it, but book a table first because it gets busy on Saturdays. Talk soon!</p></div></div>'
    + '<h3>Why is B better? True or false?</h3>'
    + tf(['B gives more details, reasons and examples.', 'B is better because it is longer, that’s all.', 'B links ideas: and, although, but, because.', 'B uses a wider range of words: finally tried, amazing, a bit spicy.', 'B sounds like a friend writing to a friend.', 'A has no grammar mistakes.'])
    + answers(['True → <b>Content</b>: develop every point.', 'False: length helps only when you add useful detail.', 'True → <b>Organization</b>.', 'True → <b>Language</b>.', 'True → <b>Communicative achievement</b>: right tone for the reader.', 'False: “I go” → I went.']))

sec(3, 'Linguaskill Writing at a glance', 'Presentation',
    '<div class="cols"><div class="card"><h4>Part 1 · Email · about 15 minutes</h4><p>Read a short message and reply. Answer every bullet point with details, reasons or examples. Choose the right style for the reader (friend? manager?).</p></div>'
    '<div class="card"><h4>Part 2 · Essay · about 40 minutes</h4><p>Discuss a topic. The task gives you some views: discuss them, add your own ideas, and give and support your opinion.</p></div></div>'
    '<div class="cols3"><div class="card"><h4>💻 Online</h4><p>You type on a computer. There’s a timer and a word count.</p></div><div class="card"><h4>🚫 No spellcheck</h4><p>Check spelling, capitals, full stops and spaces yourself.</p></div><div class="card"><h4>↔ Free to move</h4><p>Move between parts and change your answers. No maximum word count.</p></div></div>'
    + '<h3>True or false?</h3>'
    + tf(['There is a maximum number of words.', 'The test has a spellcheck.', 'You can go back to Part 1 after you start Part 2.', 'You need an email address and a subject line in Part 1.', 'In Part 2 you must give your own opinion.', 'Spend the same time on both parts.'])
    + answers(['False: no maximum. Write as much as you can, well.', 'False: check your typing!', 'True.', 'False: just start with “Dear… / Hi…”.', 'True: and support it with your own ideas.', 'False: about 15 minutes on Part 1 and 40 on Part 2.']))

sec(4, 'Scores: B2 vs C1', 'Presentation',
    '<p class="lead"><b>Your score:</b> 160 opens B2, 180 opens C1.</p>'
    + table([('B1', '140–159'), ('B2', '160–179'), ('C1 or above', '180+')], ('Level', 'Score'))
    + '<h3>B2 writer vs C1 writer</h3>'
    + table([('Ideas', 'Covers all points with relevant details', 'Develops all points fully, with precise examples'),
             ('Style', 'Mostly the right tone for the reader', 'The right tone all the way, used to persuade and engage'),
             ('Organization', 'Clear paragraphs and common linkers (however, because)', 'Flexible linking (while, not only… but also, which)'),
             ('Language', 'Some less common words; simple and complex sentences; errors don’t block meaning', 'Precise vocabulary; a wide range of structures; very few errors')], ('', 'B2 writer', 'C1 writer'))
    + '<h3>Game: B2 or C1?</h3>'
    + tf(['“However, there are some problems with working from home.”', '“Not only do remote workers save money, but they also gain time.”', '“I think it is good because people have more free time.”', '“What many managers fear is that staff will learn less.”', '“The elimination of the daily commute is the biggest benefit.”'], ('B2', 'C1'))
    + answers(['B2: clear, correct, common linker.', 'C1: inversion.', 'B2: clear opinion and reason, simple language.', 'C1: cleft sentence for emphasis.', 'C1: nominalization (eliminate → elimination).']))

sec(5, 'How your writing is assessed', 'Presentation',
    '<h3>Four questions the marker asks</h3><div class="cols">'
    '<div class="card"><h4>1 · Content</h4><p>Did you answer everything in the task? Is all of it relevant? Is the reader fully informed?</p></div>'
    '<div class="card"><h4>2 · Communicative achievement</h4><p>Is the style right for this reader and this type of text? Does it hold the reader’s attention?</p></div>'
    '<div class="card"><h4>3 · Organization</h4><p>Is it logical and easy to follow? Paragraphs? Linking words and referencing?</p></div>'
    '<div class="card"><h4>4 · Language</h4><p>How wide and accurate are your vocabulary and grammar?</p></div></div>'
    + '<h3>Which criterion is the comment about?</h3><p class="small">Options: Content · Communicative · Organization · Language</p>'
    + table([(1, '“You forgot the third bullet point.”', ''), (2, '“This is too informal for an email to your manager.”', ''), (3, '“It’s one long paragraph, and the ideas jump around.”', ''), (4, '“Good range: ‘a hybrid model offers the best of both worlds’.”', ''), (5, '“You only described one view; where is the other one?”', ''), (6, '“You repeat ‘and then’ eight times.”', '')], ('#', 'Comment', 'Answer'))
    + '<h3>What we discovered</h3>'
    + table([('Content', 'Same at both levels: everything relevant, every point covered, the reader fully informed.', ''),
             ('Communicative', 'Holds the reader’s attention; straightforward and complex ideas', 'Holds attention effectively; complex ideas communicated well'),
             ('Organization', 'Well organized; a variety of linking to good effect', 'Linking used with flexibility'),
             ('Language', 'Range, with control; errors don’t block meaning', 'Precise range; full control; errors only with rare language')], ('', 'B2', 'C1'))
    + answers(['Content: cover every point.', 'Communicative achievement: style for the reader.', 'Organization.', 'Language: range of vocabulary.', 'Content: the essay asks for both views.', 'Organization: vary your cohesive devices.']))

sec(6, 'Skills the test checks', 'Presentation',
    '<p class="lead">Which part tests each skill? Some skills are in both.</p><p class="small">Options: Part 1 · Part 2 · Both</p>'
    + table([(i + 1, t, '') for i, t in enumerate(['Respond to every point in a message', 'Advise, suggest, invite, apologize, recommend', 'Present and compare different views', 'Give and support your opinion with reasons and examples', 'Choose the right style for the reader', 'Organize ideas into paragraphs and link them', 'Use a range of vocabulary and grammar accurately', 'Manage time and check your text'])], ('#', 'Skill', 'Answer'))
    + answers(['Part 1: the bullet points.', 'Part 1: functions in emails.', 'Part 2: the views in the task.', 'Part 2.', 'Both: friend vs manager, essay vs email.', 'Both.', 'Both.', 'Both.']))

sec(7, 'Strategy: Read · Plan · Write · Check', 'Presentation',
    '<h3>Step by step</h3><ol class="steps">'
    '<li><b>Read:</b> Underline WHO you write to, WHY, the TEXT type and EVERY point you must cover.</li>'
    '<li><b>Plan:</b> One paragraph per point. Note 1–2 details, reasons or examples for each. Decide formal or informal.</li>'
    '<li><b>Write:</b> Open, cover the points in order, link ideas, close. Use 2–3 “upgrades” (see sections 9 and 11).</li>'
    '<li><b>Check:</b> Every point covered? Right style? Spelling, capitals, full stops? The minimum word count?</li></ol>'
    + '<h3>Your time budget</h3>'
    + table([('Read', '1 min', '2 min'), ('Plan', '2 min', '6 min'), ('Write', '10 min', '27 min'), ('Check', '2 min', '5 min'), ('<b>Total</b>', '<b>15 min</b>', '<b>40 min</b>')], ('', 'Part 1 (email)', 'Part 2 (essay)'))
    + '<h3>Register detective: formal or informal?</h3>'
    + tf(['Dear Mr. Patel,', 'Hi Sam!', 'I am writing to inquire about…', 'Guess what?', 'I look forward to hearing from you.', 'Can’t wait to see you!', 'Would it be possible to…?', 'Why don’t you…?'], ('Formal', 'Informal'))
    + answers(['Formal opening.', 'Informal opening.', 'Formal.', 'Informal.', 'Formal closing.', 'Informal closing: contractions, exclamation.', 'Formal request.', 'Informal suggestion.']))

sam = K['SAM'][0]['t']
sec(8, 'Part 1: read and plan', 'Practice',
    f'<div class="card chat"><h4>New message from Sam</h4><p><b>Sam:</b> {sam}</p></div>'
    f'<div class="card task"><h4>The task</h4>{K["T1"]}</div>'
    + '<h3>Plan: one detail, reason or example for each point</h3>' + lines(3)
    + '<h3>1. Who is the reader, and what style do you need?</h3><p>A. Sam, a friend: informal &nbsp; B. Sam’s manager: formal &nbsp; C. a university: formal</p>'
    + '<h3>2. Which plan covers the task best?</h3><p>A. 1 greeting · 2 my course · 3 close<br>B. 1 greeting · 2 my course · 3 worth it? why · 4 advice · 5 close<br>C. 1 greeting · 2 why online courses are popular · 3 close</p>'
    + writeit('Write it · the opening', '2–3 min', 'Write the first part of your email', 'Write the <b>opening of your reply to Sam</b> (30–40 words). Greet Sam, react to the message and say <b>which course you did</b>. You can invent it.',
              ['Friendly, informal style: Sam is your friend.', 'Say what the course was, who ran it and how long it lasted.', 'Join two ideas in one sentence with <b>which</b> or <b>where</b>.'], 4, ['Hi Sam, …', 'Last year I did …', '… which …'])
    + answers(['A: Sam is your English-speaking friend: friendly, informal style.', 'B: one paragraph for each bullet point, plus an opening and a closing.', f'<b>Model opening:</b>{K["EO"]}']))

sec(9, 'Part 1: upgrade the email', 'Practice',
    '<p class="lead">Alex wrote to Sam. Choose the option that makes each sentence B2/C1.</p>'
    + gaps([('Hi Sam, it was great to ___ from you!', ['hear', 'listen', 'know']),
            ('Last year I did an online course in digital marketing, ___ was run by a university in Canada.', ['which', 'that', 'what']),
            ('The classes were really practical, so I could ___ what I learned at work straight away.', ['put into practice', 'make practice', 'do practice']),
            ('___ it wasn’t cheap, it was definitely worth the money.', ['Although', 'Despite', 'However']),
            ('In fact, if I hadn’t done it, I ___ my current job!', ['wouldn’t have gotten', 'won’t get', 'didn’t get']),
            ('My advice? ___ you choose a course with live sessions, not just videos.', ['Make sure', 'Be sure that', 'Ensure to']),
            ('It’s also ___ checking reviews from former students before you pay.', ['worth', 'worthy', 'value']),
            ('Let me know what you decide. ___', ['Speak soon!', 'Yours faithfully,', 'Regards to you.'])])
    + writeit('Write it · upgrade', '3 min', 'How would you upgrade these sentences?', 'Alex first wrote these sentences. <b>Rewrite each one as ONE better B2/C1 sentence.</b><br><b>1 ·</b> The course was good. It was expensive. I learned a lot.<br><b>2 ·</b> You should choose a course with live classes. Read the reviews.',
              ['<b>1:</b> join the ideas with a contrast linker (<i>although</i>) and a reason, and replace <i>good</i> and <i>a lot</i> with a more precise phrase.', '<b>2:</b> start with an advice phrase (<i>My advice is…, Make sure…</i>), join both ideas in one sentence and add a reason with <i>because</i>.'], 5)
    + answers(['hear · which · put into practice · Although · wouldn’t have gotten · Make sure · worth · Speak soon!',
               '<b>Model upgrades:</b> 1 · Although the course wasn’t cheap, it was extremely worthwhile, as I learned a great deal. &nbsp; 2 · Make sure you choose a course with live classes, because you can ask questions, and it’s worth reading the reviews first.',
               f'<b>Full model email:</b><div class="model">{K["ME"]}</div>']))

sec(10, 'Part 2: read and plan the essay', 'Practice',
    f'<div class="card task"><h4>The task</h4>{K["T2"]}</div>'
    + '<h3>1. What MUST your essay include?</h3><p>A. Only your opinion &nbsp; B. Both views and your opinion, with reasons &nbsp; C. A story about working from home</p>'
    + '<h3>A 4-paragraph plan</h3>'
    + table([('1 · Introduction', 'the topic + why people disagree'), ('2 · View 1', 'advantages + reasons + example'), ('3 · View 2', 'disadvantages + reasons + example'), ('4 · Conclusion', 'your opinion, clearly, + one reason')], ('Paragraph', 'What goes in it'))
    + '<h3>Ideas bank: one idea + one example for view 1 or view 2</h3>' + lines(2)
    + writeit('Write it · the outline', '2 min', 'Write the outline of your essay', 'Write a <b>4-line outline</b>: one key idea (and an example) for each paragraph. Use your ideas from the bank.',
              ['<b>1 Introduction:</b> the topic + why people disagree', '<b>2 View 1:</b> one advantage + an example', '<b>3 View 2:</b> one disadvantage + an example', '<b>4 Conclusion:</b> your opinion + one reason'], 4)
    + writeit('Write it · one paragraph', '2–3 min', 'Now write ONE paragraph from your outline', 'Write <b>one paragraph</b> (35–50 words): <b>Introduction</b>, <b>View 1</b> or <b>View 2</b>. Your teacher tells you which one. Don’t look at the example paragraphs until you finish.',
              ['Neutral essay style: no “guys”, no “!!!”.', 'One idea + a reason + an example.', 'Start View 1 with <i>On the one hand</i> and View 2 with <i>On the other hand</i>.'], 5, ['Working from home has…', 'On the one hand, …', 'On the other hand, …', 'Moreover, …'])
    + '<h3>Which opinion sentence is clear?</h3>'
    + tf(['“On balance, I believe a hybrid model offers the best of both worlds.”', '“There are many opinions about this topic.”', '“In my view, the benefits of working from home outweigh the drawbacks.”', '“Working from home is good and bad.”'], ('Clear', 'Unclear'))
    + answers(['B: both views + your own opinion, supported.', 'Clear: clear position + idea.', 'Unclear: no position at all.', 'Clear.', 'Unclear: too vague. Which is stronger, and why?',
               '<b>Model outline:</b> 1 Intro: working from home is now common; some love it, some don’t. 2 View 1: no commute → saves time and money. 3 View 2: loneliness; new employees learn less. 4 Conclusion: a hybrid model is best.',
               '<b>Example paragraphs.</b> <i>Introduction:</i> Working from home has become normal for many people. Some say it makes life easier, while others think it creates new problems.<br><i>View 1:</i> On the one hand, remote workers save time and money because they do not travel to work. For example, someone with a one-hour commute gets ten extra hours a week.<br><i>View 2:</i> On the other hand, people at home can feel lonely. Moreover, new employees learn less, as they cannot ask colleagues for help face to face.<br><i>Conclusion:</i> In my view, a mix of home and office work is best, because it gives employees freedom and keeps teams connected.']))

sec(11, 'Part 2: C1 language toolkit', 'Practice',
    '<p class="lead">Choose the option that makes each sentence correct and C1.</p>'
    + gaps([('___ working from home saves time, it can also make people feel isolated.', ['While', 'Despite', 'In spite']),
            ('Not only ___ remote workers save money on transport, but they also gain free time.', ['do', 'are', 'they']),
            ('What many managers fear ___ that productivity will fall.', ['is', 'are', 'it']),
            ('It could be argued ___ teamwork suffers when colleagues never meet.', ['that', 'which', 'what']),
            ('The ___ of the daily commute is perhaps the greatest benefit.', ['elimination', 'eliminate', 'eliminating of']),
            ('___, a hybrid model seems to offer the best of both worlds.', ['On balance', 'In the other hand', 'At the end']),
            ('Having worked from home for two years, ___ that discipline is essential.', ['I have learned', 'it has taught me', 'my experience shows']),
            ('Companies should ensure that remote workers ___ regular opportunities to meet.', ['are given', 'are giving', 'give to'])])
    + writeit('Write it · your own upgrade', '2 min', 'Use one structure from the toolkit', 'Choose <b>ONE structure</b> from the toolkit and write a new sentence about <b>working from home</b> that could go in your essay.',
              ['Don’t copy the sentences above: change the idea.', 'Check the grammar of your structure (for example, the verb after <i>Not only</i> comes before the subject).'], 3, ['Not only do … but …', 'What many people … is …', 'It could be argued that …', 'Having …, I …', 'While …, …'])
    + answers(['While: contrast linker.', 'do: inversion.', 'is: cleft sentence.', 'that: impersonal / hedging.', 'elimination: nominalization.', 'On balance: conclusion linker.', 'I have learned: participle clause (same subject!).', 'are given: passive.',
               '<b>Model sentences:</b> Not only do employees save money, but they also gain precious time. · What worries me most is that new staff learn less. · It could be argued that offices are still essential for creativity. · Having worked from home for a year, I miss the casual chats.',
               f'<b>Answers 1–8 in the full model essay:</b><div class="model ansmodel">{K["ANS"]}</div>']))

feat_ans = [('a contrast linker', 'While working from home saves time, …'), ('inversion', 'Not only do remote workers save…, but they also gain…'), ('a cleft sentence', 'What many managers fear is that…'),
            ('nominalization', 'The elimination of the daily commute'), ('hedging', 'it could be argued that…'), ('a clear opinion', 'I therefore believe that…'),
            ('a passive', 'remote workers are given regular opportunities'), ('a relative clause', 'a model in which employees spend…')]
sec(12, 'Part 2: model essay with commentary', 'Practice',
    '<h3>First, ask yourself: how does the essay do?</h3>'
    + table([('Content', 'Is it addressing everything in the task: both views and an opinion? Is it all relevant?', ''), ('Communicative achievement', 'Is the style right for the reader and the text type?', ''),
             ('Organization', 'Is it logical and easy to follow? Paragraphs and linking words?', ''), ('Language', 'Is the vocabulary and grammar wide and accurate?', '')], ('Criterion', 'Question', 'Your notes'))
    + '<h3>First impression: what level is it?</h3><p class="big">☐ B1 &nbsp;&nbsp; ☐ B2 &nbsp;&nbsp; ☐ C1</p>'
    + f'<div class="model essay">{K["PLAIN"]}</div>'
    + '<h3>Find it! Tick each one when you find it</h3><p class="checks">' + ' '.join(f'<span>☐ {f}</span>' for f in K['FEAT']) + '</p>'
    + writeit('Write it · steal a technique', '2 min', 'Use a technique on a new topic', 'Choose <b>one feature</b> you found. Write <b>ONE sentence</b> with it about a new topic: <b>studying online or in a classroom</b>.', [], 3, ['While …, …', 'It could be argued that …', 'What … is …', 'Not only … but also …'])
    + answers([f'<b>{k}:</b> <i>“{v}”</i>' for k, v in feat_ans]
              + ['<b>Examiner’s comments.</b> Content: both views and a clear opinion, all relevant. Communicative: neutral, essay style; the title and the question in paragraph 1 engage the reader. Organization: 4 clear paragraphs; “On the one hand / On the other hand / On balance”. Language: precise vocabulary (out of reach, the best of both worlds) and a wide range of structures. <b>Level: C1</b> (about 260 words).',
                 '<b>Model sentence:</b> While online classes are flexible, it could be argued that classrooms build stronger relationships.']))

linkers = ''.join(f'<div class="lk"><b>{h}</b><p>{w}</p><p class="ex">{e}</p></div>' for h, w, e in K['LINK'])
sec(13, 'Write it together', 'Practice',
    '<p class="lead">Everyone writes the conclusion paragraph at the same time. Then we improve the texts as a class.</p>'
    + '<h3>The essay so far: paragraphs 1–3. Use them to guide your conclusion.</h3>' + f'<div class="model essay">{K["ES"]}</div>'
    + writeit('Write it · the conclusion', '4 min', 'Write paragraph 4', 'Write your <b>conclusion</b> (50–70 words). Don’t send it yet!', ['Start with a conclusion linker.', 'Give a clear opinion and one reason. Refer to both views.', 'No new ideas.'], 6)
    + '<h3>The class checklist</h3><p>Read the paragraph on screen. Tick what it has.</p><p class="checks">' + ' '.join(f'<span>☐ {c}</span>' for c in K['CC']) + '</p>'
    + writeit('Write it · upgrade round', '1.5 min', 'Upgrade one sentence of your conclusion', 'Pick <b>ONE sentence</b> from your conclusion and <b>rewrite it</b> with a C1 upgrade: a linker from the chart, inversion, a cleft sentence or hedging.', [], 3, ['On balance, …', 'It could be argued that …', 'What matters most is …', 'Not only … but …'])
    + '<h3>Linking words chart: use at least 3 in your paragraph</h3><div class="lkgrid">' + linkers + '</div>')

sec(14, 'Tips for B2 and C1', 'Wrap-up & homework',
    '<p class="lead">Star the ONE tip you’ll use in your next practice test.</p><div class="cols">'
    '<div class="card"><h4>B2 · 160+ Secure your B2</h4><ul><li>Answer EVERY bullet point and both views: missing content costs the most.</li><li>Plan for 2 minutes (Part 1) and 6 minutes (Part 2) before you write.</li><li>One paragraph per idea; start each with a clear topic sentence.</li><li>Match your style to the reader: friend = informal, manager/teacher = neutral or formal.</li><li>Write more than the minimum, with details, reasons and examples.</li><li>Save 2–5 minutes to check: there is no spellcheck.</li></ul></div>'
    '<div class="card"><h4>C1 · 180+ Reach C1</h4><ul><li>Use 3–4 “upgrades” per essay: inversion, cleft, nominalization, participle clauses.</li><li>Vary your linking: while, whereas, not only… but also, which, this means that.</li><li>Hedge your claims: it could be argued, tends to, to some extent.</li><li>Choose precise words: out of reach, the best of both worlds, a genuine concern.</li><li>Make your opinion run through the whole essay, not only the end.</li><li>Practice with timed tasks every week and get feedback on Write &amp; Improve.</li></ul></div></div>')

hw = html.escape(K['HW']).replace('\n', '<br>')
hw = re.sub(r'(https?://[^\s<]+)', r'<a href="\1">\1</a>', hw)
sec(15, 'Homework', 'Do it before the next class', f'<div class="hw">{hw}</div>')

# ---- 4. page --------------------------------------------------------------------------------------------------------
objectives = ['Understand the format of the Linguaskill Writing test and how it is assessed at B2 and C1.', 'Apply a step-by-step strategy to read, plan, write and check an email and an essay.', 'Upgrade your writing from B2 to C1 with better content, organization, register and range.']
toc = ''.join(f'<li><b>{n}.</b> {t}</li>' for n, t, _, _ in sections)
CSS = """
@page { size: A4; margin: 16mm 14mm 16mm; @bottom-center { content: counter(page); font: 700 9pt 'Helvetica Neue', Arial, sans-serif; color: #625B78; } }
* { box-sizing: border-box; }
body { font: 10.5pt/1.45 'Helvetica Neue', Arial, sans-serif; color: #1c1530; margin: 0; }
.cover { background: linear-gradient(135deg, #8338EC, #3A86FF); color: #fff; border-radius: 18px; padding: 26px 28px; margin-bottom: 14px; }
.cover h1 { margin: 0; font-size: 30pt; } .cover p { margin: 4px 0 0; font-size: 13pt; font-weight: 700; }
h2 { margin: 0; font-size: 19pt; color: #1c1530; } h3 { margin: 14px 0 6px; font-size: 12.5pt; color: #8338EC; } h4 { margin: 0 0 4px; font-size: 11pt; }
section { page-break-before: always; }
.sh { display: flex; align-items: center; gap: 12px; border-bottom: 3px solid #8338EC; padding-bottom: 8px; margin-bottom: 10px; }
.sn { display: grid; place-items: center; width: 38px; height: 38px; border-radius: 12px; background: #8338EC; color: #fff; font-weight: 800; font-size: 16pt; }
.sh small { color: #FB5607; font-weight: 800; text-transform: uppercase; letter-spacing: .06em; font-size: 8.5pt; }
.lead { font-size: 11.5pt; } .small { color: #625B78; font-size: 9.5pt; margin: 0 0 4px; } .big { font-size: 14pt; font-weight: 800; }
table { width: 100%; border-collapse: collapse; margin: 6px 0 10px; font-size: 10pt; }
th { background: #F1E9FD; color: #4b1fa8; text-align: left; padding: 5px 8px; border: 1px solid #D5CAEA; }
td { padding: 5px 8px; border: 1px solid #D5CAEA; vertical-align: top; }
tr { page-break-inside: avoid; }
.cols { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin: 8px 0; } .cols3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin: 8px 0; }
.card, .box { border: 2px solid #D5CAEA; border-radius: 12px; padding: 8px 12px; background: #FBF8FF; page-break-inside: avoid; margin: 6px 0; }
.card p, .box p { margin: 0; } .task { background: #F1E9FD; border-color: #8338EC; } .chat { background: #fff; }
.ans { border: 2px solid #2BAE66; background: #EAF9F0; border-radius: 12px; padding: 8px 12px; margin-top: 12px; page-break-inside: avoid; }
.ans h4 { color: #1B7F47; } .ans ol { margin: 0; padding-left: 20px; display: grid; gap: 3px; } .ans p { margin: 4px 0 0; }
.gaps { padding-left: 20px; display: grid; gap: 7px; margin: 6px 0; } .gaps li { page-break-inside: avoid; }
.gap { display: inline-block; min-width: 90px; border-bottom: 2px solid #8338EC; height: 1em; vertical-align: baseline; } .opts { color: #625B78; font-size: 9.5pt; }
.lines { height: calc(var(--n) * 8mm); background: repeating-linear-gradient(to bottom, transparent 0, transparent calc(8mm - 1px), #B9A9DD calc(8mm - 1px), #B9A9DD 8mm); margin-top: 4px; }
.write { margin: 4px 0; } .writeit { border: 3px solid #8338EC; border-radius: 14px; padding: 8px 12px 10px; margin: 12px 0; page-break-inside: avoid; background: #fff; }
.wi-top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px; } .wi-top span { background: #8338EC; color: #fff; border-radius: 999px; padding: 2px 12px; font-weight: 800; font-size: 9.5pt; } .wi-top b { color: #625B78; }
.writeit p { margin: 2px 0; } .writeit ul { margin: 4px 0 4px; padding-left: 20px; font-size: 10pt; }
.starters { font-size: 9.5pt; } .starters span, .checks span { display: inline-block; background: #F1E9FD; border-radius: 8px; padding: 1px 8px; margin: 1px 3px 1px 0; font-weight: 700; }
.model { border: 2px dashed #B9A9DD; border-radius: 12px; padding: 8px 12px; background: #fff; margin: 6px 0; font-size: 10.5pt; line-height: 1.55; } .model p { margin: 0 0 6px; }
.model .pn { display: inline-block; background: #F1E9FD; color: #8338EC; font-weight: 800; border-radius: 6px; padding: 0 6px; margin-right: 4px; font-size: 9pt; }
.ansmodel .mk-key { background: #FFE08A; border-radius: 4px; padding: 0 3px; } .ansmodel sup { color: #B35C00; font-weight: 800; }
.checks span { font-weight: 600; margin-bottom: 4px; }
.lkgrid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; } .lk { border: 2px solid #D5CAEA; border-radius: 10px; padding: 6px 9px; background: #FBF8FF; page-break-inside: avoid; font-size: 9pt; } .lk p { margin: 2px 0; } .lk .ex { color: #4b1fa8; font-style: italic; }
.hw { border: 2px solid #D5CAEA; border-radius: 12px; padding: 12px 16px; background: #FBF8FF; font-size: 10pt; line-height: 1.6; word-break: break-word; }
.steps { padding-left: 20px; display: grid; gap: 6px; }
ul { margin: 4px 0; padding-left: 20px; }
a { color: #3A86FF; }
"""
doc = f"""<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Linguaskill Writing · Student guide</title><style>{CSS}</style></head><body>
<div class="cover"><h1>Linguaskill Writing</h1><p>Student guide · B2–C1 · SMART ONLINE</p></div>
<h3>What you will learn</h3><ul>{''.join(f'<li>{o}</li>' for o in objectives)}</ul>
<h3>Contents</h3><ol style="columns:2;list-style:none;padding:0">{toc}</ol>
<div class="ans"><h4>How to use this guide</h4><p>Try the exercises first, then check the green Answers box at the end of each section. The purple <b>Write it</b> boxes are short writing tasks: write in the chat or on the lines, then compare with the model answers.</p></div>
{''.join(s for _, _, _, s in sections)}</body></html>"""
src = os.path.join(tmp, 'guide.html')
open(src, 'w', encoding='utf-8').write(doc)
r = chrome('--no-pdf-header-footer', f'--print-to-pdf={OUT}', f'file://{src}')
print('PDF written:', OUT, os.path.getsize(OUT) // 1024, 'KB')
