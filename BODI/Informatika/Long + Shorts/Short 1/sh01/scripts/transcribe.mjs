/**
 * Generate precise word-level captions for public/narasi.mp3 using
 * @remotion/install-whisper-cpp at D:\AI-Models\whisper.cpp, refined with
 * Whisper DTW token timestamps and 16kHz PCM speech-energy boundaries.
 *
 * Output: src/data/captions.json ({ durationSec, captions: Caption[] })
 */
import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import {transcribe, toCaptions} from '@remotion/install-whisper-cpp';

const WHISPER_DIR = 'D:\\AI-Models\\whisper.cpp';
const PROJECT_DIR = process.cwd();
const AUDIO_PATH = path.join(PROJECT_DIR, 'public', 'narasi.mp3');
const WAV_PATH = path.join(PROJECT_DIR, 'tmp_narasi_16k.wav');
const OUT_PATH = path.join(PROJECT_DIR, 'src', 'data', 'captions.json');

const bundledFfmpeg = path.join(
  PROJECT_DIR,
  'node_modules',
  '@remotion',
  'compositor-win32-x64-msvc',
  'ffmpeg.exe',
);
const bundledFfprobe = path.join(
  PROJECT_DIR,
  'node_modules',
  '@remotion',
  'compositor-win32-x64-msvc',
  'ffprobe.exe',
);
const ffmpegExe = fs.existsSync(bundledFfmpeg) ? bundledFfmpeg : 'ffmpeg';
const ffprobeExe = fs.existsSync(bundledFfprobe) ? bundledFfprobe : 'ffprobe';

const SENTENCES = [
  '300 pekerja terjebak 240 meter di bawah dasar laut, saat dinding batu mendadak jebol dan menyemburkan air samudra!',
  'Tahun 1976, tim penggali Terowongan Seikan di Jepang tidak sengaja menembus patahan batu lunak di bawah Selat Tsugaru, membuat 70 ton air laut menyembur masuk setiap menit.',
  'Bodi, mencatat bahwa pada kedalaman itu, tekanan air laut mencapai 24 kali lipat tekanan atmosfer yang sanggup menghancurkan dinding beton biasa.',
  'Mencoba menutupnya dari dalam, sama saja seperti menahan semburan selang pemadam kebakaran hanya dengan tutup panci.',
  'Para insinyur akhirnya mundur ratusan meter, membangun dinding penyekat raksasa, lalu menyuntikkan ribuan ton campuran semen kimia bertekanan tinggi untuk membekukan celah batu karang.',
  'Banjir maut itu berhasil dikalahkan, tapi di video lengkap di bawah, lihat bagaimana mereka membangun terowongan sepanjang 53 kilometer di bawah palung laut aktif tanpa mesin bor raksasa!',
];

function computeSpeechEnvelope(wavPath) {
  const buf = fs.readFileSync(wavPath);
  let offset = 12;
  while (offset < buf.length - 8) {
    const id = buf.toString('ascii', offset, offset + 4);
    const sz = buf.readUInt32LE(offset + 4);
    if (id === 'data') {
      offset += 8;
      break;
    }
    offset += 8 + sz;
  }
  const numSamples = Math.floor((buf.length - offset) / 2);
  const samples = new Float32Array(numSamples);
  for (let i = 0; i < numSamples; i++) {
    samples[i] = buf.readInt16LE(offset + i * 2) / 32768;
  }

  const hop = 80; // 5 ms at 16 kHz
  const n = Math.floor(samples.length / hop);
  const db = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    let sumSq = 0;
    for (let j = 0; j < hop; j++) {
      const v = samples[i * hop + j];
      sumSq += v * v;
    }
    db[i] = 20 * Math.log10(Math.sqrt(sumSq / hop) + 1e-12);
  }
  const sorted = Float32Array.from(db).sort();
  const thresh = sorted[Math.floor(n * 0.98)] - 32;
  const sm = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    let sum = 0;
    let cnt = 0;
    for (let k = -2; k <= 2; k++) {
      if (i + k >= 0 && i + k < n) {
        sum += db[i + k];
        cnt++;
      }
    }
    sm[i] = sum / cnt;
  }

  const rawRuns = [];
  let idx = 0;
  while (idx < n) {
    if (sm[idx] > thresh) {
      let j = idx;
      while (j < n && sm[j] > thresh) j++;
      const a = idx * 5;
      const b = j * 5;
      if (rawRuns.length && a - rawRuns[rawRuns.length - 1][1] <= 90) {
        rawRuns[rawRuns.length - 1][1] = b;
      } else {
        rawRuns.push([a, b]);
      }
      idx = j;
    } else {
      idx++;
    }
  }

  // Drop tiny isolated breath/click bursts (<80 ms) surrounded by >120 ms silence
  const runs = rawRuns.filter((r, k) => {
    if (r[1] - r[0] >= 80) return true;
    const gL = k === 0 ? 9999 : r[0] - rawRuns[k - 1][1];
    const gR = k === rawRuns.length - 1 ? 9999 : rawRuns[k + 1][0] - r[1];
    return !(gL > 120 && gR > 120);
  });

  return {sm, runs};
}

