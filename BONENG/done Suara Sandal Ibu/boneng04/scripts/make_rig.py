"""Menghasilkan rig 6-layer Boneng (PNG transparan 1024x1024) ke public/boneng-rig/ dari SVG vektor.
Identitas mengikuti skill boneng-character: chibi 2D vector, garis tepi #4A2C18, kulit #E0AC84, rambut #4E3426
berkuncir dua dengan ikat merah-putih + ahoge, gigi kelinci, kaos krem bergambar kerupuk, rok batik Mega Mendung,
tas selempang kanvas dengan pin Merah Putih, gelang manik, kaus kaki putih, sepatu kets biru-pink-kuning.
Koordinat penting (dipakai scene): kepala pusat (512,352); sendi leher (512,545); bahu (412,615)/(612,615)."""
import os
import cairosvg

OUT = 'public/boneng-rig'
os.makedirs(OUT, exist_ok=True)
OL, SKIN, HAIR, TEE = '#4A2C18', '#E0AC84', '#4E3426', '#F7F3E8'
TERRA, BLUE, GOLD, BAG = '#B84A39', '#4A8B9C', '#DAA53E', '#D2BE9E'
SW = 8


def svg(inner):
    return f'<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 1024 1024" stroke-linejoin="round" stroke-linecap="round">{inner}</svg>'


def save(name, inner):
    cairosvg.svg2png(bytestring=svg(inner).encode(), write_to=f'{OUT}/{name}.png', output_width=1024, output_height=1024)


# ------------------------------------------------------------------ Lapisan 1: tubuh & kaki
def leg(x, dx, lift, shoe, sole):
    fx = x + dx
    fy = 960 - lift
    return f'''
    <path d="M {x} 880 L {fx} {fy - 10}" stroke="{OL}" stroke-width="46" fill="none"/>
    <path d="M {x} 880 L {fx} {fy - 10}" stroke="{SKIN}" stroke-width="30" fill="none"/>
    <path d="M {x + (fx - x) * 0.62} {880 + (fy - 10 - 880) * 0.62} L {fx} {fy - 10}" stroke="{OL}" stroke-width="46" fill="none"/>
    <path d="M {x + (fx - x) * 0.62} {880 + (fy - 10 - 880) * 0.62} L {fx} {fy - 10}" stroke="#FFFFFF" stroke-width="30" fill="none"/>
    <rect x="{fx - 32}" y="{fy - 4}" width="64" height="28" rx="12" fill="{sole}" stroke="{OL}" stroke-width="{SW}"/>
    <path d="M {fx - 36} {fy + 2} Q {fx - 40} {fy - 24} {fx - 6} {fy - 24} Q {fx + 30} {fy - 26} {fx + 40} {fy + 2} Z" fill="{shoe}" stroke="{OL}" stroke-width="{SW}"/>
    <circle cx="{fx + 12}" cy="{fy - 8}" r="5" fill="#FFFFFF"/>'''


def body(dxl=0, dxr=0, liftl=0, liftr=0):
    skirt_clip = '<clipPath id="sk"><path d="M 392 752 L 632 752 L 692 905 L 332 905 Z"/></clipPath>'
    clouds = ''
    for i, (col, y) in enumerate([(BLUE, 790), (GOLD, 826), (BLUE, 862), (GOLD, 896)]):
        clouds += f'<path d="M 320 {y} q 30 -34 60 0 t 60 0 t 60 0 t 60 0 t 60 0 t 60 0 t 60 0" stroke="{col}" stroke-width="12" fill="none"/>'
        clouds += f'<path d="M 320 {y + 12} q 30 -34 60 0 t 60 0 t 60 0 t 60 0 t 60 0 t 60 0 t 60 0" stroke="#F7E3C0" stroke-width="5" fill="none"/>'
    return f'''
    <rect x="482" y="540" width="60" height="66" fill="{SKIN}" stroke="{OL}" stroke-width="{SW}"/>
    {leg(470, dxl, liftl, '#4A8BDF', '#FFD23F')}
    {leg(554, dxr, liftr, '#F28BB5', '#FFD23F')}
    <defs>{skirt_clip}</defs>
    <path d="M 392 752 L 632 752 L 692 905 L 332 905 Z" fill="{TERRA}"/>
    <g clip-path="url(#sk)">{clouds}</g>
    <path d="M 392 752 L 632 752 L 692 905 L 332 905 Z" fill="none" stroke="{OL}" stroke-width="{SW}"/>
    <path d="M 344 884 L 680 884" stroke="{GOLD}" stroke-width="10"/>
    <path d="M 408 592 Q 512 560 616 592 L 632 776 Q 512 800 392 776 Z" fill="{TEE}" stroke="{OL}" stroke-width="{SW}"/>
    <circle cx="512" cy="676" r="46" fill="#FFFFFF" stroke="{OL}" stroke-width="6"/>
    <circle cx="496" cy="664" r="5" fill="#E9D8B4"/><circle cx="530" cy="660" r="4" fill="#E9D8B4"/><circle cx="520" cy="690" r="5" fill="#E9D8B4"/><circle cx="494" cy="694" r="4" fill="#E9D8B4"/>
    <path d="M 440 590 L 648 790" stroke="{OL}" stroke-width="34" fill="none"/>
    <path d="M 440 590 L 648 790" stroke="{BAG}" stroke-width="22" fill="none"/>
    <rect x="598" y="742" width="122" height="96" rx="14" fill="{BAG}" stroke="{OL}" stroke-width="{SW}"/>
    <path d="M 598 756 Q 659 800 720 756 L 720 742 L 598 742 Z" fill="#C7B088" stroke="{OL}" stroke-width="{SW}"/>
    <rect x="650" y="776" width="30" height="10" fill="#E63946" stroke="{OL}" stroke-width="3"/><rect x="650" y="786" width="30" height="10" fill="#FFFFFF" stroke="{OL}" stroke-width="3"/>
    '''


