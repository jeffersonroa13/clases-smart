# Interactive English lessons

Each class is a folder with its own content. They all share the same design and engine from `shared/`.

```
shared/                       global styles and engine (used by every class)
  styles.css                  design: Poppins, colours, buttons, animations
  smart-online.css            SMART ONLINE skin: logo bar, Nunito, centred full-page slides
  img/smart-online-logo.png   SMART ONLINE logo (white)
  avatars.js                  cartoon characters (inline SVG) for SMART ONLINE classes
  wheel.js                    wheel of names (top-bar "Wheel" button, R): opt-in per class
  components.js               audio players, quizzes, polls, word walls, effects
  app.js                      navigation, clock, teacher notes, shortcuts
  tools/generate-audio.js     turns the scripts into MP3s with macOS voices
  tools/generate-audio-neural.py  turns the scripts into MP3s with natural neural voices (Edge TTS)
linguaskill_listening/        Linguaskill Listening workshop (B2–C1, 120 min)
linguaskill_reading/          Linguaskill Reading workshop (B2–C1, 120 min)
linguaskill_writing/          SMART ONLINE · Linguaskill Writing workshop (B2–C1, 100 min)
linguaskill_speaking/         SMART ONLINE · Linguaskill Speaking workshop (B2–C1, 100 min)
intermediate_two_week_six/    Intermediate 2, week 6
basic_two_week_two/           Basic 2, week 2
give_me_a_hand/               B1, Give me a hand (requests)
basic_one_week_two/           SMART ONLINE · Basic 1, week 2 (Ask and Tell)
basic_two_week_four_point_one/ SMART ONLINE · Basic 2, week 4.1 (Would you mind…? Requests at work)
basic_two_week_five/          SMART ONLINE · Basic 2, week 5 (Do it now!: instructions, recommendations, collocations)
intermediate_two_week_seven_point_one/  SMART ONLINE · Intermediate 2, week 7.1 (Moral dilemmas)
intermediate_two_week_eight/  SMART ONLINE · Intermediate 2, week 8 (Moving abroad)
basic_two_week_six_point_one/  SMART ONLINE · Basic 2, week 6.1 (My computer crashed: purpose, compound nouns, imperatives)
basic_two_week_six_point_two/  SMART ONLINE · Basic 2, week 6.2 (My computer crashed: first conditional, troubleshooting, design a gadget)
basic_two_week_nine/          SMART ONLINE · Basic 2, week 9 (Movies, books and TV: participle adjectives, relative pronouns, present perfect simple and continuous)
basic_two_week_ten/           SMART ONLINE · Basic 2, week 10 (Do it now: imperatives, negative imperatives, collocations, household activities)
basic_two_week_twelve_point_one/  SMART ONLINE · Basic 2, week 12.1 (He told me that…: reported requests, reporting verbs, reported statements with backshift)
intermediate_two_week_one_point_one/  SMART ONLINE · Intermediate 2, week 1.1 (Friends, family and beyond: verbs followed by gerunds and infinitives, noun clauses after be)
intermediate_two_week_one_point_two/  SMART ONLINE · Intermediate 2, week 1.2 (Friends, family and beyond: past modals and phrasal modals of obligation, modals with multiple uses)
intermediate_two_week_three_point_one/  SMART ONLINE · Intermediate 2, week 3.1 (What do you know about…?: infinitive and gerund phrases, reported speech and general facts)
intermediate_one_week_six/     SMART ONLINE · Intermediate 1, week 6 (Don’t make the same mistakes: time clauses, third conditional, purpose, reasons)
intermediate_one_week_seven/   SMART ONLINE · Intermediate 1, week 7 (Express your point of view: past modals, anger idioms, tag questions, for and against)
advanced_week_one_point_one/   SMART ONLINE · Advanced, week 1.1 (The world we work in: phrasal verbs at work, job interview)
advanced_week_one_point_two/   SMART ONLINE · Advanced, week 1.2 (Gerund and infinitive, meaning-change verbs, -ing clauses)
advanced_week_two/             SMART ONLINE · Advanced C1, week 2 (My first impression was: verb patterns, cleft sentences, compound adjectives)
advanced_week_three_point_one/ SMART ONLINE · Advanced C1, week 3.1 (Global issues: active and passive reporting clauses, debating news stories)
advanced_week_three_point_two/ SMART ONLINE · Advanced C1, week 3.2 (Global issues: sentence adverbs, pop culture trends)
advanced_week_four/            SMART ONLINE · Advanced C1, week 4 (Arts and entertainment: double comparatives, will and would for habits and general truths, both, either and neither)
advanced_week_five_point_one/ SMART ONLINE · Advanced C1, week 5.1 (Health and fitness: required and optional relative pronouns, whom and whose)
advanced_week_five_point_two/ SMART ONLINE · Advanced C1, week 5.2 (Health and fitness: as if, as though, as, the way and like; whenever, wherever, whoever and whatever)
advanced_week_six_point_two/  SMART ONLINE · Advanced C1, week 6.2 (Funds and finances: the subjunctive, subject-verb agreement with quantifiers, money idioms)
advanced_week_seven/         SMART ONLINE · Advanced C1, week 7 (Witty inventions: superlative compound adjectives, word formation, role models, scientists and inventors)
```

To open a class, double-click its `index.html`. When sharing a class, copy (or zip) the class folder **and** `shared/`, keeping them side by side.

A change in `shared/` changes every class at once.

## Create a new class

1. Copy `intermediate_two_week_six/index.html` into a new folder. Change the `<title>`, the brand text and `data-lesson` (a unique name, so saved answers don't mix between classes).
2. Create `assets/slides.js` in the new folder with `CLIPS`, `SECTIONS` and `SLIDES` (see `linguaskill_listening/assets/slides.js` for a complete example).
3. Generate its audio from the project root:

```sh
node shared/tools/generate-audio.js <folder-name>
```

## Voices

| Role (`v` in a script) | macOS voice | Accent |
| --- | --- | --- |
| `f` | Ava (Premium) | American female |
| `f3` | Allison (Enhanced) | American female |
| `m` | Daniel (Enhanced) | British male |
| `m2` | Alex | American male |
| `f2` | Karen | Australian female |
