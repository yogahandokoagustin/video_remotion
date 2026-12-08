import numpy as np
src=open('synth.py').read().split('# ── efek ──')[0]
exec(src)
# menguap: napas masuk naik lalu 'aaah' turun
d=1.6; t=T(d); f0=220+160*np.sin(np.pi*np.minimum(t/0.8,1)*0.5)-120*np.maximum(0,(t-0.8)/0.8); ph=np.cumsum(f0)/sr; w=sum(np.sin(2*np.pi*k*ph)/k for k in (1,2,3,4)); y=bp(w,500,1600)*np.where(t>0.7,1,0.0)*np.sin(np.pi*np.clip((t-0.7)/0.9,0,1))+0.5*hp(lp(noise(d),3500),500)*np.where(t<0.7,np.sin(np.pi*t/0.7),0)
save('yawn', y,0.65)
# ngorok: dua kali tarik-hembus
d=2.4; t=T(d); env=np.where(t<1.1,np.sin(np.pi*t/1.1)**2,np.where((t>1.2)&(t<2.3),np.sin(np.pi*(t-1.2)/1.1)**2,0)); save('snore', (lp(noise(d),600)*0.8+0.5*np.sign(np.sin(2*np.pi*55*t))*0.3)*env*(0.7+0.3*np.sin(2*np.pi*28*t)),0.6)
d=4.0; t=T(d); save('fan_whirr', (lp(noise(d),1800)*0.35+0.25*sine(95,d)*(0.8+0.2*np.sin(2*np.pi*5.5*t))+0.15*hp(noise(d),3000))*np.minimum(1,np.minimum(t*3,(d-t)*3)),0.5)
d=0.45; t=T(d); save('book_flip', hp(lp(noise(d),9000),1500)*np.exp(-9*t)*(0.5+0.5*np.sin(2*np.pi*55*t)**2)+at(0.4*hp(noise(0.05),3000),0.0,len(t)),0.7)
d=1.2; t=T(d); f=900*np.exp(-2.2*t)+80; save('power_down', np.sign(np.sin(2*np.pi*np.cumsum(f)/sr))*0.5*np.exp(-1.6*t)*np.minimum(1,t*60),0.6)
d=0.8; t=T(d); f=200*(6**(t/d)); save('power_up', (np.sin(2*np.pi*np.cumsum(f)/sr)+0.3*np.sin(4*np.pi*np.cumsum(f)/sr))*np.minimum(1,t*30)*np.minimum(1,(d-t)*8)*0.7,0.7)
y=np.zeros(int(sr*0.6))
for i,f0 in enumerate((880,1320,1760)): y=y+at(np.sign(np.sin(2*np.pi*f0*T(0.08)))*0.4*ad(0.08,0.002,7),i*0.1,len(y))
save('retro_blip', y,0.6)
d=1.4; t=T(d); save('wind', lp(hp(noise(d),300),2500)*np.sin(np.pi*t/d)**1.3*(0.7+0.3*np.sin(2*np.pi*3*t)),0.55)
print(sorted(os.listdir('sfx')))
