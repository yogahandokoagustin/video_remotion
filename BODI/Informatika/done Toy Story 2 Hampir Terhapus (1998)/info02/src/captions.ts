import {FPS} from './utils';

/** Segmen ucapan narasi (detik pada narasi.mp3, hasil deteksi jeda) + teksnya. */
export type Seg = {a: number; b: number; text: string};
export const SEGS: Seg[] = [
  {a: 0.05, b: 5.95, text: 'Pada tahun 1998, satu perintah ketik sepanjang 9 karakter'},
  {a: 6.36, b: 11.02, text: 'menghapus 90 persen file film Toy Story 2 di hadapan para animatornya.'},
  {a: 11.98, b: 19.12, text: 'Bermula dari niat membersihkan folder sampah, seorang karyawan mengetik perintah penghapus paksa tepat di direktori utama server Pixar.'},
  {a: 20.16, b: 29.0, text: 'Dalam hitungan detik, topi Woody hingga seluruh karakter 3D lenyap dari layar—dan sistem cadangan pita mereka ternyata gagal menulis data selama sebulan!'},
  {a: 29.75, b: 30.76, text: 'Namun masalahnya...'},
  {a: 31.17, b: 37.15, text: 'menyimpan cadangan data tanpa pernah menguji pemulihannya sama berbahayanya dengan tidak punya cadangan sama sekali.'},
  {a: 37.84, b: 42.32, text: 'Bayangkan kamu menyimpan kunci cadangan di dalam laci yang bagian bawahnya ternyata berlubang.'},
  {a: 43.16, b: 46.73, text: 'Pita cadangan 4 gigabyte sudah kepenuhan tanpa pesan peringatan.'},
  {a: 47.48, b: 56.55, text: 'Studio terselamatkan hanya karena Galyn Susman menyimpan salinan lengkap di komputer rumahnya saat cuti melahirkan, yang dibawa dengan sabuk pengaman di mobil.'},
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
