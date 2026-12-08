import {createTikTokStyleCaptions, type TikTokPage} from '@remotion/captions';
import {SPEECH, WHISPER_CAPTIONS} from './captionData';

/** Segmen ucapan narasi (teks referensi per adegan). */
export type Seg = {a: number; b: number; text: string};
export const SEGS: Seg[] = [
  {a: 0, b: 0, text: 'Tiga menit sebelum mendarat di Bulan dengan sisa bahan bakar 25 detik, komputer Apollo 11 berteriak alarm 1202—tapi kode rajutan tangan menyelamatkan nyawa astronaut.'},
  {a: 0, b: 0, text: 'Komputer Apollo hanya memiliki RAM sekitar 4 kilobyte dan memori program 36 ribu kata yang kode binernya ditenun manual memakai kawat tembaga.'},
  {a: 0, b: 0, text: 'Saat modul Eagle menukik ke Bulan, radar yang lupa dimatikan membanjiri prosesor dengan data berlebih hingga alarm darurat 1202 menyala lima kali berturut-turut.'},
  {a: 0, b: 0, text: 'Namun masalahnya... tim perangkat lunak pimpinan Margaret Hamilton telah menanamkan sistem penjadwalan prioritas ke dalam rajutan kawat itu.'},
  {a: 0, b: 0, text: 'Bayangkan koki yang sedang memadamkan api di wajan: ia otomatis mengabaikan pesanan minum baru agar dapur tidak terbakar.'},
  {a: 0, b: 0, text: 'Layar DSKY kembali berkedip hijau stabil, dan manusia berhasil menginjakkan kaki di Bulan tanpa satu kali pun mengalami crash total.'},
];

/** Bodi bicara hanya saat suara benar-benar terdengar (rentang dari amplop energi narasi). */
export const speaking = (t: number) => SPEECH.some(([a, b]) => t >= a && t <= b);

const COMBINE_MS = 800;

/** Pecah per kalimat agar satu halaman caption tidak melintasi batas kalimat/adegan. */
const sentenceGroups = (() => {
  const groups: (typeof WHISPER_CAPTIONS)[] = [];
  let current: typeof WHISPER_CAPTIONS = [];
  for (const cap of WHISPER_CAPTIONS) {
    current.push(cap);
    if (/[.—:]$/.test(cap.text.trim())) {
      groups.push(current);
      current = [];
    }
  }
  if (current.length > 0) {
    groups.push(current);
  }
  return groups;
})();

export const CAPTION_PAGES: TikTokPage[] = sentenceGroups.flatMap(
  (group) => createTikTokStyleCaptions({captions: group, combineTokensWithinMilliseconds: COMBINE_MS}).pages,
);

export type CaptionPageWindow = {
  page: TikTokPage;
  fromMs: number;
  toMs: number;
};

/** Jendela tampilan tiap halaman; otomatis berhenti saat jeda panjang antar kalimat. */
export const CAPTION_PAGE_WINDOWS: CaptionPageWindow[] = CAPTION_PAGES.map((page, i) => {
  const lastToken = page.tokens[page.tokens.length - 1];
  const rawEndMs = lastToken ? lastToken.toMs : page.startMs + 500;
  const nextPage = CAPTION_PAGES[i + 1];
  const gapToNext = nextPage ? nextPage.startMs - rawEndMs : 9999;
  const toMs = nextPage && gapToNext < 300 ? nextPage.startMs : rawEndMs;
  return {page, fromMs: page.startMs, toMs};
});
