// Opsional: transkripsi Whisper untuk timing kata yang akurat -> menimpa src/captions.json
// Butuh: internet, ffmpeg, dan C/C++ toolchain (build whisper.cpp). Jalankan: npm run transcribe
import path from 'node:path';
import fs from 'node:fs';
import {execSync} from 'node:child_process';
import {downloadWhisperModel, installWhisperCpp, toCaptions, transcribe} from '@remotion/install-whisper-cpp';

const to = path.join(process.cwd(), 'whisper.cpp');
await installWhisperCpp({to, version: '1.5.5'});
await downloadWhisperModel({model: 'medium', folder: to});
execSync('ffmpeg -y -i public/narasi.mp3 -ar 16000 -ac 1 tmp-narasi.wav', {stdio: 'inherit'});
const out = await transcribe({
  model: 'medium', whisperPath: to, whisperCppVersion: '1.5.5',
  inputPath: 'tmp-narasi.wav', tokenLevelTimestamps: true, language: 'id',
});
const {captions} = toCaptions({whisperCppOutput: out});

// gabungkan potongan sub-kata menjadi kata utuh, huruf kecil, tanpa koma/titik
const words = [];
for (const c of captions) {
  const clean = c.text.toLowerCase().replace(/[,.;:"“”—-]+/g, (m) => (m === '-' ? '-' : '')).replace(/\s+$/g, '');
  if (!clean.trim()) continue;
  if (words.length && !c.text.startsWith(' ')) {
    const w = words[words.length - 1];
    w.text += clean; w.endMs = c.endMs;
  } else {
    words.push({text: (words.length ? ' ' : '') + clean.trim(), startMs: c.startMs, endMs: c.endMs, timestampMs: c.timestampMs, confidence: c.confidence});
  }
}
fs.writeFileSync('src/captions.json', JSON.stringify(words, null, 1));
fs.rmSync('tmp-narasi.wav', {force: true});
console.log(`OK: ${words.length} kata ditulis ke src/captions.json`);
