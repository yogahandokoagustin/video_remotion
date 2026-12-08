import React from 'react';
import {useCurrentFrame, useVideoConfig, spring} from 'remotion';
import {Actor, Stickman, Pose} from './Stickman';
import {IDLE} from './poses';
import {lerp, prog, track} from './utils';
import {Cam, FONT, Kingfisher, SfxTag, Svg, Train500, mod, mouthAt, reach} from './common';

type SceneProps = {g0: number};
const WIDE = {x: -700, width: 2500};

/* ───────────── C4: X-Ray pompa udara terowongan ───────────── */
export const Scene4: React.FC<SceneProps> = ({g0}) => {
  const f = useCurrentFrame();
  const noseX = track(f, [[0, 140], [60, 260], [150, 700], [204, 860]]);
  const press = prog(f, 60, 200);
  const burst = f >= 204 ? f - 204 : -1;
  const shake = burst >= 0 && burst < 18 ? Math.sin(f * 3) * 10 * (1 - burst / 18) : 0;
  const pistonX = 160 + (noseX - 140) * 0.95;
  const glint = Math.max(0, Math.sin(prog(f, 110, 138) * Math.PI));
  const pose: Pose = {...IDLE, armR: 150, bendR: 0, armL: -10, bendL: 20, lean: 2};
  return (
    <Svg>
      <defs>
        <linearGradient id="s4bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0a1730" />
          <stop offset="1" stopColor="#12294d" />
        </linearGradient>
        <linearGradient id="s4air" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ff2d2d" stopOpacity="0.95" />
          <stop offset="1" stopColor="#ff7a3d" stopOpacity="0" />
        </linearGradient>
        <pattern id="s4hatch" width="18" height="18" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="18" stroke="#3b5b8c" strokeWidth={4} />
        </pattern>
      </defs>
      <Cam z={track(f, [[0, 1.0], [245, 1.06]])} x={shake} y={shake * 0.6}>
        <rect {...WIDE} y={-300} height={2400} fill="url(#s4bg)" />
        {Array.from({length: 22}).map((_, i) => (
          <line key={i} x1={-700} y1={i * 90} x2={1800} y2={i * 90} stroke="#1d3557" strokeWidth={2} opacity={0.6} />
        ))}
        {/* terowongan potongan melintang */}
        <rect x={-100} y={540} width={1110} height={320} fill="#233a5e" stroke="#9fb3d1" strokeWidth={5} />
        <rect x={-100} y={540} width={1110} height={50} fill="url(#s4hatch)" />
        <rect x={-100} y={810} width={1110} height={50} fill="url(#s4hatch)" />
        <rect x={-100} y={590} width={1110} height={220} fill="#0b1424" />
        <rect x={998} y={520} width={34} height={360} fill="#9fb3d1" />
        {/* kereta bermuka tumpul */}
        <g>
          <path d={`M ${noseX - 1000} 630 L ${noseX - 40} 630 Q ${noseX} 630 ${noseX} 670 L ${noseX} 740 Q ${noseX} 780 ${noseX - 40} 780 L ${noseX - 1000} 780 Z`} fill="#f2f2ee" stroke="#14141a" strokeWidth={5} />
          <rect x={noseX - 1000} y={735} width={1000} height={16} fill="#1b5fb5" />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <rect key={i} x={noseX - 90 - i * 100} y={648} width={64} height={40} rx={8} fill="#274a73" />
          ))}
        </g>
        {/* dinding udara merah */}
        <rect x={noseX} y={592} width={30 + 230 * press} height={216} fill="url(#s4air)" />
        {[0, 1, 2, 3].map((k) => {
          const dx = mod(f * 3 + k * 45, 180);
          return <path key={k} d={`M ${noseX + 20 + dx} 600 Q ${noseX + 50 + dx} 700 ${noseX + 20 + dx} 800`} stroke="#ff7a59" strokeWidth={7} fill="none" opacity={(1 - dx / 180) * press} />;
        })}
        {burst >= 0 && (
          <g>
            <circle cx={1040} cy={700} r={30 + burst * 16} fill="none" stroke="#ffb13d" strokeWidth={18} opacity={Math.max(0, 1 - burst / 30)} />
            <circle cx={1040} cy={700} r={10 + burst * 9} fill="#ff5a3d" opacity={Math.max(0, 0.9 - burst / 22)} />
          </g>
        )}
        {/* analogi pompa sepeda */}
        <rect x={140} y={985} width={800} height={110} rx={14} fill="#0b1424" stroke="#9fb3d1" strokeWidth={6} />
        <rect x={pistonX} y={985} width={940 - pistonX} height={110} rx={10} fill="#ff3b30" opacity={0.15 + 0.65 * press} />
        <rect x={pistonX - 20} y={988} width={20} height={104} fill="#c0c8d4" stroke="#14141a" strokeWidth={3} />
        <line x1={pistonX - 20} y1={1040} x2={pistonX - 330} y2={1040} stroke="#c0c8d4" strokeWidth={14} strokeLinecap="round" />
        <rect x={pistonX - 346} y={990} width={20} height={100} rx={8} fill="#c0c8d4" stroke="#14141a" strokeWidth={3} />
        <rect x={940} y={1030} width={60} height={22} fill="#9fb3d1" />
        <Actor x={860} y={1440} s={1.3} flip={-1} contact>
          <Stickman pose={pose} frame={f} mouth={mouthAt(g0 + f)} />
          <g transform={`translate(26 -294) rotate(${glint * 90}) scale(${glint * 1.6})`}>
            <polygon points="0,-34 7,-7 34,0 7,7 0,34 -7,7 -34,0 -7,-7" fill="#ffffff" stroke="#ff7a59" strokeWidth={3} />
          </g>
        </Actor>
      </Cam>
      <SfxTag f={f} at={118} text="CHIME!" x={640} y={1150} rot={-8} size={74} color="#ffffff" />
      <SfxTag f={f} at={206} text="BOOM!" x={800} y={480} rot={8} size={130} color="#ff5a4d" dur={30} />
    </Svg>
  );
};

