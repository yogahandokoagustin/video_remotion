export type Transition = 'cut' | 'whip' | 'dissolve';

// 6 klip sesuai tabel; batas adegan mengikuti jeda bicara sebenarnya di audio. Total 1688 frame (56,3 detik, 30 fps):
// narasi 55,97 detik + 9 frame layar hitam (hard cut penutup).
export const SCENES = [
  {id: 1, frames: 297, caption: '74 TENTARA!', captionFrom: 100, transitionIn: 'cut' as Transition},
  {id: 2, frames: 237, caption: 'BEBAN BERAT!', captionFrom: 80, transitionIn: 'whip' as Transition},
  {id: 3, frames: 282, caption: 'KOMANDAN SOMBONG!', captionFrom: 128, transitionIn: 'cut' as Transition},
  {id: 4, frames: 221, caption: 'FREKUENSI ALAMI', captionFrom: 90, transitionIn: 'whip' as Transition},
  {id: 5, frames: 313, caption: 'IRAMA YANG SAMA!', captionFrom: 200, transitionIn: 'cut' as Transition},
  {id: 6, frames: 338, caption: 'BREAK STEP!', captionFrom: 205, transitionIn: 'cut' as Transition},
];
export const DISSOLVE = 12;
export const TOTAL_FRAMES = SCENES.reduce((a, s) => a + s.frames, 0);
