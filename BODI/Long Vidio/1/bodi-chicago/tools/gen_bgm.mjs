/**
 * Procedural storytelling background music generator for "Chicago Mengangkat Kota".
 * Outputs a warm, voice-friendly 44.1kHz stereo 16-bit WAV at public/bgm.wav
 * aligned to the 16-clip narrative arc (136.8s total).
 */
import fs from 'node:fs';
import path from 'node:path';

const SR = 44100;
const DURATION = 136.8; // TOTAL_FRAMES (4104) / 30fps
const N = Math.ceil(SR * DURATION);
const L = new Float64Array(N);
const R = new Float64Array(N);

const midiToHz = (m) => 440 * Math.pow(2, (m - 69) / 12);

// Deterministic PRNG for subtle organic variation and brush percussion
let seed = 1858;
const rand = () => {
  seed = (seed * 1664525 + 1013904223) >>> 0;
  return seed / 4294967296;
};

function addStereoSample(i, v, pan = 0) {
  if (i < 0 || i >= N) return;
  const gL = Math.cos(((pan + 1) * Math.PI) / 4);
  const gR = Math.sin(((pan + 1) * Math.PI) / 4);
  L[i] += v * gL;
  R[i] += v * gR;
}

/** Warm felt-piano / mellow Rhodes note (low harmonics to stay clear of vocal presence). */
function feltNote(t0, midi, dur, amp = 0.2, pan = 0) {
  const f = midiToHz(midi);
  const s0 = Math.floor(t0 * SR);
  const len = Math.floor(dur * SR);
  const att = Math.max(1, Math.floor(0.014 * SR));
  let lp = 0;
  const alpha = 0.22; // gentle warmth filter
  for (let k = 0; k < len; k++) {
    const idx = s0 + k;
    if (idx >= N) break;
    const t = k / SR;
    const env =
      (k < att ? k / att : 1) *
      Math.exp((-3.2 * t) / Math.max(0.4, dur)) *
      Math.min(1, (len - k) / (0.04 * SR));
    const raw =
      Math.sin(2 * Math.PI * f * t) +
      0.24 * Math.sin(2 * Math.PI * f * 2 * t) * Math.exp(-4.5 * t) +
      0.06 * Math.sin(2 * Math.PI * f * 3 * t) * Math.exp(-8 * t);
    lp += alpha * (raw - lp);
    addStereoSample(idx, lp * env * amp, pan);
  }
}

/** Soft woody marimba / plucked storytelling pulse. */
function marimbaNote(t0, midi, amp = 0.14, pan = 0) {
  const f = midiToHz(midi);
  const dur = 0.55;
  const s0 = Math.floor(t0 * SR);
  const len = Math.floor(dur * SR);
  const att = Math.max(1, Math.floor(0.004 * SR));
  for (let k = 0; k < len; k++) {
    const idx = s0 + k;
    if (idx >= N) break;
    const t = k / SR;
    const env = (k < att ? k / att : 1) * Math.exp(-8.5 * t);
    const wood = 0.26 * Math.sin(2 * Math.PI * f * 4 * t) * Math.exp(-36 * t);
    const body = Math.sin(2 * Math.PI * f * t) + wood;
    addStereoSample(idx, body * env * amp, pan);
  }
}

/** Deep upright-style warm bass (stays cleanly under 150Hz). */
function bassNote(t0, midi, dur, amp = 0.26) {
  const f = midiToHz(midi);
  const s0 = Math.floor(t0 * SR);
  const len = Math.floor(dur * SR);
  const att = Math.max(1, Math.floor(0.025 * SR));
  for (let k = 0; k < len; k++) {
    const idx = s0 + k;
    if (idx >= N) break;
    const t = k / SR;
    const env =
      (k < att ? k / att : 1) *
      Math.exp((-2.1 * t) / Math.max(0.5, dur)) *
      Math.min(1, (len - k) / (0.05 * SR));
    const sig =
      Math.sin(2 * Math.PI * f * t) +
      0.18 * Math.sin(2 * Math.PI * f * 2 * t) * Math.exp(-3 * t);
    addStereoSample(idx, sig * env * amp, 0);
  }
}

