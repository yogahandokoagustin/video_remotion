import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Actor, Stickman, Pose} from './Stickman';
import {IDLE} from './poses';
import {lerp, prog, track} from './utils';
import {Building, Cam, Mini, Panel, Svg, Txt, cue, mod, mouthAt, pop, reach} from './common';

type P = {g0: number};
const WIDE = {x: -400, width: 2800};

/* ═══ C06 Pivot "Namun masalahnya...": close-up kacamata berkilau, lantai dasar terkubur ═══ */
export const C6: React.FC<P> = ({g0}) => {
  const f = useCurrentFrame();
  const n = cue('Namun', 6);
  const glint = Math.max(0, Math.sin(prog(f, n + 2, n + 34) * Math.PI));
  const bury = prog(f, cue('terkubur', 6) - 10, cue('terkubur', 6) + 25);
  const z = track(f, [[0, 2.0], [n + 40, 2.0], [n + 120, 1.0], [193, 1.0]]);
  const fx = track(f, [[0, 420], [n + 40, 420], [n + 120, 960]]);
  const fy = track(f, [[0, 500], [n + 40, 500], [n + 120, 540]]);
  const pose: Pose = {...IDLE, armR: 40, bendR: 70, armL: -8, bendL: 20, tilt: -3};
  return (
    <Svg>
      <Cam z={z} fx={fx} fy={fy}>
        <rect {...WIDE} y={-300} height={1100} fill="#bfe3f7" />
        <rect {...WIDE} y={780} height={400} fill="#b8b3a6" />
        {[900, 1330, 1760].map((x, i) => (
          <Building key={x} cx={x} yb={780} w={380} floors={3} fh={100} wall={['#b5503b', '#c98a4a', '#8a6a9a'][i]} side="#5e3b30" roof="#3a2620" f={f} />
        ))}
        <rect x={700} y={780 - 105 * bury} width={1500} height={105 * bury + 40} fill="#d8c08a" stroke="#14141a" strokeWidth={4} />
        <rect x={700} y={780 - 105 * bury - 14} width={1500} height={16} fill="#9a9a9a" stroke="#14141a" strokeWidth={3} />
        <Txt x={1330} y={640} size={56} scale={pop(f, cue('terkubur', 6))} fill="#ff5a4d">Lantai dasar terkubur!</Txt>
        <Actor x={420} y={820} s={1.05} contact>
          <Stickman pose={pose} frame={f} mouth={mouthAt(g0 + f)} />
          <g transform={`translate(26 -294) rotate(${glint * 90}) scale(${glint * 1.8})`}>
            <polygon points="0,-34 7,-7 34,0 7,7 0,34 -7,7 -34,0 -7,-7" fill="#ffffff" stroke="#ffd23f" strokeWidth={3} />
          </g>
        </Actor>
      </Cam>
    </Svg>
  );
};

