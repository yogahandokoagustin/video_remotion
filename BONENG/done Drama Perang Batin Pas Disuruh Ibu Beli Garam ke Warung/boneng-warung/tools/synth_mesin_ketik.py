import numpy as np
src=open('synth.py').read().split('# ── efek ──')[0]
exec(src)
# mesin ketik: rentetan clack cepat
d=1.8; y=np.zeros(int(sr*d)); t=0.0; i=0
while t<d-0.2:
    cl=mix(hp(noise(0.03),1400)*ad(0.03,0.0004,11)*0.9, sine(170+30*(i%3),0.06)*ad(0.06,0.001,14)*0.7, bell(2100+120*(i%4),0.12,26,(1,2.3))*0.18)
    y=y+at(cl,t,len(y)); t+=0.085+0.05*np.abs(np.sin(i*2.3)); i+=1
save('typewriter', y,0.7)
save('type_bell', mix(bell(2349,1.3,3.6,(1,2.4,4.1,6.2)), at(bell(1568,1.0,4,(1,2.76)),0.0,int(sr*1.3))*0.5),0.8)
d=0.5; t=T(d); save('paper_zip', hp(lp(noise(d),9000),1800)*(t/d)**1.2*np.minimum(1,(d-t)*14)*(0.6+0.4*np.sin(2*np.pi*40*t)),0.7)
d=1.1; save('clang_jam', mix(bell(520,d,5.5,(1,2.76,5.4,8.9)), lp(noise(0.08),3000)*ad(0.08,0.0005,16)*0.9, sweep(110,50,0.3)*ad(0.3,0.002,9)*0.6),0.9)
save('glass_tap', mix(sine(3200,0.09)*ad(0.09,0.0005,30), hp(noise(0.015),5000)*ad(0.015,0.0003,12)*0.6, sine(1500,0.07)*ad(0.07,0.001,25)*0.4),0.7)
print(sorted(os.listdir('sfx')))
