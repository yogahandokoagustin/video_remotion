import React from 'react';
import {AbsoluteFill, Audio, Sequence, spring, staticFile, useCurrentFrame} from 'remotion';
import {createTikTokStyleCaptions} from '@remotion/captions';
import {BonengRigCharacter, ArmPose, EyeKind, BrowKind} from './BonengRig';
import {CAPTIONS, SCENE_BOUNDS as B, AUDIO_DURATION_SEC} from './data';
import {FPS} from './utils';
import {Bag, BangBurst, BgBurst, BgConfetti, BgRoom, BgSpeed, ChipBurst, OL, Pill, Rings, SubscribeButton, clamp} from './Scenes';

const TOTAL = Math.ceil(AUDIO_DURATION_SEC * FPS);
const OV = 6; // frame crossfade antar adegan
// ---- Aturan layout (dari panduan tabel): caption bawah 38px/bottom 135px, prop mengambang top 255px, Boneng tengah-bawah
const CAPTION_FONT = 38, CAPTION_BOTTOM = 135, PROP_TOP = 255;
const BONENG = {x: 540, y: 860, s: 1.05};

/** detik awal kata (mengandung `sub`) di dalam adegan i */
const T = (i: number, sub: string, nth = 0): number => {
  const hits = CAPTIONS.filter((c) => c.startMs >= B[i] * 1000 - 50 && c.startMs < B[i + 1] * 1000 && c.text.toLowerCase().includes(sub.toLowerCase()));
  if (!hits[nth]) throw new Error(`Kata "${sub}" tidak ditemukan di adegan ${i + 1}`);
  return hits[nth].startMs / 1000;
};

type Beat = {t: number; arms: ArmPose; eyes: EyeKind; brows: BrowKind};
type Sfx = {t: number; name: string; vol: number};

// ===== Timeline ekspresi Boneng (sinkron kata) =====
const BEATS: Beat[] = [
  // C1 Hook: kaget (arms_surprised tidak ada di rig -> arms_cheerful = tangan terangkat kaget)
  {t: 0, arms: 'cheerful', eyes: 'surprised', brows: 'raised'},
  {t: T(0, 'makin'), arms: 'thinking', eyes: 'half', brows: 'neutral'},
  {t: T(0, 'keras'), arms: 'cheerful', eyes: 'surprised', brows: 'raised'},
  // C2 The Turn: tegang pelan-pelan
  {t: B[1], arms: 'thinking', eyes: 'half', brows: 'raised'},
  {t: T(1, 'gerakan'), arms: 'thinking', eyes: 'happy_arc', brows: 'cheerful'},
  // C3 Body 1: KRESEK kaget
  {t: B[2], arms: 'wave', eyes: 'surprised', brows: 'raised'},
  {t: T(2, 'sekeras'), arms: 'wave', eyes: 'closed', brows: 'raised'},
  {t: T(2, 'suara'), arms: 'wave', eyes: 'surprised', brows: 'raised'},
  // C4 Body 2: putus asa -> jurus pamungkas
  {t: B[3], arms: 'point', eyes: 'half', brows: 'raised'},
  {t: T(3, 'jurus'), arms: 'point', eyes: 'closed', brows: 'raised'},
  {t: T(3, 'detik'), arms: 'point', eyes: 'surprised', brows: 'raised'},
  // C5 Payoff
  {t: B[4], arms: 'cheerful', eyes: 'surprised', brows: 'raised'},
  {t: T(4, 'semua'), arms: 'cheerful', eyes: 'happy_arc', brows: 'cheerful'},
  // C6 CTA
  {t: B[5], arms: 'peace', eyes: 'wink', brows: 'cheerful'},
  {t: T(5, 'pura-pura'), arms: 'peace', eyes: 'half', brows: 'raised'},
  {t: T(5, 'cuma'), arms: 'peace', eyes: 'wink', brows: 'cheerful'},
];

