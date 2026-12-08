import {createTikTokStyleCaptions, type Caption, type TikTokPage} from '@remotion/captions';
import {CAPTIONS, SPEECH} from './captionData';

/** Segmen ucapan narasi (detik pada narasi.mp3, hasil deteksi jeda) + teksnya. */
export type Seg = {a: number; b: number; text: string};
export const SEGS: Seg[] = [
  {a: 0, b: 0, text: 'Jika kamu memukul bola golf yang mulus sempurna tanpa cekungan, bola itu hanya sanggup terbang setengah jarak dari bola golf biasa.'},
  {a: 0, b: 0, text: 'Pada tahun 1848, bola golf dibuat licin mengilap seperti kelereng agar tampak mewah dan membelah angin tanpa hambatan.'},
  {a: 0, b: 0, text: 'Saat Bodi mengukir 336 cekungan kecil di permukaan bola, para pembuat bola tertawa keras karena mengira bola penyok itu hanya memperlambat laju angin.'},
  {a: 0, b: 0, text: 'Namun masalahnya... udara yang mengalir di atas bola mulus justru terlepas terlalu cepat dan meninggalkan ruang hisap raksasa di belakangnya.'},
  {a: 0, b: 0, text: 'Bayangkan perahu yang menyeret pusaran air lebar di belakangnya—tarikan itulah yang menahan kecepatannya. Cekungan kecil memangkas hambatan udara hingga 50 persen!'},
  {a: 0, b: 0, text: 'Dalam uji pukul, bola mulus langsung jatuh di tengah lapangan, sedangkan bola bercekungan milik Bodi terbang dua kali lebih jauh.'},
];

/** Bodi bicara hanya saat suara benar-benar terdengar (rentang dari caption whisper.cpp). */
export const speaking = (t: number) => SPEECH.some(([a, b]) => t >= a && t <= b);

export type CaptionPage = TikTokPage & {endMs: number};

const buildCaptionPages = (captions: Caption[]): CaptionPage[] => {
  const islands: Caption[][] = [];
  let cur: Caption[] = [];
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

  const pages: CaptionPage[] = [];
  for (const island of islands) {
    const {pages: islandPages} = createTikTokStyleCaptions({
      captions: island,
      combineTokensWithinMilliseconds: 900,
    });
    for (const p of islandPages) {
      const lastToken = p.tokens[p.tokens.length - 1];
      if (!lastToken) continue;
      pages.push({
        ...p,
        endMs: lastToken.toMs,
      });
    }
  }
  return pages;
};

/** Halaman caption per kata dengan timestamp whisper.cpp (tanpa uppercase). */
export const CAPTION_PAGES: CaptionPage[] = buildCaptionPages(CAPTIONS);

export const captionPageAt = (t: number): CaptionPage | null => {
  const ms = t * 1000;
  return CAPTION_PAGES.find((p) => ms >= p.startMs && ms < p.endMs) ?? null;
};
