"""Generates every placeholder image into public/images.  python3 build_images.py"""
import os
from multiprocessing import Pool
from scenes import *

OUT=os.path.join(os.path.dirname(__file__),'..','public','images')
for d in('pack','recipes','scenes'):os.makedirs(os.path.join(OUT,d),exist_ok=True)
p=lambda *a:os.path.join(OUT,*a)

# slug, dish kind, masala, vessel
RECIPES=[('traditional-chicken-curry','chicken','chicken-masala','kadai'),('home-style-mutton-curry','meat','meat-masala','pot'),
 ('tangy-fish-curry','fish','fish-masala','pot'),('layered-chicken-biryani','biryani','biryani-masala','pot'),
 ('mixed-vegetable-curry','veg','curry-masala','kadai'),('matar-paneer','paneer','garam-masala','bowl'),
 ('dal-tadka','dal','turmeric-powder','bowl'),('spicy-roast-potatoes','potato','red-chilli-powder','plate'),
 ('aloo-gobi','gobi','coriander-powder','kadai'),('vegetable-sambar','sambar','sambar-masala','bowl')]
PACK_ITEMS=[[(.82,.83,'chilli'),(.86,.14,'anise'),(.14,.12,'bay')],[(.83,.82,'cinnamon'),(.13,.14,'clove'),(.87,.16,'cardamom')],
 [(.82,.84,'chilli'),(.85,.13,'coriander')],[(.84,.82,'anise'),(.12,.13,'cardamom'),(.87,.15,'cinnamon')]]

def job(j):
    kind=j[0]
    if kind=='final':
        _,i,(slug,dk,m,v)=j
        plated(p('recipes',f'{slug}.jpg'),dk,100+i,vessel=v,palette=MASALA[m])
    elif kind=='stage':
        _,i,(slug,dk,m,v),st=j
        cook_stage(p('recipes',f'{slug}-{st}.jpg'),st,dk,MASALA[m],200+i*5+st)
    elif kind=='pack':
        _,i,(slug,dk,m,v)=j
        pack(p('pack',f'{m}.jpg'),MASALA[m],300+i,PACK_ITEMS[i%4])

def scenes():
    still_life(2400,1350,[(.66,.4,230,'#a81e12'),(.88,.7,190,'#e0a012'),(.58,.82,130,'#a98a4c')],
      [(.8,.2,'anise',1.2),(.93,.34,'cinnamon',1.2),(.73,.68,'chilli',1.3),(.52,.16,'cardamom'),(.95,.9,'clove'),(.48,.62,'pepper'),
       (.66,.12,'bay'),(.83,.9,'turmeric'),(.45,.9,'chilli'),(.77,.52,'coriander')],11,p('scenes','spice-table.jpg'),(1920,1080))
    still_life(1200,1500,[(.45,.4,300,'#a81e12'),(.7,.78,190,'#e0a012')],
      [(.2,.77,'anise',1.4),(.8,.2,'cinnamon',1.3),(.18,.15,'chilli',1.3),(.82,.52,'cardamom',1.2),(.45,.9,'pepper'),(.55,.1,'bay')],12,p('scenes','powders.jpg'))
    still_life(1400,1050,[(.5,.5,150,'#6b3b1f')],
      [(.2,.25,'anise',1.6),(.8,.28,'cardamom',1.5),(.22,.75,'clove',1.5),(.76,.74,'pepper',1.5),(.5,.16,'cinnamon',1.4),(.5,.84,'bay',1.3),(.14,.5,'coriander'),(.86,.5,'cumin'),(.36,.3,'turmeric')],13,p('scenes','whole-spices.jpg'))
    still_life(1400,1050,[(.25,.3,170,'#e0a012'),(.5,.55,190,'#b4461c'),(.76,.35,150,'#a98a4c'),(.75,.76,140,'#6b3b1f'),(.24,.74,150,'#a81e12')],
      [(.5,.14,'chilli'),(.52,.88,'cinnamon'),(.93,.6,'anise'),(.07,.52,'bay')],14,p('scenes','ground-spices.jpg'))
    s=Scene(1920,820,15,'#211c19')
    dish(s,1400,430,390,'chicken')
    s.powder(330,230,150,'#a81e12',600);s.powder(560,600,120,'#e0a012',500);s.powder(150,620,90,'#a98a4c',300)
    for x,y,k in((620,200,'anise'),(800,640,'chilli'),(330,500,'cardamom'),(790,330,'cinnamon'),(90,200,'bay'),(930,130,'pepper'),(960,720,'turmeric')):whole(s,x,y,k,1.2)
    s.save(p('scenes','cooking-banner.jpg'))
    cook_stage(p('scenes','spices-to-pan.jpg'),2,'chicken','#b4461c',31)
    plated(p('scenes','finished-dish.jpg'),'chicken',32,(900,675),zoom=1.45,offx=.42,extras=False)

if __name__=='__main__':
    jobs=[]
    for i,r in enumerate(RECIPES):
        jobs+=[('final',i,r),('pack',i,r)]+[('stage',i,r,st) for st in(1,2,3)]
    with Pool(os.cpu_count()) as pool:pool.map(job,jobs)
    scenes()