// ===== SFX lucu: tiap transisi adegan + tiap perubahan ekspresi =====
const SFX: Sfx[] = [
  {t: 0.0, name: 'pop_cute', vol: 0.55},
  {t: 0.35, name: 'plastic_crinkle_loud', vol: 0.4},
  {t: T(0, 'makin'), name: 'sparkle_chime', vol: 0.35},
  {t: T(0, 'keras'), name: 'plastic_crinkle_loud', vol: 0.45},
  {t: T(0, 'kresek'), name: 'boing_fun', vol: 0.4},
  // C2
  {t: B[1] - 0.05, name: 'whoosh_trans', vol: 0.5},
  {t: T(1, 'ruangan'), name: 'tension_tick', vol: 0.4},
  {t: T(1, 'membuka'), name: 'slow_crinkle_stretch', vol: 0.4},
  {t: T(1, 'gerakan'), name: 'sparkle_chime', vol: 0.35},
  // C3
  {t: B[2] - 0.05, name: 'whoosh_trans', vol: 0.5},
  {t: T(2, 'plastik'), name: 'pop_cute', vol: 0.4},
  {t: T(2, 'kresek'), name: 'firecracker_crinkle', vol: 0.5},
  {t: T(2, 'kresek') + 0.45, name: 'boing_fun', vol: 0.35},
  {t: T(2, 'petasan'), name: 'firecracker_crinkle', vol: 0.5},
  {t: T(2, 'ditarik'), name: 'plastic_crinkle_loud', vol: 0.4},
  {t: T(2, 'pelan'), name: 'bonk', vol: 0.45},
  // C4
  {t: B[3] - 0.05, name: 'whoosh_trans', vol: 0.5},
  {t: T(3, 'putus'), name: 'bonk', vol: 0.45},
  {t: T(3, 'jurus'), name: 'charge_up_whoosh', vol: 0.5},
  {t: T(3, 'detik'), name: 'fast_rip', vol: 0.6},
  {t: T(3, 'biar'), name: 'pop_cute', vol: 0.4},
  // C5
  {t: B[4] - 0.05, name: 'whoosh_trans', vol: 0.5},
  {t: T(4, 'hasilnya'), name: 'boing_fun', vol: 0.4},
  {t: T(4, 'kebuka'), name: 'pop_cute', vol: 0.5},
  {t: T(4, 'keripiknya'), name: 'confetti_pop', vol: 0.55},
  {t: T(4, 'keripiknya') + 0.1, name: 'chip_rain', vol: 0.45},
  {t: T(4, 'kembang'), name: 'sparkle_chime', vol: 0.4},
  // C6
  {t: B[5] - 0.05, name: 'whoosh_trans', vol: 0.5},
  {t: T(5, 'subscribe'), name: 'subscribe_ding', vol: 0.45},
  {t: T(5, 'pura-pura'), name: 'gasp_wow', vol: 0.25},
  {t: T(5, 'batuk'), name: 'fake_cough', vol: 0.55},
  {t: T(5, 'cuma'), name: 'sparkle_chime', vol: 0.35},
];

const SCENE_FRAMES = B.slice(0, 6).map((s, i) => ({from: i === 0 ? 0 : Math.round(s * FPS) - OV, start: Math.round(s * FPS), end: i === 5 ? TOTAL : Math.round(B[i + 1] * FPS)}));

const Layer: React.FC<{i: number; children: (p: {sf: number; gf: number; dur: number}) => React.ReactNode}> = ({i, children}) => {
  const lf = useCurrentFrame();
  const sc = SCENE_FRAMES[i];
  const gf = sc.from + lf;
  const op = i === 0 ? 1 : clamp(lf, 0, OV);
  return <AbsoluteFill style={{opacity: op}}>{children({sf: gf - sc.start, gf, dur: sc.end - sc.start})}</AbsoluteFill>;
};

const prop = (child: React.ReactNode, extra: React.CSSProperties = {}) => (
  <div style={{position: 'absolute', top: PROP_TOP, left: 0, width: '100%', display: 'flex', justifyContent: 'center', ...extra}}>{child}</div>
);
const decay = (t: number, times: number[], k = 7) => Math.max(0, ...times.map((x) => (t >= x ? Math.exp(-(t - x) * k) : 0)));

// Waktu penting adegan
const C3_PULLS = [T(2, 'plastik'), T(2, 'kresek'), T(2, 'petasan'), T(2, 'ditarik'), T(2, 'pelan')];
const C4_CHARGE = T(3, 'jurus'), C4_SNAP = T(3, 'detik');
const C5_OPEN = T(4, 'kebuka'), C5_ERUPT = T(4, 'keripiknya');

