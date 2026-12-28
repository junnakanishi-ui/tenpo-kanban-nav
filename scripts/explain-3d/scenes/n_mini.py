# 卓上のミニのぼり（レジ横）
import sys,os; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
from shop import *
ART=lambda n: os.path.join(R,'art',n+'.png'); dr=len(sys.argv)>1
reset(); setup(*( (720,540,24) if dr else (1440,1080,72)),exposure=0.95,look='AgX - Punchy'); world('#fff3e2',0.55)
top=wood('top','#b57f4e','#8a5a33',3.0,'x',0.42,0.15); box((3.2,1.3,0.05),(0,0.15,-0.025),top,0.006); box((3.2,0.04,0.9),(0,-0.48,-0.5),wood('fr','#7a5233','#54351f',3.0,'x'),0.003)
inner=mat('in','#f1e4cd',0.9); box((7,0.1,3.4),(0,2.9,0.9),inner); sh=wood('sh','#a87546','#7d5534',1.5,'x'); rnd=random.Random(3); br=[mat('b%d'%i,c,0.75,noise=(40,0.25,0.3,0.002)) for i,c in enumerate(('#b8732f','#d29a52','#8f5422'))]
for z in (0.05,0.50,0.95):
    box((4.6,0.34,0.03),(0,2.55,z),sh); x=-2.1
    while x<2.1: loaf(x,2.5,z+0.07,rnd.uniform(.09,.14),rnd.uniform(.055,.08),rnd.choice(br),rnd.uniform(-25,25)); x+=rnd.uniform(.2,.3)
wh=mat('p','#f7f7f5',0.3); bs=mat('bs','#2b2d30',0.35)
def mini(x,y,art,seed,yaw):
    g=bpy.data.objects.new('g',None); link(g); w,h=0.100,0.300; zc=0.215
    L=[cyl(0.0022,0.375,(0,0,0.195),wh,verts=20),cyl(0.0018,0.112,(0.053,0,0.372),wh,axis='x',verts=16),sphere(0.0035,(0,0,0.384),wh,16),cyl(0.036,0.014,(0,0,0.008),bs,bev=0.003,verts=64),cyl(0.006,0.018,(0,0,0.022),bs,bev=0.001)]
    L.append(cloth(w,h,(0.005+w/2,0,zc),mat('m'+art,'#fff',0.7,img=ART(art),sheen=0.2),0.0055,1.0,pin='left',seed=seed,nx=50,nz=50)); lp=mat('l'+art,'#fbf6ea',0.8)
    for z in (0.08,0.15,0.215,0.28,0.35): L.append(cyl(0.0030,0.008,(0,0,z),lp,verts=16))
    for o in L: o.parent=g
    g.location=(x,y,0); g.rotation_euler=(0,0,math.radians(yaw))
mini(-0.17,-0.12,'nb_osusume',7,8); mini(0.03,0.00,'nb_new',4,4)
bk=mat('bk','#b07f46',0.85,noise=(160,0.25,0.7,0.002)); cyl(0.135,0.065,(0.33,0.06,0.034),bk,r2=0.155,bev=0.004,verts=80); 
for i,(dx,dy,dz,r) in enumerate(((-.06,-.05,.075,20),(.05,-.04,.078,-30),(0,.05,.08,70),(-.02,-.01,.115,10),(.055,.045,.082,40))): loaf(0.33+dx,0.06+dy,dz,0.066,0.043,br[i%3],r)
quad(0.150,0.090,(0.33,-0.118,0.05),mat('pr','#fff',0.6,img=ART('price')),rot=(-14,0,0)); box((0.150,0.003,0.090),(0.33,-0.1155,0.05),mat('prb','#fffaf0',0.6),0,rot=(-14,0,0))
area((-1.6,-1.6,1.9),(0,0,0.15),1.1,26,'#fff1dd'); area((1.8,-0.7,1.4),(0.1,0,0.15),0.8,9,'#e9f0ff'); area((0,1.7,1.9),(0,2.6,0.4),2.6,34,'#ffd9a3',size_y=0.6)
camera((0.10,-1.22,0.33),(0.045,0,0.175),50,dof=(-0.05,-0.08,0.2),fstop=2.0); render('n-mini'+('-d' if dr else ''))
