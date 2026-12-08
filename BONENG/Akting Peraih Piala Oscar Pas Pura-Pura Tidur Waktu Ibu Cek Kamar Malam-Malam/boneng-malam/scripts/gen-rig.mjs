// Generator rig Boneng: 25 layer PNG transparan 1024x1024 (SVG -> PNG via sharp)
// Jalankan: node scripts/gen-rig.mjs   (butuh `sharp`, hanya untuk membangun ulang aset)
import {createRequire} from 'module';
import fs from 'fs';
import path from 'path';
const require = createRequire('/opt/npm-tools/node_modules/');
const sharp = require('sharp');

const OUT = path.resolve('public/boneng-rig');
fs.mkdirSync(OUT, {recursive: true});

const O = '#4A2C18'; // garis tepi cokelat tua hangat
const SKIN = '#E0AC84';
const SKIN_D = '#C98F68';
const HAIR = '#4E3426';
const CREAM = '#F7F3E8';
const TERRA = '#B84A39';
const BLUE = '#4A8B9C';
const GOLD = '#DAA53E';
const CANVAS = '#D2BE9E';
const SW = 8;

const svg = (inner) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 1024 1024">${inner}</svg>`;

const st = (w = SW, c = O) => `stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;

// ---------------------------------------------------------------- LAPISAN 3: KEPALA POLOS
const SX_L = 428, SX_R = 596, EY = 372; // posisi mata
function head() {
  return svg(`
  <!-- kuncir belakang -->
  <g ${st()}>
    <path d="M300 300 C 190 300 150 400 168 500 C 180 575 250 600 285 540 C 320 470 330 380 300 300 Z" fill="${HAIR}"/>
    <path d="M724 300 C 834 300 874 400 856 500 C 844 575 774 600 739 540 C 704 470 694 380 724 300 Z" fill="${HAIR}"/>
    <path d="M205 450 C 200 500 215 540 240 560" fill="none" stroke="#6B4A38" stroke-width="7" stroke-linecap="round"/>
    <path d="M819 450 C 824 500 809 540 784 560" fill="none" stroke="#6B4A38" stroke-width="7" stroke-linecap="round"/>
    <ellipse cx="512" cy="300" rx="238" ry="205" fill="${HAIR}"/>
  </g>
  <!-- wajah -->
  <ellipse cx="512" cy="378" rx="212" ry="182" fill="${SKIN}" ${st()}/>
  <!-- poni -->
  <path d="M302 352 C 290 222 400 168 512 168 C 624 168 734 222 722 352 C 702 292 662 262 618 268 C 582 273 556 240 512 242 C 462 244 438 280 402 276 C 352 268 322 304 302 352 Z" fill="${HAIR}" ${st()}/>
  <path d="M400 214 C 440 196 480 192 520 194" fill="none" stroke="#7A5742" stroke-width="9" stroke-linecap="round" opacity=".7"/>
  <!-- jambul (ahoge) -->
  <path d="M506 172 C 478 116 520 70 560 96 C 586 116 566 150 540 138" fill="none" stroke="${O}" stroke-width="30" stroke-linecap="round"/>
  <path d="M506 172 C 478 116 520 70 560 96 C 586 116 566 150 540 138" fill="none" stroke="${HAIR}" stroke-width="15" stroke-linecap="round"/>
  <!-- ikat rambut merah-putih -->
  <g ${st(6)}>
    <ellipse cx="300" cy="318" rx="24" ry="30" fill="#D8352A"/>
    <path d="M286 296 L 314 342" stroke="#fff" stroke-width="9" fill="none"/>
    <ellipse cx="724" cy="318" rx="24" ry="30" fill="#D8352A"/>
    <path d="M710 296 L 738 342" stroke="#fff" stroke-width="9" fill="none"/>
  </g>
  <!-- pipi merona -->
  <ellipse cx="372" cy="448" rx="42" ry="30" fill="#F08A80" opacity=".62"/>
  <ellipse cx="652" cy="448" rx="42" ry="30" fill="#F08A80" opacity=".62"/>
  <!-- hidung -->
  <path d="M500 424 Q 512 436 524 424" fill="none" stroke="${SKIN_D}" stroke-width="7" stroke-linecap="round"/>
  `);
}

// ---------------------------------------------------------------- LAPISAN 4: MATA
const eyeOpen = (x, y) => `<g transform="translate(${x} ${y})">
  <ellipse rx="36" ry="46" fill="#2A1810"/>
  <circle cx="-10" cy="-15" r="13" fill="#fff"/><circle cx="11" cy="14" r="6" fill="#fff"/></g>`;
const eyeHalf = (x, y) => `<g transform="translate(${x} ${y})">
  <clipPath id="c${x}"><ellipse rx="36" ry="46"/></clipPath>
  <ellipse rx="36" ry="46" fill="#2A1810"/>
  <circle cx="-9" cy="6" r="10" fill="#fff"/>
  <rect x="-40" y="-50" width="80" height="52" fill="${SKIN}" clip-path="url(#c${x})"/>
  <path d="M-38 2 L 38 2" stroke="${O}" stroke-width="8" stroke-linecap="round"/></g>`;
const eyeClosed = (x, y) => `<g transform="translate(${x} ${y})"><path d="M-32 -4 Q 0 24 32 -4" fill="none" ${st(9)}/>
  <path d="M-30 -6 L -38 -14 M30 -6 L 38 -14" fill="none" ${st(6)}/></g>`;
const eyeArc = (x, y) => `<g transform="translate(${x} ${y})"><path d="M-34 12 Q 0 -34 34 12" fill="none" ${st(10)}/></g>`;
const eyeSurp = (x, y) => `<g transform="translate(${x} ${y})">
  <ellipse rx="46" ry="54" fill="#fff" ${st(7)}/>
  <ellipse rx="22" ry="27" fill="#2A1810"/><circle cx="-7" cy="-9" r="8" fill="#fff"/></g>`;

const eyes = {
  open: eyeOpen(SX_L, EY) + eyeOpen(SX_R, EY),
  half: eyeHalf(SX_L, EY) + eyeHalf(SX_R, EY),
  closed: eyeClosed(SX_L, EY) + eyeClosed(SX_R, EY),
  happy_arc: eyeArc(SX_L, EY) + eyeArc(SX_R, EY),
  surprised: eyeSurp(SX_L, EY - 4) + eyeSurp(SX_R, EY - 4),
  wink: eyeOpen(SX_L, EY) + eyeArc(SX_R, EY),
};

// ---------------------------------------------------------------- LAPISAN 5: ALIS
const brow = (x, y, d) => `<path transform="translate(${x} ${y})" d="${d}" fill="none" stroke="${HAIR}" stroke-width="11" stroke-linecap="round"/>`;
const brows = {
  neutral: brow(SX_L, 296, 'M-30 4 Q -2 -8 30 2') + brow(SX_R, 296, 'M-30 2 Q 2 -8 30 4'),
  raised: brow(SX_L, 282, 'M-32 10 Q -4 -22 30 -2') + brow(SX_R, 282, 'M-30 -2 Q 4 -22 32 10'),
  cheerful: brow(SX_L, 288, 'M-32 6 Q -2 -22 30 6') + brow(SX_R, 288, 'M-30 6 Q 2 -22 32 6'),
};

// ---------------------------------------------------------------- LAPISAN 6: MULUT (gigi kelinci selalu mengintip)
const MX = 512, MY = 478;
const teethOpen = `<path d="M-15 -2 H 15 V 20 Q 0 26 -15 20 Z" fill="#fff" stroke="${O}" stroke-width="4"/><path d="M0 -2 V 22" stroke="${O}" stroke-width="3"/>`;
const mouthWrap = (inner) => `<g transform="translate(${MX} ${MY})">${inner}</g>`;
const mouths = {
  smile: mouthWrap(`<rect x="-15" y="6" width="30" height="26" rx="5" fill="#fff" stroke="${O}" stroke-width="4"/><path d="M0 8 V 32" stroke="${O}" stroke-width="3"/>
    <path d="M-40 0 Q 0 36 40 0" fill="none" ${st(8)}/>`),
  a: mouthWrap(`<path d="M-30 -6 Q 0 -14 30 -6 Q 34 40 0 48 Q -34 40 -30 -6 Z" fill="#7A2E2E" ${st(7)}/>
    <path d="M-14 38 Q 0 22 14 38 Q 0 46 -14 38 Z" fill="#E87A7A"/>
    <path d="M-15 -4 H 15 V 18 Q 0 24 -15 18 Z" fill="#fff" stroke="${O}" stroke-width="4"/><path d="M0 -4 V 20" stroke="${O}" stroke-width="3"/>`),
  i: mouthWrap(`<path d="M-42 0 Q 0 -8 42 0 Q 36 24 0 26 Q -36 24 -42 0 Z" fill="#7A2E2E" ${st(7)}/>
    <path d="M-15 -3 H 15 V 14 Q 0 20 -15 14 Z" fill="#fff" stroke="${O}" stroke-width="4"/><path d="M0 -3 V 16" stroke="${O}" stroke-width="3"/>`),
  u: mouthWrap(`<ellipse cx="0" cy="8" rx="15" ry="18" fill="#7A2E2E" ${st(7)}/>
    <path d="M-10 -6 H 10 V 6 Q 0 10 -10 6 Z" fill="#fff" stroke="${O}" stroke-width="3"/>`),
  e: mouthWrap(`<path d="M-34 0 Q 0 -10 34 0 Q 30 30 0 32 Q -30 30 -34 0 Z" fill="#7A2E2E" ${st(7)}/>
    <path d="M-15 -4 H 15 V 16 Q 0 22 -15 16 Z" fill="#fff" stroke="${O}" stroke-width="4"/><path d="M0 -4 V 18" stroke="${O}" stroke-width="3"/>`),
  o: mouthWrap(`<ellipse cx="0" cy="12" rx="22" ry="28" fill="#7A2E2E" ${st(7)}/>
    <path d="M-13 -12 H 13 V 6 Q 0 12 -13 6 Z" fill="#fff" stroke="${O}" stroke-width="3"/>
    <ellipse cx="0" cy="28" rx="11" ry="8" fill="#E87A7A"/>`),
  mbp: mouthWrap(`<path d="M-16 4 H 16 V 22 Q 0 28 -16 22 Z" fill="#fff" stroke="${O}" stroke-width="4"/><path d="M0 4 V 24" stroke="${O}" stroke-width="3"/>
    <path d="M-30 2 Q 0 -6 30 2 Q 0 10 -30 2 Z" fill="#E07A6E" ${st(7)}/>`),
};

// ---------------------------------------------------------------- LAPISAN 1: TUBUH + KAKI
function torsoAndSkirt(skirtShift = 0) {
  const s = skirtShift;
  const cloud = (cx, cy, r) =>
    [ [r, BLUE], [r * 0.74, GOLD], [r * 0.5, '#F7F3E8'], [r * 0.26, BLUE] ]
      .map(([rr, c]) => `<path d="M ${cx - rr} ${cy} A ${rr} ${rr} 0 0 1 ${cx + rr} ${cy} Z" fill="${c}"/>`).join('');
  return `
  <!-- leher -->
  <rect x="474" y="540" width="76" height="70" fill="${SKIN}" ${st()}/>
  <!-- rok batik mega mendung -->
  <clipPath id="sk"><path d="M388 712 L 636 712 L ${694 + s} 836 Q 512 868 ${330 + s} 836 Z"/></clipPath>
  <path d="M388 712 L 636 712 L ${694 + s} 836 Q 512 868 ${330 + s} 836 Z" fill="${TERRA}"/>
  <g clip-path="url(#sk)" transform="translate(${s * 0.5} 0)">
    ${cloud(420, 782, 60)}${cloud(560, 782, 60)}${cloud(700, 782, 60)}
    ${cloud(350, 858, 64)}${cloud(490, 858, 64)}${cloud(630, 858, 64)}
  </g>
  <path d="M388 712 L 636 712 L ${694 + s} 836 Q 512 868 ${330 + s} 836 Z" fill="none" ${st()}/>
  <rect x="384" y="702" width="256" height="24" rx="10" fill="#9C3A2C" ${st(7)}/>
  <!-- kaos krem -->
  <path d="M398 590 Q 512 568 626 590 L 640 716 L 384 716 Z" fill="${CREAM}" ${st()}/>
  <!-- kerupuk di dada -->
  <circle cx="512" cy="652" r="34" fill="#FFFDF5" stroke="#D9B66A" stroke-width="7"/>
  <path d="M492 640 q 8 -10 16 0 t 16 0 M488 662 q 8 -10 16 0 t 16 0 t 12 0" fill="none" stroke="#E7CE8F" stroke-width="5" stroke-linecap="round"/>
  <!-- tali tas -->
  <path d="M420 584 L 668 780" stroke="${O}" stroke-width="38" stroke-linecap="round"/>
  <path d="M420 584 L 668 780" stroke="${CANVAS}" stroke-width="24" stroke-linecap="round"/>
  <!-- tas selempang + pin merah putih -->
  <path d="M590 758 Q 596 748 612 748 L 700 748 Q 716 748 718 764 L 726 868 Q 726 884 710 884 L 604 884 Q 588 884 588 868 Z" fill="${CANVAS}" ${st()}/>
  <path d="M588 786 L 726 786" stroke="${O}" stroke-width="6"/>
  <path d="M590 758 Q 596 748 612 748 L 700 748 Q 716 748 718 764 L 722 786 L 588 786 Z" fill="#C4AD86" ${st()}/>
  <rect x="640" y="768" width="30" height="10" fill="#D8352A"/><rect x="640" y="778" width="30" height="10" fill="#fff"/>
  <rect x="640" y="768" width="30" height="20" fill="none" stroke="${O}" stroke-width="3.5"/>
  `;
}
const shoe = (cx, y, flip = 1, rot = 0) => `
  <g transform="translate(${cx} ${y}) scale(${flip} 1) rotate(${rot})">
    <path d="M-34 -14 Q -34 -34 -10 -34 L 16 -34 Q 30 -26 50 -14 Q 64 -8 62 8 Q 62 24 40 24 L -34 24 Q -42 24 -42 8 Z" fill="#4E9BE0" ${st(7)}/>
    <path d="M24 -14 Q 40 -8 62 8 Q 62 24 40 24 L 22 24 Z" fill="#F06292" ${st(7)}/>
    <rect x="-42" y="16" width="104" height="14" rx="7" fill="#FFD23F" ${st(7)}/>
    <path d="M-16 -22 L 6 -6 M-4 -30 L 18 -12" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
  </g>`;
// kaki 2 ruas: paha -> lutut -> betis (+ kaus kaki putih) -> sepatu. Lutut selalu punya sudut tekuk saat melangkah.
const lerp2 = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
const poly = (pts, w, c) => `<path d="M${pts.map((p) => p.join(' ')).join(' L')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
function legSeg({hip, knee, ankle, shoe: sh}) {
  const sockStart = lerp2(knee, ankle, 0.5);
  const sockEnd = lerp2(knee, ankle, 1.18);
  return poly([hip, knee, ankle], 46, O) + poly([hip, knee, ankle], 32, SKIN) +
    poly([sockStart, sockEnd], 46, O) + poly([sockStart, sockEnd], 32, '#fff') +
    shoe(sh[0], sh[1], sh[2], sh[3]);
}
const mirror = (inner) => `<g transform="translate(1024 0) scale(-1 1)">${inner}</g>`;
// pose kaki (sisi kiri layar). flip=-1 => ujung sepatu menghadap kiri
const LEG = {
  straight: {hip: [452, 850], knee: [450, 898], ankle: [448, 944], shoe: [436, 968, -1, 0]},
  // kaki depan menapak: lutut sedikit menekuk
  fwd: {hip: [452, 850], knee: [430, 896], ankle: [440, 946], shoe: [428, 968, -1, -6]},
  // kaki belakang tolak: lutut tekuk, tumit terangkat, ujung sepatu menapak
  back: {hip: [452, 850], knee: [440, 902], ankle: [468, 934], shoe: [478, 955, -1, 34]},
  // kaki ayun terangkat: lutut tekuk tajam, betis menggantung
  lift: {hip: [452, 850], knee: [418, 890], ankle: [448, 924], shoe: [456, 947, -1, 16]},
  // kaki tumpu: lutut sedikit tekuk
  plant: {hip: [452, 850], knee: [446, 898], ankle: [452, 946], shoe: [440, 968, -1, 0]},
};
const R = (name) => mirror(legSeg(LEG[name]));
const Lg = (name) => legSeg(LEG[name]);
function body(variant) {
  const sw = {base: 0, left: -8, right: 8, pass_left: -4, pass_right: 4}[variant];
  const legs = {
    base: Lg('straight') + R('straight'),
    left: Lg('fwd') + R('back'),               // kaki kiri layar maju, kanan menolak
    right: Lg('back') + R('fwd'),              // kaki kanan layar maju
    pass_left: Lg('lift') + R('plant'),        // kaki kiri terangkat melewati
    pass_right: Lg('plant') + R('lift'),
  }[variant];
  return svg(legs + torsoAndSkirt(sw));
}

