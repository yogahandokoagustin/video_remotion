import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const raw = JSON.parse(readFileSync(path.resolve("scripts/whisper_output.json"), "utf8"));
let captions = raw.captions;

// Fix known Indonesian recognition typos from whisper.cpp small model while preserving timestamps
const replacements = new Map([
  [" penggari", " penggaris"],
  [" budi,", " Bodi,"],
  [" kecipatan", " kecepatan"],
  [" memendekan", " memendekkan"],
  [" panjang", " sepanjang"], // "garis sepanjang itu"
]);

const expanded = [];
for (let i = 0; i < captions.length; i++) {
  const c = { ...captions[i] };

  if (replacements.has(c.text)) {
    c.text = replacements.get(c.text);
  }

  // Split merged "berjajarapat," -> "berjajar" + " rapat,"
  if (c.text === " berjajarapat,") {
    const mid = Math.round((c.startMs + c.endMs) / 2);
    expanded.push({ ...c, text: " berjajar", endMs: mid, timestampMs: c.startMs + 150 });
    expanded.push({ ...c, text: " rapat,", startMs: mid, timestampMs: mid + 150 });
    continue;
  }

  // Low-confidence "sementara ternyata" -> "sang mandor"
  if (c.text === " sementara" && captions[i + 1]?.text === " ternyata") {
    c.text = " sang";
  } else if (c.text === " ternyata" && captions[i - 1]?.text === " sementara") {
    c.text = " mandor";
  }

  expanded.push(c);
}

// Anchor startMs/endMs using timestampMs (t_dtw) when whisper.cpp stretched startMs across a silence gap
for (let i = 0; i < expanded.length; i++) {
  const c = expanded[i];
  const prev = expanded[i - 1];
  const next = expanded[i + 1];

  if (typeof c.timestampMs === "number") {
    // If startMs is >180ms earlier than timestampMs (e.g. after a pause), pull startMs closer to timestampMs
    if (c.timestampMs - c.startMs > 180) {
      c.startMs = Math.max(c.startMs, c.timestampMs - 120);
    }
    // Ensure endMs is at least past timestampMs
    if (c.endMs < c.timestampMs + 80) {
      const cap = next ? Math.max(c.timestampMs + 120, next.startMs) : c.timestampMs + 300;
      c.endMs = Math.min(cap, c.timestampMs + 180);
    }
  }

  // Keep monotonic and non-overlapping with previous caption
  if (prev && c.startMs < prev.endMs) {
    c.startMs = prev.endMs;
  }
  if (c.endMs <= c.startMs) {
    c.endMs = c.startMs + 120;
  }
}

// Derive SPEECH intervals (in seconds) for Bodi's mouth animation by merging words separated by <= 0.15s
const speech = [];
for (const c of expanded) {
  const a = +(c.startMs / 1000).toFixed(2);
  const b = +(c.endMs / 1000).toFixed(2);
  if (speech.length > 0 && a - speech[speech.length - 1][1] <= 0.15) {
    speech[speech.length - 1][1] = Math.max(speech[speech.length - 1][1], b);
  } else {
    speech.push([a, b]);
  }
}

const lines = [
  "// DIHASILKAN oleh @remotion/install-whisper-cpp (D:\\AI-Models\\whisper.cpp). Jangan edit manual.",
  "import type {Caption} from '@remotion/captions';",
  "/** Caption[] tingkat kata, milidetik, teks diawali spasi (aturan skill remotion-captions) */",
  "export const CAPTIONS: Caption[] = [",
  ...expanded.map(
    (c) =>
      `  {text: ${JSON.stringify(c.text)}, startMs: ${c.startMs}, endMs: ${c.endMs}, timestampMs: ${c.timestampMs}, confidence: ${c.confidence}},`
  ),
  "];",
  "/** rentang ucapan nyata (dari timestamp whisper.cpp) untuk gerak mulut Bodi */",
  `export const SPEECH: [number, number][] = ${JSON.stringify(speech)};`,
  "",
];

writeFileSync(path.resolve("src/captionData.ts"), lines.join("\n"), "utf8");
console.log(`Wrote src/captionData.ts with ${expanded.length} captions and ${speech.length} speech intervals.`);
