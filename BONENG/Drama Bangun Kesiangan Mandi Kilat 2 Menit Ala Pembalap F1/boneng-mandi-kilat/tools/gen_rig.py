import os
OL='#4A2C18'; SKIN='#E0AC84'; SKIN2='#C98E66'; HAIR='#4E3426'; TEE='#F7F3E8'
TERRA='#B84A39'; BLUE='#4A8B9C'; GOLD='#DAA53E'; BAG='#D2BE9E'; RED='#D0212A'
def svg(body): return f'<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 1024 1024">{body}</svg>'
def save(name,body): open(f'rig/{name}.svg','w').write(svg(body))

# ───────── Lapisan 1: tubuh & kaki ─────────
def shoe(x,main,toe,lace,flip=False):
    sx=-1 if flip else 1
    return f'''<g transform="translate({x} 0) scale({sx} 1)">
      <path d="M -38 935 Q -38 910 -8 910 L 22 910 Q 40 916 44 935 L 44 954 L -38 954 Z" fill="{main}" stroke="{OL}" stroke-width="7" stroke-linejoin="round"/>
      <path d="M 16 912 Q 40 918 44 935 L 44 954 L 8 954 Q 12 930 16 912 Z" fill="{toe}" stroke="{OL}" stroke-width="5" stroke-linejoin="round"/>
      <rect x="-38" y="946" width="82" height="9" fill="#fff" stroke="{OL}" stroke-width="4"/>
      <path d="M -18 918 L -2 926 M -22 930 L -6 936" stroke="{lace}" stroke-width="5" stroke-linecap="round"/></g>'''
def leg(x,dx=0,dy=0,rot=0,left=True):
    s=shoe(0,'#4A8BD6' if left else '#F277A8','#F277A8' if left else '#F4D03F','#F4D03F' if left else '#4A8BD6',flip=not left)
    return f'''<g transform="translate({x+dx} {dy}) rotate({rot} 0 842)">
      <rect x="-20" y="838" width="40" height="64" rx="16" fill="{SKIN}" stroke="{OL}" stroke-width="7"/>
      <rect x="-24" y="892" width="48" height="46" rx="10" fill="#fff" stroke="{OL}" stroke-width="7"/>
      <line x1="-24" y1="906" x2="24" y2="906" stroke="#D9D2C4" stroke-width="4"/>{s}</g>'''
def cloud(cx,cy,sc=1):
    return f'''<g transform="translate({cx} {cy}) scale({sc})" fill="none" stroke-linecap="round">
      <path d="M -46 18 A 46 46 0 0 1 46 18" stroke="{BLUE}" stroke-width="9"/>
      <path d="M -32 18 A 32 32 0 0 1 32 18" stroke="{GOLD}" stroke-width="8"/>
      <path d="M -18 18 A 18 18 0 0 1 18 18" stroke="#F7F3E8" stroke-width="7"/></g>'''
def body(l=(0,0,0),r=(0,0,0),bounce=0):
    skirt='M 382 698 Q 512 722 642 698 L 710 846 Q 645 872 580 850 Q 512 876 444 850 Q 379 872 314 846 Z'
    kr=''.join(f'<circle cx="{512+dx}" cy="{630+dy}" r="3.5" fill="#E3D2A4"/>' for dx,dy in [(-18,-14),(10,-20),(22,2),(-8,12),(-26,8),(4,-2),(18,20)])
    return svg(f'''<defs><clipPath id="sk"><path d="{skirt}"/></clipPath></defs>
    {leg(468,*l,left=True)}{leg(556,*r,left=False)}
    <path d="{skirt}" fill="{TERRA}" stroke="{OL}" stroke-width="8" stroke-linejoin="round"/>
    <g clip-path="url(#sk)">{cloud(420,810,1.0)}{cloud(520,770,0.9)}{cloud(610,815,1.0)}{cloud(350,750,0.7)}{cloud(680,760,0.75)}
      <rect x="300" y="696" width="420" height="16" fill="{GOLD}"/></g>
    <path d="{skirt}" fill="none" stroke="{OL}" stroke-width="8" stroke-linejoin="round"/>
    <rect x="482" y="506" width="60" height="54" rx="16" fill="{SKIN}" stroke="{OL}" stroke-width="7"/>
    <path d="M 398 565 Q 512 532 626 565 L 644 706 Q 512 728 380 706 Z" fill="{TEE}" stroke="{OL}" stroke-width="8" stroke-linejoin="round"/>
    <path d="M 470 548 Q 512 572 554 548" fill="none" stroke="{OL}" stroke-width="6" stroke-linecap="round"/>
    <g><circle cx="512" cy="632" r="42" fill="#FFFDF4" stroke="#DCC995" stroke-width="6"/><path d="M 484 614 Q 512 598 540 614" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/>{kr}</g>
    <path d="M 432 548 L 474 548 L 706 772 L 660 790 Z" fill="{BAG}" stroke="{OL}" stroke-width="7" stroke-linejoin="round"/>
    <g transform="translate(672 800)"><rect x="-76" y="-58" width="152" height="118" rx="16" fill="{BAG}" stroke="{OL}" stroke-width="8"/>
      <path d="M -76 -42 h152 v36 q-76 34 -152 0 z" fill="#C4AD86" stroke="{OL}" stroke-width="7" stroke-linejoin="round"/>
      <g transform="translate(0 -10)"><path d="M -15 0 A 15 15 0 0 1 15 0 Z" fill="{RED}" stroke="{OL}" stroke-width="3"/><path d="M -15 0 A 15 15 0 0 0 15 0 Z" fill="#fff" stroke="{OL}" stroke-width="3"/></g></g>''')
