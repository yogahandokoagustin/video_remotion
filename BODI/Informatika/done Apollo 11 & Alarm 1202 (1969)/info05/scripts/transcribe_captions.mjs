import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {transcribe, toCaptions} from '@remotion/install-whisper-cpp';

const WHISPER_DIR = process.env.WHISPER_DIR || 'D:\\AI-Models\\whisper.cpp';
const MODEL = 'small';
const LANGUAGE = 'id';

const ROOT = path.resolve(import.meta.dirname, '..');
const AUDIO_IN = path.join(ROOT, 'public', 'narasi_5.mp3');
const FFMPEG_CANDIDATE = path.join(
  ROOT,
  'node_modules',
  '@remotion',
  'compositor-win32-x64-msvc',
  'ffmpeg.exe',
);
const FFMPEG = fs.existsSync(FFMPEG_CANDIDATE) ? FFMPEG_CANDIDATE : 'ffmpeg';

const WORD_FIXES = {
  '12202.': '1202—',
  '12202': '1202',
  Tapi: 'tapi',
  koder: 'kode',
  'bulan,': 'Bulan,',
  bulan: 'Bulan',
  binarnya: 'binernya',
  kawa: 'kawat',
  membanciri: 'membanjiri',
  menyalah: 'menyala',
  5: 'lima',
  penjadualan: 'penjadwalan',
  'wajan,': 'wajan:',
  DSKI: 'DSKY',
  mengijakan: 'menginjakkan',
};

const SPEECH = [
  [0.23, 2.32],
  [2.61, 5.1],
  [5.57, 7.25],
  [7.54, 9.12],
  [10.06, 13.15],
  [14.04, 17.49],
  [17.8, 20.34],
  [20.47, 23.6],
  [24.38, 26.42],
  [26.7, 30.33],
  [30.59, 34.32],
  [35.05, 36.07],
  [36.37, 42.5],
  [43.08, 45.77],
  [46.18, 50.01],
  [50.51, 53.17],
  [53.5, 56.17],
  [56.49, 58.83],
];

/** Gabungkan token subkata dari whisper.cpp menjadi Caption per kata dengan timing DTW yang halus. */
function buildWordCaptions(rawCaptions) {
  const words = [];
  for (const c of rawCaptions) {
    if (!c.text || !c.text.trim()) continue;
    const isPunct = /^[.,:;!?…—-]+$/.test(c.text.trim());
    if (words.length === 0 || c.text.startsWith(' ')) {
      words.push({
        text: c.text,
        startMs: c.startMs,
        endMs: c.endMs,
        dtwStart: c.timestampMs ?? c.startMs,
        dtwEnd: c.timestampMs ?? c.endMs,
        confidence: c.confidence,
      });
    } else {
      const prev = words[words.length - 1];
      prev.text += c.text;
      prev.endMs = c.endMs;
      if (!isPunct && c.timestampMs != null) {
        prev.dtwEnd = c.timestampMs;
      }
    }
  }

  const refined = words.map((w, i) => {
    const prev = words[i - 1];
    const next = words[i + 1];
    const prevDtwEnd = prev ? prev.dtwEnd : 0;
    const gapBefore = w.dtwStart - prevDtwEnd;
    const startMs =
      gapBefore > 350
        ? Math.max(prev ? prev.endMs : 0, w.dtwStart - 160)
        : prev
          ? Math.max(prevDtwEnd, Math.round((prevDtwEnd + w.dtwStart) / 2))
          : Math.max(0, w.dtwStart - 150);

    const gapAfter = next ? next.dtwStart - w.dtwEnd : 9999;
    let endMs =
      gapAfter > 350
        ? Math.min(Math.max(w.endMs, w.dtwEnd + 240), next ? next.dtwStart - 140 : w.dtwEnd + 280)
        : Math.round((w.dtwEnd + next.dtwStart) / 2);

    if (endMs <= startMs) {
      endMs = startMs + 120;
    }

    return {
      text: w.text,
      startMs,
      endMs,
      timestampMs: w.dtwStart,
      confidence: w.confidence == null ? null : Number(w.confidence.toFixed(4)),
    };
  });

  const normalized = [];
  for (let i = 0; i < refined.length; i++) {
    const cur = {...refined[i]};
    const next = refined[i + 1];
    const cleanCur = cur.text.trim();
    const cleanNext = next ? next.text.trim() : '';

    if (cleanCur.toLowerCase() === 'ala' && cleanNext === 'RAM') {
      normalized.push({
        text: (cur.text.startsWith(' ') ? ' ' : '') + 'alarm',
        startMs: cur.startMs,
        endMs: next.endMs,
        timestampMs: cur.timestampMs,
        confidence: cur.confidence,
      });
      i++;
      continue;
    }
    if (cleanCur === 'di' && cleanNext === 'tenun') {
      normalized.push({
        text: ' ditenun',
        startMs: cur.startMs,
        endMs: next.endMs,
        timestampMs: cur.timestampMs,
        confidence: cur.confidence,
      });
      i++;
      continue;
    }
    if (cleanCur === '36000') {
      const mid = Math.round((cur.startMs + cur.endMs) / 2);
      normalized.push({text: ' 36', startMs: cur.startMs, endMs: mid, timestampMs: cur.timestampMs, confidence: cur.confidence});
      normalized.push({text: ' ribu', startMs: mid, endMs: cur.endMs, timestampMs: mid, confidence: cur.confidence});
      continue;
    }
    if (cleanCur === 'kalipun') {
      const mid = Math.round((cur.startMs + cur.endMs) / 2);
      normalized.push({text: ' kali', startMs: cur.startMs, endMs: mid, timestampMs: cur.timestampMs, confidence: cur.confidence});
      normalized.push({text: ' pun', startMs: mid, endMs: cur.endMs, timestampMs: mid, confidence: cur.confidence});
      continue;
    }

    const fixed = WORD_FIXES[cleanCur] ?? cleanCur;
    cur.text = (cur.text.startsWith(' ') ? ' ' : '') + fixed;
    normalized.push(cur);
  }
  return normalized;
}

