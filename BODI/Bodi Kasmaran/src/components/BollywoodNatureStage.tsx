import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';

/**
 * Menghitung warna interpolasi RGB secara mulus antar-tahap sehingga frame 0 === frame 3600 (Seamless Loop).
 */
const lerpColor = (c1: [number, number, number], c2: [number, number, number], t: number): string => {
  const r = Math.round(c1[0] + (c2[0] - c1[0]) * t);
  const g = Math.round(c1[1] + (c2[1] - c1[1]) * t);
  const b = Math.round(c1[2] + (c2[2] - c1[2]) * t);
  return `rgb(${r}, ${g}, ${b})`;
};

interface StageColorStops {
  skyTop: [number, number, number];
  skyBot: [number, number, number];
  farMtn: [number, number, number];
  midHill: [number, number, number];
  nearHill: [number, number, number];
}

// Siklus warna alam 2 menit (12 segmen), kembali ke warna awal pada akhir video (t = 1.0)
const COLOR_KEYFRAMES: Array<{ at: number; stops: StageColorStops }> = [
  {
    // 00:00 (Pagi Keemasan Segar) - Anchor Masuk
    at: 0.0,
    stops: {
      skyTop: [74, 158, 224],
      skyBot: [255, 222, 165],
      farMtn: [108, 146, 178],
      midHill: [88, 164, 102],
      nearHill: [62, 140, 74],
    },
  },
  {
    // 00:30 (Siang Cerah Hangat)
    at: 0.25,
    stops: {
      skyTop: [54, 148, 228],
      skyBot: [195, 236, 255],
      farMtn: [92, 144, 184],
      midHill: [78, 174, 96],
      nearHill: [54, 148, 68],
    },
  },
  {
    // 01:05 (Golden Hour Bollywood)
    at: 0.55,
    stops: {
      skyTop: [224, 112, 92],
      skyBot: [255, 214, 118],
      farMtn: [148, 102, 134],
      midHill: [122, 140, 68],
      nearHill: [84, 114, 48],
    },
  },
  {
    // 01:30 (Senja Oranye-Magenta & Kunang-kunang)
    at: 0.78,
    stops: {
      skyTop: [68, 52, 118],
      skyBot: [232, 118, 134],
      farMtn: [78, 66, 114],
      midHill: [56, 86, 72],
      nearHill: [38, 66, 52],
    },
  },
  {
    // 02:00 (Kembali tepat ke Pagi Keemasan Segar) - Anchor Keluar === Anchor Masuk
    at: 1.0,
    stops: {
      skyTop: [74, 158, 224],
      skyBot: [255, 222, 165],
      farMtn: [108, 146, 178],
      midHill: [88, 164, 102],
      nearHill: [62, 140, 74],
    },
  },
];

const getStageColors = (progress: number) => {
  const p = ((progress % 1) + 1) % 1;
  for (let i = 0; i < COLOR_KEYFRAMES.length - 1; i++) {
    const k1 = COLOR_KEYFRAMES[i];
    const k2 = COLOR_KEYFRAMES[i + 1];
    if (p >= k1.at && p <= k2.at) {
      const localT = (p - k1.at) / Math.max(1e-6, k2.at - k1.at);
      return {
        skyTop: lerpColor(k1.stops.skyTop, k2.stops.skyTop, localT),
        skyBot: lerpColor(k1.stops.skyBot, k2.stops.skyBot, localT),
        farMtn: lerpColor(k1.stops.farMtn, k2.stops.farMtn, localT),
        midHill: lerpColor(k1.stops.midHill, k2.stops.midHill, localT),
        nearHill: lerpColor(k1.stops.nearHill, k2.stops.nearHill, localT),
      };
    }
  }
  const f = COLOR_KEYFRAMES[0].stops;
  return {
    skyTop: lerpColor(f.skyTop, f.skyTop, 0),
    skyBot: lerpColor(f.skyBot, f.skyBot, 0),
    farMtn: lerpColor(f.farMtn, f.farMtn, 0),
    midHill: lerpColor(f.midHill, f.midHill, 0),
    nearHill: lerpColor(f.nearHill, f.nearHill, 0),
  };
};

interface PetalSeed {
  id: number;
  startX: number;
  startY: number;
  speedLoops: number; // bilangan bulat agar posisi modulo kembali identik di frame 3600
  size: number;
  color: string;
}

const PETALS: PetalSeed[] = Array.from({ length: 24 }).map((_, idx) => ({
  id: idx,
  startX: (idx * 173) % 1920,
  startY: (idx * 97) % 1080,
  speedLoops: 4 + (idx % 4), // 4..7 siklus penuh dalam 3600 frame -> 100% seamless loop
  size: 10 + (idx % 4) * 3,
  color: idx % 3 === 0 ? '#ff6b8b' : idx % 3 === 1 ? '#ffd166' : '#ff9ebb',
}));

