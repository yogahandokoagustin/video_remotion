import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import {toCaptions, transcribe} from '@remotion/install-whisper-cpp';

const WHISPER_DIR = 'D:\\AI-Models\\whisper.cpp';
const INPUT_AUDIO = path.resolve('public/narasi_6.mp3');
const TEMP_WAV = path.resolve('tmp_narasi_16k.wav');
const CAPTION_DATA_PATH = path.resolve('src/captionData.ts');

/**
 * Gabungkan sub-token dari whisper.cpp menjadi token per kata utuh.
 * Tanda baca penutup kalimat tidak memperpanjang endMs ke jeda sunyi.
 */
function mergeSubwordTokens(rawCaptions) {
  // Tangani kasus khusus di mana Whisper menggabung "peta" + "laut" -> [" pet", "al", "aut", ","]
  const expanded = [];
  for (let i = 0; i < rawCaptions.length; i++) {
    const cur = rawCaptions[i];
    if (
      cur.text === ' pet' &&
      rawCaptions[i + 1]?.text === 'al' &&
      rawCaptions[i + 2]?.text === 'aut'
    ) {
      expanded.push({
        text: ' peta',
        startMs: cur.startMs,
        endMs: rawCaptions[i + 1].endMs,
        timestampMs: cur.timestampMs,
        confidence: cur.confidence,
      });
      expanded.push({
        text: ' laut',
        startMs: rawCaptions[i + 2].startMs,
        endMs: rawCaptions[i + 2].endMs,
        timestampMs: rawCaptions[i + 2].timestampMs,
        confidence: rawCaptions[i + 2].confidence,
      });
      i += 2;
      continue;
    }
    expanded.push(cur);
  }

  const words = [];
  for (const item of expanded) {
    if (words.length === 0 || item.text.startsWith(' ')) {
      words.push({...item});
    } else {
      const prev = words[words.length - 1];
      const isTrailingPunct = /^[.,!?;:]+$/.test(item.text);
      prev.text += item.text;
      // Jangan biarkan tanda baca penutup kalimat menarik endMs jauh ke jeda antar-scene
      prev.endMs = isTrailingPunct
        ? Math.min(item.endMs, prev.endMs + 80)
        : item.endMs;
    }
  }

  // Gabungkan pecahan kata spesifik dari ASR ("di" + "hantam", "konvet" + "di")
  const merged = [];
  for (let i = 0; i < words.length; i++) {
    const cur = words[i];
    const next = words[i + 1];
    if (cur.text === ' di' && next?.text === ' hantam') {
      merged.push({
        ...cur,
        text: ' dihantam',
        endMs: next.endMs,
      });
      i++;
      continue;
    }
    if (cur.text === ' konvet' && next?.text === ' di') {
      merged.push({
        ...cur,
        text: ' konfeti',
        endMs: next.endMs,
      });
      i++;
      continue;
    }
    merged.push(cur);
  }

  // Normalisasi ejaan & huruf kapital alami (tidak semua uppercase)
  const WORD_FIXES = {
    ' memecakkan': ' memecahkan',
    ' kapel': ' kapal',
    ' bodi': ' Bodi',
    ' pelaguhan': ' pelabuhan',
    ' masalahnya,': ' masalahnya...',
    ' reset': ' riset',
    ' petah.': ' peta.',
    ' tercata': ' tercatat',
    ' arktik': ' Arktik,',
  };

  return merged.map((w, idx) => {
    let text = WORD_FIXES[w.text] ?? w.text;
    // "samudra" di tengah kalimat ke-4 ditulis huruf kecil
    if (idx > 25 && text === ' Samudra') {
      text = ' samudra';
    }
    return {
      text,
      startMs: w.startMs,
      endMs: Math.max(w.endMs, w.startMs + 80),
      timestampMs: w.timestampMs,
      confidence: w.confidence,
    };
  });
}

function readExistingSpeech() {
  if (!fs.existsSync(CAPTION_DATA_PATH)) return '[]';
  const existing = fs.readFileSync(CAPTION_DATA_PATH, 'utf8');
  const m = existing.match(/export const SPEECH:\s*\[number,\s*number\]\[\]\s*=\s*(\[.*\]);/s);
  return m ? m[1] : '[]';
}

function writeCaptionDataTs(captions) {
  const speechJson = readExistingSpeech();
  const lines = [
    '// DIHASILKAN oleh scripts/transcribe_captions.mjs (@remotion/install-whisper-cpp + D:\\AI-Models\\whisper.cpp).',
    "import type {Caption} from '@remotion/captions';",
    '',
    'export const WHISPER_CAPTIONS: Caption[] = [',
    ...captions.map(
      (c) =>
        `  {text: ${JSON.stringify(c.text)}, startMs: ${c.startMs}, endMs: ${c.endMs}, timestampMs: ${c.timestampMs}, confidence: ${c.confidence}},`,
    ),
    '];',
    '',
    '/** rentang ucapan nyata (amplop energi) untuk gerak mulut Bodi */',
    `export const SPEECH: [number, number][] = ${speechJson};`,
    '',
  ];
  fs.writeFileSync(CAPTION_DATA_PATH, lines.join('\n'), 'utf8');
}

const fromJsonArgIdx = process.argv.indexOf('--from-json');
let rawCaptions;

if (fromJsonArgIdx !== -1 && process.argv[fromJsonArgIdx + 1]) {
  const jsonPath = path.resolve(process.argv[fromJsonArgIdx + 1]);
  rawCaptions = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
} else {
  const bundledFfmpeg = path.resolve(
    'node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe',
  );
  const ffmpegBin = fs.existsSync(bundledFfmpeg) ? bundledFfmpeg : 'ffmpeg';

  console.log('Converting audio to 16kHz mono WAV using:', ffmpegBin);
  execFileSync(
    ffmpegBin,
    ['-y', '-i', INPUT_AUDIO, '-ar', '16000', '-ac', '1', '-c:a', 'pcm_s16le', TEMP_WAV],
    {stdio: 'inherit'},
  );

  try {
    console.log('Transcribing with whisper.cpp at:', WHISPER_DIR);
    const whisperCppOutput = await transcribe({
      model: 'small',
      whisperPath: WHISPER_DIR,
      modelFolder: WHISPER_DIR,
      inputPath: TEMP_WAV,
      tokenLevelTimestamps: true,
      language: 'id',
    });
    rawCaptions = toCaptions({whisperCppOutput}).captions;
  } finally {
    if (fs.existsSync(TEMP_WAV)) {
      fs.unlinkSync(TEMP_WAV);
    }
  }
}

const wordCaptions = mergeSubwordTokens(rawCaptions);
writeCaptionDataTs(wordCaptions);
console.log(`Wrote ${wordCaptions.length} word-level captions to ${CAPTION_DATA_PATH}`);
