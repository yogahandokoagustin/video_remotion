import React from 'react';
import {useCurrentFrame} from 'remotion';
import {SceneLayout} from '../SceneLayout';
import {Actor, Stickman, Pose, Eye} from '../Stickman';
import {walkPose, walkY, runPose, runY, gaitSpeed, IDLE} from '../poses';
import {Riverside, Foreground, Park} from '../Env';
import {Bridge, Column, Wagon, Swing, Splash, Magnifier, Placard, AnchorPlate, deckY, marchSpeed} from '../Broughton';
import {Arrow} from '../Taipei';
import {handW} from '../layout';
import {GROUND_Y, lerp, lin, prog, track} from '../utils';

const SP = marchSpeed(2, 0.5, 0.5);

export const Scene4: React.FC = () => {
  const f = useCurrentFrame();
  const A = lerp(f, 30, 200, 20, 150);
  const step = Math.PI / SP; // jarak antar hentakan (frame)
  const n = Math.min(10, Math.floor(f / step));
  const last = n * step;
  const cam = {fx: track(f, [[0, 540], [221, 480]]), fy: track(f, [[0, 960], [221, 920]]), z: track(f, [[0, 1], [221, 1.35]])};
  const grid: React.ReactNode[] = [];
  for (let i = -4; i < 20; i++) grid.push(<line key={`v${i}`} x1={i * 80} y1={-500} x2={i * 80} y2={2300} stroke="#5de6ff" strokeWidth={1.5} opacity={0.12} />);
  for (let j = -6; j < 30; j++) grid.push(<line key={`h${j}`} x1={-300} y1={j * 80} x2={1400} y2={j * 80} stroke="#5de6ff" strokeWidth={1.5} opacity={0.12} />);
  const cy = (x: number) => 700 + 200 * (1 - Math.pow((x - 540) / 540, 2));
  const links = Array.from({length: 22}).map((_, i) => {
    const x = -20 + (i / 21) * 1120;
    const ang = (Math.atan2(cy(x + 5) - cy(x - 5), 10) * 180) / Math.PI;
    return i % 2 ? <ellipse key={i} cx={x} cy={cy(x)} rx={30} ry={8} fill="none" stroke="#9fe7ff" strokeWidth={5} transform={`rotate(${ang} ${x} ${cy(x)})`} /> : <ellipse key={i} cx={x} cy={cy(x)} rx={34} ry={18} fill="none" stroke="#5de6ff" strokeWidth={8} transform={`rotate(${ang} ${x} ${cy(x)})`} />;
  });
  const wave: string[] = [];
  for (let x = -50; x <= 1130; x += 10) wave.push(`${x},${1120 + A * Math.sin((2 * Math.PI * x) / 220 - f * 0.384)}`);
  const lens: string[] = [];
  for (let i = 0; i <= 10; i++) lens.push(`${143 + i * 5.6},${889 + (A / 150) * 18 * Math.sin(i * 1.0 - f * 0.384)}`);
  return (
    <SceneLayout index={3} cam={cam}>
      <defs>
        <linearGradient id="bpG2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#081428" />
          <stop offset="1" stopColor="#12305a" />
        </linearGradient>
      </defs>
      <rect x={-1300} y={-900} width={4800} height={3400} fill="url(#bpG2)" />
      {grid}
      {links}
      <polyline points={wave.join(' ')} fill="none" stroke="#43d9ff" strokeWidth={16} opacity={0.25} strokeLinejoin="round" />
      <polyline points={wave.join(' ')} fill="none" stroke="#43d9ff" strokeWidth={7} strokeLinejoin="round" />
      {Array.from({length: n}).map((_, i) => (
        <circle key={i} cx={540} cy={900} r={70 + i * 30} fill="none" stroke="#5de6ff" strokeWidth={4} opacity={0.5} />
      ))}
      {n > 0 && <circle cx={540} cy={900} r={70 + (n - 1) * 30 + (f - last) * 4} fill="none" stroke="#ffd23f" strokeWidth={6} opacity={Math.max(0, 1 - (f - last) / 14)} />}
      <Actor x={210} y={GROUND_Y} contact>
        <Stickman pose={{armL: -6, bendL: 8, armR: 95 + 3 * Math.sin(f * 0.2), bendR: 0, legL: 0, legR: 0}} eye="normal" mouth={0.3 + 0.3 * Math.sin(f * 0.5)} frame={f} />
      </Actor>
      <rect x={140} y={866} width={62} height={46} rx={10} fill="rgba(10,40,70,0.7)" />
      <polyline points={lens.join(' ')} fill="none" stroke="#5de6ff" strokeWidth={4} strokeLinecap="round" />
    </SceneLayout>
  );
};
