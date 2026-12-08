import {FPS} from './theme';
import type {ArmsPose, BrowsKind, EyesKind} from './rig/layers';

// ===== Struktur 6 klip (BN13-C1..C6) mengikuti 6 kalimat narasi.mp3 =====
// Batas klip diambil dari jeda antar-kalimat pada audio asli (34.656s), bukan dari durasi 43s di spreadsheet.
export type Beat = {at: number; arms: ArmsPose; eyes: EyesKind; brows: BrowsKind}; // at = detik
export type Clip = {
  id: string;
  label: string;
  start: number; // detik
  pill?: string; // teks [ON SCREEN] badge
  beats: Beat[]; // konfigurasi 6-layer rig (body_base selalu dipakai)
};

export const CLIPS: Clip[] = [
  {id: 'BN13-C1', label: 'Hook', start: 0, pill: 'CERMIN VS HP!', beats: [{at: 0, arms: 'cheerful', eyes: 'happy_arc', brows: 'cheerful'}]},
  {id: 'BN13-C2', label: 'The Turn', start: 7.46, beats: [
    {at: 7.46, arms: 'cheerful', eyes: 'happy_arc', brows: 'cheerful'},
    {at: 10.52, arms: 'surprised', eyes: 'surprised', brows: 'raised'}, // "begitu buka kamera selfie" -> kaget
  ]},
  {id: 'BN13-C3', label: 'Body Beat 1', start: 14.5, pill: 'EFEK CERMIN!', beats: [{at: 14.5, arms: 'point', eyes: 'open', brows: 'raised'}]},
  {id: 'BN13-C4', label: 'Body Beat 2', start: 21.05, beats: [{at: 21.05, arms: 'thinking', eyes: 'open', brows: 'neutral'}]},
  {id: 'BN13-C5', label: 'Payoff / Twist', start: 28.5, beats: [{at: 28.5, arms: 'cheerful', eyes: 'happy_arc', brows: 'cheerful'}]},
  {id: 'BN13-C6', label: 'Close & Loop', start: 32.53, beats: [
    {at: 32.53, arms: 'peace', eyes: 'open', brows: 'cheerful'},
    {at: 33.75, arms: 'peace', eyes: 'wink', brows: 'cheerful'}, // kedip ke kamera
  ]},
];

export const sec = (s: number) => Math.round(s * FPS);

// ===== SFX lucu untuk setiap transisi & ekspresi (file di public/sfx) =====
export type Sfx = {t: number; name: string; vol: number; note: string};
export const SFX: Sfx[] = [
  {t: 0.0, name: 'sparkle_shimmer', vol: 0.6, note: 'C1 transisi masuk'},
  {t: 0.32, name: 'pop_cute', vol: 0.6, note: 'C1 ekspresi ceria'},
  {t: 4.0, name: 'record_scratch', vol: 0.5, note: 'C1 wajah di HP mendadak canggung'},
  {t: 7.38, name: 'whoosh_trans', vol: 0.6, note: 'C2 transisi'},
  {t: 7.8, name: 'pop_cute', vol: 0.5, note: 'C2 merapikan kuncir'},
  {t: 10.52, name: 'camera_shutter', vol: 0.7, note: 'C2 kamera selfie Klik!'},
  {t: 10.64, name: 'boing_fun', vol: 0.55, note: 'C2 ekspresi kaget'},
  {t: 14.38, name: 'whoosh_trans', vol: 0.6, note: 'C3 transisi'},
  {t: 14.9, name: 'lightbulb_ding', vol: 0.55, note: 'C3 ide otak muncul'},
  {t: 15.02, name: 'pop_cute', vol: 0.5, note: 'C3 pose presenter'},
  {t: 17.2, name: 'pop_cute', vol: 0.45, note: 'C3 otak memantul'},
  {t: 20.95, name: 'flip_swoosh', vol: 0.6, note: 'C4 transisi'},
  {t: 21.4, name: 'pop_cute', vol: 0.45, note: 'C4 pose berpikir'},
  {t: 23.0, name: 'double_pop', vol: 0.6, note: 'C4 cermin membalik kiri-kanan'},
  {t: 24.25, name: 'pop_cute', vol: 0.45, note: 'C4 kamera menampilkan sisi asli'},
  {t: 28.38, name: 'sparkle_chime', vol: 0.6, note: 'C5 transisi'},
  {t: 28.8, name: 'cheerful_ting', vol: 0.55, note: 'C5 payoff ceria'},
  {t: 32.43, name: 'sparkle_chime', vol: 0.55, note: 'C6 transisi'},
  {t: 33.75, name: 'wink_ting', vol: 0.6, note: 'C6 kedip ke kamera'},
  {t: 34.22, name: 'loop_whoosh', vol: 0.55, note: 'C6 seamless loop'},
];

export const clipIndexAt = (frame: number): number => {
  let idx = 0;
  CLIPS.forEach((c, i) => {
    if (frame >= sec(c.start)) idx = i;
  });
  return idx;
};