# ------------------------------------------------------------------ Lapisan 2: lengan & tangan
def arm(pts, hand):
    d = 'M ' + ' L '.join(f'{x} {y}' for x, y in pts)
    sx, sy = pts[0]
    wx, wy = pts[-1]
    beads = ''.join(f'<circle cx="{wx - 18 + i * 9}" cy="{wy + 12 - (i % 2) * 4}" r="7" fill="{c}" stroke="{OL}" stroke-width="2.5"/>' for i, c in enumerate(['#E63946', '#FFD23F', '#4A8BDF', '#35D07F', '#F28BB5']))
    return f'''
    <path d="{d}" stroke="{OL}" stroke-width="50" fill="none"/>
    <path d="{d}" stroke="{SKIN}" stroke-width="34" fill="none"/>
    <ellipse cx="{sx}" cy="{sy + 4}" rx="50" ry="42" fill="{TEE}" stroke="{OL}" stroke-width="{SW}"/>
    {beads}
    {hand}'''


def fist(x, y):
    return f'<circle cx="{x}" cy="{y}" r="32" fill="{SKIN}" stroke="{OL}" stroke-width="{SW}"/><path d="M {x - 16} {y - 6} q 8 -10 16 0 q 8 -10 16 0" stroke="{OL}" stroke-width="4" fill="none"/>'


def open_hand(x, y, a=0):
    fingers = ''.join(f'<ellipse cx="{x + dx}" cy="{y - 40 + abs(dx) * 0.25}" rx="12" ry="22" fill="{SKIN}" stroke="{OL}" stroke-width="5" transform="rotate({dx * 1.2} {x} {y})"/>' for dx in (-28, -10, 10, 28))
    return f'<g transform="rotate({a} {x} {y})">{fingers}<circle cx="{x}" cy="{y}" r="32" fill="{SKIN}" stroke="{OL}" stroke-width="{SW}"/><ellipse cx="{x - 34}" cy="{y + 6}" rx="12" ry="18" fill="{SKIN}" stroke="{OL}" stroke-width="5" transform="rotate(-30 {x - 34} {y + 6})"/></g>'


def peace_hand(x, y):
    f = ''.join(f'<path d="M {x} {y - 10} L {x + dx} {y - 74}" stroke="{OL}" stroke-width="30" fill="none"/><path d="M {x} {y - 10} L {x + dx} {y - 74}" stroke="{SKIN}" stroke-width="16" fill="none"/>' for dx in (-18, 18))
    return f + f'<circle cx="{x}" cy="{y}" r="32" fill="{SKIN}" stroke="{OL}" stroke-width="{SW}"/>'


def point_hand(x, y):
    return f'<path d="M {x} {y} L {x + 76} {y - 4}" stroke="{OL}" stroke-width="30" fill="none"/><path d="M {x} {y} L {x + 76} {y - 4}" stroke="{SKIN}" stroke-width="16" fill="none"/><circle cx="{x}" cy="{y}" r="32" fill="{SKIN}" stroke="{OL}" stroke-width="{SW}"/>'


