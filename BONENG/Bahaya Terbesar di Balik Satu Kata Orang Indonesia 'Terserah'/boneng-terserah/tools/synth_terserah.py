import numpy as np
src=open('synth.py').read().split('# ── efek ──')[0]
exec(src)
d=1.1; t=T(d); st=sum(np.sign(np.sin(2*np.pi*f*t))*0.25*np.exp(-2.2*t) for f in (466,494,698,740)); save('danger_sting', mix(lp(st,3800)*np.minimum(1,t*150), sweep(110,55,0.8)*ad(0.8,0.003,3.5)*0.7),0.85)
d=0.7; t=T(d); save('dramatic_gasp', mix(hp(lp(noise(d),4200),500)*np.where(t<0.4,(t/0.4)**1.2,0)*np.minimum(1,(0.4-t)*50+1)*0.8, at(sweep(300,700,0.25)*ad(0.25,0.002,6)*0.6,0.42,int(sr*d))),0.7)
d=1.4; t=T(d); cl=np.sign(np.sin(2*np.pi*21*t))*0.5+0.5; save('gear_whirr', (sine(160,d)*0.4+hp(lp(noise(d),3000),400)*0.5)*(0.35+0.65*cl)*np.minimum(1,np.minimum(t*8,(d-t)*5))*(0.7+0.3*np.sin(2*np.pi*3*t)),0.55)
d=0.9; t=T(d); f=220+60*np.sin(np.pi*t/d*1.0)+110*np.clip((t-0.5)/0.4,0,1); w=np.sin(2*np.pi*np.cumsum(f)/sr)+0.4*np.sin(4*np.pi*np.cumsum(f)/sr); save('thinking_hmm', lp(w,1500)*np.sin(np.pi*t/d)**0.8,0.6)
y=np.zeros(int(sr*0.7))
for i,f0 in enumerate((520,660,880)): y=y+at(sweep(f0*0.6,f0*1.6,0.12)*ad(0.12,0.002,9),i*0.17,len(y))
save('triple_pop', y,0.75)
y=np.zeros(int(sr*1.2)); bz=np.tanh(3*np.sign(np.sin(2*np.pi*150*T(0.22))))*ad(0.22,0.004,3)*0.6
for i in range(3): y=y+at(bz,i*0.32,len(y))
save('triple_buzzer', y,0.65)
y=np.zeros(int(sr*2.4)); t=0.0; i=0; gap=0.34
while t<2.2:
    y=y+at(mix(hp(noise(0.02),2500)*ad(0.02,0.0003,12)*0.9,sine(1400,0.03)*ad(0.03,0.0005,22)*0.4),t,len(y)); t+=gap; gap=max(0.05,gap*0.86); i+=1
save('clock_tick_fast', y,0.6)
d=1.3; t=T(d); save('tired_sigh', lp(noise(d),1700)*np.sin(np.pi*t/d)**2*(1-0.4*t/d)+0.2*sweep(260,120,d)*np.sin(np.pi*t/d),0.5)
d=0.9; t=T(d); fl=np.where((t>0.12)&(t<0.2),0.3,1.0); save('lightbulb_ding', mix(bell(2349,d,4,(1,2.01,3.02)), at(hp(noise(0.04),3000)*ad(0.04,0.0004,12)*0.6,0.0,int(sr*d)), at(bell(3136,0.5,6)*0.5,0.12,int(sr*d))),0.8)
y=np.zeros(int(sr*0.8))
for i,tt in enumerate((0.0,0.16,0.3,0.44)):
    y=y+at(lp(np.sin(2*np.pi*np.cumsum(430+70*np.exp(-9*T(0.11)))/sr)*ad(0.11,0.006,7),2600),tt,len(y))*(1-0.12*i)
save('cheerful_chuckle', y,0.6)
print(sorted(os.listdir('sfx')))