/** Wide, low-passed warm string/pad swell (leaves stereo center open for narration). */
function padChord(t0, midis, dur, amp = 0.08) {
  const s0 = Math.floor(t0 * SR);
  const len = Math.floor(dur * SR);
  const att = Math.floor(Math.min(0.9, dur * 0.35) * SR);
  const rel = Math.floor(Math.min(1.0, dur * 0.35) * SR);
  for (let mIdx = 0; mIdx < midis.length; mIdx++) {
    const f = midiToHz(midis[mIdx]);
    const pan = mIdx % 2 === 0 ? -0.45 : 0.45;
    const detune = mIdx % 2 === 0 ? 0.9985 : 1.0015;
    for (let k = 0; k < len; k++) {
      const idx = s0 + k;
      if (idx >= N) break;
      const t = k / SR;
      let env = 1;
      if (k < att) env = Math.sin((k / att) * (Math.PI / 2));
      else if (k > len - rel) env = Math.sin(((len - k) / rel) * (Math.PI / 2));
      const v =
        (Math.sin(2 * Math.PI * f * t) +
          0.3 * Math.sin(2 * Math.PI * f * detune * t)) *
        0.5;
      addStereoSample(idx, (v * env * amp) / Math.sqrt(midis.length), pan);
    }
  }
}

/** Soft clockwork brush tick for mechanical/engineering momentum. */
function brushTick(t0, amp = 0.035, pan = 0.15) {
  const s0 = Math.floor(t0 * SR);
  const len = Math.floor(0.025 * SR);
  let lp = 0;
  let hp = 0;
  let prev = 0;
  for (let k = 0; k < len; k++) {
    const idx = s0 + k;
    if (idx >= N) break;
    const n = rand() * 2 - 1;
    hp = 0.72 * (hp + n - prev);
    prev = n;
    lp += 0.25 * (hp - lp);
    const env = Math.exp(-k / (0.006 * SR));
    addStereoSample(idx, lp * env * amp, pan);
  }
}

// Narrative chord progression table aligned to clip timestamps (96 BPM -> 1 bar = 2.5s)
const BAR = 2.5;
const BEAT = BAR / 4; // 0.625s

function getSection(t) {
  if (t < 16.9) return 'hook';        // C01: 1858 mystery
  if (t < 38.7) return 'crisis';      // C02-C04: swamp, mud, cholera
  if (t < 56.8) return 'tension';     // C05-C06: raise streets, ground floor buried
  if (t < 66.7) return 'pivot';       // C07: owners refuse -> impossible idea
  if (t < 88.7) return 'engineering'; // C08-C10: 6,000 jacks, whistle, steady coffee
  if (t < 99.4) return 'climax';      // C11: Tremont Hotel 6-story lift
  if (t < 119.7) return 'wonder';     // C12-C14: steep stairs, rolling houses, today
  if (t < 126.8) return 'question';   // C15: closing question
  return 'outro';                     // C16: 10s end screen
}

