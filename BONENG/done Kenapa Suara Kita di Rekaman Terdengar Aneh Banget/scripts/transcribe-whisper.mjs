import { transcribe, toCaptions } from '@remotion/install-whisper-cpp';
import { execFileSync } from 'node:child_process';
import { writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';

const WHISPER_DIR = 'D:\\AI-Models\\whisper.cpp';
const FFMPEG_BIN = path.resolve('node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe');
const AUDIO_IN = path.resolve('public/narasi.mp3');
const WAV_OUT = path.join(os.tmpdir(), 'boneng-narasi-16k.wav');
const CAPTIONS_OUT = path.resolve('src/captions.json');

execFileSync(FFMPEG_BIN, ['-y', '-i', AUDIO_IN, '-ar', '16000', '-ac', '1', '-c:a', 'pcm_s16le', WAV_OUT], {
  stdio: 'inherit',
});

const output = await transcribe({
  model: 'small',
  whisperPath: WHISPER_DIR,
  modelFolder: WHISPER_DIR,
  inputPath: WAV_OUT,
  tokenLevelTimestamps: true,
  language: 'id',
  printOutput: false,
});

const { captions: rawCaptions } = toCaptions({ whisperCppOutput: output });

// Gabungkan sub-token dari whisper.cpp menjadi kata utuh dengan timestamp asli
const words = [];
for (const c of rawCaptions) {
  if (c.text === '...' || c.text.trim() === '') continue;
  if (/^[.,!?;:]+$/.test(c.text.trim()) && words.length > 0) {
    words[words.length - 1].text += c.text.trim();
    words[words.length - 1].endMs = Math.max(words[words.length - 1].endMs, c.endMs);
  } else if (!c.text.startsWith(' ') && words.length > 0) {
    words[words.length - 1].text += c.text;
    words[words.length - 1].endMs = Math.max(words[words.length - 1].endMs, c.endMs);
  } else {
    words.push({ ...c });
  }
}

// Perbaiki ejaan khas hasil transkripsi Whisper bahasa Indonesia
const WORD_FIXES = new Map([
  ['perna', 'Pernah'],
  ['denger', 'dengar'],
  ['Buondeng', 'Boneng'],
  ['Senang,', 'Tenang,'],
]);

const merged = [];
for (let i = 0; i < words.length; i++) {
  const w = words[i];
  const trimmed = w.text.trim();
  const next = words[i + 1];

  // Gabungkan "di" + "dengar" -> "didengar"
  if (trimmed === 'di' && next && next.text.trim() === 'dengar') {
    const startMs = w.startMs;
    const endMs = next.endMs;
    merged.push({
      text: (merged.length === 0 ? '' : ' ') + 'didengar',
      startMs,
      endMs,
      timestampMs: Math.round((startMs + endMs) / 2),
      confidence: w.confidence,
    });
    i++;
    continue;
  }

  const fixed = WORD_FIXES.get(trimmed) ?? trimmed;
  const startMs = w.startMs;
  const endMs = Math.max(w.endMs, startMs + 40);
  merged.push({
    text: (merged.length === 0 ? '' : ' ') + fixed,
    startMs,
    endMs,
    timestampMs: Math.round((startMs + endMs) / 2),
    confidence: w.confidence,
  });
}

await writeFile(CAPTIONS_OUT, JSON.stringify(merged, null, 1) + '\n', 'utf8');
console.log(`Wrote ${merged.length} captions to ${CAPTIONS_OUT}`);
for (const c of merged) {
  console.log(`${(c.startMs / 1000).toFixed(2).padStart(5)} - ${(c.endMs / 1000).toFixed(2).padStart(5)} | ${c.text}`);
}
