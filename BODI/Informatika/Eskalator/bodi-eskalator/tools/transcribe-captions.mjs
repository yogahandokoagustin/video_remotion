import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const require = createRequire(path.join(process.cwd(), 'package.json'));
const { transcribe, toCaptions } = require('@remotion/install-whisper-cpp');
const { createTikTokStyleCaptions } = require('@remotion/captions');

const WHISPER_DIR = process.env.WHISPER_DIR || 'D:\\AI-Models\\whisper.cpp';
const ROOT = process.cwd();
const AUDIO_MP3 = path.join(ROOT, 'public', 'narasi_33ffe7.mp3');
const OUT_CAPTIONS = path.join(ROOT, 'src', 'captions.json');
const TMP_WAV = path.join(ROOT, 'tmp_narasi_16k.wav');

const FFMPEG_CANDIDATES = [
  path.join(ROOT, 'node_modules', '@remotion', 'compositor-win32-x64-msvc', 'ffmpeg.exe'),
  'ffmpeg',
];
const ffmpegBin = FFMPEG_CANDIDATES.find((p) => p === 'ffmpeg' || fs.existsSync(p));

function computeDbFrames(wavPath) {
  const buf = fs.readFileSync(wavPath);
  let pos = 12;
  while (pos < buf.length - 8) {
    const id = buf.toString('ascii', pos, pos + 4);
    const size = buf.readUInt32LE(pos + 4);
    if (id === 'data') {
      pos += 8;
      break;
    }
    pos += 8 + size;
  }
  const samples = new Int16Array(buf.buffer, buf.byteOffset + pos, Math.floor((buf.length - pos) / 2));
  const hop = 160; // 10ms @ 16kHz
  const win = 320; // 20ms
  const db = [];
  for (let i = 0; i + win <= samples.length; i += hop) {
    let sum = 0;
    for (let j = 0; j < win; j++) {
      const v = samples[i + j] / 32768;
      sum += v * v;
    }
    db.push(20 * Math.log10(Math.sqrt(sum / win) + 1e-6));
  }
  return db;
}

function mergeSubwordsToWords(rawCaptions) {
  const words = [];
  for (const tok of rawCaptions) {
    const t = tok.text;
    if (!t) continue;
    if (/^[.,!?;:—-]+$/.test(t.trim())) {
      if (words.length) {
        words[words.length - 1].text += t.trim();
      }
      continue;
    }
    if (t.startsWith(' ') || words.length === 0) {
      words.push({
        text: t,
        startMs: tok.startMs,
        endMs: tok.endMs,
        dtwStart: tok.timestampMs ?? tok.startMs,
        dtwEnd: tok.timestampMs ?? tok.endMs,
      });
    } else {
      const prev = words[words.length - 1];
      prev.text += t;
      prev.endMs = Math.max(prev.endMs, tok.endMs);
      if (tok.timestampMs != null) {
        prev.dtwEnd = tok.timestampMs;
      }
    }
  }
  return words;
}

function normalizeIndonesianWords(words) {
  // Merge Indonesian enclitics/pronouns mistakenly split with a leading space by BPE
  const merged = [];
  for (let i = 0; i < words.length; i++) {
    const cur = { ...words[i] };
    const next = words[i + 1];
    const curBare = cur.text.trim().toLowerCase();
    const nextBare = next ? next.text.trim().toLowerCase() : '';
    if (
      next &&
      ((curBare === 'kedua' && /^nya[.,!?]?$/.test(nextBare)) ||
        (curBare === 'kaki' && /^mu[.,!?]?$/.test(nextBare)) ||
        (curBare === 'sepatu' && /^mu[.,!?]?$/.test(nextBare)))
    ) {
      cur.text = cur.text + next.text.trim();
      cur.endMs = Math.max(cur.endMs, next.endMs);
      cur.dtwEnd = next.dtwEnd;
      i++;
    }
    merged.push(cur);
  }

  // Split fused prepositions ("kesana" -> "ke sana", "ketengah" -> "ke tengah")
  const split = [];
  for (const w of merged) {
    const lead = w.text.startsWith(' ') ? ' ' : '';
    const bare = w.text.trim();
    const low = bare.toLowerCase();
    if (low === 'kesana' || low === 'ketengah') {
      const second = low === 'kesana' ? 'sana' : 'tengah';
      const dur = w.endMs - w.startMs;
      const mid = Math.round(w.startMs + dur * 0.36);
      split.push({
        text: lead + 'ke',
        startMs: w.startMs,
        endMs: mid,
        dtwStart: w.dtwStart,
        dtwEnd: mid,
      });
      split.push({
        text: ' ' + second,
        startMs: mid,
        endMs: w.endMs,
        dtwStart: mid,
        dtwEnd: w.dtwEnd,
      });
      continue;
    }
    split.push(w);
  }

  // Fix ASR spelling / punctuation artifacts while preserving spoken words
  const SPELL_MAP = {
    mol: 'mall',
    pembersi: 'pembersih',
    kincelong: 'kinclong',
    budi: 'Bodi',
    membekuk: 'membeku',
    menggosokan: 'menggosokkan',
  };

  return split.map((w, idx) => {
    const lead = idx === 0 ? '' : ' ';
    const m = w.text.trim().match(/^([A-Za-z0-9-]+)([.,!?—]*)$/);
    if (!m) return { ...w, text: lead + w.text.trim() };
    let [, core, punct] = m;
    const low = core.toLowerCase();
    if (SPELL_MAP[low]) {
      core = SPELL_MAP[low];
    } else if (low === 'dia' && split[idx + 1]?.text.trim().toLowerCase().startsWith('membeku')) {
      core = 'diam';
    }
    if (low === 'berbahaya' || low === 'aman') {
      punct = '!';
    }
    return { ...w, text: lead + core + punct };
  });
}

