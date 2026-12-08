export const SEGS = [
  {a: 0, b: 0, text: 'Di ketinggian 11 kilometer, setiap jendela pesawat sengaja diberi satu lubang kecil seukuran jarum—dan tanpanya, kaca bisa pecah.'},
  {a: 0, b: 0, text: 'Banyak penumpang yang duduk di kursi jendela langsung panik melihat lubang mungil di bagian bawah kaca karena mengira kabin pesawat bocor.'},
  {a: 0, b: 0, text: 'Saat seorang petugas hampir menambal lubang itu dengan selotip, Bodi berteriak menghentikannya dan justru ditertawakan penumpang lain.'},
  {a: 0, b: 0, text: 'Namun masalahnya... jendela pesawat bukan satu lembar kaca, melainkan tiga lapis akrilik yang dipisahkan oleh rongga udara.'},
  {a: 0, b: 0, text: 'Lubang kecil di lapisan tengah menyalurkan tekanan kabin agar kaca terluar menanggung beban utama, sekaligus membuang uap air supaya tidak berembun.'},
  {a: 0, b: 0, text: 'Jadi jika kamu melihat lubang jarum itu, justru itulah tanda bahwa sistem pengaman jendela pesawatmu bekerja sempurna.'},
];

/* teks segmen dipakai scripts/align_captions.py; waktu a/b tidak dipakai (penyejajaran dari audio) */
import {CAPTIONS, SPEECH} from './captionData';

/** Bodi bicara hanya saat suara benar-benar terdengar (rentang dari amplop energi narasi). */
export const speaking = (t: number) => SPEECH.some(([a, b]) => t >= a && t <= b);
export {CAPTIONS};
