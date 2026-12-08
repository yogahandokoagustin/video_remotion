import {execFileSync} from 'node:child_process';
import {writeFileSync, mkdirSync} from 'node:fs';
import path from 'node:path';
import {transcribe, toCaptions} from '@remotion/install-whisper-cpp';

const root = process.cwd();
const ffmpeg = path.join(root, 'node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe');
const inputMp3 = path.join(root, 'public/narasi.mp3');
const outDir = path.join(root, 'out');
mkdirSync(outDir, {recursive: true});
const wavPath = path.join(outDir, 'narasi_16k.wav');

console.log('Converting narasi.mp3 to 16kHz mono WAV...');
execFileSync(ffmpeg, ['-y', '-i', inputMp3, '-ar', '16000', '-ac', '1', '-c:a', 'pcm_s16le', wavPath], {
  stdio: 'inherit',
});

const WHISPER_DIR = 'D:\\AI-Models\\whisper.cpp';
console.log('Running whisper.cpp transcribe...');
const output = await transcribe({
  model: 'small',
  whisperPath: WHISPER_DIR,
  modelFolder: WHISPER_DIR,
  inputPath: wavPath,
  tokenLevelTimestamps: true,
  language: 'id',
});

const {captions} = toCaptions({whisperCppOutput: output});
const outJson = path.join(outDir, 'whisper_captions.json');
writeFileSync(outJson, JSON.stringify({captions, transcription: output.transcription}, null, 2));
console.log(`Wrote ${captions.length} captions to ${outJson}`);
for (const c of captions) {
  console.log(`${(c.startMs / 1000).toFixed(3)} - ${(c.endMs / 1000).toFixed(3)} | ${JSON.stringify(c.text)}`);
}
