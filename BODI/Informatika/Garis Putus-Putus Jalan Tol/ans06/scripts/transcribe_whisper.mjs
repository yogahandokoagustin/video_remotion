import { execFileSync } from "node:child_process";
import { writeFileSync, unlinkSync, existsSync } from "node:fs";
import path from "node:path";
import { transcribe, toCaptions } from "@remotion/install-whisper-cpp";

const WHISPER_DIR = "D:\\AI-Models\\whisper.cpp";
const FFMPEG = path.resolve("node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe");
const INPUT_MP3 = path.resolve("public/narasi_9.mp3");
const TEMP_WAV = path.resolve("scripts/narasi_9_16k.wav");

console.log("Converting MP3 to 16kHz mono WAV...");
execFileSync(FFMPEG, [
  "-y",
  "-i", INPUT_MP3,
  "-ar", "16000",
  "-ac", "1",
  "-c:a", "pcm_s16le",
  TEMP_WAV,
], { stdio: "inherit" });

try {
  console.log("Transcribing with whisper.cpp at", WHISPER_DIR);
  const output = await transcribe({
    model: "small",
    whisperPath: WHISPER_DIR,
    modelFolder: WHISPER_DIR,
    inputPath: TEMP_WAV,
    tokenLevelTimestamps: true,
    splitOnWord: true,
    language: "id",
  });

  const { captions } = toCaptions({ whisperCppOutput: output });
  writeFileSync(
    path.resolve("scripts/whisper_output.json"),
    JSON.stringify({ captions, transcription: output.transcription }, null, 2),
    "utf8"
  );
  console.log(`Done! Generated ${captions.length} captions.`);
} finally {
  if (existsSync(TEMP_WAV)) {
    unlinkSync(TEMP_WAV);
  }
}
