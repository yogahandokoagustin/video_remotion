import data from './captions.json';
import type {Caption} from '@remotion/captions';

export const FPS = 30;
export const CAPTIONS: Caption[] = data.captions as Caption[];
/** Durasi asli narasi.mp3 (detik), diukur dari file audio oleh scripts/align.py */
export const AUDIO_SEC: number = data.durationSec;
export const TOTAL_FRAMES = Math.ceil(AUDIO_SEC * FPS);

/**
 * 6 klip storyboard BONENG-04 adegan 1..5, batasnya mengikuti jeda NYATA di narasi.mp3
 * (bukan 10 detik kaku, karena audio hanya 57,84 detik). Batas dipotong di tengah jeda.
 */
export const CLIP_STARTS_SEC = [0, 8.46, 17.07, 26.78, 32.72];
export type ClipId = 0 | 1 | 2 | 3 | 4 | 5;
export const clipStartFrame = (i: number) => Math.round(CLIP_STARTS_SEC[i] * FPS);
export const clipEndFrame = (i: number) =>
  i === CLIP_STARTS_SEC.length - 1 ? TOTAL_FRAMES : clipStartFrame(i + 1);
export const clipFrames = (i: number) => clipEndFrame(i) - clipStartFrame(i);

const norm = (s: string) => s.trim().toLowerCase().replace(/[.,!?:]/g, '');
/** waktu mulai (detik, absolut) kata ke-n yang diucapkan di narasi, mis. wordAt('persegi', 2) */
export const wordAt = (word: string, nth = 1): number => {
  const hits = CAPTIONS.filter((c) => norm(c.text) === norm(word));
  const h = hits[nth - 1];
  if (!h) throw new Error(`Kata "${word}" ke-${nth} tidak ada di narasi`);
  return h.startMs / 1000;
};
export const wordEnd = (word: string, nth = 1): number => {
  const hits = CAPTIONS.filter((c) => norm(c.text) === norm(word));
  const h = hits[nth - 1];
  if (!h) throw new Error(`Kata "${word}" ke-${nth} tidak ada di narasi`);
  return h.endMs / 1000;
};
/** konversi detik absolut -> frame lokal klip */
export const localFrame = (clip: number, sec: number) => Math.round((sec - CLIP_STARTS_SEC[clip]) * FPS);

/** 0..1: seberapa terbuka mulut karakter di detik absolut ini (hanya saat narator sedang bicara) */
export const talkAmount = (absSec: number): number => {
  const ms = absSec * 1000;
  const c = CAPTIONS.find((k) => ms >= k.startMs && ms < k.endMs);
  return c ? 0.3 + 0.5 * Math.abs(Math.sin(absSec * 20)) : 0;
};
export const absSec = (clip: number, f: number) => (clipStartFrame(clip) + f) / FPS;
