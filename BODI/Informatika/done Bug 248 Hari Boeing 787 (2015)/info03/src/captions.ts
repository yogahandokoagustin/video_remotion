import {FPS} from './utils';

/** Segmen ucapan narasi (detik pada narasi.mp3, hasil deteksi jeda) + teksnya. */
export type Seg = {a: number; b: number; text: string};
export const SEGS: Seg[] = [
  {a: 0.32, b: 12.03, text: 'Pada tahun 2015, pemerintah Amerika memerintahkan seluruh pesawat Boeing 787 dimatikan paksa setiap 248 hari agar listriknya tidak padam total di udara.'},
  {a: 12.58, b: 14.96, text: 'Otoritas penerbangan menemukan cacat fatal:'},
  {a: 15.31, b: 19.27, text: 'jika unit kontrol generator pesawat dibiarkan menyala terus-menerus, keempat generator listriknya bisa mati bersamaan.'},
  {a: 19.58, b: 22.09, text: 'Pesawat seharga ratusan juta dolar ini'},
  {a: 22.59, b: 26.75, text: 'harus di-restart secara rutin persis seperti ponsel yang macet.'},
  {a: 27.1, b: 28.63, text: 'Namun masalahnya...'},
  {a: 29.1, b: 37.14, text: 'perangkat lunak pesawat menghitung waktu aktifnya menggunakan kotak memori 32-bit dalam satuan seperseratus detik.'},
  {a: 37.57, b: 41.14, text: 'Bayangkan penghitung jarak mobil jadul yang hanya punya 5 digit:'},
  {a: 41.67, b: 49.73, text: 'begitu menyentuh 99.999 lalu bertambah satu, angkanya langsung berbalik ke nol atau menjadi minus dua miliar.'},
  {a: 50.21, b: 58.72, text: 'Seluruh maskapai dunia wajib mencabut daya Boeing 787 sebelum menyentuh hari ke-248 hingga pembaruan kode selesai dipasang.'},
];

import {CAP_DATA, SPEECH} from './captionData';

/** Bodi bicara hanya saat suara benar-benar terdengar (rentang dari amplop energi narasi). */
export const speaking = (t: number) => SPEECH.some(([a, b]) => t >= a && t <= b);

export type Cap = {from: number; to: number; text: string};
const clean = (p: string) => p.replace(/[,—]+$/, '').replace(/^'|'$/g, '').replace(/'$/, '').toUpperCase();
/** Caption gaya A8: 1-3 kata; waktu hasil penyejajaran kata<->suara (tools/align_captions.py). */
export const CAPS: Cap[] = CAP_DATA.map((c) => ({from: c.from, to: c.to, text: clean(c.text)}));
export const capAt = (t: number) => CAPS.find((c) => t >= c.from && t < c.to) ?? null;
