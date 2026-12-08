import numpy as np
src=open('synth.py').read().split('# ── efek ──')[0]
exec(src)
d=6.0; t=T(d); save('escalator_hum', mix(sine(55,d)*0.5, sine(110,d)*0.25*(0.8+0.2*np.sin(2*np.pi*0.7*t)), lp(noise(d),500)*0.35, hp(lp(noise(d),2500),900)*0.12*(0.6+0.4*np.sin(2*np.pi*3.4*t)))*np.minimum(1,np.minimum(t*2,(d-t)*2)),0.7)
d=0.8; t=T(d); save('buzz', np.tanh(2.5*np.sign(np.sin(2*np.pi*180*t))*(0.7+0.3*np.sign(np.sin(2*np.pi*14*t))))*np.minimum(1,np.minimum(t*40,(d-t)*20))*0.6,0.6)
d=0.65; t=T(d); save('scrub', hp(lp(noise(d),7000),1500)*np.sin(np.pi*t/d)**1.3*(0.55+0.45*np.sin(2*np.pi*9*t)),0.65)
y=np.zeros(int(sr*1.2)); tk=mix(sweep(900,420,0.06)*ad(0.06,0.001,14), hp(noise(0.02),1500)*ad(0.02,0.0005,12)*0.4)
for tt in (0.0,0.17,0.55,0.72): y=y+at(tk,tt,len(y))
save('tuttut', y,0.7)
d=0.8; t=T(d); save('shhh', hp(lp(noise(d),6000),2200)*np.sin(np.pi*t/d)**1.5,0.5)
d=0.25; t=T(d); save('boop', sweep(330,720,d)*ad(d,0.004,8)+0.3*sweep(660,1440,d)*ad(d,0.004,10),0.8)
d=1.7; t=T(d); y=np.zeros(len(t))
for i,tt in enumerate((0.0,0.22,0.44,0.66,0.88,1.1)):
    g=np.sin(2*np.pi*np.cumsum(260+60*np.exp(-6*T(0.16)))/sr)*ad(0.16,0.01,7)
    y=y+at(lp(g+0.4*np.sin(4*np.pi*np.cumsum(260+60*np.exp(-6*T(0.16)))/sr)*ad(0.16,0.01,7),2400),tt,len(t))*(1-0.12*i)
save('laugh', y,0.6)
save('check', mix(bell(1318,0.5,6), at(bell(1760,0.8,5),0.12,int(sr*0.9))),0.8)
print(sorted(os.listdir('sfx')))