// ---------------------------------------------------------------- LAPISAN 2: LENGAN (6 pose)
const sleeve = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="36" ry="32" fill="${CREAM}" ${st()}/>`;
function limb(pts, w = 32) {
  const d = pts.map((p, i) => (i === 0 ? 'M' : 'L') + p.join(' ')).join(' ');
  return `<path d="${d}" fill="none" stroke="${O}" stroke-width="${w + 14}" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="${d}" fill="none" stroke="${SKIN}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
}
const beads = (x, y, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot})">
  ${['#E53935', '#FFD23F', '#43A047', '#1E88E5', '#EC407A'].map((c, i) => `<circle cx="${(i - 2) * 11}" cy="0" r="7" fill="${c}" stroke="${O}" stroke-width="2.5"/>`).join('')}</g>`;
const hand = (x, y, r = 31) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${SKIN}" ${st(7)}/>`;
const SL = [404, 614], SR = [620, 614];

const arms = {
  idle: () =>
    limb([[SL[0] - 6, SL[1]], [350, 720], [348, 806]]) + beads(348, 790, 90) + hand(348, 826) +
    limb([[SR[0] + 6, SR[1]], [674, 720], [676, 806]]) + beads(676, 790, 90) + hand(676, 826) +
    sleeve(SL[0] - 4, SL[1]) + sleeve(SR[0] + 4, SR[1]),
  wave: () =>
    limb([[SL[0] - 6, SL[1]], [350, 720], [348, 806]]) + beads(348, 790, 90) + hand(348, 826) +
    limb([[SR[0] + 6, SR[1]], [800, 650], [900, 520]]) + beads(894, 552, 62) +
    // telapak + jari
    hand(908, 480, 36) + [[-26, -38, -20], [0, -50, 0], [26, -38, 20]].map(([dx, dy, r]) => `<ellipse cx="${908 + dx}" cy="${480 + dy}" rx="11" ry="22" fill="${SKIN}" ${st(6)} transform="rotate(${r} ${908 + dx} ${480 + dy})"/>`).join('') +
    hand(908, 482, 32) +
    `<path d="M968 420 q 22 16 6 44 M986 398 q 30 22 10 62" fill="none" stroke="${O}" stroke-width="7" stroke-linecap="round"/>` +
    sleeve(SL[0] - 4, SL[1]) + sleeve(SR[0] + 4, SR[1]),
  peace: () =>
    limb([[SL[0] - 6, SL[1]], [350, 720], [348, 806]]) + beads(348, 790, 90) + hand(348, 826) +
    limb([[SR[0] + 6, SR[1]], [800, 660], [900, 560]]) + beads(892, 586, 60) +
    [[-16, -14], [20, 14]].map(([dx, r]) => `<ellipse cx="${904 + dx}" cy="${500}" rx="11" ry="34" fill="${SKIN}" ${st(6)} transform="rotate(${r} ${904 + dx} 500)"/>`).join('') +
    hand(902, 540, 32) +
    sleeve(SL[0] - 4, SL[1]) + sleeve(SR[0] + 4, SR[1]),
  point: () =>
    limb([[SL[0] - 6, SL[1]], [350, 720], [348, 806]]) + beads(348, 790, 90) + hand(348, 826) +
    limb([[SR[0] + 6, SR[1]], [800, 680], [900, 640]]) + beads(886, 652, 60) +
    `<rect x="886" y="540" width="24" height="96" rx="12" fill="${SKIN}" ${st(6)}/>` +
    hand(904, 652, 32) +
    sleeve(SL[0] - 4, SL[1]) + sleeve(SR[0] + 4, SR[1]),
  cheerful: () =>
    limb([[SL[0] - 6, SL[1]], [322, 664], [250, 618]]) + beads(266, 626, -30) + hand(232, 604, 34) +
    limb([[SR[0] + 6, SR[1]], [702, 664], [774, 618]]) + beads(758, 626, 30) + hand(792, 604, 34) +
    sleeve(SL[0] - 4, SL[1]) + sleeve(SR[0] + 4, SR[1]),
  thinking: () =>
    limb([[SL[0] - 4, SL[1] + 4], [418, 722], [600, 704]]) + hand(618, 700, 30) +
    limb([[SR[0] + 6, SR[1]], [690, 716], [596, 604]]) + beads(640, 664, -50) + hand(572, 590, 33) +
    sleeve(SL[0] - 4, SL[1]) + sleeve(SR[0] + 4, SR[1]),
};


