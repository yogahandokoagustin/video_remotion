export type Transition = 'cut' | 'whip' | 'dissolve';

// 6 klip sesuai tabel; batas adegan mengikuti jeda kalimat di audio. Total 1875 frame (62,5 detik, 30 fps):
// narasi 62,18 detik + 9 frame layar hitam (hard cut penutup).
export const SCENES = [
  {id: 1, frames: 320, caption: '125 TAHUN!', captionFrom: 200, transitionIn: 'cut' as Transition},
  {id: 2, frames: 267, caption: 'SIANG DAN MALAM', captionFrom: 105, transitionIn: 'cut' as Transition},
  {id: 3, frames: 261, caption: 'DITERTAWAKAN!', captionFrom: 145, transitionIn: 'whip' as Transition},
  {id: 4, frames: 262, caption: 'GUNCANGAN SUHU!', captionFrom: 135, transitionIn: 'cut' as Transition},
  {id: 5, frames: 508, caption: 'KAWAT PATAH!', captionFrom: 120, transitionIn: 'cut' as Transition},
  {id: 6, frames: 257, caption: 'MASIH MENYALA!', captionFrom: 110, transitionIn: 'whip' as Transition},
];
export const DISSOLVE = 12;
export const TOTAL_FRAMES = SCENES.reduce((a, s) => a + s.frames, 0);
