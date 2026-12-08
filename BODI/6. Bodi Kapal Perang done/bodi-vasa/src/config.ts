export type Transition = 'cut' | 'whip' | 'dissolve';

// 6 klip sesuai tabel IDE-07; batas adegan mengikuti jeda kalimat di audio. Total 2026 frame (67,5 detik, 30 fps):
// narasi 67,22 detik + 9 frame layar hitam (hard cut penutup).
export const SCENES = [
  {id: 1, frames: 326, caption: '64 MERIAM!', captionFrom: 120, transitionIn: 'cut' as Transition},
  {id: 2, frames: 269, caption: 'SETINGGI 4 LANTAI', captionFrom: 70, transitionIn: 'cut' as Transition},
  {id: 3, frames: 427, caption: 'HAMPIR TERBALIK!', captionFrom: 205, transitionIn: 'cut' as Transition},
  {id: 4, frames: 241, caption: 'TITIK BERAT NAIK', captionFrom: 128, transitionIn: 'whip' as Transition},
  {id: 5, frames: 459, caption: 'TERJUNGKAL!', captionFrom: 200, transitionIn: 'cut' as Transition},
  {id: 6, frames: 304, caption: 'TENGGELAM UTUH!', captionFrom: 150, transitionIn: 'whip' as Transition},
];
export const DISSOLVE = 12;
export const TOTAL_FRAMES = SCENES.reduce((a, s) => a + s.frames, 0);