const PROGRESSIONS = {
  hook: [
    {bass: 45, chord: [57, 60, 64, 67], arp: [69, 72, 76, 72]}, // Am7
    {bass: 41, chord: [53, 57, 60, 64], arp: [65, 69, 72, 69]}, // Fmaj7
    {bass: 38, chord: [50, 53, 57, 60], arp: [62, 65, 69, 65]}, // Dm7
    {bass: 40, chord: [52, 57, 59, 64], arp: [64, 69, 71, 69]}, // E7sus4
  ],
  crisis: [
    {bass: 38, chord: [50, 53, 57, 60], arp: [62, 65, 69, 65]}, // Dm7
    {bass: 46, chord: [58, 62, 65, 69], arp: [70, 74, 77, 74]}, // Bbmaj7
    {bass: 43, chord: [55, 58, 62, 65], arp: [67, 70, 74, 70]}, // Gm7
    {bass: 45, chord: [57, 61, 64, 67], arp: [69, 73, 76, 73]}, // A7
  ],
  tension: [
    {bass: 45, chord: [57, 60, 64, 67], arp: [69, 72, 76, 72]}, // Am7
    {bass: 43, chord: [55, 59, 62, 67], arp: [67, 71, 74, 71]}, // G6
    {bass: 41, chord: [53, 57, 60, 64], arp: [65, 69, 72, 69]}, // Fmaj7
    {bass: 40, chord: [52, 56, 59, 64], arp: [64, 68, 71, 68]}, // E7
  ],
  pivot: [
    {bass: 41, chord: [53, 57, 60, 64], arp: [65, 69, 72, 76]}, // Fmaj7
    {bass: 43, chord: [55, 59, 62, 64], arp: [67, 71, 74, 76]}, // G6
    {bass: 40, chord: [52, 55, 59, 62], arp: [64, 67, 71, 74]}, // Em7
    {bass: 45, chord: [57, 60, 64, 67], arp: [69, 72, 76, 79]}, // Am7
  ],
  engineering: [
    {bass: 48, chord: [60, 64, 67, 74], arp: [72, 76, 79, 76]}, // Cadd9
    {bass: 47, chord: [59, 62, 67, 74], arp: [71, 74, 79, 74]}, // G/B
    {bass: 45, chord: [57, 60, 64, 67], arp: [69, 72, 76, 72]}, // Am7
    {bass: 41, chord: [53, 57, 60, 64], arp: [65, 69, 72, 76]}, // Fmaj7
  ],
  climax: [
    {bass: 41, chord: [53, 57, 60, 64], arp: [65, 72, 76, 79]}, // Fmaj7
    {bass: 43, chord: [55, 59, 62, 67], arp: [67, 74, 79, 83]}, // G
    {bass: 48, chord: [60, 64, 67, 72], arp: [72, 76, 79, 84]}, // C
    {bass: 45, chord: [57, 60, 64, 72], arp: [69, 72, 76, 81]}, // Am
  ],
  wonder: [
    {bass: 41, chord: [53, 57, 60, 64], arp: [65, 69, 72, 69]}, // Fmaj7
    {bass: 40, chord: [52, 55, 60, 64], arp: [64, 67, 72, 67]}, // C/E
    {bass: 38, chord: [50, 53, 57, 60], arp: [62, 65, 69, 72]}, // Dm7
    {bass: 43, chord: [55, 59, 62, 64], arp: [67, 71, 74, 71]}, // G6
  ],
  question: [
    {bass: 41, chord: [53, 57, 60, 64], arp: [65, 69, 72, 76]}, // Fmaj7
    {bass: 43, chord: [55, 59, 62, 64], arp: [67, 71, 74, 76]}, // G6
    {bass: 48, chord: [60, 64, 67, 71], arp: [72, 76, 79, 83]}, // Cmaj7
    {bass: 48, chord: [60, 64, 67, 74], arp: [72, 76, 79, 83]}, // Cadd9
  ],
  outro: [
    {bass: 48, chord: [60, 64, 67, 71], arp: [72, 76, 79, 83]}, // Cmaj7
  ],
};