const SceneBg: React.FC<{i: number}> = ({i}) => (
  <Layer i={i}>
    {({sf, gf, dur}) => {
      const t = gf / FPS;
      const z = clamp(sf, 0, dur, [0, 0.07]);
      if (i === 0)
        return (<>
          <BgRoom tone="night" f={gf} zoom={z} />
          {prop(<div style={{position: 'relative', transform: `translateY(${Math.sin(gf * 0.09) * 14}px) rotate(${Math.sin(gf * 0.7) * 2.5}deg)`}}><Rings f={gf} cx={190} cy={266} /><Bag w={380} glow={0.9} /></div>)}
          <Pill text="KRESEK KENCENG!" f={sf} />
        </>);
      if (i === 1) {
        const stretch = clamp(t, T(1, 'membuka'), T(1, 'gerakan'));
        return (<>
          <BgRoom tone="hush" f={gf} zoom={z * 1.4} />
          {prop(<div style={{position: 'relative', transform: `rotate(${-6 + stretch * 3}deg)`}}><Bag w={380} stretch={stretch} />
            {[0, 1, 2].map((k) => { const p = ((gf * 0.012 + k * 0.33) % 1); return <div key={k} style={{position: 'absolute', left: 380 + k * 34, top: 40 + p * 160, width: 26, height: 38, borderRadius: '50% 50% 50% 50% / 62% 62% 38% 38%', background: '#6EC1F5', border: `5px solid ${OL}`, opacity: 1 - p}} />; })}</div>)}
          <Pill text="SSHH... PELAN-PELAN" f={sf} />
        </>);
      }
      if (i === 2) {
        const p = decay(t, C3_PULLS, 5);
        const shake = Math.sin(gf * 2.4) * 22 * decay(t, C3_PULLS, 8);
        return (<div style={{position: 'absolute', inset: 0, transform: `translate(${shake}px, ${Math.cos(gf * 2.9) * 12 * decay(t, C3_PULLS, 8)}px)`}}>
          <BgBurst f={gf} pulse={p} />
          {prop(<BangBurst p={p} text="KRESEK!" />, {top: PROP_TOP - 40})}
          <Pill text="SEMUA MENOLEH!" f={sf} />
        </div>);
      }
      if (i === 3) {
        const charge = clamp(t, C4_CHARGE, C4_SNAP);
        const flash = t >= C4_SNAP ? Math.max(0, 1 - (t - C4_SNAP) / 0.22) : 0;
        const open = t >= C4_SNAP ? 1 : 0;
        return (<>
          <BgSpeed f={gf} charge={t >= C4_SNAP ? 1 : charge} flash={flash} />
          {prop(<div style={{transform: `translateX(${Math.sin(gf * 3) * 10 * charge}px) rotate(${(open ? -14 : 0) + Math.sin(gf * 2) * 3}deg) scale(${1 + charge * 0.12})`}}><Bag w={380} glow={open ? 0.4 : charge} open={open} /></div>)}
          <Pill text="JURUS PAMUNGKAS" f={sf} />
        </>);
      }
      if (i === 4) {
        const open = t >= C5_OPEN ? 1 : 0;
        return (<>
          <BgConfetti f={gf} />
          {prop(<div style={{transform: `rotate(${open ? 12 : 0}deg) scale(${open ? 0.9 : 1})`}}><Bag w={380} open={open} /></div>)}
          <Pill text="KERIPIK MELEDAK!" f={sf} />
        </>);
      }
      return (<>
        <BgRoom tone="cozy" f={gf} zoom={z * 0.5} />
        {prop(<div style={{transform: `translateY(${Math.sin(gf * 0.1) * 12}px)`}}><SubscribeButton f={gf} /></div>, {top: PROP_TOP + 120})}
        <Pill text="UHUK! UHUK!" f={sf} />
      </>);
    }}
  </Layer>
);