// ---- lengan JALAN: siku selalu ditekuk; ayun berlawanan dengan kaki (kaki kiri-layar maju => lengan kanan-layar maju)
const fwdArmR = () => limb([[SR[0] + 6, SR[1]], [684, 706], [650, 656]]) + beads(662, 670, -55) + hand(642, 640, 31);
const backArmL = () => limb([[SL[0] - 6, SL[1]], [352, 712], [330, 770]]) + beads(338, 752, 70) + hand(326, 792, 31);
const fwdArmL = () => limb([[SL[0] - 6, SL[1]], [340, 706], [374, 656]]) + beads(362, 670, 55) + hand(382, 640, 31);
const backArmR = () => limb([[SR[0] + 6, SR[1]], [672, 712], [694, 770]]) + beads(686, 752, -70) + hand(698, 792, 31);
const passArmL = () => limb([[SL[0] - 6, SL[1]], [350, 716], [388, 770]]) + beads(374, 756, 55) + hand(398, 786, 30);
const passArmR = () => limb([[SR[0] + 6, SR[1]], [674, 716], [636, 770]]) + beads(650, 756, -55) + hand(626, 786, 30);
const sleeves = () => sleeve(SL[0] - 4, SL[1]) + sleeve(SR[0] + 4, SR[1]);
// lengan peace saat jalan: kanan-layar mengangkat V (siku tekuk), kiri-layar tetap berayun
const peaceArmR = () => limb([[SR[0] + 6, SR[1]], [800, 660], [900, 560]]) + beads(892, 586, 60) +
  [[-16, -14], [20, 14]].map(([dx, r]) => `<ellipse cx="${904 + dx}" cy="500" rx="11" ry="34" fill="${SKIN}" ${st(6)} transform="rotate(${r} ${904 + dx} 500)"/>`).join('') + hand(902, 540, 32);