function expandWhisperTokens(whisperOutput) {
  const rawItems = whisperOutput.transcription.filter((t) => t.text !== '');
  const items = [];
  for (const raw of rawItems) {
    if (raw.text.startsWith(' ') || items.length === 0) {
      items.push({
        text: raw.text,
        offsets: {...raw.offsets},
        tokens: [...raw.tokens],
      });
    } else {
      const prev = items[items.length - 1];
      prev.text += raw.text;
      prev.offsets.to = raw.offsets.to;
      prev.tokens.push(...raw.tokens);
    }
  }
  const expanded = [];
  for (const item of items) {
    const txt = item.text.trim();
    const toks = item.tokens.filter((t) => !t.text.startsWith('[_') && !/^[.,!?]+$/.test(t.text));
    if (txt === '24x' && toks.length >= 2) {
      const t0 = toks[0];
      const t1 = toks[1];
      expanded.push({
        dtwStart: t0.t_dtw >= 0 ? t0.t_dtw * 10 : t0.offsets.from,
        dtwEnd: t0.t_dtw >= 0 ? t0.t_dtw * 10 + 320 : t0.offsets.to,
        offFrom: t0.offsets.from,
        offTo: t0.offsets.to,
      });
      expanded.push({
        dtwStart: t1.t_dtw >= 0 ? t1.t_dtw * 10 : t1.offsets.from,
        dtwEnd: t1.t_dtw >= 0 ? t1.t_dtw * 10 + 120 : t1.offsets.to,
        offFrom: t1.offsets.from,
        offTo: t1.offsets.to,
      });
    } else if (txt === 'boraksasa.' && toks.length >= 2) {
      const tBor = toks[0];
      const tRak = toks[1];
      const tRakEnd = toks[toks.length - 1];
      expanded.push({
        dtwStart: tBor.t_dtw >= 0 ? tBor.t_dtw * 10 : tBor.offsets.from,
        dtwEnd: tBor.t_dtw >= 0 ? tBor.t_dtw * 10 + 120 : tBor.offsets.to,
        offFrom: tBor.offsets.from,
        offTo: tBor.offsets.to,
      });
      expanded.push({
        dtwStart: tRak.t_dtw >= 0 ? tRak.t_dtw * 10 : tRak.offsets.from,
        dtwEnd: tRakEnd.t_dtw >= 0 ? tRakEnd.t_dtw * 10 + 120 : item.offsets.to,
        offFrom: tRak.offsets.from,
        offTo: item.offsets.to,
      });
    } else {
      const dtws = toks.map((t) => t.t_dtw * 10).filter((v) => v >= 0);
      expanded.push({
        dtwStart: dtws.length ? Math.min(...dtws) : item.offsets.from,
        dtwEnd: dtws.length ? Math.max(...dtws) : item.offsets.to,
        offFrom: item.offsets.from,
        offTo: item.offsets.to,
      });
    }
  }
  return expanded;
}

