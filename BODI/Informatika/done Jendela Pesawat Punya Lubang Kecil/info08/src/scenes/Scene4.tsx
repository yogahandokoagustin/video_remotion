import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Actor, Stickman} from '../Stickman';
import {talkPose} from '../poses';
import {Defs, Tag, Vignette, mouthAt, W, H, FPS, IMPACT} from '../common';
import {T} from '../timing';
import {speaking} from '../captions';
import {lerp, prog} from '../utils';

const T0 = 26.33;

const Pane: React.FC<{z: number; w: number; h: number; thick: number; col: string; label: string; hole?: boolean; op: number}> = ({z, w, h, thick, col, label, hole, op}) => (
  <div style={{position: 'absolute', left: 540 - w / 2, top: 300 - h / 2, width: w, height: h, transform: `translateZ(${z}px)`, opacity: op, background: col, border: `${thick}px solid rgba(160,220,255,0.9)`, boxShadow: '0 0 40px rgba(80,180,255,0.5)', borderRadius: 18}}>
    {hole && <div style={{position: 'absolute', left: w / 2 - 14, top: h - 120, width: 28, height: 28, borderRadius: 14, background: '#02060c', boxShadow: '0 0 20px #2ff7ff', border: '4px solid #2ff7ff'}} />}
    <div style={{position: 'absolute', left: 14, top: 10, fontFamily: IMPACT, fontSize: 40, color: '#fff', textShadow: '0 0 8px #000, 0 0 3px #000'}}>{label}</div>
  </div>
);

/** ANS03-C4 — Jembatan 'You see...': X-ray 3 lapis akrilik (cutaway 3D berputar); kacamata Bodi memantulkan 3 lapis kaca */
export const Scene4: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const g = T0 + t;
  const dark = 0.6 * (1 - prog(f, 9, 24)); // hening 0,3 dtk
  const rot = lerp(g, T.s4.glint1, T.s4.glint2 + 1.5, -6, -36);
  const gl = (t0: number) => ((g - t0) / 0.6 >= 0 && (g - t0) / 0.6 <= 1 ? (g - t0) / 0.6 : -1);
  const glint = Math.max(gl(T.s4.glint1), gl(T.s4.glint2));
  const o1 = prog(g, T.s4.l1, T.s4.l1 + 0.3), o2 = prog(g, T.s4.l2, T.s4.l2 + 0.3), o3 = prog(g, T.s4.l3, T.s4.l3 + 0.3);
  const layers = (o1 > 0.5 ? 1 : 0) + (o2 > 0.5 ? 1 : 0) + (o3 > 0.5 ? 1 : 0);

  return (
    <div style={{width: W, height: H, background: '#05080f', overflow: 'hidden', position: 'relative'}}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>
        <Defs />
        <Actor x={540} y={470 + 294 * 4.4} s={4.4} contact={false}>
          <Stickman pose={talkPose(f)} frame={f} mouth={mouthAt(speaking(g), f)} glint={glint} />
          {/* pantulan 3 lapis kaca di lensa */}
          {[-26, 26].map((lx, k) => (
            <g key={k}>
              <clipPath id={`l3${k}`}><rect x={lx - 20} y={-310} width={40} height={32} rx={9} /></clipPath>
              <g clipPath={`url(#l3${k})`} opacity={0.85}>
                {[0, 1, 2].map((i) => i < layers && <rect key={i} x={lx - 15 + i * 11} y={-308} width={i === 0 ? 7 : 3} height={28} fill={['#46a0ff', '#8ad0ff', '#d0efff'][i]} />)}
              </g>
            </g>
          ))}
        </Actor>
      </svg>
      <div style={{position: 'absolute', left: 0, top: 880, width: W, height: 640, background: '#05080f', perspective: 1800, perspectiveOrigin: '50% 40%'}}>
        <div style={{position: 'absolute', inset: 0, transformStyle: 'preserve-3d', transform: `rotateY(${rot}deg)`}}>
          <Pane z={-170} w={420} h={480} thick={20} col="rgba(70,140,220,0.30)" label="LUAR (TEBAL)" op={Math.max(o1, 0.18)} />
          <Pane z={0} w={420} h={480} thick={7} col="rgba(110,180,255,0.20)" label="TENGAH + LUBANG" hole op={Math.max(o2, 0.18)} />
          <Pane z={170} w={420} h={480} thick={7} col="rgba(150,210,255,0.18)" label="DALAM" op={Math.max(o3, 0.18)} />
        </div>
      </div>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>
        <Defs />
        <rect y={1500} width={W} height={H - 1500} fill="#05080f" />
        <rect width={W} height={H} fill="#000" opacity={dark} />
        <Vignette warm={0} />
        <Tag x={W / 2} y={860} text={layers >= 3 ? '3 LAPIS AKRILIK' : 'BUKAN 1 LEMBAR'} size={90} fill="#8ad0ff" op={prog(g, T.s4.glint1, T.s4.glint1 + 0.3)} />
      </svg>
    </div>
  );
};
