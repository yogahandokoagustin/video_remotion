import numpy as np, wave
w=wave.open('n.wav'); sr=w.getframerate(); x=np.frombuffer(w.readframes(w.getnframes()),dtype=np.int16).astype(float)/32768
hop=int(sr*0.01); win=int(sr*0.03); n=(len(x)-win)//hop
rms=np.array([np.sqrt(np.mean(x[i*hop:i*hop+win]**2)) for i in range(n)])
db=20*np.log10(rms+1e-6); np.save('db.npy',db)
thr=-38; runs=[];s=None
for i,v in enumerate(db):
    if v<thr and s is None: s=i
    if v>=thr and s is not None:
        if i-s>=6: runs.append((s/100,i/100))
        s=None
if s is not None: runs.append((s/100,n/100))
print(len(x)/sr, len(runs))
print([ (a,b) for a,b in runs if b-a>=0.3])
