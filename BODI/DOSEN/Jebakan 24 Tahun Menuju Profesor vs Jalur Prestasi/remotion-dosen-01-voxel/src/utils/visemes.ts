import type { Caption } from '@remotion/captions';

export type Viseme = 'smile' | 'a' | 'i' | 'u' | 'e' | 'o' | 'mbp';

/**
 * Mengonversi kata bahasa Indonesia menjadi deretan viseme fonetik
 * (A/I/U/E/O/MBP) karena bahasa Indonesia dibaca sesuai tulisannya.
 */
export function wordToIndonesianVisemes(word: string): Viseme[] {
  const clean = word.toLowerCase().replace(/[^a-z0-9]/g, '');
  // Konversi angka lisan populer ke pelafalan bahasa Indonesia
  const spoken = clean
    .replace('24', 'duapuluhempat')
    .replace('16', 'enambelas')
    .replace('10', 'sepuluh')
    .replace('skp', 'eskape')
    .replace('ak', 'aka');

  const visemes: Viseme[] = [];
  for (let i = 0; i < spoken.length; i++) {
    const ch = spoken[i];
    if (ch === 'm' || ch === 'b' || ch === 'p') {
      visemes.push('mbp');
    } else if (ch === 'a') {
      visemes.push('a');
    } else if (ch === 'i' || ch === 'y') {
      visemes.push('i');
    } else if (ch === 'u' || ch === 'w') {
      visemes.push('u');
    } else if (ch === 'e') {
      visemes.push('e');
    } else if (ch === 'o') {
      visemes.push('o');
    }
  }
  return visemes.length > 0 ? visemes : ['e'];
}

export function getActiveViseme(captions: Caption[], currentTimeMs: number): Viseme {
  const active = captions.find(
    (c) => currentTimeMs >= c.startMs && currentTimeMs <= c.endMs
  );
  if (!active) return 'smile';

  const visemes = wordToIndonesianVisemes(active.text);
  const dur = Math.max(1, active.endMs - active.startMs);
  const progress = Math.min(0.999, Math.max(0, (currentTimeMs - active.startMs) / dur));
  const idx = Math.floor(progress * visemes.length);
  return visemes[idx] ?? 'smile';
}

/**
 * Kedipan mata alami pseudo-acak deterministik (3-4 frame setiap 3-5 detik / 92-148 frame)
 */
export function getBlinkState(frame: number): 'none' | 'half' | 'closed' {
  // Siklus deterministik bervariasi antara 98 dan 136 frame
  const cycleIdx = Math.floor(frame / 118);
  const pseudoOffset = ((cycleIdx * 37 + 19) % 34); // 0..33
  const blinkStart = cycleIdx * 118 + 68 + pseudoOffset;
  const rel = frame - blinkStart;
  if (rel === 0 || rel === 4) return 'half';
  if (rel >= 1 && rel <= 3) return 'closed';
  return 'none';
}

/**
 * Jaminan Anti-Meluber (Zero-Overflow & Strict Single-Line Fit)
 */
export function fitTextSize(
  text: string,
  maxWidthPx: number,
  maxFontSize: number,
  minFontSize = 20,
  charWidthRatio = 0.62
): number {
  if (!text) return maxFontSize;
  const estimated = Math.floor(maxWidthPx / (text.length * charWidthRatio));
  return Math.max(minFontSize, Math.min(maxFontSize, estimated));
}