/* ═══ C07 Pemilik menolak (X), lalu ide mustahil: angkat gedungnya ═══ */
export const C7: React.FC<P> = ({g0}) => {
  const f = useCurrentFrame();
  const no = cue('menolak', 7);
  const idea = cue('Maka', 7);
  const swing = 32 * Math.sin(f * 0.11) * (1 - prog(f, idea, idea + 20));
  const up = prog(f, idea + 20, 280) * 70;
  const xo = pop(f, no) * (1 - prog(f, idea, idea + 14));
  const L = reach('R', 150, -330);
  const pose: Pose = {...IDLE, armR: lerp(f, idea + 10, idea + 30, 6, 105), bendR: 4, armL: -8, bendL: 20, tilt: 3};
  const shake = (i: number) => Math.sin(f * 0.5 + i) * 6 * prog(f, no - 10, no + 30) * (1 - prog(f, idea, idea + 10));
  void L;
  return (
    <Svg>
      <rect {...WIDE} y={-300} height={1100} fill="#bfe3f7" />
      <rect {...WIDE} y={800} height={400} fill="#b8b3a6" />
      <Building cx={560} yb={800 - up} w={420} floors={4} fh={100} f={f} guests />
      <g transform={`translate(760 0)`}>
        <line x1={0} y1={40} x2={0} y2={150} stroke="#4a4f59" strokeWidth={14} />
        <g transform={`rotate(${swing} 0 150)`}>
          <line x1={0} y1={150} x2={0} y2={520} stroke="#2b2f3a" strokeWidth={8} />
          <circle cx={0} cy={560} r={52} fill="#2b2f3a" stroke="#14141a" strokeWidth={5} />
        </g>
      </g>
      <g opacity={xo} stroke="#ff2d2d" strokeWidth={30} strokeLinecap="round">
        <line x1={470} y1={330} x2={870} y2={700} />
        <line x1={870} y1={330} x2={470} y2={700} />
      </g>
      {[0, 1, 2].map((i) => (
        <Mini key={i} x={1000 + i * 120 + shake(i)} y={830 + (i % 2) * 8} s={1.5} vest="#5b3d4a" hat="top" face={f > no ? 'angry' : 'neutral'} aL={-50} aR={50} flip={-1} />
      ))}
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${520 + i * 40} ${230 + (idea > 0 ? 0 : 0)})`} opacity={prog(f, idea + 20, idea + 40)}>
          <polyline points={`0,${70 - mod(f * 2 + i * 30, 90)} 24,${46 - mod(f * 2 + i * 30, 90)} 48,${70 - mod(f * 2 + i * 30, 90)}`} stroke="#3ecf5a" strokeWidth={12} fill="none" strokeLinecap="round" />
        </g>
      ))}
      <Actor x={1640} y={830} s={1.05} flip={-1} contact>
        <Stickman pose={pose} frame={f} eye={f > idea ? 'happy' : 'normal'} mouth={mouthAt(g0 + f)} />
      </Actor>
      <g transform={`translate(1560 ${430}) scale(${pop(f, idea)})`}>
        <circle r={46} fill="#ffe46b" stroke="#14141a" strokeWidth={5} />
        <rect x={-16} y={42} width={32} height={22} fill="#9aa3b2" stroke="#14141a" strokeWidth={4} />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <line key={i} x1={Math.cos(i * 1.05) * 62} y1={Math.sin(i * 1.05) * 62} x2={Math.cos(i * 1.05) * 84} y2={Math.sin(i * 1.05) * 84} stroke="#ffe46b" strokeWidth={7} strokeLinecap="round" />
        ))}
      </g>
    </Svg>
  );
};

/* ═══ C08 Desain alat: dongkrak sekrup, 6.000 untuk satu blok di Lake Street ═══ */
export const C8: React.FC<P> = ({g0}) => {
  const f = useCurrentFrame();
  const six = cue('enam', 8);
  const v = Math.round(6000 * prog(f, six, cue('Lake', 8)));
  const label = v >= 1000 ? `${Math.floor(v / 1000)}.${String(v % 1000).padStart(3, '0')}` : `${v}`;
  const ex = 26 * Math.sin(Math.min(1, f / 60) * Math.PI / 2) * (1 + 0.3 * Math.sin(f * 0.08));
  const pose: Pose = {...IDLE, armR: 100, bendR: 6, tilt: 3 * Math.sin(f * 0.2)};
  const rows = [{y: 880, s: 1.0}, {y: 800, s: 0.8}, {y: 730, s: 0.64}];
  return (
    <Svg>
      <rect {...WIDE} y={-100} height={1300} fill="#0c1a36" />
      <Panel x={60} y={40} w={560} h={350}>
        <g transform="translate(340 0)">
          <rect x={-60} y={78 - ex} width={120} height={20} rx={6} fill="#c0c8d4" stroke="#14141a" strokeWidth={4} />
          <rect x={-14} y={108} width={28} height={130} fill="#9aa3b2" stroke="#14141a" strokeWidth={4} />
          {[0, 1, 2, 3, 4, 5].map((k) => (
            <line key={k} x1={-14} y1={120 + k * 20 + (f % 20) * 0.2} x2={14} y2={128 + k * 20 + (f % 20) * 0.2} stroke="#4a4f59" strokeWidth={3} />
          ))}
          <rect x={-40} y={244} width={80} height={44} rx={8} fill="#6b7280" stroke="#14141a" strokeWidth={4} />
          <rect x={-80} y={300 + ex} width={160} height={20} rx={6} fill="#c0c8d4" stroke="#14141a" strokeWidth={4} />
          <line x1={-90 * Math.abs(Math.cos(f * 0.08))} y1={266} x2={90 * Math.abs(Math.cos(f * 0.08))} y2={266} stroke="#e8c43a" strokeWidth={9} strokeLinecap="round" />
        </g>
        <text x={120} y={105} fontFamily="Arial Black, Arial" fontSize={26} fill="#7fd0ff">pelat atas</text>
        <text x={110} y={190} fontFamily="Arial Black, Arial" fontSize={26} fill="#7fd0ff">sekrup</text>
        <text x={110} y={270} fontFamily="Arial Black, Arial" fontSize={26} fill="#7fd0ff">tuas</text>
      </Panel>
      <rect x={720} y={380} width={1140} height={600} rx={14} fill="#3b2a1a" stroke="#9fb3d1" strokeWidth={5} />
      <rect x={720} y={380} width={1140} height={40} fill="#6b4423" />
      {rows.map((r, ri) => (
        <g key={ri}>
          {Array.from({length: 12}).map((_, i) => {
            const x = 800 + i * (88 - ri * 8);
            const h = 150 * r.s;
            return (
              <g key={i} opacity={pop(f, 20 + i * 3 + ri * 6) > 0.2 ? 1 : 0.0}>
                <rect x={x - 24 * r.s} y={r.y - 8} width={48 * r.s} height={8} fill="#6b7280" stroke="#14141a" strokeWidth={2} />
                <rect x={x - 6 * r.s} y={r.y - h} width={12 * r.s} height={h} fill="#9aa3b2" stroke="#14141a" strokeWidth={2} />
                <rect x={x - 28 * r.s} y={r.y - h - 8} width={56 * r.s} height={9} fill="#6b7280" stroke="#14141a" strokeWidth={2} />
              </g>
            );
          })}
        </g>
      ))}
      <Mini x={1000} y={900} s={0.8} vest="#3d6fb5" hat="hard" rot={70} aR={110} />
      <Mini x={1500} y={905} s={0.7} vest="#e0a42b" hat="hard" rot={70} aR={110} />
      <Txt x={1290} y={330} size={110} scale={pop(f, six)} fill="#ffd23f">{label} dongkrak</Txt>
      <g transform={`translate(1660 190) scale(${pop(f, cue('Lake', 8))})`}>
        <rect x={-150} y={-44} width={300} height={70} rx={8} fill="#1b7a43" stroke="#fff" strokeWidth={5} />
        <text x={0} y={8} textAnchor="middle" fontFamily="Arial Black, Arial" fontSize={40} fill="#fff">Lake Street</text>
      </g>
      <Actor x={300} y={850} s={1.0} contact>
        <Stickman pose={pose} frame={f} eye={f > 40 ? 'happy' : 'normal'} mouth={mouthAt(g0 + f)} />
      </Actor>
    </Svg>
  );
};

/* ═══ C09 Operasi serentak: pandangan burung isometrik, peluit mandor, seperempat putaran ═══ */
export const C9: React.FC<P> = ({g0}) => {
  const f = useCurrentFrame();
  const t1 = cue('peluit', 9);
  const t2 = cue('putaran', 9);
  const t3 = cue('serentak', 9);
  const times = [t1 + 14, t2 + 6, t3, t3 + 40, t3 + 80];
  const turns = times.reduce((a, t) => a + prog(f, t, t + 10), 0);
  const ang = 90 * turns;
  const lift = 18 * turns;
  const ring = [t1, t3].map((t) => Math.max(0, f - t));
  const pose: Pose = {...IDLE, armR: 100, bendR: 6};
  const C = {x: 960, y: 620};
  const box = (h: number, lf: number) => {
    const L: [number, number] = [C.x - 320, C.y];
    const R: [number, number] = [C.x + 320, C.y];
    const T: [number, number] = [C.x, C.y - 160];
    const B: [number, number] = [C.x, C.y + 160];
    const up = (p: [number, number]) => `${p[0]},${p[1] - h - lf}`;
    const dn = (p: [number, number]) => `${p[0]},${p[1] - lf}`;
    return (
      <g opacity={0.6}>
        <polygon points={`${dn(L)} ${dn(B)} ${up(B)} ${up(L)}`} fill="#b5503b" stroke="#14141a" strokeWidth={4} />
        <polygon points={`${dn(R)} ${dn(B)} ${up(B)} ${up(R)}`} fill="#8a3b2b" stroke="#14141a" strokeWidth={4} />
        <polygon points={`${up(L)} ${up(T)} ${up(R)} ${up(B)}`} fill="#d8ae9a" stroke="#14141a" strokeWidth={4} />
      </g>
    );
  };
  return (
    <Svg>
      <rect {...WIDE} y={-100} height={1300} fill="#9fd3b0" />
      <polygon points={`${C.x},${C.y - 270} ${C.x + 540},${C.y} ${C.x},${C.y + 270} ${C.x - 540},${C.y}`} fill="#7a5a3a" stroke="#14141a" strokeWidth={6} />
      <g transform={`translate(${C.x} ${C.y}) scale(1 0.5) rotate(45)`}>
        {Array.from({length: 5}).map((_, r) =>
          Array.from({length: 5}).map((__, c) => {
            const x = -160 + c * 80;
            const y = -160 + r * 80;
            return (
              <g key={`${r}${c}`}>
                <circle cx={x} cy={y} r={20} fill="#c0c8d4" stroke="#14141a" strokeWidth={4} />
                <line x1={x} y1={y} x2={x + 44 * Math.cos((ang * Math.PI) / 180)} y2={y + 44 * Math.sin((ang * Math.PI) / 180)} stroke="#e8c43a" strokeWidth={8} strokeLinecap="round" />
                <circle cx={x + 62 * Math.cos(1 + c)} cy={y + 62 * Math.sin(1 + r)} r={14} fill={(r + c) % 2 ? '#3d6fb5' : '#e0a42b'} stroke="#14141a" strokeWidth={3} />
              </g>
            );
          }),
        )}
      </g>
      {box(260, lift)}
      <Mini x={1620} y={860} s={1.5} vest="#2f6b4a" hat="cap" aR={-120} aL={-20} flip={-1} />
      <circle cx={1596} cy={702} r={9} fill="#e8c43a" stroke="#14141a" strokeWidth={3} />
      {ring.map((r, i) => r > 0 && r < 40 ? <circle key={i} cx={1596} cy={702} r={10 + r * 6} fill="none" stroke="#fff" strokeWidth={6} opacity={1 - r / 40} /> : null)}
      <g transform={`translate(1360 300)`} opacity={pop(f, t2)}>
        <path d="M 0 0 L 70 0 A 70 70 0 0 1 0 70 Z" fill="#ffd23f" stroke="#14141a" strokeWidth={5} />
        <Txt x={110} y={64} size={44} anchor="start">¼ putaran</Txt>
      </g>
      <Actor x={300} y={850} s={1.0} contact>
        <Stickman pose={pose} frame={f} eye="happy" mouth={mouthAt(g0 + f)} />
      </Actor>
    </Svg>
  );
};

/* ═══ C10 Gedung naik milimeter demi milimeter, gelas kopi tak bergetar ═══ */
export const C10: React.FC<P> = ({g0}) => {
  const f = useCurrentFrame();
  const sc = f * 0.7;
  const L = reach('R', 40, -258);
  const sip = prog(f, cue('kopi', 10) - 6, cue('kopi', 10) + 14) * (1 - prog(f, cue('kopi', 10) + 30, cue('kopi', 10) + 50));
  const pose: Pose = {...IDLE, armR: lerp(sip, 0, 1, 70, L.a), bendR: lerp(sip, 0, 1, 40, L.b), armL: -8, bendL: 20};
  return (
    <Svg>
      <rect {...WIDE} y={-100} height={1300} fill="#f3e6cf" />
      <rect x={140} y={90} width={860} height={540} fill="#bfe3f7" stroke="#6b4423" strokeWidth={18} />
      <clipPath id="c10win"><rect x={140} y={90} width={860} height={540} /></clipPath>
      <g clipPath="url(#c10win)">
        {[0, 1].map((k) => (
          <g key={k} transform={`translate(0 ${mod(sc, 520) - 520 * (1 - k)})`}>
            {[0, 1, 2, 3, 4].map((i) => (
              <rect key={i} x={180 + i * 170} y={330 - (i % 3) * 60} width={120} height={300 + (i % 3) * 60} fill="#9fb3d1" stroke="#7d93b5" strokeWidth={3} />
            ))}
          </g>
        ))}
      </g>
      <line x1={570} y1={90} x2={570} y2={630} stroke="#6b4423" strokeWidth={14} />
      <rect x={1040} y={90} width={60} height={540} fill="#fff" stroke="#14141a" strokeWidth={4} />
      {Array.from({length: 27}).map((_, i) => {
        const y = 90 + mod(i * 20 + sc, 540);
        return <line key={i} x1={1040} y1={y} x2={1040 + (i % 5 === 0 ? 40 : 22)} y2={y} stroke="#ff4d3d" strokeWidth={3} />;
      })}
      <Txt x={1070} y={690} size={40}>mm</Txt>
      <rect x={0} y={760} width={1920} height={320} fill="#c0392b" />
      {Array.from({length: 20}).map((_, i) => (
        <rect key={i} x={i * 100} y={760} width={50} height={320} fill="#fff" opacity={0.25} />
      ))}
      <g transform="translate(1420 790)">
        <ellipse cx={0} cy={4} rx={190} ry={30} fill="#f4f4f4" stroke="#14141a" strokeWidth={5} />
        <path d="M -120 -190 L 120 -190 L 96 -20 Q 0 20 -96 -20 Z" fill="#ffffff" stroke="#14141a" strokeWidth={6} />
        <path d="M 120 -150 Q 200 -150 190 -90 Q 180 -50 100 -60" fill="none" stroke="#14141a" strokeWidth={10} />
        <ellipse cx={0} cy={-190} rx={120} ry={26} fill="#5a3216" stroke="#14141a" strokeWidth={5} />
        <ellipse cx={-30} cy={-194} rx={40} ry={7} fill="#8a5a33" />
        {[-40, 0, 40].map((x, i) => (
          <path key={i} d={`M ${x} -230 q -16 -30 0 -60 q 16 -30 0 -60`} fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.7} transform={`translate(${Math.sin(f * 0.05 + i) * 4} 0)`} />
        ))}
      </g>
      <Panel x={1330} y={90} w={500} h={260} fill="#0d1b33">
        <line x1={1360} y1={240} x2={1800} y2={240} stroke="#3ecf5a" strokeWidth={6} />
        <text x={1580} y={140} textAnchor="middle" fontFamily="Arial Black, Arial" fontSize={36} fill="#7fd0ff">getaran</text>
        <Txt x={1580} y={320} size={44} scale={pop(f, cue('gelas', 10))} fill="#3ecf5a">0</Txt>
      </Panel>
      <Actor x={800} y={850} s={1.0} contact>
        <Stickman pose={pose} frame={f} eye={sip > 0.4 ? 'happy' : 'wide'} mouth={mouthAt(g0 + f)} />
      </Actor>
    </Svg>
  );
};
