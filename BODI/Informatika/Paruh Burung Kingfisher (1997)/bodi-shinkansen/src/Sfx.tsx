import React from 'react';
import {Audio, Sequence, staticFile} from 'remotion';

type SfxCue = {
  id: string;
  name: string;
  file: string;
  from: number;
  dur: number;
  volume: number;
};

/**
 * Sound effects untuk setiap transisi & ekspresi Stickman Bodi (@30fps):
 * - 00s: Tunnel BOOM + Train Horn (+ C1 whoosh & pop)
 * - 11s (C1->C2 flash): Flash whoosh + C2 Tunnel exit BOOM
 * - 18.8s (C2->C3 whip): Whip whoosh + Bodi Glasses Adjust Click (Scene3 adj @ f=102)
 * - 24.2s (C3->C4 dip): Dip-to-black whoosh -> [25.71s-26.05s: 0.3s silence] -> Glasses Glint Chime (@ f=118) + C4 BOOM
 * - 32.4s (C4->C5 dive): Dive whoosh + Amazed Ding (@ f=46) + Kingfisher Ploop (@ f=132, ~36.8s)
 * - 39.7s (C5->C6 glide): Silent Glide + 300 km/jam pop + 49s Hard Cut (frame 1487)
 */
const SFX_CUES: SfxCue[] = [
  // 00s Opening: Tunnel BOOM + Train Horn + C1 beats
  {id: 'c1-tunnel-boom', name: 'SFX: 00s Tunnel BOOM', file: 'sfx/tunnel-boom.wav', from: 0, dur: 36, volume: 0.48},
  {id: 'c1-train-horn', name: 'SFX: 00s Train Horn', file: 'sfx/train-horn.wav', from: 6, dur: 34, volume: 0.36},
  {id: 'c1-whoosh', name: 'SFX: C1 Whoosh', file: 'sfx/whoosh.wav', from: 4, dur: 16, volume: 0.25},
  {id: 'c1-pop-1', name: 'SFX: C1 Pop', file: 'sfx/pop.wav', from: 62, dur: 6, volume: 0.32},
  {id: 'c1-pop-15m', name: 'SFX: C1 15m Pop', file: 'sfx/pop.wav', from: 150, dur: 6, volume: 0.28},

  // C1 -> C2 Transition (flash @ 330) + Tunnel Exit BOOM (@ 330+44)
  {id: 't-c1-c2-flash', name: 'SFX: Transition Flash (C1->C2)', file: 'sfx/whoosh.wav', from: 327, dur: 16, volume: 0.34},
  {id: 'c2-tunnel-boom', name: 'SFX: C2 Tunnel Exit BOOM', file: 'sfx/tunnel-boom.wav', from: 374, dur: 36, volume: 0.55},

  // C2 -> C3 Transition (whip @ 566) + Bodi Glasses Adjust Click (@ 566+102)
  {id: 't-c2-c3-whip', name: 'SFX: Transition Whip (C2->C3)', file: 'sfx/whip.wav', from: 563, dur: 11, volume: 0.42},
  {id: 'c3-glasses-click', name: 'SFX: Bodi Glasses Adjust Click', file: 'sfx/glasses-click.wav', from: 668, dur: 8, volume: 0.58},

  // C3 -> C4 Transition (dip @ 727) -> 0.3s silence (25.71s-26.05s) -> Glasses Glint Chime (@ 727+118) + BOOM (@ 727+206)
  {id: 't-c3-c4-dip', name: 'SFX: Transition Dip (C3->C4)', file: 'sfx/dip-whoosh.wav', from: 724, dur: 16, volume: 0.36},
  {id: 'c4-glint-chime', name: 'SFX: Glasses Glint Chime', file: 'sfx/glasses-glint-chime.wav', from: 845, dur: 27, volume: 0.46},
  {id: 'c4-air-boom', name: 'SFX: C4 Air Burst BOOM', file: 'sfx/tunnel-boom.wav', from: 933, dur: 36, volume: 0.48},

  // C4 -> C5 Transition (dive @ 972) + Amazed Ding (@ 972+46) + Kingfisher Ploop (@ 972+132)
  {id: 't-c4-c5-dive', name: 'SFX: Transition Dive (C4->C5)', file: 'sfx/dive-whoosh.wav', from: 970, dur: 18, volume: 0.4},
  {id: 'c5-amazed-ding', name: 'SFX: Amazed Ding', file: 'sfx/amazed-ding.wav', from: 1018, dur: 23, volume: 0.46},
  {id: 'c5-kingfisher-ploop', name: 'SFX: Kingfisher Ploop', file: 'sfx/kingfisher-ploop.wav', from: 1104, dur: 13, volume: 0.56},

  // C5 -> C6 Transition (glide @ 1191) -> Silent Glide + 300km/jam Pop + 49s Hard Cut (1487)
  {id: 't-c5-c6-glide', name: 'SFX: Silent Glide (C5->C6)', file: 'sfx/silent-glide.wav', from: 1191, dur: 45, volume: 0.38},
  {id: 'c6-pop-300', name: 'SFX: C6 300km/h Pop', file: 'sfx/pop.wav', from: 1283, dur: 6, volume: 0.28},
  {id: 'c6-hard-cut', name: 'SFX: 49s Hard Cut', file: 'sfx/hard-cut.wav', from: 1487, dur: 6, volume: 0.55},
];

export const Sfx: React.FC = () => (
  <>
    {SFX_CUES.map((c) => (
      <Sequence key={c.id} from={c.from} durationInFrames={c.dur} name={c.name}>
        <Audio src={staticFile(c.file)} volume={c.volume} />
      </Sequence>
    ))}
  </>
);
