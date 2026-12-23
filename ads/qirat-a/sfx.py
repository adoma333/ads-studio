import numpy as np,soundfile as sf
S=44100;o=np.zeros(int(50.6*S));rng=np.random.default_rng(1)
def add(t,x,g):i=int(t*S);x=x[:len(o)-i];o[i:i+len(x)]+=x*g
def pop(f=520):n=np.arange(int(.09*S))/S;return np.sin(2*np.pi*(f*n+900*n*n))*np.exp(-n*45)
def ding(f=1180):n=np.arange(int(.9*S))/S;return (np.sin(2*np.pi*f*n)+.5*np.sin(2*np.pi*f*1.5*n))*np.exp(-n*6)
def thud():n=np.arange(int(.4*S))/S;return np.sin(2*np.pi*(95*n-60*n*n))*np.exp(-n*11)
def wh():
    n=int(.35*S);x=np.convolve(rng.normal(size=n),np.ones(24)/24,'same');return x*np.sin(np.linspace(0,np.pi,n))**2
for t in(3.4,4.55,6.6,9.55,11.25,13.05,19.1,20.35,21.45,35.25,36.95,37.75,28.75,29.1,29.45,29.8):add(t,pop(),.10)
for t in(14.58,17.85,24.6,28.52,33.52,38.95,16.05):add(t,wh(),.22)
for t in(26.6,26.88,27.16,27.44):add(t,pop(760),.07)
add(8.6,thud(),.5);add(8.8,ding(),.09);add(15.6,pop(360),.2);add(15.85,ding(1320),.08);add(43.65,ding(1320),.08);add(44.85,thud(),.35);add(48.1,ding(),.08)
sf.write('out/sfx.wav',o,S)
