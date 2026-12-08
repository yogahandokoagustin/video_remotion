export type Transition = 'cut' | 'whip' | 'dissolve';

// 6 klip sesuai panduan aturan.md; batas adegan mengikuti jeda narasi audio dan sub.srt
// Total 1710 frame (57,0 detik @ 30 fps)
export const SCENES = [
  {id: 1, frames: 204, caption: 'PECAH DI LANGIT!', captionFrom: 99, transitionIn: 'cut' as Transition},
  {id: 2, frames: 291, caption: 'JENDELA KOTAK 90°', captionFrom: 90, transitionIn: 'whip' as Transition},
  {id: 3, frames: 240, caption: 'DITOLAK TIM DESAINER!', captionFrom: 99, transitionIn: 'cut' as Transition},
  {id: 4, frames: 240, caption: 'BERNAPAS & MENGEMBANG', captionFrom: 111, transitionIn: 'whip' as Transition},
  {id: 5, frames: 429, caption: 'KONSENTRASI TEKANAN!', captionFrom: 249, transitionIn: 'cut' as Transition},
  {id: 6, frames: 306, caption: 'SEMUA JENDELA BULAT', captionFrom: 120, transitionIn: 'whip' as Transition},
];
export const DISSOLVE = 12;
export const TOTAL_FRAMES = SCENES.reduce((a, s) => a + s.frames, 0);
