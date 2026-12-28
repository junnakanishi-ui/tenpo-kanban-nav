import sys,os; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
from anat import *
reset(); studio(1440,900,64,floor=0,back=2.4,exp=0.30)
paper=mat('pp','#e9e4d8',0.8); inner=mat('in','#c9b58f',0.8)
def roll(x,y,z,col,L=1.35,r=0.062):
    m=mat('v',col,0.22,coat=0.5,coat_rough=0.08); o=cyl(r,L,(x,y,z),m,axis='y',bev=0.002,verts=96)
    for s in (-1,1):
        cyl(r*0.99,0.002,(x,y+s*(L/2+0.0008),z),paper,axis='y',verts=96); cyl(r*0.62,0.004,(x,y+s*(L/2+0.0016),z),inner,axis='y',verts=64); cyl(r*0.52,0.006,(x,y+s*(L/2+0.0022),z),mat('hole','#4a4034',0.9),axis='y',verts=64)
r=0.062; rows=[['#d5342b','#f0b52e','#2f63b8','#17191c','#f4f4f1'],['#2c8a55','#ef7f22','#7fc4e8','#8a2f6b'],['#f3c9cf','#1f4238','#d9dbde']]
for j,row in enumerate(rows):
    for i,c in enumerate(row): roll(-0.42+(i+j/2)*2*r*1.012,0.35,r+j*r*1.75,c)
# 手前に広げた1本
def film(x0,w,L,col,r=0.055):
    m=mat('fl',col,0.2,coat=0.5,coat_rough=0.08); bk=mat('bk','#efeadd',0.7); n=70; pts=[]
    for i in range(n+1):
        t=i/n
        if t<0.55: a=math.radians(-90-360*1.6*(1-t/0.55)); rr=r*(0.80+0.20*t/0.55); pts.append((rr*math.cos(a),r+rr*math.sin(a)))
        else: u=(t-0.55)/0.45; pts.append((u*L,0.004+0.05*max(0,u-0.88)**1.3*3))
    v=[];f=[]
    for X,Z in pts: v+=[(X,-w/2,Z+0.002),(X,w/2,Z+0.002)]
    for i in range(n): f.append((2*i,2*i+2,2*i+3,2*i+1))
    me=bpy.data.meshes.new('film'); me.from_pydata(v,[],f); me.update(); o=link(bpy.data.objects.new('film',me)); setmat(o,m); smooth(o,60)
    sd=o.modifiers.new('s','SOLIDIFY'); sd.thickness=0.0016; return o
o=film(0,0.62,0.72,'#d5342b'); o.location=(-0.36,-0.66,0); o.rotation_euler=(0,0,math.radians(-14))
# 切り抜いた文字
for i,(ch,c) in enumerate(zip('OPEN','####')):
    pass
t=text('OPEN','Poppins-Bold.ttf',0.19,0.0016,(0,0,0),mat('wt','#ffffff',0.3),rot=(0,0,0)); t.location=(0.06,-0.80,0.0088); t.rotation_euler=(0,0,math.radians(-14))
rig(0.92); camera((1.35,-2.75,1.42),(-0.03,-0.22,0.07),50); render('e-cuttingsheet')
