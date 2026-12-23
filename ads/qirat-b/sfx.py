import numpy as np,soundfile as sf
S=44100;o=np.zeros(int(37*S));rng=np.random.default_rng(1)
def add(t,x,g):i=int(t*S);x=x[:len(o)-i];o[i:i+len(x)]+=x*g
def pop(f=520):n=np.arange(int(.09*S))/S;return np.sin(2*np.pi*(f*n+900*n*n))*np.exp(-n*45)
def ding(f=1180):n=np.arange(int(.9*S))/S;return (np.sin(2*np.pi*f*n)+.5*np.sin(2*np.pi*f*1.5*n))*np.exp(-n*6)
def thud():n=np.arange(int(.4*S))/S;return np.sin(2*np.pi*(95*n-60*n*n))*np.exp(-n*11)
def wh():
    n=int(.35*S);x=np.convolve(rng.normal(size=n),np.ones(24)/24,'same');return x*np.sin(np.linspace(0,np.pi,n))**2
for t in(1.95,3.45,4.62,14.35,16.35,17,17.72,19.88,20.66,21.82,23.85,24.75,25.95):add(t,pop(),.10)
for t in(1.45,6.1,10.44,12.85,13.98,18.84,23.06,28.4):add(t,wh(),.22)
for t in(8.5,8.78,9.06,9.34):add(t,pop(760),.07)
add(3.1,thud(),.5);add(3.25,ding(),.09);add(12.2,pop(360),.2);add(12.45,ding(1320),.08);add(30.5,ding(1320),.08);add(31.65,thud(),.35);add(34.7,ding(),.08)
sf.write('out/sfxb.wav',o,S)
