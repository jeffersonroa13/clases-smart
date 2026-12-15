#!/usr/bin/env python3
"""Renders every clip in <lesson>/assets/slides.js to <lesson>/audio/<CLIP>.mp3 with natural neural voices (Microsoft Edge TTS).

Usage (from the project root):
  python3 shared/tools/generate-audio-neural.py <lesson> [CLIP_ID ...]
  e.g. python3 shared/tools/generate-audio-neural.py linguaskill_listening E1 A4

Needs: `pip install edge-tts` (an internet connection), `ffmpeg` and Google Chrome (to read CLIPS from slides.js).
Set CHROME=/path/to/chrome if Chrome is not in the default macOS location.
Voices are set in VOICES below. Roles match the `v` field of each line in CLIPS.
"""
import asyncio, html, json, os, re, subprocess, sys, tempfile
from pathlib import Path

import edge_tts

ROOT = Path(__file__).resolve().parents[2]
CHROME = os.environ.get('CHROME', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome')

VOICES = {
    'f': 'en-US-AvaNeural',       # American female
    'm': 'en-GB-RyanNeural',      # British male
    'f2': 'en-AU-NatashaNeural',  # Australian female
    'f3': 'en-US-EmmaNeural',     # American female, second voice
    'm2': 'en-US-AndrewNeural',   # American male
    'f4': 'en-US-JennyNeural',    # American female, third voice
}
BASE_SLOWDOWN = -5   # % relative to the voice's default speed at clip.rate = 1
LINE_GAP = 0.5       # seconds between speakers
ELLIPSIS_GAP = 0.55  # seconds of silence for "..." inside a line


def load_clips(lesson):
    page = Path(tempfile.mkdtemp()) / 'extract.html'
    page.write_text(f'''<!doctype html><html><head><meta charset="utf-8"></head><body><pre id="o"></pre>
<script charset="utf-8" src="file://{ROOT}/shared/components.js"></script>
<script charset="utf-8" src="file://{ROOT}/{lesson}/assets/slides.js"></script>
<script>document.getElementById('o').textContent = '@@' + JSON.stringify({{ CLIPS, MARK: MARK_RE.source }}) + '@@';</script></body></html>''')
    dom = subprocess.run([CHROME, '--headless', '--disable-gpu', '--dump-dom', f'file://{page}'],
                         capture_output=True, text=True, encoding='utf-8').stdout
    m = re.search(r'<pre id="o">@@(.*?)@@</pre>', dom, re.S)
    if not m:
        sys.exit('Could not read CLIPS from slides.js (is Chrome installed? set CHROME=...).')
    data = json.loads(html.unescape(m.group(1)))
    return data['CLIPS'], re.compile(data['MARK'])


def clean(text):
    # curly apostrophes/quotes make the neural voices misread contractions (it’s, don’t): use plain ones
    text = text.replace('\u2019', "'").replace('\u2018', "'").replace('\u201c', '"').replace('\u201d', '"')
    return re.sub(r'\bDr\b\.?', 'Doctor', text).strip()


async def speak(text, voice, rate, out):
    pct = f'{rate:+d}%'
    for attempt in range(5):  # the free service sometimes drops a connection: wait and retry
        try:
            await edge_tts.Communicate(text, voice, rate=pct).save(str(out))
            return
        except Exception as e:
            if attempt == 4:
                raise
            print(f'  retrying ({e.__class__.__name__})…')
            await asyncio.sleep(4 * (attempt + 1))


def silence(seconds, out):
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'lavfi', '-i', 'anullsrc=r=24000:cl=mono',
                    '-t', str(seconds), str(out)], check=True)


def to_wav(src, dst):
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', str(src), '-ar', '24000', '-ac', '1', str(dst)], check=True)


async def main():
    if len(sys.argv) < 2 or not (ROOT / sys.argv[1] / 'assets' / 'slides.js').exists():
        sys.exit(__doc__)
    lesson, only = sys.argv[1], sys.argv[2:]
    clips, mark = load_clips(lesson)
    out_dir = ROOT / lesson / 'audio'
    out_dir.mkdir(exist_ok=True)
    tmp = Path(tempfile.mkdtemp())
    gap, egap = tmp / 'gap.wav', tmp / 'egap.wav'
    silence(LINE_GAP, gap)
    silence(ELLIPSIS_GAP, egap)
    for cid, clip in clips.items():
        if only and cid not in only:
            continue
        rate = round((clip.get('rate', 1) - 1) * 100) + BASE_SLOWDOWN
        parts = []
        for i, line in enumerate(clip['lines']):
            voice = VOICES[line['v']]
            text = clean(mark.sub(r'\2', line.get('say') or line['t']))
            if i:
                parts.append(gap)
            pieces = [p.strip(' ,') for p in re.split(r'\s*(?:\.\.\.|…)\s*', text) if re.search(r'\w', p)]
            for k, piece in enumerate(pieces):
                mp3, wav = tmp / f'{cid}-{i}-{k}.mp3', tmp / f'{cid}-{i}-{k}.wav'
                await speak(piece, voice, rate, mp3)
                to_wav(mp3, wav)
                if k:
                    parts.append(egap)
                parts.append(wav)
        listing = tmp / f'{cid}.txt'
        listing.write_text(''.join(f"file '{p}'\n" for p in parts))
        dest = out_dir / f'{cid}.mp3'
        subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', str(listing),
                        '-ac', '1', '-ar', '24000', '-b:a', '64k', str(dest)], check=True)
        print(f'{cid}: {dest.relative_to(ROOT)}')


asyncio.run(main())
