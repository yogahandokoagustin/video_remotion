import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, interpolate} from 'remotion';
import {ArmPose, BonengRigCharacter, BrowKind, EyeKind} from './BonengRig';
import {Background, BgKind} from './Background';
import {Captions} from './Captions';
import {Bowl, Fridge, OL, Pill, Pop, Spoon, Table, Thermo, Wind} from './Props';
import {CUTS, sec, TOTAL_FRAMES} from './utils';

const clip = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

/** Boneng berdiri di lantai: (x, kaki) -> prop x,y milik rig */
const Boneng: React.FC<{x: number; s: number; f: number; g: number; arms: ArmPose; eyes: EyeKind; brows: BrowKind; sway?: boolean; talking?: boolean}> = ({x, s, f, g, sway, ...p}) => (
  <div style={{position: 'absolute', inset: 0, transform: sway ? `rotate(${2.5 * Math.sin(f * 0.16)}deg)` : undefined, transformOrigin: `${x}px 1630px`}}>
    <div style={{position: 'absolute', left: x - 230 * s, top: 1606, width: 460 * s, height: 50, borderRadius: '50%', background: 'rgba(74,44,24,.22)'}} />
    <BonengRigCharacter x={x} y={1630 - 958 * s} s={s} frame={f} globalFrame={g} {...p} />
  </div>
);

type P = {f: number; g: number};

// C1 - Hook: bingung menatap bakso
const C1: React.FC<P> = ({f, g}) => {
  const surprised = f < sec(3.8);
  return (
    <AbsoluteFill style={{transform: `scale(${1 + 0.08 * clip(f, 0, 18) + 0.02 * clip(f, 18, 230)})`, transformOrigin: '540px 1100px'}}>
      <Background kind="bakso" f={f} />
      <Boneng x={390} s={1.02} f={f} g={g} arms="thinking" eyes={surprised ? 'surprised' : 'open'} brows="raised" />
      <Table x={870} y={1330} w={380} />
      <div style={{position: 'absolute', left: 690, top: 1020}}><Bowl f={f} w={360} /></div>
      <Pop f={f} x={540} y={255}><Pill size={86} color="#D0212A">SIHIR TIUPAN!</Pill></Pop>
      <Pop f={f} at={sec(1.6)} x={290} y={450}><Pill>anget 🔥</Pill></Pop>
      <Pop f={f} at={sec(5.6)} x={820} y={450}><Pill color="#1F6FB0">kok dingin? ❓</Pill></Pop>
    </AbsoluteFill>
  );
};

// C2 - The Turn: 37°C vs kulkas dicoret
const C2: React.FC<P> = ({f, g}) => {
  const fridgeAt = sec(11.35) - CUTS[1];
  return (
    <AbsoluteFill style={{transform: `scale(1.06) translateX(${interpolate(f, [0, 169], [24, -24])}px)`}}>
      <Background kind="dapur" f={f} />
      <Boneng x={430} s={1.0} f={f} g={g} arms="point" eyes="open" brows="neutral" />
      <Pop f={f} at={sec(1.2)} x={300} y={300}><Thermo /></Pop>
      <Pop f={f} at={fridgeAt} x={840} y={255}><Fridge cross={clip(f, fridgeAt + 16, fridgeAt + 28)} /></Pop>
    </AbsoluteFill>
  );
};

// C3 - Selimut uap panas
const C3: React.FC<P> = ({f, g}) => {
  const at = sec(14.84) - CUTS[2];
  return (
    <AbsoluteFill>
      <Background kind="sains" f={f} />
      <Boneng x={340} s={0.95} f={f} g={g} arms="point" eyes="open" brows="raised" />
      <Table x={850} y={1330} w={420} />
      <div style={{position: 'absolute', left: 630, top: 927}}><Bowl f={f} w={440} blanket={clip(f, at + 40, at + 60)} steam={f < at + 50} /></div>
      <Pop f={f} at={4} x={540} y={255}><Pill>rahasianya… 💡</Pill></Pop>
      <Pop f={f} at={at + 80} x={760} y={450}><Pill bg="#FF9A3D" size={52}>panas terperangkap!</Pill></Pop>
    </AbsoluteFill>
  );
};

// C4 - FUUUH! angin menyapu selimut uap
const C4: React.FC<P> = ({f, g}) => {
  const fuu = sec(20.74) - CUTS[3];
  return (
    <AbsoluteFill>
      <Background kind="sains" f={f + 200} />
      <Boneng x={330} s={0.95} f={f} g={g} arms="idle" eyes="closed" brows="cheerful" />
      <Table x={870} y={1330} w={390} />
      <div style={{position: 'absolute', left: 670, top: 1000}}><Bowl f={f} w={400} blanket={1} blow={clip(f, fuu + 20, fuu + 110)} steam={f > fuu + 90} /></div>
      {f >= fuu && <Wind f={f} x={400} y={1150} w={310 * clip(f, fuu, fuu + 14)} />}
      <Pop f={f} at={fuu} x={540} y={255}><Pill size={100} color="#1F6FB0">FUUUH!</Pill></Pop>
      <Pop f={f} at={sec(23.4) - CUTS[3]} x={290} y={450}><Pill bg="#FF9A3D" size={48}>uap panas pergi</Pill></Pop>
      <Pop f={f} at={sec(25.4) - CUTS[3]} x={800} y={450}><Pill bg="#CBEAFF" size={48}>udara sejuk masuk</Pill></Pop>
    </AbsoluteFill>
  );
};

