"""Procedural top-down food renderer used for the PLACEHOLDER artwork.
Scenes are height-fields + colour, lit from the upper left. Replace with real photography."""
import numpy as np
from PIL import Image

def hexc(h): h=h.lstrip('#'); return np.array([int(h[i:i+2],16) for i in (0,2,4)],np.float32)/255

def value_noise(h,w,scale,rng):
    sh,sw=int(h/scale)+3,int(w/scale)+3
    a=Image.fromarray(rng.random((sh,sw)).astype(np.float32),'F')
    a=a.resize((int(sw*scale),int(sh*scale)),Image.BICUBIC)
    return np.asarray(a)[:h,:w].copy()

def fbm(h,w,scale,rng,octv=4):
    out=np.zeros((h,w),np.float32);amp=1;tot=0
    for _ in range(octv):
        out+=amp*value_noise(h,w,max(scale,1.0),rng);tot+=amp;amp*=.5;scale/=2
    return out/tot

def blur(a,r):
    r=int(max(r,1))
    for ax in (0,1):
        for _ in range(2):
            pad=[(0,0)]*a.ndim;pad[ax]=(r+1,r)
            c=np.cumsum(np.pad(a,pad,mode='edge'),axis=ax,dtype=np.float64)
            n=c.shape[ax]
            a=((np.take(c,range(2*r+1,n),axis=ax)-np.take(c,range(0,n-2*r-1),axis=ax))/(2*r+1)).astype(np.float32)
    return a

