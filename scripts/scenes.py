"""Scene compositions built on render.py"""
from render import *
import numpy as np

MASALA={'chicken-masala':'#b4461c','meat-masala':'#7d2e18','fish-masala':'#c2571b','biryani-masala':'#8d5524',
 'curry-masala':'#c47a1e','garam-masala':'#6b3b1f','turmeric-powder':'#e0a012','red-chilli-powder':'#a81e12',
 'coriander-powder':'#a98a4c','sambar-masala':'#b8561a'}

def whole(s,x,y,kind,k=1.0):
    u=s.u*k;g=s.rng;a=g.random()*6
    if kind=='anise':s.star_anise(x,y,68*u)
    elif kind=='cinnamon':s.cinnamon(x,y,270*u,a)
    elif kind=='cardamom':
        for i in range(4):s.cardamom(x+g.normal(0,45*u),y+g.normal(0,45*u),34*u,g.random()*6)
    elif kind=='clove':
        for i in range(6):s.clove(x+g.normal(0,45*u),y+g.normal(0,45*u),30*u,g.random()*6)
    elif kind=='pepper':
        for i in range(22):s.pepper(x+g.normal(0,48*u),y+g.normal(0,48*u),10*u)
    elif kind=='coriander':
        for i in range(45):s.coriander_seed(x+g.normal(0,50*u),y+g.normal(0,50*u),10*u)
    elif kind=='cumin':
        for i in range(60):s.cumin(x+g.normal(0,55*u),y+g.normal(0,55*u),16*u,g.random()*6)
    elif kind=='chilli':s.chilli(x,y,250*u,a)
    elif kind=='bay':s.leaf(x,y,230*u,a,'#6d7238',W=.42,gloss=.3)
    elif kind=='sprig':s.sprig(x,y,70*u)
    elif kind=='turmeric':
        for i in range(3):
            px,py=x+g.normal(0,40*u),y+g.normal(0,40*u);b=g.random()*6
            s.capsule([(px,py),(px+np.cos(b)*55*u,py+np.sin(b)*55*u),(px+np.cos(b+.5)*100*u,py+np.sin(b+.5)*100*u)],[22*u,27*u,13*u],'#a8792f',ridges=0,mottle=.55,gloss=.1)

def still_life(w,h,powders,items,seed,path=None,size=None,**kw):
    """powders: (x,y,r,color) in fractions; items: (x,y,kind[,scale])"""
    s=Scene(w,h,seed)
    for x,y,r,c in powders:s.powder(x*w,y*h,r*s.u,c,dust=int(r*4))
    for it in items:whole(s,it[0]*w,it[1]*h,it[2],it[3] if len(it)>3 else 1)
    if path:s.save(path,size,**kw)
    return s