SL, SR = (412, 615), (612, 615)
IDLE_L = arm([SL, (392, 706), (386, 776)], fist(386, 796))
IDLE_R = arm([SR, (632, 706), (638, 776)], fist(638, 796))
ARMS = {
    'idle': IDLE_L + IDLE_R,
    'wave': IDLE_L + arm([SR, (790, 650), (906, 552)], open_hand(944, 506, 18)),
    'peace': IDLE_L + arm([SR, (726, 656), (794, 618)], peace_hand(800, 590)),
    'point': arm([SL, (352, 694), (398, 766)], fist(404, 784)) + arm([SR, (724, 636), (812, 640)], point_hand(834, 640)),
    'cheerful': arm([SL, (300, 664), (206, 612)], open_hand(176, 590, -16)) + arm([SR, (724, 664), (818, 612)], open_hand(848, 590, 16)),
    'thinking': arm([SL, (400, 716), (528, 716)], fist(548, 712)) + arm([SR, (702, 700), (618, 626)], fist(596, 606)),
}

# ------------------------------------------------------------------ Lapisan 3: kepala polos
def head():
    return f'''
    <ellipse cx="512" cy="330" rx="270" ry="240" fill="{HAIR}" stroke="{OL}" stroke-width="{SW}"/>
    <path d="M 276 262 C 150 282 126 450 190 548 C 240 574 306 492 312 384 Z" fill="{HAIR}" stroke="{OL}" stroke-width="{SW}"/>
    <path d="M 748 262 C 874 282 898 450 834 548 C 784 574 718 492 712 384 Z" fill="{HAIR}" stroke="{OL}" stroke-width="{SW}"/>
    <path d="M 214 470 q 20 40 52 30 M 810 470 q -20 40 -52 30" stroke="{OL}" stroke-width="5" fill="none"/>
    <circle cx="288" cy="376" r="36" fill="{SKIN}" stroke="{OL}" stroke-width="{SW}"/>
    <circle cx="736" cy="376" r="36" fill="{SKIN}" stroke="{OL}" stroke-width="{SW}"/>
    <ellipse cx="512" cy="352" rx="238" ry="210" fill="{SKIN}" stroke="{OL}" stroke-width="{SW}"/>
    <ellipse cx="350" cy="440" rx="46" ry="29" fill="#F28B82" opacity="0.6"/>
    <ellipse cx="674" cy="440" rx="46" ry="29" fill="#F28B82" opacity="0.6"/>
    <path d="M 502 410 q 10 8 20 0" stroke="{OL}" stroke-width="5" fill="none"/>
    <path d="M 276 318 Q 282 138 512 124 Q 742 138 748 318 Q 712 226 650 262 Q 608 196 548 264 Q 512 196 470 264 Q 416 200 376 262 Q 316 240 276 318 Z" fill="{HAIR}" stroke="{OL}" stroke-width="{SW}"/>
    <path d="M 512 128 C 498 56 566 34 584 70 C 592 94 566 100 552 88" stroke="{OL}" stroke-width="26" fill="none"/>
    <path d="M 512 128 C 498 56 566 34 584 70 C 592 94 566 100 552 88" stroke="{HAIR}" stroke-width="14" fill="none"/>
    <g transform="rotate(-18 268 292)"><rect x="238" y="262" width="60" height="62" rx="14" fill="#E63946" stroke="{OL}" stroke-width="{SW}"/><rect x="238" y="285" width="60" height="18" fill="#FFFFFF"/><rect x="238" y="262" width="60" height="62" rx="14" fill="none" stroke="{OL}" stroke-width="{SW}"/></g>
    <g transform="rotate(18 756 292)"><rect x="726" y="262" width="60" height="62" rx="14" fill="#E63946" stroke="{OL}" stroke-width="{SW}"/><rect x="726" y="285" width="60" height="18" fill="#FFFFFF"/><rect x="726" y="262" width="60" height="62" rx="14" fill="none" stroke="{OL}" stroke-width="{SW}"/></g>
    '''


# ------------------------------------------------------------------ Lapisan 4: mata
EX = (420, 604)
EY = 364


def eye_open(x, y=EY, r=1.0):
    return f'''<ellipse cx="{x}" cy="{y}" rx="{38 * r}" ry="{46 * r}" fill="#3A2010"/>
    <circle cx="{x + 11}" cy="{y - 16}" r="{13 * r}" fill="#FFFFFF"/><circle cx="{x - 12}" cy="{y + 16}" r="{6 * r}" fill="#FFFFFF"/>
    <path d="M {x - 42} {y - 22} Q {x} {y - 52} {x + 42} {y - 22}" stroke="{OL}" stroke-width="8" fill="none"/>'''


