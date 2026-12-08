import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {toCaptions, transcribe} from '@remotion/install-whisper-cpp';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PROJECT_DIR = path.resolve(__dirname, '..');
const WHISPER_DIR = process.env.WHISPER_PATH ?? 'D:\\AI-Models\\whisper.cpp';
const MODEL = 'small';

const INPUT_AUDIO = path.join(PROJECT_DIR, 'public', 'narasi_4.mp3');
const TEMP_WAV = path.join(PROJECT_DIR, 'tmp-narasi-16k.wav');
const OUTPUT_JSON = path.join(PROJECT_DIR, 'src', 'captions.json');

const resolveFfmpeg = () => {
  const bundled = path.join(
    PROJECT_DIR,
    'node_modules',
    '@remotion',
    'compositor-win32-x64-msvc',
    'ffmpeg.exe',
  );
  return fs.existsSync(bundled) ? bundled : 'ffmpeg';
};

/** Gabungkan token sub-kata whisper.cpp menjadi token per kata utuh. */
export const mergeToWords = (captions) => {
  const words = [];
  for (const cap of captions) {
    if (cap.text.trim() === '') {
      continue;
    }
    const startsWithSpace = /^\s/.test(cap.text);
    if (words.length === 0 || startsWithSpace) {
      words.push({...cap});
    } else {
      const prev = words[words.length - 1];
      prev.text += cap.text;
      prev.endMs = cap.endMs;
    }
  }
  return words;
};

/** Normalisasi istilah/ejaan Indonesia hasil ASR whisper.cpp tanpa mengubah timestamp. */
export const normalizeIndonesianCaptions = (captions) => {
  const tokenReplacements = new Map([
    ['Wahanah', 'wahana'],
    ['antarik', 'antariksa'],
    ['sanasa', 'NASA'],
    ['km', 'kilometer'],
    ['atmosfir.', 'atmosfer.'],
    ['kirimkan,', 'kirimkan.'],
    ['bayangkan', 'Bayangkan'],
    ['cm,', 'sentimeter,'],
    ['9', 'sembilan'],
  ]);

  return captions.map((cap) => {
    const leading = cap.text.match(/^\s*/)?.[0] ?? '';
    const trimmed = cap.text.trim();
    const fixed = tokenReplacements.get(trimmed) ?? trimmed;
    return {
      ...cap,
      text: `${leading}${fixed}`,
    };
  });
};

async function main() {
  if (!fs.existsSync(INPUT_AUDIO)) {
    throw new Error(`Audio file not found: ${INPUT_AUDIO}`);
  }
  if (!fs.existsSync(WHISPER_DIR)) {
    throw new Error(`whisper.cpp directory not found: ${WHISPER_DIR}`);
  }

  const ffmpeg = resolveFfmpeg();
  console.log(`Converting ${INPUT_AUDIO} to 16kHz mono WAV...`);
  execFileSync(
    ffmpeg,
    ['-y', '-i', INPUT_AUDIO, '-ar', '16000', '-ac', '1', '-c:a', 'pcm_s16le', TEMP_WAV],
    {stdio: 'inherit'},
  );

  try {
    console.log(`Transcribing with whisper.cpp (${WHISPER_DIR}, model: ${MODEL}, lang: id)...`);
    const whisperCppOutput = await transcribe({
      inputPath: TEMP_WAV,
      whisperPath: WHISPER_DIR,
      modelFolder: WHISPER_DIR,
      model: MODEL,
      tokenLevelTimestamps: true,
      language: 'id',
    });

    const {captions} = toCaptions({whisperCppOutput});
    const words = normalizeIndonesianCaptions(mergeToWords(captions));
    fs.writeFileSync(OUTPUT_JSON, JSON.stringify(words, null, 2) + '\n', 'utf8');
    console.log(`Saved ${words.length} word captions to ${OUTPUT_JSON}`);
  } finally {
    if (fs.existsSync(TEMP_WAV)) {
      fs.unlinkSync(TEMP_WAV);
    }
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
