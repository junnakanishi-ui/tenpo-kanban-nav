# 駐車場の小型ポール看板（標識タイプ）
import sys,os; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
from shop import *
ART=lambda n: os.path.join(R,'art',n+'.png'); dr=len(sys.argv)>1
reset(); setup(*((720,540,20) if dr else (1440,1080,56)),exposure=1.0,look='AgX - Punchy')
world(hdr='pedestrian_overpass_1k.hdr',strength=0.95,rot=200,cam_color='#c4e0f6'); sun((50,0,-30),3.3,1.6,'#fff0d8')
box((40,30,0.12),(0,8,-0.06),mat('as','#6a6c70',0.95,noise=(70,0.18,0.5,0.004))); wl=mat('wl','#f3f3ef',0.7)
for x in (-4.6,-2.1,0.4,2.9,5.4): box((0.10,4.6,0.006),(x,4.6,0.003),wl)
box((40,0.18,0.16),(0,0.95,0.08),mat('cb','#c7c3ba',0.9,noise=(20,0.05,0.2)),0.02); box((40,1.9,0.10),(0,-0.05,0.0),mat('sl','#6b533c',0.95,noise=(25,0.25,0.8,0.02)))
for i in range(15): plant((-5.6+i*0.8+0.13*(i%3),0.42+0.1*(i%2),-0.02),h=0.34,r=0.30,n=360,seed=60+i,trunk=False,color='#5a7f45',c2='#83a765',pot='#6b533c',pot_r=0.05,pot_h=0.05,leaf=0.05)
wall=mat('w','#ece8e0',0.9); box((24,0.3,5.0),(0,9.6,2.5),wall); blk=mat('bk','#2a2d31',0.4,0.3); box((24,0.12,0.7),(0,9.4,3.5),mat('ac','#1f4238',0.5))
for x in (-6,-2.6,2.2,5.8): frame(x-1.3,x+1.3,0.2,2.8,9.42,0.07,0.08,blk); box((2.5,0.03,2.5),(x,9.44,1.5),mat('g%d'%int(x*10+90),'#6d8794',0.06,0.35)); area((x,9.0,2.6),(x,10,1),0.1,0)
st=mat('st','#c9ccd0',0.32,0.95); cc=mat('cc','#bcb8b0',0.9,noise=(30,0.06,0.3))
def pole(x,y,art,w,h,zt,yaw,base=False):
    g=bpy.data.objects.new('g',None); link(g); b=box((w,0.004,h),(0,-0.038,zt-h/2),mat('al','#dfe2e5',0.35,0.9)); f=mat('f'+art,'#fff',0.4,img=ART(art)); q=quad(w,h,(0,-0.0405,zt-h/2),f)
    L=[b,q,cyl(0.0303,zt+0.02,(0,0,(zt+0.02)/2),st,verts=48),cyl(0.032,0.018,(0,0,zt+0.028),mat('cp','#7c8085',0.5),bev=0.004)]
    for z in (zt-0.10,zt-h+0.10): L.append(box((0.12,0.062,0.03),(0,0.0,z),st,0.004))
    if base: L.append(box((0.46,0.46,0.10),(0,0,0.05),cc,0.02))
    for o in L: o.parent=g
    g.location=(x,y,0.04); g.rotation_euler=(0,0,math.radians(yaw))
pole(-0.72,-0.25,'pole_p',0.45,0.825,2.05,6); pole(0.74,0.02,'pole_in',0.42,0.77,1.72,4)
camera((0.35,-4.1,1.34),(0.02,0,1.20),44,dof=(-0.3,-0.2,1.5),fstop=0.8); render('n-pole'+('-d' if dr else ''))
