import numpy as np
src=open('synth.py').read().split('# ── efek ──')[0]
exec(src)
# pop_cute: pop imut dengan 'bloop' naik
d=0.2; t=T(d); save('pop_cute', mix(sweep(380,1100,d)*ad(d,0.002,9), 0.35*sweep(760,2200,d)*ad(d,0.002,13)),0.8)
# dramatic_boing: boing panjang berayun + slide naik-turun
d=1.1; t=T(d); f=260+420*np.exp(-3*t)*np.sin(2*np.pi*7*t*np.exp(-0.5*t))+120*np.exp(-2*t); save('dramatic_boing', (np.sin(2*np.pi*np.cumsum(f)/sr)+0.4*np.sin(4*np.pi*np.cumsum(f)/sr))*np.exp(-2.2*t)*np.minimum(1,t*80),0.85)
# sparkle_chime: arpeggio berkilau naik
y=np.zeros(int(sr*1.6))
for i,f0 in enumerate((1318.5,1568,1976,2349.3,2637,3136)): y=y+at(bell(f0,0.9,5,(1,2.01,3.0))*(0.9-0.08*i),i*0.07,len(y))
save('sparkle_chime', y,0.75)
d=0.35; t=T(d); save('squeak', np.sin(2*np.pi*np.cumsum(1700+900*np.sin(2*np.pi*9*t)*np.exp(-3*t)+500*t/d)/sr)*np.sin(np.pi*t/d)**0.6*0.8,0.6)
save('footstep', mix(sweep(140,70,0.12)*ad(0.12,0.002,12), lp(noise(0.05),900)*ad(0.05,0.001,16)*0.5),0.7)
d=0.7; t=T(d); st=sum(np.sign(np.sin(2*np.pi*f*t))*0.2*np.exp(-1.6*t) for f in (1480,1568,1760,2093)); save('stab', lp(st,4200)*np.minimum(1,t*200)*(1+0.2*np.sin(2*np.pi*6*t)),0.7)
d=0.5; t=T(d); save('poof', lp(noise(d),1800)*ad(d,0.005,6)*0.9+0.4*sweep(300,120,d)*ad(d,0.003,9),0.7)
d=0.3; save('knock', mix(sweep(240,110,0.09)*ad(0.09,0.001,14), at(sweep(240,110,0.09)*ad(0.09,0.001,14),0.14,int(sr*0.3)), lp(noise(0.02),1200)*ad(0.02,0.0003,12)*0.4),0.8)
print(sorted(os.listdir('sfx')))