/* ───────────── C5: split Kingfisher vs Shinkansen ───────────── */
export const Scene5: React.FC<SceneProps> = ({g0}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const bx = track(f, [[0, 200], [130, 540]]);
  const by = track(f, [[0, 60], [40, 140], [130, 610], [219, 900]]);
  const rot = track(f, [[0, -40], [110, -6], [130, 0]]);
  const nx = track(f, [[0, -300], [219, 520]]);
  const L = reach('L', -16, -290);
  const R = reach('R', 16, -290);
  const pose: Pose = {...IDLE, armL: L.a, bendL: L.b, armR: R.a, bendR: R.b, tilt: 3 * Math.sin(f * 0.2)};
  const ripple = (d: number) => {
    const k = f - 128 - d;
    return k > 0 ? {rx: lerp(k, 0, 90, 10, 150), op: Math.max(0, 0.9 - k / 90)} : null;
  };
  const bird = (
    <g transform={`translate(${bx} ${by}) rotate(${rot})`}>
      <Kingfisher />
    </g>
  );
  return (
    <Svg>
      <defs>
        <linearGradient id="s5sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#a9e2ff" />
          <stop offset="1" stopColor="#effaff" />
        </linearGradient>
        <linearGradient id="s5water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3aa0d9" />
          <stop offset="1" stopColor="#1b6fa8" />
        </linearGradient>
        <linearGradient id="s5low" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0e1b33" />
          <stop offset="1" stopColor="#17304f" />
        </linearGradient>
        <clipPath id="s5above">
          <rect x={-800} y={-200} width={2700} height={840} />
        </clipPath>
        <clipPath id="s5below">
          <rect x={-800} y={640} width={2700} height={320} />
        </clipPath>
        <clipPath id="s5top">
          <rect x={0} y={0} width={1080} height={960} />
        </clipPath>
        <clipPath id="s5bottom">
          <rect x={0} y={960} width={1080} height={960} />
        </clipPath>
      </defs>
      <g clipPath="url(#s5top)">
        <rect x={0} y={0} width={1080} height={640} fill="url(#s5sky)" />
        {[60, 140, 930, 1010].map((x, i) => (
          <g key={x} transform={`translate(${x} 640)`}>
            <line x1={0} y1={0} x2={Math.sin(f * 0.05 + i) * 6} y2={-170 - i * 20} stroke="#3f7a3a" strokeWidth={9} strokeLinecap="round" />
            <ellipse cx={Math.sin(f * 0.05 + i) * 6} cy={-178 - i * 20} rx={9} ry={24} fill="#7a4a2a" />
          </g>
        ))}
        <rect x={0} y={640} width={1080} height={320} fill="url(#s5water)" />
        <g clipPath="url(#s5above)">{bird}</g>
        <g clipPath="url(#s5below)" opacity={0.6}>{bird}</g>
        {[0, 20, 40].map((d) => {
          const r = ripple(d);
          return r ? <ellipse key={d} cx={540} cy={646} rx={r.rx} ry={r.rx * 0.2} fill="none" stroke="#ffffff" strokeWidth={5} opacity={r.op} /> : null;
        })}
      </g>
      <g clipPath="url(#s5bottom)">
        <rect x={0} y={960} width={1080} height={960} fill="url(#s5low)" />
        {Array.from({length: 11}).map((_, i) => (
          <line key={i} x1={0} y1={960 + i * 90} x2={1080} y2={960 + i * 90} stroke="#1d3557" strokeWidth={2} opacity={0.6} />
        ))}
        <rect x={-100} y={1150} width={1300} height={290} fill="#233a5e" stroke="#9fb3d1" strokeWidth={5} />
        <rect x={-100} y={1190} width={1300} height={210} fill="#0b1424" />
        {[-3, -2, -1, 1, 2, 3].map((k) => {
          const y0 = 1330 - 40 + k * 30 + (k < 0 ? 0 : 48);
          return <path key={k} d={`M ${nx - 120} ${y0} Q ${nx + 260} ${y0 + (k < 0 ? -8 : 8)} ${nx + 640} ${y0 + (k < 0 ? -28 : 20)}`} fill="none" stroke="#7fd0ff" strokeWidth={5} opacity={0.55} strokeLinecap="round" />;
        })}
        <g transform={`translate(${nx} 1390) scale(0.9)`}>
          <Train500 />
        </g>
      </g>
      <rect x={0} y={952} width={1080} height={16} fill="#ffffff" />
      <Actor x={170} y={980} s={1.0}>
        <Stickman pose={pose} frame={f} eye="happy" mouth={mouthAt(g0 + f) * 0.5} />
        <g transform="translate(0 -293)" stroke="#14141a" strokeWidth={4}>
          <circle cx={-20} cy={0} r={27} fill="#2b2f3a" />
          <circle cx={20} cy={0} r={27} fill="#2b2f3a" />
          <rect x={-10} y={-8} width={20} height={16} fill="#2b2f3a" />
          <circle cx={-20} cy={0} r={14} fill="#58a6ff" />
          <circle cx={20} cy={0} r={14} fill="#58a6ff" />
        </g>
      </Actor>
      <SfxTag f={f} at={132} text="PLOOP!" x={820} y={560} rot={-6} size={90} color="#ffffff" />
      <SfxTag f={f} at={46} text="DING!" x={330} y={760} rot={8} size={80} />
    </Svg>
  );
};