open('rig/body_base.svg','w').write(body())
open('rig/body_walk_left.svg','w').write(body(l=(-26,-8,-10),r=(24,0,8)))
open('rig/body_walk_right.svg','w').write(body(l=(24,0,8),r=(-26,-8,-10)))

# ───────── Lapisan 2: lengan & tangan ─────────
def limb(pts,w=40):
    d='M '+' Q '.join(f'{a} {b}' for a,b in [pts[0]])+''
    d=f'M {pts[0][0]} {pts[0][1]} Q {pts[1][0]} {pts[1][1]} {pts[2][0]} {pts[2][1]}'
    return f'<path d="{d}" fill="none" stroke="{OL}" stroke-width="{w+16}" stroke-linecap="round"/><path d="{d}" fill="none" stroke="{SKIN}" stroke-width="{w}" stroke-linecap="round"/>'
def beads(x,y):
    return ''.join(f'<circle cx="{x+dx}" cy="{y+dy}" r="9" fill="{c}" stroke="{OL}" stroke-width="3"/>' for dx,dy,c in [(-14,0,'#F277A8'),(0,2,'#F4D03F'),(14,0,'#4A8BD6')])
def hand(x,y,fingers=None,r=27):
    f=''
    if fingers:
        for (ex,ey) in fingers:
            f+=f'<path d="M {x} {y} L {ex} {ey}" stroke="{OL}" stroke-width="30" stroke-linecap="round"/><path d="M {x} {y} L {ex} {ey}" stroke="{SKIN}" stroke-width="16" stroke-linecap="round"/>'
    return f+f'<circle cx="{x}" cy="{y}" r="{r}" fill="{SKIN}" stroke="{OL}" stroke-width="8"/>'
SLV=f'<ellipse cx="386" cy="580" rx="36" ry="30" fill="{TEE}" stroke="{OL}" stroke-width="8"/><ellipse cx="638" cy="580" rx="36" ry="30" fill="{TEE}" stroke="{OL}" stroke-width="8"/>'
def arms(L,R,extra=''):
    return svg(L+R+extra+SLV)
idleL=limb([(392,592),(366,660),(362,728)])+beads(364,708)+hand(362,748)
idleR=limb([(632,592),(658,660),(662,728)])+beads(660,708)+hand(662,748)
open('rig/arms_idle.svg','w').write(arms(idleL,idleR))
open('rig/arms_wave.svg','w').write(arms(idleL,limb([(632,592),(730,560),(742,440)])+beads(742,462)+hand(742,408,fingers=[(712,352),(738,340),(766,346),(790,364)])))
open('rig/arms_peace.svg','w').write(arms(idleL,limb([(632,592),(716,630),(716,520)])+beads(716,540)+hand(716,498,fingers=[(690,430),(742,426)])))
open('rig/arms_point.svg','w').write(arms(limb([(392,592),(318,650),(420,736)])+beads(404,722)+hand(424,744),limb([(632,592),(760,590),(850,566)])+beads(824,574)+hand(860,562,fingers=[(940,548)])))
open('rig/arms_cheerful.svg','w').write(arms(limb([(392,592),(300,590),(214,520)])+beads(226,530)+hand(204,494,fingers=[(172,446),(196,436),(224,440)]),limb([(632,592),(724,590),(810,520)])+beads(798,530)+hand(820,494,fingers=[(852,446),(828,436),(800,440)])))
open('rig/arms_thinking.svg','w').write(arms(limb([(392,592),(424,694),(610,706)])+beads(580,704)+hand(628,704),limb([(632,592),(704,648),(584,590)])+beads(606,600)+hand(572,582)))

