import sys,os; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
from anat import *
import random
reset(); studio(1440,900,64,floor=0,back=2.2,exp=0.30)
alu=mat('alu','#d5d8dc',0.24,1.0); core=mat('core','#1d1f22',0.6)
rnd=random.Random(4); W,D=1.25,0.82; z=0.0
cols=['#f5f5f2','#1f2a44','#f5f5f2','#c23a2b','#d9dbde','#e2a63a','#2b6f5a','#f5f5f2']
def sheet(z,col,rot,dx,dy,w=W,d=D,t=0.024):
    face=mat('f',col,0.28,coat=0.25) if col!='#d9dbde' else mat('hl','#d9dbde',0.32,1.0,aniso=0.7)
    for tt,m,zz in ((0.0042,face,0),(t-0.0084,core,0.0042),(0.0042,face,t-0.0042)):
        box((w,d,tt),(dx,dy,z+zz+tt/2),m,0.0008,rot=(0,0,rot))
    return t
for i,c in enumerate(cols): z+=sheet(z,c,rnd.uniform(-7,7),rnd.uniform(-0.035,0.035),rnd.uniform(-0.03,0.03))+0.002
# 手前に立てかけた切り口の見本
def sample(x,y,rot,col,s=0.30):
    p=bpy.data.objects.new('g',None); link(p); obs=[]; t=0.036
    face=mat('f2',col,0.28,coat=0.25)
    for tt,m,yy in ((0.007,alu,0),(t-0.014,core,0.007),(0.007,alu,t-0.007)):
        o=box((s,tt,s*0.78),(0,yy+tt/2,s*0.39),m,0.0012); o.parent=p; obs.append(o)
    f=box((s,0.0025,s*0.78),(0,-0.00125,s*0.39),face,0.0008); f.parent=p
    p.location=(x,y,0); p.rotation_euler=(math.radians(-17),0,math.radians(rot)); return p
sample(0.36,-0.66,12,'#f5f5f2',0.34); 
rig(0.95); area((1.6,-2.2,0.5),(0.4,-0.5,0.12),0.8,16)
camera((1.55,-2.45,1.02),(0.07,-0.12,0.13),60); render('e-alumiboard')
