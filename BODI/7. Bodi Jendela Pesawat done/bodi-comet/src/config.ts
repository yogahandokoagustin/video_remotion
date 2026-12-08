export type Transition = 'cut' | 'whip' | 'dissolve';

// 6 klip sesuai tabel IDE-08; batas adegan mengikuti jeda kalimat di audio. Total 1807 frame (60,2 detik, 30 fps):
// narasi 59,93 detik + 9 frame layar hitam (hard cut penutup).
export const SCENES = [
  {id: 1, frames: 256, caption: 'TIGA JET PECAH!', captionFrom: 120, transitionIn: 'cut' as Transition},
  {id: 2, frames: 291, caption: 'JENDELA PERSEGI', captionFrom: 120, transitionIn: 'cut' as Transition},
  {id: 3, frames: 265, caption: 'DITOLAK!', captionFrom: 116, transitionIn: 'cut' as Transition},
  {id: 4, frames: 256, caption: 'TEKANAN KABIN', captionFrom: 125, transitionIn: 'whip' as Transition},
  {id: 5, frames: 454, caption: 'TITIK RUNCING!', captionFrom: 137, transitionIn: 'cut' as Transition},
  {id: 6, frames: 285, caption: 'JENDELA BULAT!', captionFrom: 150, transitionIn: 'whip' as Transition},
];
export const DISSOLVE = 12;
export const TOTAL_FRAMES = SCENES.reduce((a, s) => a + s.frames, 0);