# ───────── Lapisan 3: kepala polos ─────────
def head():
    pig=lambda s,cx:f'''<g transform="translate({cx} 0) scale({s} 1)"><path d="M 12 236 C -92 232 -150 350 -110 468 C -90 530 -30 534 -20 470 C -4 398 40 330 50 252 Z" fill="{HAIR}" stroke="{OL}" stroke-width="8" stroke-linejoin="round"/>
      <path d="M -60 330 Q -78 400 -62 470" stroke="#6B4A38" stroke-width="8" fill="none" stroke-linecap="round"/>
      <g transform="translate(22 262) rotate(-12)"><ellipse rx="40" ry="26" fill="#fff" stroke="{OL}" stroke-width="7"/><path d="M -40 0 A 40 26 0 0 1 0 -26 L 0 26 A 40 26 0 0 1 -40 0 Z" fill="{RED}" stroke="{OL}" stroke-width="5"/></g></g>'''
    return svg(f'''{pig(1,300)}{pig(-1,724)}
    <ellipse cx="300" cy="372" rx="30" ry="38" fill="{SKIN}" stroke="{OL}" stroke-width="8"/><ellipse cx="724" cy="372" rx="30" ry="38" fill="{SKIN}" stroke="{OL}" stroke-width="8"/>
    <ellipse cx="512" cy="352" rx="218" ry="192" fill="{SKIN}" stroke="{OL}" stroke-width="9"/>
    <path d="M 296 340 C 282 190 392 136 512 136 C 632 136 742 190 728 340 C 700 280 660 252 622 262 C 590 222 520 214 470 248 C 410 224 372 250 342 284 C 322 300 306 318 296 340 Z" fill="{HAIR}" stroke="{OL}" stroke-width="9" stroke-linejoin="round"/>
    <path d="M 360 190 Q 440 150 520 160" stroke="#6B4A38" stroke-width="10" fill="none" stroke-linecap="round"/>
    <path d="M 502 150 C 470 90 510 52 566 86 C 530 88 524 112 526 150 Z" fill="{HAIR}" stroke="{OL}" stroke-width="8" stroke-linejoin="round"/>
    <ellipse cx="350" cy="428" rx="40" ry="24" fill="#F0877A" opacity="0.6"/><ellipse cx="674" cy="428" rx="40" ry="24" fill="#F0877A" opacity="0.6"/>
    <path d="M 500 398 Q 512 408 524 398" stroke="#A8693F" stroke-width="6" fill="none" stroke-linecap="round"/>''')
open('rig/head_base.svg','w').write(head())

# ───────── Lapisan 4: mata ─────────
EX=[434,590]; EY=352
def eye_open(x): return f'<ellipse cx="{x}" cy="{EY}" rx="42" ry="52" fill="#2D1A10"/><ellipse cx="{x}" cy="{EY}" rx="42" ry="52" fill="none" stroke="{OL}" stroke-width="6"/><circle cx="{x-12}" cy="{EY-20}" r="15" fill="#fff"/><circle cx="{x+14}" cy="{EY+16}" r="7" fill="#fff"/>'
open('rig/eyes_open.svg','w').write(svg(''.join(eye_open(x) for x in EX)))
def eye_half(x): return f'<clipPath id="c{x}"><rect x="{x-60}" y="{EY-4}" width="120" height="80"/></clipPath><g clip-path="url(#c{x})">{eye_open(x)}</g><path d="M {x-46} {EY-4} Q {x} {EY-16} {x+46} {EY-4}" stroke="{OL}" stroke-width="9" fill="none" stroke-linecap="round"/>'
open('rig/eyes_half.svg','w').write(svg(''.join(eye_half(x) for x in EX)))
def eye_closed(x): return f'<path d="M {x-40} {EY} Q {x} {EY+26} {x+40} {EY}" stroke="{OL}" stroke-width="10" fill="none" stroke-linecap="round"/>'
open('rig/eyes_closed.svg','w').write(svg(''.join(eye_closed(x) for x in EX)))
def eye_arc(x): return f'<path d="M {x-42} {EY+16} Q {x} {EY-40} {x+42} {EY+16}" stroke="{OL}" stroke-width="11" fill="none" stroke-linecap="round"/>'
open('rig/eyes_happy_arc.svg','w').write(svg(''.join(eye_arc(x) for x in EX)))
def eye_sur(x): return f'<ellipse cx="{x}" cy="{EY}" rx="52" ry="60" fill="#fff" stroke="{OL}" stroke-width="8"/><circle cx="{x}" cy="{EY+4}" r="20" fill="#2D1A10"/><circle cx="{x-6}" cy="{EY-4}" r="7" fill="#fff"/>'
open('rig/eyes_surprised.svg','w').write(svg(''.join(eye_sur(x) for x in EX)))
open('rig/eyes_wink.svg','w').write(svg(eye_open(EX[0])+f'<path d="M {EX[1]-40} {EY-8} L {EX[1]+30} {EY+4} L {EX[1]-40} {EY+20}" stroke="{OL}" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'))