// C5 - Payoff
const C5: React.FC<P> = ({f, g}) => (
  <AbsoluteFill>
    <Background kind="bakso" f={f} />
    <Boneng x={420} s={1.02} f={f} g={g} arms="cheerful" eyes="happy_arc" brows="cheerful" />
    <Table x={860} y={1330} w={400} />
    <div style={{position: 'absolute', left: 670, top: 1010}}><Bowl f={f} w={380} /></div>
    <Pop f={f} at={10} x={940} y={880}><Spoon /></Pop>
    <Pop f={f} at={4} x={540} y={255}><Pill>bukan dibekukan…</Pill></Pop>
    <Pop f={f} at={sec(31.1) - CUTS[4]} x={540} y={420}><Pill bg="#FFD84A">uapnya diusir! ✨</Pill></Pop>
  </AbsoluteFill>
);

// C6 - CTA + loop
const C6: React.FC<P> = ({f, g}) => {
  const wink = f > sec(0.9);
  return (
    <AbsoluteFill>
      <Background kind="kampung" f={f} />
      <Boneng x={480} s={1.05} f={f} g={g} arms="peace" eyes={wink ? 'wink' : 'open'} brows="cheerful" sway />
      <Pop f={f} at={6} x={540} y={300}><Pill bg="#D0212A" color="#fff" size={80}>▶ SUBSCRIBE</Pill></Pop>
      <Pop f={f} at={sec(2.4)} x={540} y={465}><Pill size={50}>sains kocak tiap minggu!</Pill></Pop>
    </AbsoluteFill>
  );
};

const SCENES: React.FC<P>[] = [C1, C2, C3, C4, C5, C6];
const BG_COLOR: Record<number, string> = {1: '#E8845C', 2: '#6FA8A0', 3: '#2F9BE0', 4: '#FFD84A', 5: '#D0212A'};

/** [detik, nama sfx, volume] - urut per klip, sesuai kolom SFX di panduan + SFX ekspresi */
const c = (i: number) => CUTS[i] / 30;
const SFX: [number, string, number][] = [
  [0, 'soup_bubble', 0.3], [0.05, 'pop_cute', 0.35], [1.6, 'squeak', 0.2], [3.8, 'boing_fun', 0.2], [5.6, 'pop_cute', 0.3],
  [c(1) + 1.2, 'thermometer_ding', 0.3], [11.35, 'pop_cute', 0.3], [11.9, 'slide_down', 0.3],
  [c(2) + 0.15, 'lightbulb_ding', 0.35], [14.84, 'squeak', 0.2], [16.2, 'warm_hum', 0.22], [17.5, 'pop_cute', 0.3],
  [c(3), 'squeak', 0.2], [20.74, 'blow_whoosh', 0.35], [21.5, 'steam_sweep', 0.2], [23.4, 'pop_cute', 0.25], [25.4, 'pop_cute', 0.25],
  [c(4) + 0.05, 'sparkle_chime', 0.3], [c(4) + 0.4, 'boing_fun', 0.25], [31.1, 'pop_cute', 0.3],
  [c(5) + 0.2, 'subscribe_ding', 0.35], [c(5) + 0.95, 'wink_ting', 0.3], [35.3, 'pop_cute', 0.25], [37.5, 'loop_whoosh', 0.35],
];

/** Sapuan bulat antar klip */
const Wipe: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      {CUTS.slice(1, -1).map((cut, i) => {
        const d = Math.abs(f - cut);
        return d > 7 ? null : <div key={cut} style={{position: 'absolute', left: 540, top: 960, width: 2400, height: 2400, marginLeft: -1200, marginTop: -1200, borderRadius: '50%', border: `14px solid ${OL}`, background: BG_COLOR[i + 1], transform: `scale(${1 - d / 8})`}} />;
      })}
    </>
  );
};

export const Video: React.FC = () => {
  const g = useCurrentFrame();
  const i = Math.max(0, CUTS.findIndex((cut) => g < cut) - 1);
  const Scene = SCENES[i];
  // 0,4 dtk terakhir kembali ke komposisi pembuka supaya loop mulus
  const loop = clip(g, TOTAL_FRAMES - 12, TOTAL_FRAMES - 1);
  return (
    <AbsoluteFill style={{fontFamily: 'Nunito, "Arial Rounded MT Bold", Arial, sans-serif'}}>
      <Scene f={g - CUTS[i]} g={g} />
      {loop > 0 && <AbsoluteFill style={{opacity: loop}}><C1 f={0} g={0} /></AbsoluteFill>}
      <Wipe />
      <Captions />
      <Audio src={staticFile('narasi.mp3')} />
      {[...SFX.filter((s) => s[2] > 0), ...CUTS.slice(1, -1).map((cut) => [(cut - 7) / 30, 'whoosh_trans', 0.3] as [number, string, number])].map(([t, n, v], k) => (
        <Sequence key={k} from={sec(t)}><Audio src={staticFile(`sfx/${n}.wav`)} volume={v} /></Sequence>
      ))}
    </AbsoluteFill>
  );
};
