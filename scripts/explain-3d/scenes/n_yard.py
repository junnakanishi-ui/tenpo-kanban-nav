# 2本足の野立て看板（工場の入口）
import sys,os; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
from signs import *
dr=len(sys.argv)>1; reset(); setup(*((720,540,20) if dr else (1440,1080,56)),exposure=0.95,look='AgX - Punchy')
world(hdr='pedestrian_overpass_1k.hdr',strength=0.95,rot=200,cam_color='#c4e0f6'); sun((50,0,-30),3.3,1.6,'#fff0d8')
box((60,40,0.12),(0,14,-0.06),mat('as','#74767a',0.95,noise=(70,0.18,0.5,0.004))); wl=mat('wl','#f3f3ef',0.7)
box((3.6,1.0,0.16),(0,0.0,0.05),mat('cb','#c7c3ba',0.9,noise=(20,0.05,0.2)),0.02); box((3.4,0.82,0.10),(0,0.0,0.10),mat('sl','#6b533c',0.95,noise=(25,0.25,0.8,0.02)))
for i in range(8): plant((-1.42+i*0.405,0.08*(i%2)-0.04,0.10),h=0.24,r=0.24,n=300,seed=80+i,trunk=False,color='#5a7f45',c2='#83a765',pot='#6b533c',pot_r=0.05,pot_h=0.04,leaf=0.042)
# 工場の建物：折板の壁・シャッター
wa=mat('w','#d5dade',0.55,0.1); box((26,0.3,6.2),(1.5,11.8,3.1),wa); rb=mat('rb','#c3c9ce',0.55,0.1)
for i in range(86): box((0.10,0.05,6.2),(-11.4+i*0.30,11.62,3.1),rb)
box((26.2,0.5,0.35),(1.5,11.7,6.3),mat('eb','#2f5f94',0.5)); sh=mat('sh','#eef0f1',0.5,0.2); dk=mat('dk','#8d959b',0.6)
box((4.2,0.08,3.9),(3.4,11.55,1.95),sh)
for i in range(26): box((4.2,0.02,0.02),(3.4,11.50,0.15+i*0.15),dk)
for x in (-6.4,-3.9): box((1.7,0.06,1.0),(x,11.56,3.9),mat('g%d'%int(x*10+80),'#6d8794',0.06,0.35))
for x in (0.6,6.4): box((0.12,4.6,0.006),(x,8.6,0.004),wl)
st=mat('st','#c9ccd0',0.32,0.95); w,h=1.80,0.90; zc=1.86; grp=bpy.data.objects.new('g',None); link(grp)
L=[box((w,0.05,h),(0,0,zc),mat('fr','#d7dadd',0.35,0.9),0.004),quad(w-0.03,h-0.03,(0,-0.0265,zc),mat('yf','#fff',0.42,img=ART('yard')))]
for sx in (-1,1):
    L+= [cyl(0.045,2.36,(sx*0.66,0.072,1.18),st,verts=48),cyl(0.047,0.02,(sx*0.66,0.072,2.37),mat('cp%d'%sx,'#7c8085',0.5),bev=0.004)]
    x=sx*0.42; blk=mat('bk%d'%sx,'#2a2d31',0.4,0.4); L+=[rope((x,0.02,zc+h/2),(x,-0.30,zc+h/2+0.20),0.011,blk),box((0.17,0.10,0.055),(x,-0.34,zc+h/2+0.185),blk,0.012,rot=(-30,0,0))]
for o in L: o.parent=grp
grp.location=(0,0,0.10); grp.rotation_euler=(0,0,math.radians(9))
camera((1.05,-4.7,1.42),(0.10,0,1.42),43,dof=(0,0,1.8),fstop=0.8); render('n-yard'+('-d' if dr else ''))
