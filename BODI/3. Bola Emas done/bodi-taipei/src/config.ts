export type Transition = 'cut' | 'whip' | 'dissolve';

// 6 klip sesuai tabel (Ricks Clips), batas adegan mengikuti narasi.srt. Total 1872 frame (62,4 detik, 30 fps):
// narasi 61,7 detik + SRT berakhir 62,1 detik + 9 frame layar hitam (hard cut).
export const SCENES = [
  {id: 1, frames: 255, caption: '660 TON!', captionFrom: 85, transitionIn: 'cut' as Transition},
  {id: 2, frames: 294, caption: '508 METER!', captionFrom: 20, transitionIn: 'whip' as Transition},
  {id: 3, frames: 315, caption: 'MENARA PATAH?!', captionFrom: 190, transitionIn: 'cut' as Transition},
  {id: 4, frames: 219, caption: 'AYUNAN ANGIN!', captionFrom: 125, transitionIn: 'whip' as Transition},
  {id: 5, frames: 381, caption: 'AYUN BERLAWANAN!', captionFrom: 200, transitionIn: 'cut' as Transition},
  {id: 6, frames: 408, caption: 'SATU METER!', captionFrom: 215, transitionIn: 'cut' as Transition},
];
export const DISSOLVE = 12;
export const TOTAL_FRAMES = SCENES.reduce((a, s) => a + s.frames, 0);