arms.walk_left = () => backArmL() + fwdArmR() + sleeves();
arms.walk_right = () => fwdArmL() + backArmR() + sleeves();
arms.walk_pass = () => passArmL() + passArmR() + sleeves();
arms.walk_peace_left = () => backArmL() + peaceArmR() + sleeves();
arms.walk_peace_right = () => fwdArmL() + peaceArmR() + sleeves();
arms.walk_peace_pass = () => passArmL() + peaceArmR() + sleeves();

// ---------------------------------------------------------------- TULIS SEMUA
const files = {};
files['body_base'] = body('base');
files['body_walk_left'] = body('left');
files['body_walk_right'] = body('right');
files['body_walk_pass_left'] = body('pass_left');
files['body_walk_pass_right'] = body('pass_right');
for (const k of Object.keys(arms)) files[`arms_${k}`] = svg(arms[k]());
files['head_base'] = head();
for (const k of Object.keys(eyes)) files[`eyes_${k}`] = svg(eyes[k]);
for (const k of Object.keys(brows)) files[`brows_${k}`] = svg(brows[k]);
for (const k of Object.keys(mouths)) files[`mouth_${k}`] = svg(mouths[k]);

for (const [name, s] of Object.entries(files)) {
  await sharp(Buffer.from(s)).png().toFile(path.join(OUT, `${name}.png`));
}
fs.mkdirSync('scripts/_svg', {recursive: true});
for (const [name, s] of Object.entries(files)) fs.writeFileSync(`scripts/_svg/${name}.svg`, s);
console.log('layers:', Object.keys(files).length);