const totalBars = Math.ceil(DURATION / BAR);
for (let b = 0; b < totalBars; b++) {
  const tBar = b * BAR;
  const sec = getSection(tBar);
  const prog = PROGRESSIONS[sec];
  const step = prog[b % prog.length];

  if (sec === 'outro') {
    if (b === Math.floor(127.5 / BAR) || tBar < 131.5) {
      padChord(tBar, step.chord, Math.min(4.5, DURATION - tBar), 0.08);
      feltNote(tBar, step.chord[0], 3.0, 0.14, -0.2);
      feltNote(tBar + BEAT, step.chord[2], 2.5, 0.12, 0.2);
      feltNote(tBar + 2 * BEAT, step.chord[3], 2.5, 0.11, -0.1);
      bassNote(tBar, step.bass, 3.2, 0.2);
    }
    continue;
  }

  // Warm bass foundation
  bassNote(tBar, step.bass, BAR * 0.85, sec === 'climax' ? 0.3 : 0.24);
  if (sec === 'engineering' || sec === 'climax' || sec === 'wonder') {
    bassNote(tBar + 2.5 * BEAT, step.bass + 12, BEAT * 1.2, 0.15);
  }

  // Soft low-passed pad on most sections
  const padAmp =
    sec === 'crisis' ? 0.11 : sec === 'climax' ? 0.12 : sec === 'question' ? 0.09 : 0.075;
  padChord(tBar, step.chord, BAR * 1.05, padAmp);

  // Felt piano chord voicings
  feltNote(tBar, step.chord[0], BEAT * 2.2, 0.14, -0.22);
  feltNote(tBar + 0.02, step.chord[1], BEAT * 2.0, 0.12, 0.18);
  feltNote(tBar + 2 * BEAT, step.chord[2], BEAT * 1.8, 0.11, -0.15);
  if (sec === 'climax' || sec === 'pivot') {
    feltNote(tBar + 3 * BEAT, step.chord[3] + 12, BEAT * 1.5, 0.11, 0.25);
  }

  // Storytelling marimba / pizzicato arpeggio
  const marAmp =
    sec === 'crisis' ? 0.07 : sec === 'question' ? 0.08 : sec === 'climax' ? 0.13 : 0.11;
  for (let i = 0; i < 8; i++) {
    // Leave subtle breathing space on beat 4 for natural phrasing
    if (sec === 'crisis' && i % 2 === 1) continue;
    if (sec === 'question' && i > 5) continue;
    const tNote = tBar + i * (BEAT / 2);
    const note = step.arp[i % step.arp.length];
    const pan = i % 2 === 0 ? -0.32 : 0.32;
    marimbaNote(tNote, note, marAmp * (i % 2 === 0 ? 1 : 0.72), pan);
  }

  // Clockwork brush pulse during hook, tension & engineering sections
  if (sec === 'hook' || sec === 'tension' || sec === 'engineering' || sec === 'climax') {
    for (let i = 0; i < 8; i++) {
      brushTick(tBar + i * (BEAT / 2), i % 2 === 0 ? 0.036 : 0.018, i % 2 === 0 ? 0.2 : -0.2);
    }
  }
}

// Gentle master low-pass (< ~3.2 kHz), soft saturation, fade-in/out & peak normalization
let lpL = 0;
let lpR = 0;
const masterAlpha = 0.38;
let peak = 0;

for (let i = 0; i < N; i++) {
  const t = i / SR;
  lpL += masterAlpha * (L[i] - lpL);
  lpR += masterAlpha * (R[i] - lpR);

  let env = 1;
  if (t < 0.45) env = t / 0.45;
  if (t > DURATION - 3.5) env = Math.max(0, (DURATION - t) / 3.5);

  L[i] = Math.tanh(lpL * 0.9) * env;
  R[i] = Math.tanh(lpR * 0.9) * env;
  const m = Math.max(Math.abs(L[i]), Math.abs(R[i]));
  if (m > peak) peak = m;
}

const norm = peak > 0 ? 0.85 / peak : 1;
const dataBytes = N * 4; // stereo 16-bit
const buf = Buffer.alloc(44 + dataBytes);
buf.write('RIFF', 0);
buf.writeUInt32LE(36 + dataBytes, 4);
buf.write('WAVE', 8);
buf.write('fmt ', 12);
buf.writeUInt32LE(16, 16); // PCM
buf.writeUInt16LE(1, 20);  // PCM format
buf.writeUInt16LE(2, 22);  // stereo
buf.writeUInt32LE(SR, 24);
buf.writeUInt32LE(SR * 4, 28);
buf.writeUInt16LE(4, 32);
buf.writeUInt16LE(16, 34);
buf.write('data', 36);
buf.writeUInt32LE(dataBytes, 40);

for (let i = 0; i < N; i++) {
  const sL = Math.max(-1, Math.min(1, L[i] * norm));
  const sR = Math.max(-1, Math.min(1, R[i] * norm));
  buf.writeInt16LE(Math.round(sL * 32767), 44 + i * 4);
  buf.writeInt16LE(Math.round(sR * 32767), 44 + i * 4 + 2);
}

const outPath = path.join(process.cwd(), 'public', 'bgm.wav');
fs.writeFileSync(outPath, buf);
console.log(`Generated ${outPath}: ${(buf.length / (1024 * 1024)).toFixed(2)} MB, ${DURATION}s stereo 44.1kHz`);