execFileSync(
  ffmpegExe,
  ['-y', '-v', 'error', '-i', AUDIO_PATH, '-ac', '1', '-ar', '16000', '-c:a', 'pcm_s16le', WAV_PATH],
  {stdio: 'inherit'},
);

const durationSec = parseFloat(
  execFileSync(ffprobeExe, ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', AUDIO_PATH], {
    encoding: 'utf8',
  }).trim(),
);

try {
  const whisperOutput = await transcribe({
    model: 'small',
    whisperPath: WHISPER_DIR,
    modelFolder: WHISPER_DIR,
    inputPath: WAV_PATH,
    tokenLevelTimestamps: true,
    language: 'id',
    printOutput: true,
  });

  const {captions: baseCaptions} = toCaptions({whisperCppOutput: whisperOutput});
  const {sm, runs} = computeSpeechEnvelope(WAV_PATH);
  const canonicalWords = SENTENCES.flatMap((s) => s.split(' '));
  const expanded = expandWhisperTokens(whisperOutput);

  let finalCaptions;
  if (expanded.length === canonicalWords.length) {
    const runOf = expanded.map((e) => {
      const anchor = (e.dtwStart + e.dtwEnd) / 2;
      let best = 0;
      let bestScore = Infinity;
      for (let r = 0; r < runs.length; r++) {
        const [a, b] = runs[r];
        const dist = anchor < a ? a - anchor : anchor > b ? anchor - b : 0;
        const overlap = Math.max(0, Math.min(b, e.offTo) - Math.max(a, e.offFrom));
        const score = dist - overlap * 0.15;
        if (score < bestScore) {
          bestScore = score;
          best = r;
        }
      }
      return best;
    });
    for (let i = 1; i < runOf.length; i++) {
      if (runOf[i] < runOf[i - 1]) runOf[i] = runOf[i - 1];
    }

    finalCaptions = [];
    let i = 0;
    while (i < canonicalWords.length) {
      const r = runOf[i];
      let j = i;
      while (j < canonicalWords.length && runOf[j] === r) j++;
      const [runStart, runEnd] = runs[r];
      const edges = [runStart];
      for (let k = i; k < j - 1; k++) {
        let mid = Math.round((expanded[k].dtwEnd + 100 + expanded[k + 1].dtwStart) / 2);
        const prev = edges[edges.length - 1];
        mid = Math.max(prev + 90, Math.min(runEnd - (j - 1 - k) * 90, mid));
        const c = Math.round(mid / 5);
        const lo = Math.max(Math.ceil((prev + 90) / 5), c - 12);
        const hi = Math.min(Math.floor((runEnd - (j - 1 - k) * 90) / 5), c + 12);
        let bestF = c;
        if (lo <= hi) {
          for (let f = lo; f <= hi; f++) {
            if (sm[f] < sm[bestF]) bestF = f;
          }
        }
        edges.push(bestF * 5);
      }
      edges.push(runEnd);
      for (let k = i; k < j; k++) {
        const startMs = edges[k - i];
        const endMs = edges[k - i + 1];
        finalCaptions.push({
          text: (finalCaptions.length === 0 ? '' : ' ') + canonicalWords[k],
          startMs,
          endMs,
          timestampMs: Math.round((startMs + endMs) / 2),
          confidence: null,
        });
      }
      i = j;
    }
  } else {
    console.warn(
      `Expected ${canonicalWords.length} tokens after expansion, got ${expanded.length}; falling back to raw toCaptions().`,
    );
    finalCaptions = baseCaptions;
  }

  fs.writeFileSync(OUT_PATH, `${JSON.stringify({durationSec, captions: finalCaptions}, null, 1)}\n`, 'utf8');
  console.log(`Wrote ${finalCaptions.length} captions to ${OUT_PATH}`);
} finally {
  if (fs.existsSync(WAV_PATH)) fs.unlinkSync(WAV_PATH);
}
