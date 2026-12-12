"""Builds the 12 s seamless PLACEHOLDER hero loop.  python3 build_video.py"""
import os,subprocess
import numpy as np
from PIL import Image
from scenes import *

ROOT=os.path.join(os.path.dirname(__file__),'..','public')
W,H,FPS,SHOT,FADE=1280,720,24,4.0,0.8
rng=np.random.default_rng(7)

def shot_spices():
    return Image.open(os.path.join(ROOT,'images','scenes','spice-table.jpg')).convert('RGB')
def shot_curry():
    s=Scene(1536,864,41,'#1c1715')
    dish(s,1030,460,400,'chicken')
    s.powder(150,160,100,'#a81e12',400);s.powder(330,740,90,'#e0a012',300)
    for x,y,k in((400,170,'anise'),(130,520,'chilli'),(470,620,'cardamom'),(1470,110,'bay')):whole(s,x,y,k,1.2)
    return Image.fromarray(s.render())
def shot_close():
    s=Scene(1536,864,42,'#1c1715')
    dish(s,940,430,720,'chicken')
    return Image.fromarray(s.render())

shots=[shot_spices(),shot_curry(),shot_close()]

def camera(img,u,d):
    z=1.0+0.09*u;w,h=img.size;cw,ch=w/z,h/z
    x=(w-cw)*(0.5+d*0.3*(u-.5));y=(h-ch)*0.5
    return np.asarray(img.resize((W,H),Image.BILINEAR,box=(x,y,x+cw,y+ch)),np.float32)

# falling chilli powder, periodic over the whole loop
N=2600
px=rng.normal(W*.68,W*.11,N);ph=rng.random(N);cyc=rng.integers(3,7,N);depth=rng.random(N)**2
sway=rng.random(N)*6.28
def powder(frame,t,total,alpha):
    f=(ph+cyc*t/total)%1
    y=(f*(H+80)-40).astype(int);x=(px+np.sin(sway+f*7)*18+(f**2)*(px-W*.68)*.5).astype(int)
    size=(1+depth*3).astype(int)
    for xi,yi,k,d in zip(x,y,size,depth):
        if 0<=xi<W-k and 0<=yi<H-k-2:
            a=alpha*(.45+.5*d)
            col=np.array([214,52,22],np.float32)*(.7+.5*d)
            frame[yi:yi+k+1,xi:xi+k]=frame[yi:yi+k+1,xi:xi+k]*(1-a)+col*a

steam_tex=fbm(1440,640,90,rng,4)
steam_tex=np.tile(steam_tex[:720],(2,1))
def steam(frame,t,total,cx,alpha):
    off=int((t/total*3%1)*720)
    n=steam_tex[off:off+720,:]
    Y,X=np.mgrid[0:H,0:640].astype(np.float32)
    env=np.exp(-((X-320)/170)**2)*np.clip((H-Y)/300,0,1)*np.clip(Y/220,0,1)
    a=(np.clip((n-.46)*2.6,0,1)*env*.5*alpha)[...,None]
    x0=cx-320;x1=min(x0+640,W)
    frame[:,x0:x1]=frame[:,x0:x1]*(1-a[:,:x1-x0])+np.array([236,226,214],np.float32)*a[:,:x1-x0]

def layer(i,local,t,total):
    u=np.clip((local+FADE)/(SHOT+FADE),0,1)
    fr=camera(shots[i],u,[1,-1,1][i])
    if i==0:powder(fr,t,total,.95)
    if i==1:steam(fr,t,total,860,1.0)
    if i==2:steam(fr,t,total,800,.7)
    return fr

total=SHOT*3
os.makedirs(os.path.join(ROOT,'video'),exist_ok=True)
out=os.path.join(ROOT,'video','hero.mp4')
ff=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(FPS),'-i','-',
 '-an','-c:v','libx264','-preset','slow','-crf','29','-pix_fmt','yuv420p','-movflags','+faststart',out],stdin=subprocess.PIPE)
for n in range(int(total*FPS)):
    t=n/FPS;i=int(t//SHOT);local=t-i*SHOT
    fr=layer(i,local,t,total)
    if local>SHOT-FADE:
        a=(local-(SHOT-FADE))/FADE
        nxt=layer((i+1)%3,local-SHOT,t,total)
        fr=fr*(1-a)+nxt*a
    ff.stdin.write(np.clip(fr,0,255).astype(np.uint8).tobytes())
    if n==30:Image.fromarray(np.clip(fr,0,255).astype(np.uint8)).save(os.path.join(ROOT,'images','scenes','hero-poster.jpg'),quality=82)
ff.stdin.close();ff.wait()