function formatCaptionDataTs(wordCaptions) {
  return [
    '// DIHASILKAN oleh scripts/transcribe_captions.mjs (@remotion/install-whisper-cpp + D:\\AI-Models\\whisper.cpp).',
    "import type {Caption} from '@remotion/captions';",
    '',
    'export const WHISPER_CAPTIONS: Caption[] = [',
    ...wordCaptions.map((c) => `  ${JSON.stringify(c)},`),
    '];',
    '',
    '/** rentang ucapan nyata (amplop energi) untuk gerak mulut Bodi */',
    `export const SPEECH: [number, number][] = ${JSON.stringify(SPEECH)};`,
    '',
  ].join('\n');
}

const args = process.argv.slice(2);
const fromJsonIdx = args.indexOf('--from-json');
const outIdx = args.indexOf('--out');
const outPath = outIdx >= 0 ? args[outIdx + 1] : path.join(ROOT, 'src', 'captionData.ts');

let rawCaptions;
if (fromJsonIdx >= 0) {
  const jsonPath = args[fromJsonIdx + 1];
  rawCaptions = JSON.parse(fs.readFileSync(jsonPath, 'utf8')).captions;
} else {
  const tmpWav = path.join(os.tmpdir(), `narasi_5_16k_${Date.now()}.wav`);
  const origCwd = process.cwd();
  try {
    execFileSync(
      FFMPEG,
      ['-y', '-i', AUDIO_IN, '-ar', '16000', '-ac', '1', '-c:a', 'pcm_s16le', tmpWav],
      {stdio: 'inherit'},
    );
    process.chdir(os.tmpdir());
    const output = await transcribe({
      model: MODEL,
      whisperPath: WHISPER_DIR,
      modelFolder: WHISPER_DIR,
      inputPath: tmpWav,
      tokenLevelTimestamps: true,
      language: LANGUAGE,
      printOutput: true,
    });
    process.chdir(origCwd);
    rawCaptions = toCaptions({whisperCppOutput: output}).captions;
  } finally {
    process.chdir(origCwd);
    if (fs.existsSync(tmpWav)) {
      fs.unlinkSync(tmpWav);
    }
  }
}

const wordCaptions = buildWordCaptions(rawCaptions);
const tsSource = formatCaptionDataTs(wordCaptions);
fs.writeFileSync(outPath, tsSource, 'utf8');
console.log(`Wrote ${wordCaptions.length} word captions -> ${outPath}`);
