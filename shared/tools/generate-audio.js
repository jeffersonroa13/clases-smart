#!/usr/bin/env node
// Renders every clip in <lesson>/assets/slides.js to <lesson>/audio/<CLIP>.mp3 with macOS voices.
// Usage (from the project root): node shared/tools/generate-audio.js <lesson> [CLIP_ID ...]
//   e.g. node shared/tools/generate-audio.js linguaskill_listening E1 A4
// Needs macOS `say` and `ffmpeg`. Voices are set in VOICES below.
'use strict';

const fs = require('fs');
const os = require('os');
const path = require('path');
const vm = require('vm');
const { execFileSync } = require('child_process');

const SHARED = path.join(__dirname, '..');
const LESSON = process.argv[2];
if (!LESSON || !fs.existsSync(path.join(SHARED, '..', LESSON, 'assets', 'slides.js'))) {
  console.error('Usage: node shared/tools/generate-audio.js <lesson-folder> [CLIP_ID ...]');
  process.exit(1);
}
const ROOT = path.join(SHARED, '..', LESSON);
const OUT = path.join(ROOT, 'audio');

// Role → macOS voice. Roles match the `v` field of each line in CLIPS.
const VOICES = {
  f: 'Ava (Premium)',      // American female
  m: 'Daniel (Enhanced)',  // British male
  f2: 'Karen',             // Australian female
  f3: 'Allison (Enhanced)', // American female, second voice
  m2: 'Alex'               // American male
};
// Voices for words marked {{lang|word}} in a script, best first (the first installed one is used).
const LANG_VOICES = {
  es: ['Soledad', 'Paulina', 'Mónica']  // Colombian, then Mexican, then Spain
};
const INSTALLED = execFileSync('say', ['-v', '?']).toString().split('\n').map(l => l.replace(/\s{2,}.*$/, '').trim());
// Accepts "Soledad", "Soledad (Enhanced)" or "Soledad (Premium)", preferring the higher-quality versions.
const langVoice = lang => {
  for (const name of LANG_VOICES[lang] || []) {
    const found = INSTALLED.filter(v => v === name || v.startsWith(name + ' ('));
    const best = found.find(v => /Premium/.test(v)) || found.find(v => /Enhanced/.test(v)) || found[0];
    if (best) return best;
  }
  return null;
};
const BASE_WPM = 175;      // speaking rate at clip.rate = 1
const LINE_GAP = 0.45;     // seconds of silence between speakers
const ELLIPSIS_PAUSE = 650; // ms of silence for "..." in a script

function loadClips() {
  const ctx = {
    window: {}, document: { querySelector() { return null; }, querySelectorAll() { return []; } },
    localStorage: { getItem() { return null; }, setItem() {} }, console
  };
  vm.createContext(ctx);
  const code = [path.join(SHARED, 'components.js'), path.join(ROOT, 'assets', 'slides.js')].map(f => fs.readFileSync(f, 'utf8')).join('\n');
  vm.runInContext(code + '\n;globalThis.__out = { CLIPS, MARK_RE, LANG_RE };', ctx);
  return ctx.__out;
}

function toSayText(text) {
  return text
    .replace(/\s*(\.\.\.|…)\s*/g, ` [[slnc ${ELLIPSIS_PAUSE}]] `)
    .replace(/\bDr\b\.?/g, 'Doctor')
    .trim();
}

function run(cmd, args) {
  execFileSync(cmd, args, { stdio: ['ignore', 'ignore', 'pipe'] });
}

// Renders one piece of text to a mono 44.1 kHz WAV.
function render(text, voice, wpm, wav, trim) {
  const aiff = wav.replace(/\.wav$/, '.aiff');
  run('say', ['-v', voice, '-r', String(wpm), '-o', aiff, toSayText(text)]);
  const args = ['-loglevel', 'error', '-y', '-i', aiff, '-ac', '1', '-ar', '44100'];
  // Trim the silence `say` leaves at both ends so mixed-voice pieces join smoothly.
  if (trim) args.push('-af', 'silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse');
  run('ffmpeg', [...args, wav]);
}

function main() {
  const { CLIPS, MARK_RE, LANG_RE } = loadClips();
  const used = new Set();
  const only = process.argv.slice(3);
  const ids = Object.keys(CLIPS).filter(id => !only.length || only.includes(id));
  fs.mkdirSync(OUT, { recursive: true });
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'lsl-audio-'));
  const silence = path.join(tmp, 'gap.wav');
  const wordGap = path.join(tmp, 'wordgap.wav');
  run('ffmpeg', ['-loglevel', 'error', '-y', '-f', 'lavfi', '-i', 'anullsrc=r=44100:cl=mono', '-t', String(LINE_GAP), silence]);
  run('ffmpeg', ['-loglevel', 'error', '-y', '-f', 'lavfi', '-i', 'anullsrc=r=44100:cl=mono', '-t', '0.09', wordGap]);

  for (const id of ids) {
    const clip = CLIPS[id];
    const wpm = Math.round(BASE_WPM * (clip.rate || 1));
    const parts = [];
    clip.lines.forEach((line, i) => {
      const voice = VOICES[line.v];
      if (!voice) throw new Error(`${id}: no voice for role "${line.v}"`);
      used.add(voice);
      if (i > 0) parts.push(silence);
      const text = (line.say || line.t).replace(MARK_RE, '$2');
      // Split into [text, lang, word, text, ...] around {{lang|word}} marks.
      const pieces = text.split(new RegExp(LANG_RE.source));
      if (pieces.length === 1) {
        const wav = path.join(tmp, `${id}-${i}.wav`);
        render(text, voice, wpm, wav, false);
        parts.push(wav);
        return;
      }
      for (let k = 0; k < pieces.length; k += 3) {
        const chunks = [[pieces[k], voice]];
        if (k + 2 < pieces.length) {
          const other = langVoice(pieces[k + 1]);
          if (!other) console.warn(`  ${id}: no voice installed for "${pieces[k + 1]}", using ${voice} for "${pieces[k + 2]}"`);
          else used.add(other);
          chunks.push([pieces[k + 2], other || voice]);
        }
        chunks.forEach(([t, v], c) => {
          if (!t.replace(/[\s,.;:!?]/g, '')) return;
          const wav = path.join(tmp, `${id}-${i}-${k}-${c}.wav`);
          render(t, v, wpm, wav, true);
          parts.push(wav, wordGap);
        });
      }
    });
    const list = path.join(tmp, `${id}.txt`);
    fs.writeFileSync(list, parts.map(p => `file '${p}'`).join('\n'));
    const mp3 = path.join(OUT, `${id}.mp3`);
    run('ffmpeg', ['-loglevel', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', list, '-ac', '1', '-b:a', '96k', mp3]);
    const dur = execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', mp3]).toString().trim();
    console.log(`${id.padEnd(3)} ${(+dur).toFixed(1).padStart(5)} s  ${[...used].join(' + ')}`);
    used.clear();
  }
  fs.rmSync(tmp, { recursive: true, force: true });
}

main();
