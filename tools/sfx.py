import numpy as np,soundfile as sf,json,sys
S=44100;rng=np.random.default_rng(1)
def n(d):return np.arange(int(d*S))/S
def pop(f=520):t=n(.09);return np.sin(2*np.pi*(f*t+900*t*t))*np.exp(-t*45)
def ding(f=1180):t=n(.9);return (np.sin(2*np.pi*f*t)+.5*np.sin(3*np.pi*f*t))*np.exp(-t*6)
def thud():t=n(.4);return np.sin(2*np.pi*(95*t-60*t*t))*np.exp(-t*11)
def wh():k=int(.35*S);return np.convolve(rng.normal(size=k),np.ones(24)/24,'same')*np.sin(np.linspace(0,np.pi,k))**2
F={'pop':(pop,.10),'ding':(ding,.09),'ding2':(lambda:ding(1320),.08),'thud':(thud,.45),'wh':(wh,.22),'tap':(lambda:pop(360),.2)}
for i in sys.argv[1:]:
    q=json.load(open(f'out/{i}.sfx.json'));o=np.zeros(int(q['dur']*S))
    for t,k in q['e']:
        f,g=F[k];x=f();a=int(t*S);x=x[:len(o)-a];o[a:a+len(x)]+=x*g
    sf.write(f'out/{i}.sfx.wav',o,S)
