import {createRequire} from 'module'; import fs from 'fs'; import {execFileSync} from 'child_process';
const require = createRequire('/opt/npm-tools/node_modules/');
const esbuild = require('esbuild');
// ambil daftar SFX langsung dari src/data.ts (sumber yang sama dengan Remotion)
const r = esbuild.buildSync({entryPoints: ['src/data.ts'], bundle: true, write: false, format: 'cjs', platform: 'node', loader: {'.json': 'json'}, alias: {'@remotion/captions': './local/shim-captions.ts'}});
const m = {exports: {}}; new Function('module', 'exports', r.outputFiles[0].text)(m, m.exports);
const sfx = m.exports.sfx; const total = m.exports.AUDIO_SECONDS;
const args = ['-y', '-framerate', '30', '-i', '/home/claude/frames15/f%05d.jpg', '-i', 'public/narasi.mp3'];
sfx.forEach((s) => args.push('-i', `public/sfx/${s.file}.wav`));
let fc = `[1:a]aresample=48000,volume=1.0[n];`;
sfx.forEach((s, i) => {
  const rate = s.rate ?? 1; const ms = Math.round(s.t * 1000);
  fc += `[${i + 2}:a]asetrate=${Math.round(44100 * rate)},aresample=48000,volume=${s.vol},adelay=${ms}|${ms}[s${i}];`;
});
fc += `[n]${sfx.map((_, i) => `[s${i}]`).join('')}amix=inputs=${sfx.length + 1}:normalize=0:duration=longest,alimiter=limit=0.95,apad=whole_dur=${total + 0.016},atrim=0:${total + 0.016},asetpts=N/SR/TB[a]`;
args.push('-filter_complex', fc, '-map', '0:v', '-map', '[a]', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '18', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-r', '30', '-movflags', '+faststart', 'out/boneng-pura-pura-tidur.mp4');
fs.mkdirSync('out', {recursive: true});
execFileSync('ffmpeg', args, {stdio: 'inherit'});
