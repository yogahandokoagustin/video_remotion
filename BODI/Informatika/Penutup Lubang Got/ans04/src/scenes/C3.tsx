import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Actor, Stickman} from '../Stickman';
import {IDLE} from '../poses';
import {clamp01, track} from '../utils';
import {Boom, Camera, GOLD, INK, ORANGE, RED, Skyline, Vignette, Worker} from '../world';
import {absSec, localFrame, talkAmount, wordAt} from '../data/clips';

/** ANS04-C3 - Medium shot meja proyek: Bodi mencoret kotak, menggambar lingkaran; kontraktor tertawa */
export const C3: React.FC = () => {
  const f = useCurrentFrame();
  const L = (s: number) => localFrame(2, s);
  const mouth = talkAmount(absSec(2, f));
  const zoom = track(f, [[0, 1.0], [L(21.6)-0, 1.1]]);
  const tCross = L(wordAt('mengganti'));
  const tCircle = L(wordAt('lingkaran'));
  const tLaugh = L(wordAt('kontraktor', 2));
  const tAccuse = L(wordAt('menuduh'));
  const tTap = L(20.62);

  const drawing = f > tCross && f < tCircle + 40;
  const bodiArmR = f < tTap - 22 ? (drawing ? 52 + 9 * Math.sin(f * 0.7) : 40) : track(f, [[tTap - 22, 60], [tTap - 6, 150], [tTap, 38], [tTap + 14, 38]]);
  const bodiPose = {...IDLE, armR: bodiArmR, bendR: 18, armL: -8, bendL: 14, tilt: f >= tAccuse ? -2 : 0};
  const laugh = f >= tLaugh && f < tAccuse;
  const bob = laugh ? Math.sin(f * 1.3) * 7 : 0;
  const anger = f >= tAccuse ? clamp01((f - tAccuse) / 12) : 0;
  const deskShake = f >= tTap && f < tTap + 10 ? Math.sin((f - tTap) * 2.4) * 9 : 0;

  const crossP = (k: number) => clamp01((f - (tCross + k * 11)) / 9);
  const circP = (k: number) => clamp01((f - (tCircle + k * 8)) / 16);
  const sq = [
    {x: 330, y: 1262},
    {x: 540, y: 1262},
    {x: 750, y: 1262},
  ];
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{background: '#cfe8ff'}}>
      <defs>
        <linearGradient id="c3sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8fd0ff" />
          <stop offset="1" stopColor="#e8f6ff" />
        </linearGradient>
      </defs>
      <Camera cx={540} cy={1060} zoom={zoom}>
        <rect x={-500} y={-300} width={2080} height={1500} fill="url(#c3sky)" />
        <Skyline y={1010} color="#9fb4c9" dark="#7b93ab" seed={3} />
        {/* rangka gedung + derek */}
        <g stroke="#e0752a" strokeWidth={10} fill="none">
          <rect x={620} y={380} width={300} height={630} />
          <line x1={620} y1={590} x2={920} y2={590} />
          <line x1={620} y1={800} x2={920} y2={800} />
          <line x1={770} y1={380} x2={770} y2={1010} />
          <line x1={90} y1={1010} x2={90} y2={260} />
          <line x1={-60} y1={290} x2={420} y2={290} />
        </g>
        <rect x={-500} y={1010} width={2080} height={900} fill="#b79366" />
        {Array.from({length: 10}).map((_, i) => (
          <polygon key={i} points={`${-300 + i * 230},1030 ${-120 + i * 230},1030 ${-210 + i * 230},1120`} fill="rgba(0,0,0,0.08)" />
        ))}
        {/* tokoh di belakang meja */}
        <Actor x={215} y={1300} s={1.1} contact>
          <Stickman pose={bodiPose} frame={f} mouth={mouth} eye={f >= tAccuse ? 'angry' : 'normal'} />
        </Actor>
        <Worker
          x={860}
          y={1300 + bob}
          s={1.25}
          frame={f}
          mouth={laugh ? 0.5 + 0.5 * Math.abs(Math.sin(f * 1.3)) : f >= tAccuse ? 0.5 + 0.4 * Math.abs(Math.sin(f * 1.1)) : mouth}
          anger={anger}
          armL={f >= tAccuse ? -82 : laugh ? -40 + Math.sin(f * 1.3) * 12 : -10}
          armR={laugh ? 140 + Math.sin(f * 1.3) * 8 : 10}
          lean={laugh ? Math.sin(f * 1.3) * 3 : 0}
        />
        {/* meja */}
        <g transform={`translate(0 ${deskShake})`}>
          <polygon points="150,1150 930,1150 1040,1380 40,1380" fill="#c28a4e" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
          <polygon points="150,1150 930,1150 960,1210 120,1210" fill="rgba(255,255,255,0.15)" />
          <rect x={40} y={1380} width={1000} height={150} fill="#8e5d2d" stroke={INK} strokeWidth={6} />
          {/* cetak biru */}
          <polygon points="270,1175 810,1175 890,1345 190,1345" fill="#1f56a8" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
          {[0, 1, 2, 3, 4].map((i) => (
            <line key={i} x1={270 - i * 20} y1={1175 + i * 42} x2={810 + i * 20} y2={1175 + i * 42} stroke="rgba(255,255,255,0.2)" strokeWidth={2} />
          ))}
          {sq.map((s, k) => (
            <g key={k}>
              <rect x={s.x - 52} y={s.y - 46} width={104} height={92} fill="rgba(255,255,255,0.08)" stroke="#fff" strokeWidth={5} />
              <g opacity={crossP(k) > 0 ? 1 - 0.7 * circP(k) : 0}>
                <line x1={s.x - 52} y1={s.y - 46} x2={s.x - 52 + 104 * crossP(k)} y2={s.y - 46 + 92 * crossP(k)} stroke={RED} strokeWidth={9} strokeLinecap="round" />
                <line x1={s.x + 52} y1={s.y - 46} x2={s.x + 52 - 104 * clamp01(crossP(k) * 1.3 - 0.3)} y2={s.y - 46 + 92 * clamp01(crossP(k) * 1.3 - 0.3)} stroke={RED} strokeWidth={9} strokeLinecap="round" />
              </g>
              <circle cx={s.x} cy={s.y} r={44} fill="none" stroke={GOLD} strokeWidth={9} strokeDasharray={276} strokeDashoffset={276 * (1 - circP(k))} transform={`rotate(-90 ${s.x} ${s.y})`} />
            </g>
          ))}
        </g>
        <Boom text="HA HA HA!" at={L(wordAt('tertawa'))} x={740} y={730} size={92} color="#ffffff" rot={7} len={40} />
        <Boom text="Thump!" at={tTap} x={540} y={1120} size={130} color={ORANGE} rot={-6} />
      </Camera>
      <Vignette />
    </svg>
  );
};
