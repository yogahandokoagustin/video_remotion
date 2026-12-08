import {FPS} from './utils';

/** Segmen ucapan narasi (detik pada narasi.mp3, hasil deteksi jeda) + teksnya. */
export type Seg = {a: number; b: number; text: string};
export const SEGS: Seg[] = [
  {a: 0.36, b: 3.07, text: 'Pada 9 September 1947'},
  {a: 3.46, b: 5.03, text: 'pukul 15.45,'},
  {a: 5.54, b: 8.59, text: 'komputer seukuran ruangan tiba-tiba menghitung salah—'},
  {a: 9.12, b: 13.94, text: 'dan penyebabnya adalah seekor serangga mati di sakelar nomor 70.'},
  {a: 15.51, b: 21.13, text: 'Para teknisi Angkatan Laut di Universitas Harvard memeriksa ribuan gulungan kabel komputer Mark Two'},
  {a: 21.55, b: 23.57, text: 'karena mengira ada kesalahan rumus.'},
  {a: 24.1, b: 33.41, text: 'Setelah berjam-jam membongkar panel besi, seorang insinyur menyorotkan senter ke Panel F dan melihat sesuatu yang mengejutkan di dalam Relay 70.'},
  {a: 33.99, b: 35.2, text: 'Namun masalahnya...'},
  {a: 35.59, b: 42.44, text: 'komputer zaman itu tidak memakai cip silikon, melainkan ribuan sakelar mekanik yang membuka dan menutup secara fisik.'},
  {a: 43.02, b: 47.97, text: 'Bayangkan pintu rumahmu yang gagal terkunci rapat karena terselip sebutir kerikil.'},
  {a: 48.88, b: 54.12, text: 'Seekor ngengat terjepit tepat di antara lempeng tembaga, memutus aliran listrik.'},
  {a: 54.89, b: 60.97, text: "Ngengat itu ditempelkan ke buku catatan dengan tulisan 'First actual case of bug being found',"},
  {a: 61.47, b: 65.66, text: 'dan buku itu masih tersimpan utuh di Museum Smithsonian hingga hari ini.'},
];

export const speaking = (t: number) => SEGS.some((s) => t >= s.a && t <= s.b);

const chunk = (text: string) => {
  const out: string[] = [];
  let cur: string[] = [];
  for (const w of text.split(/\s+/)) {
    const next = [...cur, w];
    if (next.length > 3 || (next.join(' ').length > 20 && cur.length > 0)) {
      out.push(cur.join(' '));
      cur = [w];
    } else cur = next;
  }
  if (cur.length) out.push(cur.join(' '));
  return out;
};

export type Cap = {from: number; to: number; text: string};
/** Caption gaya A8: 1-3 kata, waktu dibagi proporsional jumlah karakter di dalam tiap segmen ucapan. */
export const CAPS: Cap[] = SEGS.flatMap((s) => {
  const parts = chunk(s.text);
  const wts = parts.map((p) => p.length + 2);
  const sum = wts.reduce((x, y) => x + y, 0);
  let t = s.a;
  return parts.map((p, i) => {
    const from = t;
    t += ((s.b - s.a) * wts[i]) / sum;
    const clean = p.replace(/[,—]+$/, '').replace(/^'|'$/g, '').replace(/'$/, '').toUpperCase();
    return {from, to: i === parts.length - 1 ? s.b + 0.12 : t, text: clean};
  });
});
export const capAt = (t: number) => CAPS.find((c) => t >= c.from && t < c.to) ?? null;
export const capFrames = (c: Cap) => Math.round(c.from * FPS);