class Scene:
    def __init__(s,w,h,seed=1,bg='#1d1a18'):
        s.w,s.h=w,h;s.u=min(w,h)/1000;s.rng=np.random.default_rng(seed)
        n=fbm(h,w,260*s.u,s.rng,5);g=fbm(h,w,7*s.u,s.rng,2)
        s.col=np.clip(hexc(bg)*(0.62+0.75*n[...,None]+0.3*(g[...,None]-.5)),0,1).astype(np.float32)
        s.z=((n*14+g*2.2)*s.u).astype(np.float32);s.gl=np.full((h,w),.05,np.float32)

    # ---- generic stamp: ellipse-local coords, caller supplies mask & height
    def stamp(s,cx,cy,rx,ry,ang,fn):
        R=int(max(rx,ry)*1.35)+3;x0,x1=max(int(cx)-R,0),min(int(cx)+R,s.w);y0,y1=max(int(cy)-R,0),min(int(cy)+R,s.h)
        if x1<=x0 or y1<=y0: return
        Y,X=np.mgrid[y0:y1,x0:x1].astype(np.float32);X-=cx;Y-=cy
        c,sn=np.cos(ang),np.sin(ang)
        a=(X*c+Y*sn)/rx;b=(-X*sn+Y*c)/ry
        res=fn(a,b,(y0,y1,x0,x1))
        if res is None:return
        m,hgt,col,gloss=res
        sub=(slice(y0,y1),slice(x0,x1))
        al=np.clip(m,0,1)
        s.col[sub]=s.col[sub]*(1-al[...,None])+col*al[...,None]
        s.z[sub]=s.z[sub]*(1-al)+hgt*al
        s.gl[sub]=s.gl[sub]*(1-al)+gloss*al

    def base(s,box): y0,y1,x0,x1=box;return s.z[y0:y1,x0:x1].copy()
    def tex(s,shape,scale):
        return fbm(shape[0],shape[1],max(scale,1),s.rng,3)

    def blob(s,cx,cy,rx,ry,color,ang=0,height=None,gloss=.2,rough=.12,mottle=.25,edge=2.0,lumps=.25,dark=None):
        height=height if height is not None else min(rx,ry)*.8
        col=hexc(color)
        def fn(a,b,box):
            r=np.sqrt(a*a+b*b)+1e-6
            n=s.tex(a.shape,min(rx,ry)*.8);f=s.tex(a.shape,min(rx,ry)*.22)
            rr=r*(1+(n-.5)*rough*3)
            m=np.clip((1-rr)*min(rx,ry)/edge,0,1)
            dome=np.sqrt(np.clip(1-rr*rr,0,1))
            hgt=s.base(box)+height*dome*(1+(f-.5)*lumps*2)
            c=col*(1+(n[...,None]-.5)*mottle*2+(f[...,None]-.5)*mottle)
            if dark is not None:
                t=np.clip((s.tex(a.shape,min(rx,ry)*.6)-.52)*4,0,1)[...,None]
                c=c*(1-t*.7)+hexc(dark)*t*.7
            return m,hgt,np.clip(c,0,1),gloss
        s.stamp(cx,cy,rx,ry,ang,fn)

    def capsule(s,pts,radii,color,gloss=.25,ridges=0,mottle=.2,lift=0):
        """tapered tube through points"""
        col=hexc(color);pts=np.array(pts,np.float32);radii=np.array(radii,np.float32)
        t=np.linspace(0,1,len(pts));d=np.sum(np.sqrt(np.sum(np.diff(pts,axis=0)**2,axis=1)))
        N=int(d/max(radii.max()*.22,1))+2;tt=np.linspace(0,1,N)
        px=np.interp(tt,t,pts[:,0]);py=np.interp(tt,t,pts[:,1]);pr=np.interp(tt,t,radii)
        R=radii.max()+3
        x0,x1=max(int(px.min()-R),0),min(int(px.max()+R)+1,s.w);y0,y1=max(int(py.min()-R),0),min(int(py.max()+R)+1,s.h)
        if x1<=x0 or y1<=y0:return
        Y,X=np.mgrid[y0:y1,x0:x1].astype(np.float32)
        H=np.zeros_like(X);M=np.zeros_like(X);AC=np.zeros_like(X)
        ang=np.arctan2(np.gradient(py),np.gradient(px))
        for x,y,r,an in zip(px,py,pr,ang):
            d2=(X-x)**2+(Y-y)**2
            h=np.sqrt(np.clip(r*r-d2,0,None))
            up=h>H;H[up]=h[up];AC[up]=(-(X-x)*np.sin(an)+(Y-y)*np.cos(an))[up]/max(r,1)
            M=np.maximum(M,np.clip(r-np.sqrt(d2),0,1))
        n=s.tex(X.shape,radii.max()*.8)
        c=col*(1+(n[...,None]-.5)*mottle*2)
        if ridges:
            st=np.cos(AC*ridges*np.pi)
            c=c*(1+st[...,None]*.16);H=H+st*radii.max()*.05
        sub=(slice(y0,y1),slice(x0,x1));base=s.z[sub].copy()+lift
        s.col[sub]=s.col[sub]*(1-M[...,None])+np.clip(c,0,1)*M[...,None]
        s.z[sub]=s.z[sub]*(1-M)+(base+H)*M
        s.gl[sub]=s.gl[sub]*(1-M)+gloss*M

    # ---- ingredients ----
    def powder(s,cx,cy,r,color,dust=900,h=None):
        col=hexc(color);h=h or r*.55
        def fn(a,b,box):
            n=s.tex(a.shape,r*.55);f=s.tex(a.shape,3*s.u)
            rr=np.sqrt(a*a+b*b)*(1+(n-.5)*.85)
            m=np.clip((1.04-rr)*7,0,1)*np.clip(1-(rr-.85)*3*(1-f),0,1)
            prof=np.clip(1-rr,0,1)**.9
            hgt=s.base(box)+h*prof+(f-.5)*9*s.u+(n-.5)*r*.16*(prof>0)
            c=col*(.88+.34*f[...,None]+.2*(n[...,None]-.5))
            return m,hgt,np.clip(c,0,1),.02
        s.stamp(cx,cy,r,r,s.rng.random()*6,fn)
        s.dust(cx,cy,r*1.25,color,dust)

    def dust(s,cx,cy,r,color,n,spread=.45):
        col=hexc(color);g=s.rng
        ang=g.random(n)*2*np.pi;d=r*(.7+np.abs(g.normal(0,spread,n)))
        xs=(cx+np.cos(ang)*d).astype(int);ys=(cy+np.sin(ang)*d).astype(int)
        for x,y in zip(xs,ys):
            k=max(1,int(g.integers(1,4)*s.u*1.2))
            if 0<=x<s.w-k and 0<=y<s.h-k:
                a=.55+.45*g.random()
                s.col[y:y+k,x:x+k]=s.col[y:y+k,x:x+k]*(1-a)+col*(.8+.4*g.random())*a
                s.z[y:y+k,x:x+k]+=2*s.u

    def star_anise(s,cx,cy,r):
        a0=s.rng.random()*6
        for i in range(8):
            a=a0+i*np.pi/4+s.rng.normal(0,.07);L=r*(.85+s.rng.random()*.25)
            s.capsule([(cx,cy),(cx+np.cos(a)*L*.5,cy+np.sin(a)*L*.5),(cx+np.cos(a)*L,cy+np.sin(a)*L)],[r*.13,r*.21,r*.02],'#6b3820',gloss=.22,mottle=.35)
            s.blob(cx+np.cos(a)*L*.46,cy+np.sin(a)*L*.46,r*.17,r*.07,'#b9763c',ang=a,height=r*.05,gloss=.7,rough=.02)
        s.blob(cx,cy,r*.14,r*.14,'#4c2716',height=r*.1)

    def cinnamon(s,cx,cy,L,ang):
        dx,dy=np.cos(ang)*L/2,np.sin(ang)*L/2;r=L*.075
        s.capsule([(cx-dx,cy-dy),(cx,cy),(cx+dx,cy+dy)],[r,r*1.04,r*.97],'#8a4a24',gloss=.18,ridges=3,mottle=.3)
        s.capsule([(cx-dx*.96-np.sin(ang)*r*.2,cy-dy*.96+np.cos(ang)*r*.2),(cx+dx*.96,cy+dy*.96)],[r*.34,r*.34],'#a9653a',gloss=.1,mottle=.3)

    def cardamom(s,cx,cy,r,ang):
        dx,dy=np.cos(ang)*r,np.sin(ang)*r
        s.capsule([(cx-dx,cy-dy),(cx-dx*.4,cy-dy*.4),(cx+dx*.3,cy+dy*.3),(cx+dx,cy+dy)],[r*.08,r*.44,r*.46,r*.06],'#8d9a55',gloss=.2,ridges=4)

    def clove(s,cx,cy,r,ang):
        dx,dy=np.cos(ang)*r,np.sin(ang)*r
        s.capsule([(cx-dx,cy-dy),(cx+dx*.5,cy+dy*.5)],[r*.11,r*.2],'#4a2517',gloss=.3)
        for k in range(4):
            a=ang+k*np.pi/2+.7
            s.blob(cx+dx*.62+np.cos(a)*r*.22,cy+dy*.62+np.sin(a)*r*.22,r*.19,r*.13,'#57301f',ang=a,gloss=.3)
        s.blob(cx+dx*.62,cy+dy*.62,r*.16,r*.16,'#7d5236',height=r*.3,gloss=.2)

    def pepper(s,cx,cy,r):
        s.blob(cx,cy,r,r,['#2a1d16','#3b2a1e','#1f1713'][s.rng.integers(3)],height=r,gloss=.22,rough=.05,lumps=.7,mottle=.45)

    def coriander_seed(s,cx,cy,r):
        col=['#b08a4e','#a27a43','#bf9a5c'][s.rng.integers(3)]
        a=s.rng.random()*6
        s.capsule([(cx-np.cos(a)*r*.25,cy-np.sin(a)*r*.25),(cx+np.cos(a)*r*.25,cy+np.sin(a)*r*.25)],[r*.9,r*.9],col,ridges=5,gloss=.15)

    def cumin(s,cx,cy,r,ang):
        dx,dy=np.cos(ang)*r,np.sin(ang)*r
        s.capsule([(cx-dx,cy-dy),(cx,cy),(cx+dx,cy+dy)],[r*.08,r*.22,r*.08],'#8b6b3a',ridges=3,gloss=.12)

    def chilli(s,cx,cy,L,ang,color='#8e1b14'):
        c,sn=np.cos(ang),np.sin(ang);bend=s.rng.normal(0,.16)*L
        pts=[]
        for t in np.linspace(-.5,.5,6):
            off=bend*(1-4*t*t)
            pts.append((cx+c*t*L-sn*off,cy+sn*t*L+c*off))
        r=L*.085
        s.capsule(pts,[r*.75,r*1.1,r,r*.75,r*.45,r*.08],color,gloss=.75,mottle=.45,ridges=2)
        x,y=pts[0]
        s.capsule([(x,y),(x-c*L*.08,y-sn*L*.08),(x-c*L*.15-sn*L*.04,y-sn*L*.15+c*L*.04)],[r*.45,r*.2,r*.16],'#9a7b45',gloss=.1,lift=r*.3)

    def leaf(s,cx,cy,L,ang,color='#4f6b2c',W=.34,gloss=.35):
        col=hexc(color)
        def fn(a,b,box):
            w=np.clip(1-a*a,0,1)**.8*(1+.12*np.sin(a*3+1))
            m=np.clip((w-np.abs(b))*L*W/2.5,0,1)*(np.abs(a)<1)
            vein=np.exp(-(b*14)**2)+.6*np.exp(-((np.abs(b)*3.4-np.abs(np.mod(a*3.2-np.abs(b)*1.6,1)-.5)*.0-((a*3-np.abs(b)*2)%1))*6)**2)*(np.abs(b)<w*.8)
            n=s.tex(a.shape,L*.12)
            c=col*(.82+.36*n[...,None])+vein[...,None]*.09
            hgt=s.base(box)+L*.03+(b*b)*L*.06+(n-.5)*L*.03-vein*L*.006
            return m,hgt,np.clip(c,0,1),gloss
        s.stamp(cx,cy,L/2,L*W/2,ang,fn)

    def sprig(s,cx,cy,r):
        for i in range(6):
            a=s.rng.random()*6
            s.leaf(cx+np.cos(a)*r*.5,cy+np.sin(a)*r*.5,r*(.7+s.rng.random()*.5),a,['#4f7a28','#3f6a22','#63882f'][s.rng.integers(3)],W=.62)

    # ---- cooking vessels & food ----
    def vessel(s,cx,cy,R,kind='kadai'):
        rim={'kadai':'#3a3532','bowl':'#d9cbb4','pot':'#8a5236','plate':'#c9bca8'}[kind]
        inner={'kadai':'#1a1716','bowl':'#e9dfce','pot':'#2c1c14','plate':'#e6ddcd'}[kind]
        col=hexc(rim);ic=hexc(inner);gl={'kadai':.55,'bowl':.6,'pot':.2,'plate':.5}[kind]
        def shadow(a,b,box):
            r=np.sqrt(a*a+b*b)
            y0,y1,x0,x1=box
            return np.clip((1.28-r)*3,0,1)*.6,s.base(box),s.col[y0:y1,x0:x1]*.3,0
        s.stamp(cx+R*.08,cy+R*.1,R,R,0,shadow)
        if kind in('kadai','pot'):
            for d in(-1,1):
                s.capsule([(cx+d*R*.98,cy-R*.22),(cx+d*R*1.16,cy-R*.12),(cx+d*R*1.16,cy+R*.12),(cx+d*R*.98,cy+R*.22)],[R*.045]*4,rim,gloss=.5,lift=R*.1)
        def fn(a,b,box):
            r=np.sqrt(a*a+b*b)
            n=s.tex(a.shape,R*.3)
            m=np.clip((1-r)*R/1.5,0,1)
            lip=np.exp(-((r-.945)/.045)**2)
            hgt=s.base(box)*0+R*.07+R*.2*lip+R*.12*np.clip((r-.6)/.34,0,1)*(r<.945)
            t=np.clip((r-.9)*40,0,1)[...,None]
            c=ic*(1-t)+col*t
            c=c*(.9+.2*n[...,None])
            return m,hgt,np.clip(c,0,1),gl
        s.stamp(cx,cy,R,R,0,fn)

    def liquid(s,cx,cy,R,color,color2=None,gloss=.75,texture=1.0,level=None):
        col=hexc(color);c2=hexc(color2) if color2 else col*.72
        def fn(a,b,box):
            r=np.sqrt(a*a+b*b)
            n=s.tex(a.shape,R*.35);f=s.tex(a.shape,R*.07);o=s.tex(a.shape,R*.14)
            rr=r*(1+(n-.5)*.06)
            m=np.clip((1-rr)*R/3,0,1)
            t=np.clip((n-.45)*3,0,1)[...,None]
            c=col*(1-t)+c2*t
            oil=np.clip((o-.6)*5,0,1)[...,None]
            c=c*(1-oil*.45)+np.clip(col*1.55+np.array([.08,.03,0]),0,1)*oil*.45
            c=c*(.86+.28*f[...,None])
            hgt=np.full(a.shape,R*(level or .13),np.float32)+(n-.5)*R*.07+(f-.5)*R*.022*texture
            return m,hgt,np.clip(c,0,1),gloss
        s.stamp(cx,cy,R,R,0,fn)

    def scatter(s,cx,cy,R,n,f,mind=0):
        placed=[];tries=0
        while len(placed)<n and tries<n*40:
            tries+=1;a=s.rng.random()*2*np.pi;d=R*np.sqrt(s.rng.random())
            x,y=cx+np.cos(a)*d,cy+np.sin(a)*d
            if all((x-p)**2+(y-q)**2>mind*mind for p,q in placed):
                placed.append((x,y))
        for x,y in placed:f(x,y)

    def chunks(s,cx,cy,R,kind,n,coat):
        g=s.rng
        def chicken(x,y):
            r=R*(.14+g.random()*.05);a=g.random()*6
            s.blob(x,y,r*1.15,r*.85,coat,ang=a,height=r*.75,gloss=.45,rough=.18,mottle=.3,lumps=.16,dark='#5a2410')
            s.blob(x+g.normal(0,r*.25),y+g.normal(0,r*.25),r*.5,r*.3,'#c9772f',ang=a+.4,height=r*.12,gloss=.55,rough=.3,edge=r*.3)
        def meat(x,y):
            r=R*(.13+g.random()*.05)
            s.blob(x,y,r*1.1,r*.9,'#5c2a17',ang=g.random()*6,height=r*.8,gloss=.45,rough=.2,lumps=.25,dark='#2c130b')
        def fish(x,y):
            r=R*.2;a=g.random()*6
            s.blob(x,y,r*1.35,r*.8,'#c98a4a',ang=a,height=r*.45,gloss=.6,rough=.06,lumps=.15,dark='#8a3c16')
            for k in range(-2,3):
                s.capsule([(x+np.cos(a)*k*r*.38-np.sin(a)*r*.5,y+np.sin(a)*k*r*.38+np.cos(a)*r*.5),(x+np.cos(a)*(k*r*.38+r*.14),y+np.sin(a)*(k*r*.38+r*.14)),(x+np.cos(a)*k*r*.38+np.sin(a)*r*.5,y+np.sin(a)*k*r*.38-np.cos(a)*r*.5)],[r*.015,r*.04,r*.015],'#e2b47a',gloss=.4)
        def paneer(x,y):
            r=R*.11;a=g.random()*6
            def fn(u,v,box):
                q=(np.abs(u)**6+np.abs(v)**6)**(1/6);nz=s.tex(u.shape,r*.6)
                c=hexc('#ead9a8')*(.9+.2*nz[...,None])
                t=np.clip((s.tex(u.shape,r*.8)-.55)*4,0,1)[...,None];c=c*(1-t)+hexc('#b8742c')*t
                return np.clip((1-q)*r/2,0,1),s.base(box)+r*.8*np.clip((1-q)*3,0,1),np.clip(c,0,1),.35
            s.stamp(x,y,r,r,a,fn)
        def potato(x,y):
            r=R*(.1+g.random()*.04)
            s.blob(x,y,r*1.2,r,'#d9a345',ang=g.random()*6,height=r*.8,gloss=.35,rough=.1,dark='#9a5418')
        def carrot(x,y):
            r=R*.075
            s.blob(x,y,r,r,'#d5661c',height=r*.6,gloss=.45,rough=.04,mottle=.12)
        def pea(x,y):
            r=R*.042
            s.blob(x,y,r,r,'#6e8f2f',height=r,gloss=.55,rough=.02,mottle=.1)
        def cauli(x,y):
            r=R*.13
            for _ in range(9):
                s.blob(x+g.normal(0,r*.4),y+g.normal(0,r*.4),r*.42,r*.42,'#e0c27c',height=r*.4,gloss=.3,lumps=.9,rough=.2,dark='#b8822f')
        def drumstick(x,y):
            a=g.random()*6;L=R*.24
            s.capsule([(x-np.cos(a)*L,y-np.sin(a)*L),(x+np.cos(a)*L,y+np.sin(a)*L)],[R*.04,R*.04],'#71852f',ridges=4,gloss=.4,lift=R*.04)
        def onion(x,y):
            a=g.random()*6;r=R*(.08+g.random()*.09);span=1.3+g.random()
            pts=[(x+np.cos(a+t)*r,y+np.sin(a+t)*r) for t in np.linspace(0,span,6)]
            s.capsule(pts,[R*.006,R*.016,R*.022,R*.022,R*.016,R*.005],['#e3bd86','#c98a44','#d9a866','#a9682c','#e8cfa4'][g.integers(5)],gloss=.6,lift=R*.02*g.random())
        def tomato(x,y):
            r=R*(.06+g.random()*.04)
            s.blob(x,y,r*1.2,r*.8,'#b32d16',ang=g.random()*6,height=r*.6,gloss=.75,rough=.3,mottle=.25)
        f=dict(chicken=chicken,meat=meat,fish=fish,paneer=paneer,potato=potato,carrot=carrot,pea=pea,cauli=cauli,drumstick=drumstick,onion=onion,tomato=tomato)[kind]
        s.scatter(cx,cy,R*(.74 if kind not in('onion','pea','tomato') else .86),n,f,mind={'chicken':R*.24,'meat':R*.22,'fish':R*.34,'paneer':R*.2,'potato':R*.19,'cauli':R*.25}.get(kind,0))

    def rice(s,cx,cy,R,n=2600,saffron=True):
        g=s.rng
        s.blob(cx,cy,R*.98,R*.98,'#b9a06c',height=R*.3,gloss=.1,rough=.03,mottle=.1)
        cols=['#e6d5ab','#dccb9e','#ecdfbb']
        if saffron: cols_s=['#e3a02a','#d98a1c','#ecb440']
        patch=fbm(s.h,s.w,R*.55,g,3)
        def grain(x,y):
            a=g.random()*6;L=R*.042
            pool=cols_s if saffron and patch[min(max(int(y),0),s.h-1),min(max(int(x),0),s.w-1)]>.54 else cols
            s.capsule([(x-np.cos(a)*L,y-np.sin(a)*L),(x,y),(x+np.cos(a)*L,y+np.sin(a)*L)],[R*.005,R*.012,R*.005],pool[g.integers(3)],gloss=.3,mottle=.05)
        s.scatter(cx,cy,R*.9,n,grain)

    def swirl(s,cx,cy,R,color='#f3e3c3'):
        a0=s.rng.random()*6
        pts=[(cx+np.cos(a0+t)*R*(.12+t*.09),cy+np.sin(a0+t)*R*(.12+t*.09)) for t in np.linspace(0,5,40)]
        s.capsule(pts,list(np.linspace(R*.012,R*.03,20))+list(np.linspace(R*.03,R*.006,20)),color,gloss=.6,mottle=.1,lift=-R*.008)

    def ginger_strips(s,cx,cy,R,n=12,color='#e8c98a'):
        for _ in range(n):
            x=cx+s.rng.normal(0,R*.16);y=cy+s.rng.normal(0,R*.16);a=s.rng.random()*6;L=R*.09
            s.capsule([(x-np.cos(a)*L,y-np.sin(a)*L),(x,y+s.rng.normal(0,R*.02)),(x+np.cos(a)*L,y+np.sin(a)*L)],[R*.008]*3,color,gloss=.5,lift=R*.03)

    # ---- lighting ----
    def render(s,light=(-.55,-.62,.56),warm=True,vig=.55,exposure=1.0):
        z=blur(s.z,max(1,int(1.2*s.u)))
        gy,gx=np.gradient(z)
        N=np.dstack([-gx,-gy,np.ones_like(z)]);N/=np.linalg.norm(N,axis=2,keepdims=True)
        L=np.array(light,np.float32);L/=np.linalg.norm(L)
        diff=np.clip(N@L,0,1)
        sh=np.zeros_like(z)
        step=np.array([L[0],L[1]])/np.hypot(L[0],L[1]);slope=L[2]/np.hypot(L[0],L[1])
        d=2.0
        while d<150*s.u:
            dx,dy=int(round(step[0]*d)),int(round(step[1]*d))
            shifted=np.roll(z,(-dy,-dx),(0,1))
            sh=np.maximum(sh,np.clip((shifted-z-d*slope)/(5*s.u),0,1))
            d*=1.22
        sh=blur(sh,int(3*s.u)+1)
        ao=np.clip(1-np.clip(blur(z,int(14*s.u)+1)-z,0,None)/(38*s.u),.45,1)
        H=L+np.array([0,0,1]);H/=np.linalg.norm(H)
        nh=np.clip(N@H.astype(np.float32),0,1)
        spec=(nh**60)*s.gl*.85+(nh**12)*s.gl*.1
        key=diff*(1-.72*sh)
        lightcol=np.array([1.18,1.04,.86] if warm else [1,1,1],np.float32)
        amb=np.array([.30,.28,.30],np.float32)
        img=s.col*(amb*ao[...,None]+lightcol*key[...,None]*1.05)+spec[...,None]*lightcol*(1-.8*sh[...,None])
        Y,X=np.mgrid[0:s.h,0:s.w].astype(np.float32)
        rl=np.hypot((X-s.w*.3)/s.w,(Y-s.h*.22)/s.h)
        img*=(1.14-vig*np.clip(rl-.18,0,1))[...,None]*exposure
        img=img/(1+np.clip(img-.8,0,None)*.6)
        img=np.clip(img,0,1)**.95
        img=img*img*(3-2*img)*.35+img*.65
        return (np.clip(img+(s.rng.random(z.shape)[...,None]-.5)*.018,0,1)*255).astype(np.uint8)

    def save(s,path,size=None,q=84,**kw):
        im=Image.fromarray(s.render(**kw))
        if size: im=im.resize(size,Image.LANCZOS)
        im.save(path,quality=q,optimize=True,progressive=True)
