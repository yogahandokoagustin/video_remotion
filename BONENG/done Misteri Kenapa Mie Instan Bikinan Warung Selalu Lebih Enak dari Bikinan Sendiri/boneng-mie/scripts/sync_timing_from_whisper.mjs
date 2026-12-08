import {readFileSync, writeFileSync} from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const whisperData = JSON.parse(readFileSync(path.join(root, 'out/whisper_captions.json'), 'utf8'));
const timingPath = path.join(root, 'src/data/timing.json');
const timing = JSON.parse(readFileSync(timingPath, 'utf8'));

// Flatten non-punctuation tokens from Whisper
const tokens = whisperData.captions.filter((c) => !/^[,.\?!:;]+$/.test(c.text.trim()));

// Build word-level chunks from Whisper tokens (space starts a new word)
const rawWords = [];
for (const tok of tokens) {
  if (rawWords.length === 0 || tok.text.startsWith(' ')) {
    rawWords.push({text: tok.text.trim(), startMs: tok.startMs, endMs: tok.endMs, tokens: [tok]});
  } else {
    const last = rawWords[rawWords.length - 1];
    last.text += tok.text;
    last.endMs = tok.endMs;
    last.tokens.push(tok);
  }
}

// Reconcile the known Whisper word-boundary differences with the 84-word script:
// 1) "Mi" + "nya" -> "mienya"
// 2) "mikmati" -> "nikmat" ("mik"+"mat") + "di" ("i")
// 3) "Mi" + "Tadikitong" -> "minta" ("Mi"+"T"+"ad") + "dikit" ("ik"+"it") + "dong!" ("ong")
// 4) "Mi" + "Tadikit" -> "minta" ("Mi"+"T"+"ad") + "dikit" ("ik"+"it")
const aligned = [];
for (let i = 0; i < rawWords.length; i++) {
  const w = rawWords[i];
  const next = rawWords[i + 1];

  if (w.text === 'Mi' && next && next.text === 'nya') {
    aligned.push({text: 'mienya', startMs: w.startMs, endMs: next.endMs});
    i++;
  } else if (w.text === 'mikmati' && w.tokens.length === 3) {
    aligned.push({text: 'nikmat', startMs: w.tokens[0].startMs, endMs: w.tokens[1].endMs});
    aligned.push({text: 'di', startMs: w.tokens[2].startMs, endMs: w.tokens[2].endMs});
  } else if (w.text === 'Mi' && next && next.text === 'Tadikitong' && next.tokens.length === 5) {
    aligned.push({text: 'minta', startMs: w.startMs, endMs: next.tokens[1].endMs});
    aligned.push({text: 'dikit', startMs: next.tokens[2].startMs, endMs: next.tokens[3].endMs});
    aligned.push({text: 'dong!', startMs: next.tokens[4].startMs, endMs: next.tokens[4].endMs});
    i++;
  } else if (w.text === 'Mi' && next && next.text === 'Tadikit' && next.tokens.length === 4) {
    aligned.push({text: 'minta', startMs: w.startMs, endMs: next.tokens[1].endMs});
    aligned.push({text: 'dikit', startMs: next.tokens[2].startMs, endMs: next.tokens[3].endMs});
    i++;
  } else {
    aligned.push({text: w.text, startMs: w.startMs, endMs: w.endMs});
  }
}

if (aligned.length !== timing.words.length) {
  throw new Error(`Word count mismatch: aligned=${aligned.length} vs timing.words=${timing.words.length}`);
}

for (let i = 0; i < timing.words.length; i++) {
  const oldW = timing.words[i];
  const newW = aligned[i];
  const start = Number((newW.startMs / 1000).toFixed(3));
  const end = Number((Math.max(newW.endMs, newW.startMs + 40) / 1000).toFixed(3));
  console.log(
    `${String(i).padStart(2)} ${oldW.raw.padEnd(15)} | old ${oldW.start.toFixed(3)}-${oldW.end.toFixed(3)} -> new ${start.toFixed(3)}-${end.toFixed(3)} (${newW.text})`
  );
  oldW.start = start;
  oldW.end = end;
}

writeFileSync(timingPath, JSON.stringify(timing));
console.log(`Updated ${timingPath} with ${timing.words.length} Whisper-synced words.`);