export interface BollywoodNatureStageProps {
  totalFrames?: number;
  cameraPanX?: number;
  cameraZoom?: number;
  showFireflies?: boolean;
  showRainbowRain?: boolean;
  showBirds?: boolean;
  windIntensity?: number;
  children?: React.ReactNode;
}

/**
 * Panggung Alam Sinematik Bergaya Style A2.2 (Colorful Story):
 * - Seluruh partikel & siklus langit dihitung dengan fungsi periodik pembagi 3600 frame
 *   sehingga akhir video (frame 3600) identik secara matematis dengan awal video (frame 0).
 */
export const BollywoodNatureStage: React.FC<BollywoodNatureStageProps> = ({
  totalFrames = 3600,
  cameraPanX = 0,
  cameraZoom = 1,
  showFireflies = false,
  showRainbowRain = false,
  showBirds = false,
  windIntensity = 1,
  children,
}) => {
  const frame = useCurrentFrame();
  // Ambil frame global dalam siklus 3600 agar warna langit dan partikel terus berlanjut mulus antar-Sequence
  const globalProgress = (frame % totalFrames) / totalFrames;
  const colors = getStageColors(globalProgress);

  // Gerak matahari/cahaya hangat periodik penuh
  const sunY = 230 + Math.sin(globalProgress * Math.PI * 2) * 55;
  const sunX = 1480 - Math.cos(globalProgress * Math.PI * 2) * 140;

  // Awan melayang periodik (periode 1800 frame = 2 siklus penuh dalam 3600 frame)
  const cloudLoop = (frame % 1800) / 1800;

  return (
    <AbsoluteFill style={{ overflow: 'hidden', backgroundColor: '#182b3a' }}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `scale(${cameraZoom}) translateX(${cameraPanX}px)`,
          transformOrigin: 'center center',
        }}
      >
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: 'absolute', inset: 0 }}
        >
          <defs>
            <linearGradient id="sky-grad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={colors.skyTop} />
              <stop offset="100%" stopColor={colors.skyBot} />
            </linearGradient>
            <radialGradient id="sun-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fff8d6" stopOpacity={0.95} />
              <stop offset="40%" stopColor="#ffd166" stopOpacity={0.5} />
              <stop offset="100%" stopColor="#ffd166" stopOpacity={0} />
            </radialGradient>
          </defs>

          {/* Langit Gradien Sinematik */}
          <rect x={0} y={0} width={1920} height={1080} fill="url(#sky-grad)" />

          {/* Matahari & Pancaran Hangat Bollywood */}
          <circle cx={sunX} cy={sunY} r={280} fill="url(#sun-glow)" />
          <circle cx={sunX} cy={sunY} r={78} fill="#fff7d1" opacity={0.92} />

          {/* Pelangi Gerimis Senja (khusus Adegan 7) */}
          {showRainbowRain && (
            <g opacity={0.48}>
              <path d="M 240 820 A 720 620 0 0 1 1680 820" fill="none" stroke="#ff595e" strokeWidth={18} />
              <path d="M 258 820 A 702 602 0 0 1 1662 820" fill="none" stroke="#ffca3a" strokeWidth={18} />
              <path d="M 276 820 A 684 584 0 0 1 1644 820" fill="none" stroke="#8ac926" strokeWidth={18} />
              <path d="M 294 820 A 666 566 0 0 1 1626 820" fill="none" stroke="#1982c4" strokeWidth={18} />
            </g>
          )}

          {/* Awan Lembut Berlapis */}
          {[
            { baseX: 280, y: 165, scale: 1.1 },
            { baseX: 880, y: 120, scale: 0.85 },
            { baseX: 1460, y: 205, scale: 1.0 },
          ].map((cl, idx) => {
            const cx = ((cl.baseX + cloudLoop * 1920) % 2200) - 140;
            return (
              <g
                key={`cloud-${idx}`}
                transform={`translate(${cx}, ${cl.y}) scale(${cl.scale})`}
                opacity={0.76}
              >
                <ellipse cx={0} cy={0} rx={95} ry={34} fill="#ffffff" />
                <ellipse cx={-45} cy={-16} rx={52} ry={28} fill="#ffffff" />
                <ellipse cx={42} cy={-12} rx={58} ry={30} fill="#ffffff" />
              </g>
            );
          })}

          {/* Kawanan Burung Terbang (khusus Adegan 11 & transisi pagi) */}
          {showBirds && (
            <g stroke="#243447" strokeWidth={4} fill="none" strokeLinecap="round">
              {[0, 1, 2, 3, 4].map((bi) => {
                const bx = ((frame * 5 + bi * 110) % 2100) - 100;
                const by = 220 + bi * 32 + Math.sin((frame + bi * 8) * 0.2) * 14;
                const flap = Math.sin((frame + bi * 5) * 0.35) * 12;
                return (
                  <path
                    key={`bird-${bi}`}
                    d={`M ${bx - 18} ${by - flap} Q ${bx - 8} ${by - 12} ${bx} ${by} Q ${bx + 8} ${by - 12} ${bx + 18} ${by - flap}`}
                  />
                );
              })}
            </g>
          )}

          {/* Pegunungan Jauh (Parallax) */}
          <path
            d="M -120 790 L 240 520 L 580 710 L 960 460 L 1380 690 L 1720 490 L 2040 790 Z"
            fill={colors.farMtn}
            opacity={0.85}
          />

          {/* Bukit Tengah Hijau */}
          <path
            d="M -120 860 Q 420 650 960 760 Q 1500 870 2040 720 L 2040 1080 L -120 1080 Z"
            fill={colors.midHill}
          />

          {/* Padang Rumput Depan */}
          <path
            d="M -120 880 Q 480 810 1040 875 Q 1560 930 2040 845 L 2040 1080 L -120 1080 Z"
            fill={colors.nearHill}
          />

          {/* Bunga-bunga Liar di Padang Rumput (bergoyang ditiup angin) */}
          {Array.from({ length: 18 }).map((_, fi) => {
            const fx = 70 + fi * 105;
            const fy = 895 + ((fi * 29) % 130);
            const sway = Math.sin((frame * 2 * Math.PI) / 180 + fi) * 6 * windIntensity;
            const flowerCol = fi % 3 === 0 ? '#ff6b8b' : fi % 3 === 1 ? '#ffd166' : '#ffffff';
            return (
              <g key={`meadow-fl-${fi}`}>
                <path
                  d={`M ${fx} ${fy + 22} Q ${fx + sway * 0.5} ${fy + 10} ${fx + sway} ${fy}`}
                  stroke="#2b6e38"
                  strokeWidth={4}
                  fill="none"
                />
                <circle cx={fx + sway} cy={fy} r={8} fill={flowerCol} />
                <circle cx={fx + sway} cy={fy} r={3.5} fill="#f4a261" />
              </g>
            );
          })}


          {/* Gerimis Cahaya Senja (Adegan 7) */}
          {showRainbowRain && (
            <g stroke="rgba(255, 255, 255, 0.45)" strokeWidth={2.5} strokeLinecap="round">
              {Array.from({ length: 28 }).map((_, ri) => {
                const rx = (ri * 73 + frame * 3) % 1920;
                const ry = (ri * 131 + frame * 18) % 1080;
                return <line key={`rain-${ri}`} x1={rx} y1={ry} x2={rx - 10} y2={ry + 28} />;
              })}
            </g>
          )}

          {/* Kunang-Kunang Keemasan (Adegan 10) */}
          {showFireflies && (
            <g>
              {Array.from({ length: 26 }).map((_, ki) => {
                const kx = 120 + ((ki * 167) % 1680) + Math.sin((frame * 2 * Math.PI) / 180 + ki) * 28;
                const ky = 480 + ((ki * 89) % 480) + Math.cos((frame * 2 * Math.PI) / 240 + ki) * 22;
                const glow = 0.4 + 0.6 * Math.abs(Math.sin((frame * 2 * Math.PI) / 90 + ki * 0.7));
                return (
                  <g key={`firefly-${ki}`} opacity={glow}>
                    <circle cx={kx} cy={ky} r={14} fill="rgba(255, 224, 102, 0.32)" />
                    <circle cx={kx} cy={ky} r={5} fill="#fff3b0" />
                  </g>
                );
              })}
            </g>
          )}

          {/* Partikel Kelopak Bunga Bollywood (100% Seamless Loop karena speedLoops bilangan bulat) */}
          {PETALS.map((pt) => {
            const loopT = (frame % totalFrames) / totalFrames;
            const px =
              ((pt.startX - loopT * pt.speedLoops * 1920 * windIntensity) % 1920 + 1920) % 1920;
            const py =
              ((pt.startY + loopT * pt.speedLoops * 1080 + Math.sin(loopT * Math.PI * 2 * pt.speedLoops + pt.id) * 40) %
                1080 +
                1080) %
              1080;
            const rot = (loopT * 360 * pt.speedLoops + pt.id * 45) % 360;
            return (
              <ellipse
                key={`petal-${pt.id}`}
                cx={px}
                cy={py}
                rx={pt.size}
                ry={pt.size * 0.52}
                fill={pt.color}
                opacity={0.86}
                transform={`rotate(${rot} ${px} ${py})`}
              />
            );
          })}
        </svg>

        {/* Lapisan Adegan (Sequence) di atas SVG latar agar tidak terjebak div-inside-svg */}
        {children}

        {/* Vignette Sinematik Halus (tanpa teks atau caption) */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(circle at 50% 50%, transparent 62%, rgba(12, 18, 30, 0.34) 100%)',
            pointerEvents: 'none',
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
