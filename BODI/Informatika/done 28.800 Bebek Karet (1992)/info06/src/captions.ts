import {createTikTokStyleCaptions, type Caption, type TikTokPage} from '@remotion/captions';
import {SPEECH, WHISPER_CAPTIONS} from './captionData';

/** Segmen ucapan narasi (detik pada narasi_6.mp3) + teksnya. */
export type Seg = {a: number; b: number; text: string};
export const SEGS: Seg[] = [
  {a: 0, b: 0, text: 'Pada 10 Januari 1992, 28.800 bebek karet mainan jatuh ke tengah Samudra Pasifik—dan ilmuwan justru memakainya untuk memecahkan misteri laut.'},
  {a: 0, b: 0, text: 'Sebuah kapal kargo dari Hong Kong dihantam badai hebat, merobek peti kemas hingga ribuan bebek kuning tumpah bebas ke lautan.'},
  {a: 0, b: 0, text: 'Saat Bodi memungut salah satu bebek di peta laut, pengawas pelabuhan menertawakannya karena menganggap mainan itu hanya sampah plastik biasa.'},
  {a: 0, b: 0, text: 'Namun masalahnya... selama puluhan tahun, ilmuwan laut kesulitan melacak arus samudra karena pelampung riset jumlahnya sangat sedikit.'},
  {a: 0, b: 0, text: 'Bayangkan melempar satu daun—mudah hilang. Tapi jika kamu menebar 28.800 konfeti kuning sekaligus, setiap belokan arus air langsung terlihat jelas di peta.'},
  {a: 0, b: 0, text: 'Bebek-bebek itu tercatat terdampar di Alaska, menembus es Arktik, hingga ke pesisir Eropa dan merevolusi peta arus laut dunia.'},
];

/** Bodi bicara hanya saat suara benar-benar terdengar (rentang dari amplop energi narasi). */
export const speaking = (t: number) => SPEECH.some(([a, b]) => t >= a && t <= b);

export const CAPTIONS: Caption[] = WHISPER_CAPTIONS;

export type CaptionPage = TikTokPage & {endMs: number};

const COMBINE_TOKENS_WITHIN_MS = 900;

/** Bagi per kalimat agar halaman caption tidak melintasi batas kalimat/scene. */
function buildCaptionPages(captions: Caption[]): CaptionPage[] {
  const sentences: Caption[][] = [];
  let current: Caption[] = [];
  for (const cap of captions) {
    current.push(cap);
    if (cap.text.trimEnd().endsWith('.')) {
      sentences.push(current);
      current = [];
    }
  }
  if (current.length > 0) sentences.push(current);

  const rawPages: TikTokPage[] = [];
  for (const sentence of sentences) {
    const normalized = sentence.map((c, idx) =>
      idx === 0 ? {...c, text: c.text.trimStart()} : c,
    );
    const {pages} = createTikTokStyleCaptions({
      captions: normalized,
      combineTokensWithinMilliseconds: COMBINE_TOKENS_WITHIN_MS,
    });
    rawPages.push(...pages);
  }

  return rawPages.map((page, idx) => {
    const lastToken = page.tokens[page.tokens.length - 1];
    const nextPage = rawPages[idx + 1];
    const endMs = nextPage
      ? Math.min(nextPage.startMs, lastToken.toMs + 160)
      : lastToken.toMs + 120;
    return {...page, endMs};
  });
}

export const CAPTION_PAGES: CaptionPage[] = buildCaptionPages(CAPTIONS);

export const pageAt = (timeMs: number): CaptionPage | null =>
  CAPTION_PAGES.find((p) => timeMs >= p.startMs && timeMs < p.endMs) ?? null;
