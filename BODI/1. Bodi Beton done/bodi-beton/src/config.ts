export type Transition = 'cut' | 'whip' | 'dissolve';

// 6 klip sesuai tabel; batas adegan mengikuti jeda antar cue SRT. Total 1757 frame (58,6 detik, 30 fps):
// narasi 58,25 detik + 9 frame layar hitam (hard cut penutup).
export const SCENES = [
  {id: 1, frames: 240, caption: '2.000 TAHUN!', captionFrom: 15, transitionIn: 'cut' as Transition},
  {id: 2, frames: 288, caption: '50 TAHUN!', captionFrom: 30, transitionIn: 'whip' as Transition},
  {id: 3, frames: 288, caption: 'PASTI PECAH?!', captionFrom: 150, transitionIn: 'cut' as Transition},
  {id: 4, frames: 309, caption: 'KAPSUL PENYEMBUH!', captionFrom: 180, transitionIn: 'whip' as Transition},
  {id: 5, frames: 324, caption: 'SEMBUH SENDIRI!', captionFrom: 200, transitionIn: 'cut' as Transition},
  {id: 6, frames: 308, caption: 'NOL TETES!', captionFrom: 210, transitionIn: 'cut' as Transition},
];
export const DISSOLVE = 12;
export const TOTAL_FRAMES = SCENES.reduce((a, s) => a + s.frames, 0);
