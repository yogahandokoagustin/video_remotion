export type Transition = 'cut' | 'whip' | 'dissolve';

// 6 klip sesuai tabel; batas adegan mengikuti jeda kalimat di audio. Total 1778 frame (59,3 detik, 30 fps):
// narasi 58,94 detik + 9 frame layar hitam (hard cut penutup).
export const SCENES = [
  {id: 1, frames: 336, caption: '67 KM/JAM!', captionFrom: 250, transitionIn: 'cut' as Transition},
  {id: 2, frames: 279, caption: 'PLAT BAJA PADAT', captionFrom: 105, transitionIn: 'whip' as Transition},
  {id: 3, frames: 297, caption: 'DITERTAWAKAN!', captionFrom: 135, transitionIn: 'cut' as Transition},
  {id: 4, frames: 243, caption: 'SAYAP RAKSASA!', captionFrom: 100, transitionIn: 'whip' as Transition},
  {id: 5, frames: 319, caption: 'MELINTIR LIAR!', captionFrom: 120, transitionIn: 'cut' as Transition},
  {id: 6, frames: 304, caption: 'PUTUS BERUNTUN!', captionFrom: 70, transitionIn: 'cut' as Transition},
];
export const DISSOLVE = 12;
export const TOTAL_FRAMES = SCENES.reduce((a, s) => a + s.frames, 0);
