export const SEGS = [
  {a: 0, b: 0, text: 'Garis putih putus-putus di tengah jalan tol yang terlihat pendek itu sebenarnya sepanjang mobil—3 meter penuh!'},
  {a: 0, b: 0, text: 'Dari dalam mobil yang melaju kencang, markah putih di aspal tampak mungil seukuran penggaris sekolah.'},
  {a: 0, b: 0, text: 'Saat Bodi membentangkan meteran sepanjang 3 meter, mandor cat tertawa keras karena mengira garis sepanjang itu hanya memboroskan cat.'},
  {a: 0, b: 0, text: 'Namun masalahnya... kecepatan tinggi menciptakan ilusi optik yang memendekkan jarak di mata manusia.'},
  {a: 0, b: 0, text: 'Bayangkan melihat tiang listrik dari jendela kereta cepat—tampak rapat padahal jauh. Jika garis hanya 30 cm, di 100 km/jam garis itu akan hilang kabur!'},
  {a: 0, b: 0, text: 'Begitu mobil berhenti tepat di samping satu garis putih, sang mandor terdiam melihat garis itu hampir sepanjang mobilnya sendiri.'},
];

/* teks segmen dipakai scripts/align_captions.py; waktu a/b tidak dipakai (penyejajaran dari audio) */
import {CAPTIONS, SPEECH} from './captionData';

/** Bodi bicara hanya saat suara benar-benar terdengar (rentang dari amplop energi narasi). */
export const speaking = (t: number) => SPEECH.some(([a, b]) => t >= a && t <= b);
export {CAPTIONS};