const Boneng: React.FC = () => {
  const gf = useCurrentFrame();
  const t = gf / FPS;
  let bi = 0;
  BEATS.forEach((b, k) => { if (b.t <= t) bi = k; });
  const beat = BEATS[bi];
  const dt = Math.max(0, gf - Math.round(beat.t * FPS));
  const pop = spring({frame: dt, fps: FPS, config: {damping: 7, stiffness: 190}, durationInFrames: 24});
  const sceneIdx = Math.max(0, B.slice(0, 6).filter((s) => s <= t).length - 1);
  const shake = sceneIdx === 2 ? Math.sin(gf * 2.4) * 16 * decay(t, C3_PULLS, 8) : 0;
  const shakeC4 = sceneIdx === 3 && t >= C4_CHARGE && t < C4_SNAP ? Math.sin(gf * 3.2) * 6 * clamp(t, C4_CHARGE, C4_SNAP) : 0;
  const sf = gf - SCENE_FRAMES[sceneIdx].start;
  return (
    <AbsoluteFill style={{transformOrigin: '540px 1866px', transform: `translateY(${-34 * (1 - pop)}px) scale(${1 + 0.07 * (1 - pop)})`}}>
      <BonengRigCharacter {...BONENG} frame={Math.max(0, sf)} globalFrame={gf} arms={beat.arms} eyes={beat.eyes} brows={beat.brows} shake={shake + shakeC4} talking />
    </AbsoluteFill>
  );
};

const Captions: React.FC = () => {
  const {pages} = React.useMemo(() => createTikTokStyleCaptions({captions: CAPTIONS, combineTokensWithinMilliseconds: 900}), []);
  return (
    <>
      {pages.map((page, i) => {
        const from = Math.round((page.startMs / 1000) * FPS);
        const end = i < pages.length - 1 ? Math.round((pages[i + 1].startMs / 1000) * FPS) : TOTAL;
        return (
          <Sequence key={i} from={from} durationInFrames={Math.max(1, end - from)} layout="none">
            <CaptionPage page={page} />
          </Sequence>
        );
      })}
    </>
  );
};

const CaptionPage: React.FC<{page: ReturnType<typeof createTikTokStyleCaptions>['pages'][number]}> = ({page}) => {
  const lf = useCurrentFrame();
  const now = page.startMs + (lf / FPS) * 1000;
  return (
    <div style={{position: 'absolute', left: 0, bottom: CAPTION_BOTTOM, width: '100%', display: 'flex', justifyContent: 'center', padding: '0 60px', boxSizing: 'border-box'}}>
      <div style={{whiteSpace: 'pre', textAlign: 'center', textTransform: 'lowercase', fontFamily: "'DejaVu Sans', Arial, sans-serif", fontWeight: 800, fontSize: CAPTION_FONT, lineHeight: 1.25}}>
        {page.tokens.map((tk, k) => {
          const active = tk.fromMs <= now && tk.toMs > now;
          const lead = tk.text.match(/^\s*/)![0];
          const word = tk.text.slice(lead.length);
          return (
            <React.Fragment key={k}>
              <span>{lead}</span>
              <span style={{color: active ? '#FFD93D' : '#FFFFFF', WebkitTextStroke: `7px ${OL}`, paintOrder: 'stroke fill', textShadow: `0 3px 0 ${OL}`, display: 'inline-block', transform: active ? 'scale(1.12)' : 'scale(1)'}}>{word}</span>
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};

export const BonengCiki: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: '#000'}}>
    <Audio src={staticFile('narasi.mp3')} />
    {SFX.map((s, k) => (
      <Sequence key={k} from={Math.max(0, Math.round(s.t * FPS))} layout="none">
        <Audio src={staticFile(`sfx/${s.name}.wav`)} volume={s.vol} />
      </Sequence>
    ))}
    {SCENE_FRAMES.map((sc, i) => (
      <Sequence key={i} from={sc.from} durationInFrames={sc.end - sc.from} layout="none"><SceneBg i={i} /></Sequence>
    ))}
    <Boneng />
    <Sequence from={SCENE_FRAMES[4].from} durationInFrames={SCENE_FRAMES[4].end - SCENE_FRAMES[4].from} layout="none">
      <Layer i={4}>{({gf}) => <ChipBurst t={gf / FPS - C5_ERUPT} />}</Layer>
    </Sequence>
    <Captions />
  </AbsoluteFill>
);