# ───────── Lapisan 5: alis ─────────
def brow(x,y,dx,rot,w=62): return f'<path d="M {x-w//2} {y+dx} Q {x} {y-12} {x+w//2} {y+dx*0.2}" stroke="{OL}" stroke-width="11" fill="none" stroke-linecap="round" transform="rotate({rot} {x} {y})"/>'
open('rig/brows_neutral.svg','w').write(svg(brow(434,282,6,-4)+brow(590,282,6,4).replace('M 559','M 559')))
open('rig/brows_raised.svg','w').write(svg(brow(434,252,10,-8,70)+brow(590,252,10,8,70)))
open('rig/brows_cheerful.svg','w').write(svg(brow(434,268,-4,-10,70)+brow(590,268,-4,10,70)))

# ───────── Lapisan 6: mulut viseme (gigi kelinci) ─────────
TEETH=f'<rect x="494" y="{{y}}" width="20" height="26" rx="6" fill="#fff" stroke="{OL}" stroke-width="5"/><rect x="514" y="{{y}}" width="20" height="26" rx="6" fill="#fff" stroke="{OL}" stroke-width="5"/>'
def open_mouth(rx,ry,cy=446,teeth=True):
    t=f'<rect x="{512-21}" y="{cy-ry+2}" width="20" height="24" rx="6" fill="#fff" stroke="{OL}" stroke-width="5"/><rect x="{512+1}" y="{cy-ry+2}" width="20" height="24" rx="6" fill="#fff" stroke="{OL}" stroke-width="5"/>' if teeth else ''
    return f'<ellipse cx="512" cy="{cy}" rx="{rx}" ry="{ry}" fill="#8A2E2E" stroke="{OL}" stroke-width="8"/><ellipse cx="512" cy="{cy+ry*0.55}" rx="{rx*0.55}" ry="{ry*0.42}" fill="#E8767A"/>{t}'
open('rig/mouth_smile.svg','w').write(svg(TEETH.format(y=444)+f'<path d="M 464 432 Q 512 482 560 432" stroke="{OL}" stroke-width="9" fill="none" stroke-linecap="round"/>'))
open('rig/mouth_a.svg','w').write(svg(open_mouth(38,40,452)))
open('rig/mouth_i.svg','w').write(svg(f'<rect x="466" y="434" width="92" height="30" rx="15" fill="#8A2E2E" stroke="{OL}" stroke-width="8"/><rect x="491" y="436" width="20" height="22" rx="6" fill="#fff" stroke="{OL}" stroke-width="4"/><rect x="512" y="436" width="20" height="22" rx="6" fill="#fff" stroke="{OL}" stroke-width="4"/>'))
open('rig/mouth_u.svg','w').write(svg(f'<ellipse cx="512" cy="446" rx="17" ry="20" fill="#8A2E2E" stroke="{OL}" stroke-width="8"/>'))
open('rig/mouth_e.svg','w').write(svg(open_mouth(48,24,444)))
open('rig/mouth_o.svg','w').write(svg(open_mouth(26,32,450,teeth=False)))
open('rig/mouth_mbp.svg','w').write(svg(f'<path d="M 480 442 Q 512 450 544 442" stroke="{OL}" stroke-width="10" fill="none" stroke-linecap="round"/>'))
print(len(os.listdir('rig')),'svg')

# ───────── pose tambahan: arms_surprised (kedua tangan terbuka kaget) ─────────
open('rig/arms_surprised.svg','w').write(arms(
  limb([(392,592),(326,650),(232,572)])+beads(250,586)+hand(222,548,fingers=[(186,500),(212,488),(242,492)]),
  limb([(632,592),(698,650),(792,572)])+beads(774,586)+hand(802,548,fingers=[(838,500),(812,488),(782,492)])))