def dish(s,cx,cy,R,kind,vessel='kadai'):
    g=s.rng
    s.vessel(cx,cy,R,vessel);r=R*.82
    if kind=='biryani':
        s.rice(cx,cy,r,3200)
        s.chunks(cx,cy,r*.85,'chicken',5,'#a3451a');s.chunks(cx,cy,r,'onion',30,'')
        for _ in range(4):whole(s,cx+g.normal(0,r*.35),cy+g.normal(0,r*.35),'bay' if _<1 else 'anise',R/900/s.u)
    else:
        col,c2={'chicken':('#a8451a','#7a2a10'),'meat':('#6e2712','#47180b'),'fish':('#b5461a','#8c2a10'),
            'paneer':('#bd5a1e','#9a3c12'),'veg':('#bb7a1e','#985415'),'dal':('#d9a21d','#bd8210'),
            'potato':('#8c2c12','#5e1a0a'),'gobi':('#9a6418','#6e4410'),'sambar':('#b05e17','#8a3d0e')}[kind]
        s.liquid(cx,cy,r,col,c2)
        if kind=='chicken':s.chunks(cx,cy,r,'chicken',9,'#9c3d17')
        if kind=='meat':s.chunks(cx,cy,r,'meat',11,'')
        if kind=='fish':s.chunks(cx,cy,r,'fish',4,'')
        if kind=='paneer':s.chunks(cx,cy,r,'paneer',13,'');s.chunks(cx,cy,r,'pea',40,'')
        if kind=='veg':
            for k,n in(('potato',7),('cauli',4),('carrot',9),('pea',28)):s.chunks(cx,cy,r,k,n,'')
        if kind=='potato':s.chunks(cx,cy,r,'potato',24,'')
        if kind=='gobi':s.chunks(cx,cy,r,'potato',9,'');s.chunks(cx,cy,r,'cauli',9,'')
        if kind=='sambar':
            for k,n in(('drumstick',5),('carrot',8),('potato',4),('onion',8),('tomato',6)):s.chunks(cx,cy,r,k,n,'')
        if kind=='dal':
            s.liquid(cx+r*.06,cy-r*.03,r*.3,'#cf8a18','#c4761a',level=.131,gloss=.95,texture=.4)
            for i in range(60):s.cumin(cx+g.normal(0,r*.2),cy+g.normal(0,r*.2),r*.022,g.random()*6)
            for i in range(2):s.chilli(cx+g.normal(0,r*.15),cy+g.normal(0,r*.15),r*.4,g.random()*6)
            for i in range(5):s.leaf(cx+g.normal(0,r*.3),cy+g.normal(0,r*.3),r*.2,g.random()*6,'#35561f')
    if kind in('chicken','paneer'):s.swirl(cx,cy,r)
    if kind in('chicken','meat','paneer','potato'):s.ginger_strips(cx,cy,r)
    if kind in('fish','sambar'):
        for i in range(8):s.leaf(cx+g.normal(0,r*.35),cy+g.normal(0,r*.35),r*.2,g.random()*6,'#33501c',gloss=.6)
        for i in range(2):s.chilli(cx+g.normal(0,r*.2),cy+g.normal(0,r*.2),r*.42,g.random()*6,'#56721f' if kind=='fish' else '#8e1b14')
    if kind!='dal':
        for i in range(3):s.sprig(cx+g.normal(0,r*.28),cy+g.normal(0,r*.28),r*.1)
    else:s.sprig(cx-r*.2,cy+r*.2,r*.1)

def plated(path,kind,seed,size=(1400,1050),vessel='kadai',zoom=1.0,offx=0.5,extras=True,palette='#b4461c'):
    w,h=size;s=Scene(w,h,seed,'#211b17' );u=s.u
    if extras:
        s.powder(w*.07,h*.13,105*u,palette,500)
        for x,y,k in((.93,.16,'anise'),(.91,.84,'chilli'),(.08,.82,'cardamom'),(.13,.93,'cinnamon'),(.88,.95,'pepper'),(.97,.55,'bay')):whole(s,x*w,y*h,k)
    dish(s,w*offx,h*.51,min(w,h)*.44*zoom,kind,vessel)
    s.save(path)

