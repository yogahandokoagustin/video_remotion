import numpy as np
src=open('synth.py').read().split('# ── efek ──')[0]
exec(src)
d=0.95; t=T(d); f=330+520*np.exp(-3.2*t)*np.abs(np.sin(2*np.pi*9*t)); save('boing_fun', (np.sin(2*np.pi*np.cumsum(f)/sr)+0.35*np.sin(4*np.pi*np.cumsum(f)/sr))*np.exp(-2.4*t)*np.minimum(1,t*90),0.85)
d=0.7; t=T(d); f0=520+380*np.sin(np.pi*t/d)-120*t/d; ph=np.cumsum(f0)/sr; w=sum(np.sin(2*np.pi*k*ph)/k for k in (1,2,3,4,5)); m=bp(w,700,1900)*0.8+bp(w,2400,3400)*0.2; save('meow', m*np.sin(np.pi*t/d)**0.7*np.minimum(1,t*30),0.8)
d=0.9; t=T(d); tone=lambda f,a,b: np.where((t>=a)&(t<b), np.sin(2*np.pi*f*t)*(np.sign(np.sin(2*np.pi*f*t))*0.0+1), 0)
y=tone(660,0.0,0.18)+tone(990,0.2,0.55)*0.9; y=np.tanh(2*y)*0.5; g=hp(noise(d),2000)*(np.where((t>0.55)&(t<0.62),1,0)+np.where((t>0.7)&(t<0.74),1,0))*0.7
save('error_beep', y+g,0.7)
d=0.55; t=T(d); f=np.maximum(60,2200*np.exp(-5.5*t)); save('record_scratch', (np.tanh(3*np.sin(2*np.pi*np.cumsum(f)/sr))*0.6+hp(noise(d),600)*0.5)*np.exp(-2.2*t)*np.minimum(1,t*60),0.8)
d=0.22; t=T(d); save('bonk', (np.sin(2*np.pi*520*t)+0.4*np.sin(2*np.pi*1040*t))*np.exp(-22*t)+0.3*np.sin(2*np.pi*180*t)*np.exp(-30*t),0.85)
y=np.zeros(int(sr*1.2)); y=y+at(hp(noise(0.02),3000)*ad(0.02,0.0004,12),0.0,len(y))+at(bell(2093,0.9,5,(1,2.4,4.2)),0.04,len(y))+at(bell(3136,0.8,5,(1,2.4)),0.1,len(y))*0.8
save('ka_ching', y,0.8)
d=0.7; t=T(d); f=420*(4.4**(np.sin(np.pi*t/d)**1.3)); save('slide_whistle', np.sin(2*np.pi*np.cumsum(f)/sr)*np.sin(np.pi*t/d)**0.4*0.8,0.7)
y=np.zeros(int(sr*0.6))
for tt in (0.02,0.17,0.32): y=y+at((hp(lp(noise(0.12),5000),900)*ad(0.12,0.002,18)),tt,len(y))
save('crunch', y,0.8)
print(sorted(os.listdir('sfx')))
