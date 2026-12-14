# Linguaskill Listening Workshop

Interactive 120-minute lesson (21 slides) on the Linguaskill Listening module for B2–C1 learners. Built for a live online class of 5 students with screen sharing.

## Open it

Double-click `index.html` (Chrome or Edge recommended for the best voices). No install or server needed.

## Keyboard shortcuts

| Key | Action |
| --- | --- |
| ← → | Previous / next slide |
| N | Teacher notes (questions to ask, expected answers, timing) |
| G | Overview of all slides |
| W | Full-screen "3-2-1 Send!" chat waterfall (students type A, B or C, or a word, and send together) |
| E | Next explainer (names are entered on slide 1) |
| F | Fullscreen |

The clock in the top bar starts the lesson timer. It turns green when you are ahead of plan and red when you are behind. Double-click the time to reset it.

## Audio

All clips are pre-recorded MP3s in `audio/`, made with natural neural voices (Microsoft Edge TTS), so they sound the same on any computer:

| Role | Voice | Used in |
| --- | --- | --- |
| American female | Ava | W1, the woman in P3, the interviewer in E1, I1 (speaker B), A2, A5 |
| American female 2 | Emma | P1, A3 |
| American male | Andrew | G1, Tomás in E1, A4 |
| British male | Ryan | S1, P2, I1 (speaker A), the man in P3, A1 |

To change a script or a voice, edit `CLIPS` in `assets/slides.js` (or `VOICES` in `shared/tools/generate-audio-neural.py`), then regenerate from the project root:

```sh
pip install edge-tts                                                     # once
python3 shared/tools/generate-audio-neural.py linguaskill_listening          # all clips
python3 shared/tools/generate-audio-neural.py linguaskill_listening E1 A4    # only some clips
```

This needs an internet connection, `ffmpeg` and Google Chrome (it reads the scripts from `slides.js`). The older macOS-voice tool (`shared/tools/generate-audio.js`) still works for other lessons.

Each player has:

- **Play**: plays once.
- **Exam mode**: 10 s or 45 s preview with a countdown, plays the clip, 5 s pause, plays again. This is the real test sequence.

You can also drop in your own recording: `audio/<CLIP>.mp3` replaces a whole clip, and `audio/<CLIP>-<line>.mp3` replaces a single line (e.g. `audio/E1-2.mp3` is Tomás's first answer). If an MP3 is missing, the page falls back to the browser's built-in voices; slide 1 has a voice picker for those. The attitude clips on slide 19 (A1–A5) still work best performed live, since synthetic voices can't really do sarcasm.

## Files

- `index.html`: page shell
- `assets/slides.js`: audio scripts, slide content and teacher notes
- `audio/`: recorded clips

Styles, the audio engine, quizzes and navigation are shared by all classes in `../shared/` (see the README in the project root).

Answers, votes and word walls are saved in the browser (localStorage) so a page reload doesn't lose them. Use "Try again" / "Reset votes" to clear them before a new group.
