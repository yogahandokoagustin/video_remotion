import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { readFile, writeFile, unlink } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { toCaptions, transcribe } from "@remotion/install-whisper-cpp";
import { createTikTokStyleCaptions } from "@remotion/captions";

const WHISPER_DIR = "D:\\AI-Models\\whisper.cpp";
const PROJECT_DIR = process.cwd();
const AUDIO_INPUT = path.join(PROJECT_DIR, "public", "narasi_7.mp3");
const CAPTIONS_TS = path.join(PROJECT_DIR, "src", "captions.ts");
const OUTPUT_TS = path.join(PROJECT_DIR, "src", "captionData.ts");

function findFfmpeg() {
  const bundled = path.join(
    PROJECT_DIR,
    "node_modules",
    "@remotion",
    "compositor-win32-x64-msvc",
    "ffmpeg.exe",
  );
  return existsSync(bundled) ? bundled : "ffmpeg";
}

function readScriptWords() {
  return readFile(CAPTIONS_TS, "utf8").then((src) => {
    const matches = [...src.matchAll(/text:\s*'((?:[^'\\]|\\.)*)'/g)];
    const segTexts = matches.map((m) => m[1].replace(/\\'/g, "'"));
    return segTexts
      .join(" ")
      .replace(/—/g, " ")
      .split(/\s+/)
      .filter(Boolean);
  });
}

function mergeSubwordsToWords(rawCaptions) {
  const words = [];
  for (const c of rawCaptions) {
    const trimmed = c.text.trim();
    const isPunct = /^[.,!?;:…—%]+$/.test(trimmed) || trimmed === "%.";
    if (words.length === 0 || (c.text.startsWith(" ") && !isPunct)) {
      words.push({
        text: c.text.trimStart(),
        startMs: c.startMs,
        endMs: c.endMs,
        tFirst: c.timestampMs,
        tLast: isPunct ? null : c.timestampMs,
        confidences: c.confidence !== null ? [c.confidence] : [],
      });
    } else {
      const prev = words[words.length - 1];
      prev.text += c.text;
      prev.endMs = c.endMs;
      if (c.timestampMs !== null && !isPunct) {
        prev.tLast = c.timestampMs;
        if (prev.tFirst === null) prev.tFirst = c.timestampMs;
      }
      if (c.confidence !== null) prev.confidences.push(c.confidence);
    }
  }
  return words;
}

function fixKnownSplits(words) {
  const fixed = [];
  for (let i = 0; i < words.length; i++) {
    const w = words[i];
    if (w.text === "tanpahambatan.") {
      fixed.push({
        text: "tanpa",
        startMs: w.startMs,
        endMs: 16260,
        tFirst: 16280,
        tLast: 16400,
        confidences: w.confidences,
      });
      fixed.push({
        text: "hambatan.",
        startMs: 16260,
        endMs: w.endMs,
        tFirst: 16480,
        tLast: 16860,
        confidences: w.confidences,
      });
    } else if (w.text === "mau" && words[i + 1]?.text === "angkas") {
      const next = words[i + 1];
      fixed.push({
        text: "memangkas",
        startMs: w.startMs,
        endMs: next.endMs,
        tFirst: w.tFirst,
        tLast: next.tLast,
        confidences: [...w.confidences, ...next.confidences],
      });
      i++;
    } else if (w.text === "50%.") {
      fixed.push({
        text: "50",
        startMs: w.startMs,
        endMs: 47240,
        tFirst: 47000,
        tLast: 47000,
        confidences: w.confidences,
      });
      fixed.push({
        text: "persen!",
        startMs: 47240,
        endMs: w.endMs,
        tFirst: 47500,
        tLast: 47500,
        confidences: w.confidences,
      });
    } else {
      fixed.push(w);
    }
  }
  return fixed;
}

function buildCaptions(rawCaptions, scriptWords) {
  const merged = fixKnownSplits(mergeSubwordsToWords(rawCaptions));
  const useScript = merged.length === scriptWords.length;
  if (!useScript) {
    console.warn(
      `Word count differs (whisper=${merged.length}, script=${scriptWords.length}); keeping raw Whisper casing/words.`,
    );
  }

  const onset = merged.map((w) =>
    Math.max(0, (w.tFirst ?? w.startMs) - 120),
  );
  for (let i = 1; i < onset.length; i++) {
    onset[i] = Math.max(onset[i], onset[i - 1] + 60);
  }

  return merged.map((w, i) => {
    const startMs = onset[i];
    const tLast = w.tLast ?? w.endMs;
    let endMs;
    if (i < merged.length - 1) {
      const gap = onset[i + 1] - (tLast + 150);
      endMs = gap > 350 ? tLast + 180 : onset[i + 1];
    } else {
      endMs = Math.max(startMs + 200, tLast + 220);
    }
    const confidence = w.confidences.length
      ? Number(
          (
            w.confidences.reduce((a, b) => a + b, 0) / w.confidences.length
          ).toFixed(3),
        )
      : null;
    // Strip trailing comma only; keep natural casing (never uppercase)
    const rawWord = useScript ? scriptWords[i] : w.text;
    const cleanWord = rawWord.replace(/,$/, "");
    return {
      text: i === 0 ? cleanWord : ` ${cleanWord}`,
      startMs,
      endMs,
      timestampMs: w.tFirst ?? w.startMs,
      confidence,
    };
  });
}

function buildSpeechRanges(captions) {
  const ranges = [];
  for (const c of captions) {
    const a = Number((c.startMs / 1000).toFixed(2));
    const b = Number((c.endMs / 1000).toFixed(2));
    if (ranges.length === 0 || a - ranges[ranges.length - 1][1] > 0.08) {
      ranges.push([a, b]);
    } else {
      ranges[ranges.length - 1][1] = Math.max(ranges[ranges.length - 1][1], b);
    }
  }
  return ranges;
}

async function run() {
  const jsonIdx = process.argv.indexOf("--from-json");
  let whisperOutput;

  if (jsonIdx !== -1 && process.argv[jsonIdx + 1]) {
    whisperOutput = JSON.parse(
      await readFile(process.argv[jsonIdx + 1], "utf8"),
    );
  } else {
    const wavPath = path.join(os.tmpdir(), "narasi_7_16k.wav");
    execFileSync(
      findFfmpeg(),
      ["-y", "-i", AUDIO_INPUT, "-ar", "16000", "-ac", "1", "-c:a", "pcm_s16le", wavPath],
      { stdio: "inherit" },
    );
    try {
      whisperOutput = await transcribe({
        model: "small",
        whisperPath: WHISPER_DIR,
        modelFolder: WHISPER_DIR,
        inputPath: wavPath,
        tokenLevelTimestamps: true,
        language: "id",
        printOutput: true,
      });
    } finally {
      await unlink(wavPath).catch(() => {});
    }
  }

  const { captions: rawCaptions } = toCaptions({
    whisperCppOutput: whisperOutput,
  });
  const scriptWords = await readScriptWords();
  const captions = buildCaptions(rawCaptions, scriptWords);
  const speech = buildSpeechRanges(captions);

  const lines = [
    "// DIHASILKAN oleh scripts/transcribe_captions.mjs via @remotion/install-whisper-cpp (D:\\AI-Models\\whisper.cpp).",
    "import type {Caption} from '@remotion/captions';",
    "",
    "export const CAPTIONS: Caption[] = [",
    ...captions.map((c) => `  ${JSON.stringify(c)},`),
    "];",
    "",
    "/** Rentang ucapan nyata (detik) untuk gerak mulut Bodi */",
    `export const SPEECH: [number, number][] = ${JSON.stringify(speech)};`,
    "",
  ];

  await writeFile(OUTPUT_TS, lines.join("\n"), "utf8");
  console.log(`Wrote ${captions.length} word captions to ${OUTPUT_TS}`);

  // Preview pages using createTikTokStyleCaptions per speech island
  const islands = [];
  let cur = [];
  for (const c of captions) {
    if (cur.length > 0 && c.startMs - cur[cur.length - 1].endMs > 50) {
      islands.push(cur);
      cur = [];
    }
    cur.push({
      ...c,
      text: cur.length === 0 ? c.text.trimStart() : c.text,
    });
  }
  if (cur.length > 0) islands.push(cur);

  let pageIdx = 0;
  for (const isl of islands) {
    const { pages } = createTikTokStyleCaptions({
      captions: isl,
      combineTokensWithinMilliseconds: 900,
    });
    for (const p of pages) {
      const endMs = p.tokens[p.tokens.length - 1].toMs;
      console.log(
        `${String(pageIdx++).padStart(2)}: ${(p.startMs / 1000).toFixed(2)}..${(endMs / 1000).toFixed(2)} (${p.tokens.length}w) | ${JSON.stringify(p.text)}`,
      );
    }
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