def cook_stage(path,stage,kind,color,seed,size=(900,675)):
    w,h=size;s=Scene(w,h,seed,'#211c19');u=s.u;g=s.rng
    cx,cy,R=w*.5,h*.52,min(w,h)*.46
    s.vessel(cx,cy,R,'kadai');r=R*.82
    if stage==1:
        s.liquid(cx,cy,r*.93,'#6b5220','#4a3815',gloss=.9,level=.09)
        s.chunks(cx,cy,r*.92,'onion',150,'')
        for i in range(70):s.cumin(cx+g.normal(0,r*.3),cy+g.normal(0,r*.3),r*.028,g.random()*6)
        whole(s,cx-r*.3,cy+r*.2,'bay',.8);whole(s,cx+r*.3,cy-r*.3,'cardamom',.8)
    elif stage==2:
        s.liquid(cx,cy,r,'#8a3a14','#6a2a0e',texture=4)
        s.chunks(cx,cy,r,'tomato',22,'');s.chunks(cx,cy,r,'onion',40,'')
        s.powder(cx-r*.22,cy-r*.12,r*.3,color,200,h=r*.14);s.powder(cx+r*.28,cy+r*.18,r*.2,'#d99a14',100,h=r*.1)
    elif stage==3:
        s.liquid(cx,cy,r,'#8f3b14','#62230c',texture=3,level=.1)
        if kind=='dal':
            s.liquid(cx,cy,r*.9,'#d3981a','#b57b10',level=.13)
            for i in range(90):s.cumin(cx+g.normal(0,r*.25),cy+g.normal(0,r*.25),r*.022,g.random()*6)
        elif kind=='biryani':
            s.chunks(cx,cy,r,'chicken',9,'#a3451a');s.rice(cx+r*.16,cy-r*.1,r*.66,2200,True)
        else:
            for k in {'veg':('potato','cauli','carrot','pea'),'paneer':('paneer','pea'),'gobi':('potato','cauli'),'sambar':('drumstick','carrot','tomato','onion')}.get(kind,(kind,)):
                s.chunks(cx,cy,r,k,{'pea':30,'chicken':10,'meat':11,'fish':4,'paneer':12,'potato':12,'onion':8}.get(k,7),'#a9521f')
    else:
        dish(s,cx,cy,R,kind,'kadai')
    s.save(path)

def pack(path,color,seed,items,size=(900,1125)):
    """Blank, unbranded pouch — deliberately obvious placeholder."""
    from PIL import ImageDraw,ImageFont
    w,h=size;s=Scene(w,h,seed,'#d8c6aa')
    s.col[:]=np.clip(hexc('#d9c7aa')*(.93+.14*fbm(h,w,200,s.rng,4)[...,None]),0,1)
    s.z*=.15
    pw,ph=w*.52,h*.62;cx,cy=w*.5,h*.43
    def fn(a,b,box):
        q=np.maximum(np.abs(a)*(1+.04*np.cos(b*2.4)),np.abs(b))
        m=np.clip((1-q)*pw/3,0,1)
        n=s.tex(a.shape,120)
        puff=np.clip(1-np.abs(a)**3,0,1)*np.clip(1-((b-.12)/.9)**4,0,1)
        hgt=8+puff*70+(n-.5)*7
        hgt=np.where(b<-.84,10+2.5*np.sin(a*90),hgt)
        c=np.broadcast_to(hexc('#a98d68'),a.shape+(3,))*(.93+.14*n[...,None])
        zipl=np.exp(-((b+.74)/.006)**2)[...,None]
        return m,hgt,np.clip(c*(1-.25*zipl),0,1),.22
    s.stamp(cx,cy,pw/2,ph/2,0,fn)
    s.powder(w*.2,h*.82,120,color,500)
    for x,y,k in items:whole(s,x*w,y*h,k)
    im=Image.fromarray(s.render(vig=.25,exposure=1.02))
    d=ImageDraw.Draw(im)
    lw,lh=pw*.86,ph*.3;box=[cx-lw/2,cy-lh/2,cx+lw/2,cy+lh/2]
    d.rectangle(box,fill=(241,231,214))
    for i in range(int(box[0]),int(box[2]),18):
        for yy in(box[1]+10,box[3]-10):d.line([(i,yy),(min(i+9,box[2]),yy)],fill=(120,31,28),width=2)
    fb='/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'
    f1=ImageFont.truetype(fb,34);f2=ImageFont.truetype(fb,22)
    for t,f,dy,col in(('Pack photo',f1,-44,(120,31,28)),('to be supplied',f1,0,(120,31,28)),('Placeholder, not real packaging',f2,56,(73,48,35))):
        d.text((cx,cy+dy),t,font=f,fill=col,anchor='mm')
    im.save(path,quality=86,optimize=True,progressive=True)