function refineTimingsWithAudio(words, db) {
  const SPEECH_THR = -45;
  const toIdx = (ms) => Math.max(0, Math.min(db.length - 1, Math.round(ms / 10)));

  const refined = words.map((w) => ({ ...w }));

  // 0. If decoder offset lagged past DTW alignment (e.g. previous word soaked up next word's start),
  // snap the boundary to the silence/plosive valley near dtwStart.
  for (let i = 1; i < refined.length; i++) {
    const prev = refined[i - 1];
    const w = refined[i];
    if (w.dtwStart < prev.endMs - 150 && w.dtwStart > prev.dtwEnd + 80) {
      const i0 = toIdx(Math.max(prev.dtwEnd + 40, w.dtwStart - 120));
      const i1 = toIdx(Math.min(prev.endMs, w.dtwStart + 60));
      let bestIdx = toIdx(w.dtwStart);
      for (let k = i0; k <= i1; k++) {
        if (db[k] < db[bestIdx]) bestIdx = k;
      }
      const boundaryMs = bestIdx * 10;
      if (boundaryMs > prev.startMs + 120 && boundaryMs < w.endMs - 120) {
        prev.endMs = boundaryMs;
        w.startMs = boundaryMs;
      }
    }
  }

  // 1. Resolve squeezed short words (< 120ms) by snapping boundary to local silence valley or DTW
  for (let i = 0; i < refined.length; i++) {
    const w = refined[i];
    if (w.endMs - w.startMs >= 120) continue;
    const prev = refined[i - 1];
    if (prev && prev.endMs === w.startMs && prev.endMs - prev.startMs > 400) {
      const i0 = toIdx(Math.max(prev.startMs + 200, prev.endMs - 300));
      const i1 = toIdx(prev.endMs);
      let bestIdx = i0;
      for (let k = i0; k <= i1; k++) {
        if (db[k] < db[bestIdx]) bestIdx = k;
      }
      if (db[bestIdx] < -30) {
        const valleyMs = bestIdx * 10;
        prev.endMs = valleyMs;
        w.startMs = valleyMs;
      }
    }
    if (w.endMs - w.startMs < 120) {
      const next = refined[i + 1];
      const need = 150 - (w.endMs - w.startMs);
      if (next && next.startMs === w.endMs && next.endMs - next.startMs > 280) {
        w.endMs += need;
        next.startMs += need;
      }
    }
  }

  // 2. Trim leading and trailing silence (< -45 dB) from each word
  for (const w of refined) {
    let i0 = toIdx(w.startMs);
    let i1 = toIdx(w.endMs);
    while (i0 < i1 - 10 && db[i0] < SPEECH_THR) i0++;
    while (i1 > i0 + 10 && db[i1] < SPEECH_THR) i1--;
    w.startMs = i0 * 10;
    w.endMs = Math.max(w.startMs + 100, i1 * 10);
  }

  // 3. Enforce non-overlapping monotonic boundaries
  for (let i = 0; i < refined.length - 1; i++) {
    if (refined[i].endMs > refined[i + 1].startMs) {
      refined[i].endMs = refined[i + 1].startMs;
    }
  }

  return refined.map((w) => ({
    text: w.text,
    startMs: w.startMs,
    endMs: w.endMs,
    timestampMs: Math.round((w.startMs + w.endMs) / 2),
    confidence: null,
  }));
}

async function main() {
  if (!fs.existsSync(AUDIO_MP3)) {
    throw new Error(`Audio file not found: ${AUDIO_MP3}`);
  }
  execFileSync(
    ffmpegBin,
    ['-y', '-i', AUDIO_MP3, '-ar', '16000', '-ac', '1', '-c:a', 'pcm_s16le', TMP_WAV],
    { stdio: 'ignore' }
  );

  try {
    const output = await transcribe({
      model: 'small',
      whisperPath: WHISPER_DIR,
      modelFolder: WHISPER_DIR,
      inputPath: TMP_WAV,
      tokenLevelTimestamps: true,
      language: 'id',
      printOutput: false,
    });
    const { captions: rawCaptions } = toCaptions({ whisperCppOutput: output });
    const db = computeDbFrames(TMP_WAV);
    const merged = mergeSubwordsToWords(rawCaptions);
    const normalized = normalizeIndonesianWords(merged);
    const finalCaptions = refineTimingsWithAudio(normalized, db);

    fs.writeFileSync(OUT_CAPTIONS, JSON.stringify(finalCaptions, null, 1));
    console.log(`Wrote ${finalCaptions.length} captions to ${OUT_CAPTIONS}`);

    const { pages } = createTikTokStyleCaptions({
      captions: finalCaptions,
      combineTokensWithinMilliseconds: 650,
    });
    console.log(`Pages (${pages.length}):`);
    for (const p of pages) {
      const end = p.tokens[p.tokens.length - 1].toMs;
      console.log(`  ${(p.startMs / 1000).toFixed(2)}-${(end / 1000).toFixed(2)}: ${p.text}`);
    }
  } finally {
    if (fs.existsSync(TMP_WAV)) fs.unlinkSync(TMP_WAV);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