def eye_half(x, y=EY):
    return f'''<ellipse cx="{x}" cy="{y}" rx="38" ry="46" fill="#3A2010"/><circle cx="{x + 11}" cy="{y - 2}" r="9" fill="#FFFFFF"/>
    <path d="M {x - 40} {y - 46} L {x + 40} {y - 46} L {x + 40} {y - 2} L {x - 40} {y - 2} Z" fill="{SKIN}"/>
    <path d="M {x - 42} {y - 2} Q {x} {y + 8} {x + 42} {y - 2}" stroke="{OL}" stroke-width="8" fill="none"/>'''


def eye_closed(x, y=EY):
    return f'<path d="M {x - 40} {y} Q {x} {y + 34} {x + 40} {y}" stroke="{OL}" stroke-width="9" fill="none"/>'


def eye_arc(x, y=EY):
    return f'<path d="M {x - 42} {y + 12} Q {x} {y - 52} {x + 42} {y + 12}" stroke="{OL}" stroke-width="11" fill="none"/>'


def eye_surp(x, y=EY):
    return f'''<circle cx="{x}" cy="{y}" r="50" fill="#FFFFFF" stroke="{OL}" stroke-width="8"/>
    <circle cx="{x}" cy="{y}" r="22" fill="#3A2010"/><circle cx="{x + 6}" cy="{y - 8}" r="7" fill="#FFFFFF"/>'''


EYES = {
    'open': eye_open(EX[0]) + eye_open(EX[1]),
    'half': eye_half(EX[0]) + eye_half(EX[1]),
    'closed': eye_closed(EX[0]) + eye_closed(EX[1]),
    'happy_arc': eye_arc(EX[0]) + eye_arc(EX[1]),
    'surprised': eye_surp(EX[0]) + eye_surp(EX[1]),
    'wink': eye_open(EX[0]) + eye_closed(EX[1]),
}

# ------------------------------------------------------------------ Lapisan 5: alis
def brow(x, y, bend, tilt, flip=1):
    return f'<path d="M {x - 46} {y + tilt * flip} Q {x} {y + bend} {x + 46} {y - tilt * flip}" stroke="{OL}" stroke-width="10" fill="none"/>'


BROWS = {
    'neutral': brow(EX[0], 304, -16, 0) + brow(EX[1], 304, -16, 0),
    'raised': brow(EX[0], 270, -44, 4) + brow(EX[1], 270, -44, 4, -1),
    'cheerful': brow(EX[0], 290, -40, 12) + brow(EX[1], 290, -40, 12, -1),
}

# ------------------------------------------------------------------ Lapisan 6: mulut viseme dengan gigi kelinci
def teeth(y, h=26):
    return f'<rect x="494" y="{y}" width="17" height="{h}" rx="5" fill="#FFFFFF" stroke="{OL}" stroke-width="4"/><rect x="513" y="{y}" width="17" height="{h}" rx="5" fill="#FFFFFF" stroke="{OL}" stroke-width="4"/>'


def mouth_oval(rx, ry, cy=492, tongue=True, buck=True):
    t = f'<ellipse cx="512" cy="{cy + ry * 0.55}" rx="{rx * 0.55}" ry="{ry * 0.38}" fill="#E87A7A"/>' if tongue else ''
    b = teeth(cy - ry + 2, 22) if buck else ''
    return f'<ellipse cx="512" cy="{cy}" rx="{rx}" ry="{ry}" fill="#7A2A2A" stroke="{OL}" stroke-width="8"/>{t}{b}'


MOUTHS = {
    'smile': f'<path d="M 458 470 Q 512 512 566 470" stroke="{OL}" stroke-width="8" fill="none"/>' + teeth(487),
    'a': mouth_oval(44, 42),
    'i': mouth_oval(56, 15, 488, False),
    'u': mouth_oval(20, 24, 490, False, False),
    'e': mouth_oval(48, 24, 488, False),
    'o': mouth_oval(28, 34),
    'mbp': f'<path d="M 464 484 Q 512 498 560 484" stroke="{OL}" stroke-width="9" fill="none"/>',
}

# ------------------------------------------------------------------ tulis semua
save('body_base', body())
save('body_walk_left', body(-34, 30, 0, 18))
save('body_walk_right', body(30, -34, 18, 0))
for k, v in ARMS.items():
    save(f'arms_{k}', v)
save('head_base', head())
for k, v in EYES.items():
    save(f'eyes_{k}', v)
for k, v in BROWS.items():
    save(f'brows_{k}', v)
for k, v in MOUTHS.items():
    save(f'mouth_{k}', v)
print('rig ok', len(os.listdir(OUT)), 'png')
