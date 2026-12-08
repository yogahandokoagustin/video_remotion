import {createTikTokStyleCaptions, type Caption, type TikTokPage} from '@remotion/captions';
import rawCaptions from './captions.json';
import {SPEECH} from './captionData';

/** Segmen ucapan narasi (teks referensi skrip). */
export type Seg = {a: number; b: number; text: string};
export const SEGS: Seg[] = [
  {a: 0, b: 0, text: 'Pada 23 September 1999, wahana antariksa NASA senilai 125 juta dolar terbakar habis di Mars hanya karena dua program komputer memakai satuan ukur yang berbeda.'},
  {a: 0, b: 0, text: 'Setelah menempuh perjalanan 286 hari, Mars Climate Orbiter seharusnya meluncur aman di ketinggian 226 kilometer di atas permukaan planet merah.'},
  {a: 0, b: 0, text: 'Namun wahana itu justru menukik tajam ke ketinggian 57 kilometer dan langsung hancur terbakar oleh gesekan atmosfer.'},
  {a: 0, b: 0, text: 'Namun masalahnya... kedua program komputer tidak pernah saling memberi tahu label satuan angka yang mereka kirimkan.'},
  {a: 0, b: 0, text: "Bayangkan kamu menyetir mengikuti GPS yang berteriak 'belok dalam 100 meter', tetapi otakmu membacanya sebagai '100 sentimeter'—4,45 kali lebih meleset."},
  {a: 0, b: 0, text: 'Angka tanpa label satuan itu menumpuk menjadi bencana senyap selama sembilan bulan hingga sinyal radio wahana terputus selamanya.'},
];

/** Bodi bicara hanya saat suara benar-benar terdengar (rentang dari amplop energi narasi). */
export const speaking = (t: number) => SPEECH.some(([a, b]) => t >= a && t <= b);

/** Caption tingkat kata hasil transkripsi @remotion/install-whisper-cpp. */
export const CAPTIONS: Caption[] = rawCaptions;

export type CaptionPage = TikTokPage & {endMs: number};

const COMBINE_TOKENS_WITHIN_MS = 900;

/** Pecah caption di akhir kalimat agar halaman caption tidak melintasi batas klip/kalimat. */
const splitBySentence = (captions: Caption[]): Caption[][] => {
  const groups: Caption[][] = [];
  let current: Caption[] = [];
  for (const cap of captions) {
    current.push(cap);
    if (/[.!?]$/.test(cap.text.trim())) {
      groups.push(current);
      current = [];
    }
  }
  if (current.length > 0) {
    groups.push(current);
  }
  return groups;
};

export const CAPTION_PAGES: CaptionPage[] = (() => {
  const pages: TikTokPage[] = [];
  for (const sentence of splitBySentence(CAPTIONS)) {
    const result = createTikTokStyleCaptions({
      captions: sentence,
      combineTokensWithinMilliseconds: COMBINE_TOKENS_WITHIN_MS,
    });
    pages.push(...result.pages);
  }
  return pages.map((page, index) => {
    const lastToken = page.tokens[page.tokens.length - 1];
    const nextPage = pages[index + 1];
    const endMs = nextPage ? Math.min(nextPage.startMs, lastToken.toMs) : lastToken.toMs;
    return {
      ...page,
      endMs: Math.max(page.startMs + 100, endMs),
    };
  });
})();