/* ───────────── C6: hero shot senyap 300 km/jam ───────────── */
export const Scene6: React.FC<SceneProps> = ({g0}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const noseX = lerp(f, 0, 300, 890, -620);
  const sip = prog(f, 170, 200) * (1 - prog(f, 230, 260));
  const cup = reach('R', lerp(sip, 0, 1, 70, 34), lerp(sip, 0, 1, -236, -262));
  const pose: Pose = {...IDLE, armR: cup.a, bendR: cup.b, tilt: -4 * sip, armL: -8, bendL: 18};
  const tagPop = f >= 92 ? spring({frame: f - 92, fps, config: {damping: 8, stiffness: 200, mass: 0.6}}) : 0;
  const hx = 34 + (70 - 34) * (1 - sip);
  const hy = -262 + (-236 + 262) * (1 - sip);
  return (
    <Svg>
      <defs>
        <linearGradient id="s6sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffb27a" />
          <stop offset="1" stopColor="#ffe9cf" />
        </linearGradient>
        <clipPath id="s6clip">
          <rect x={-900} y={900} width={1790} height={420} />
        </clipPath>
      </defs>
      <Cam z={track(f, [[0, 1.0], [302, 1.05]])} y={track(f, [[0, 0], [302, -20]])}>
        <rect {...WIDE} y={-300} height={1700} fill="url(#s6sky)" />
        <circle cx={300} cy={640} r={120} fill="#fff3d6" opacity={0.85} />
        <path d="M -700 1200 Q -100 760 500 1000 Q 900 700 1700 1100 L 1700 1300 L -700 1300 Z" fill="#7da86a" stroke="#14141a" strokeWidth={4} />
        <path d="M 760 1300 L 760 1130 Q 760 1030 890 1030 Q 1020 1030 1020 1130 L 1020 1300 Z" fill="#14141a" stroke="#9a9a9a" strokeWidth={14} />
        {[40, 250, 470].map((x, i) => (
          <g key={x} transform={`translate(${x} 1300)`}>
            <rect y={-120} width={150} height={120} fill={['#f4e3b8', '#e8c9a0', '#d6e4c5'][i]} stroke="#14141a" strokeWidth={4} />
            <polygon points="-12,-120 75,-190 162,-120" fill="#b5503b" stroke="#14141a" strokeWidth={4} />
            <rect x={20} y={-92} width={38} height={38} fill="#bfe6ff" stroke="#14141a" strokeWidth={3} />
            <rect x={92} y={-92} width={38} height={38} fill="#bfe6ff" stroke="#14141a" strokeWidth={3} />
          </g>
        ))}
        <rect {...WIDE} y={1296} height={70} fill="#6fb35a" />
        <g clipPath="url(#s6clip)">
          <g transform={`translate(${noseX} 1295) scale(0.9)`}>
            <Train500 />
          </g>
        </g>
        <rect {...WIDE} y={1366} height={700} fill="#d9d2c4" />
        <rect {...WIDE} y={1366} height={20} fill="#b0a998" />
        <rect {...WIDE} y={1400} height={10} fill="#e8c43a" />
        <Actor x={760} y={1450} flip={-1} contact>
          <Stickman pose={pose} frame={f} eye={sip > 0.5 ? 'happy' : 'normal'} mouth={mouthAt(g0 + f)} />
          <g transform={`translate(${hx} ${hy})`}>
            <ellipse cx={0} cy={6} rx={34} ry={8} fill="#ffffff" stroke="#14141a" strokeWidth={3} />
            <path d="M -22 -26 L 22 -26 L 16 4 L -16 4 Z" fill="#ffffff" stroke="#14141a" strokeWidth={3} />
            <ellipse cx={0} cy={-26} rx={22} ry={6} fill="#a8641f" stroke="#14141a" strokeWidth={2} />
            {[-8, 8].map((dx, i) => (
              <path key={i} d={`M ${dx} -36 q -8 -16 0 -30 q 8 -14 0 -28`} fill="none" stroke="#ffffff" strokeWidth={5} strokeLinecap="round" opacity={0.7} transform={`translate(${Math.sin(f * 0.08 + i) * 3} 0)`} />
            ))}
          </g>
        </Actor>
        {f >= 92 && (
          <g transform={`translate(540 420) scale(${tagPop})`}>
            <text textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={120} fill="#ffffff" stroke="#000" strokeWidth={20} paintOrder="stroke" strokeLinejoin="round">300 KM/JAM</text>
          </g>
        )}
      </Cam>
      <SfxTag f={f} at={8} text="SHHH-WHOOSH" x={540} y={640} rot={-4} size={90} color="#ffffff" />
    </Svg>
  );
};
