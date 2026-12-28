import sys,os; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
from anat import *
reset(); studio(1440,900,64,floor=0,back=4.2,exp=0.20,bg='#b4c4c6')
wh=mat('pole','#f3f3f1',0.3); gr=mat('jt','#aeb4b9',0.35)
def tank(x,y,col,water=True,s=1.0):
    tk=bpy.data.materials.new('tk'); tk.use_nodes=True; nt=tk.node_tree; nt.nodes.clear(); o=nt.nodes.new('ShaderNodeOutputMaterial'); mx=nt.nodes.new('ShaderNodeMixShader'); t=nt.nodes.new('ShaderNodeBsdfTransparent'); d=nt.nodes.new('ShaderNodeBsdfPrincipled'); d.inputs['Base Color'].default_value=srgb(col); d.inputs['Roughness'].default_value=0.22; mx.inputs[0].default_value=0.45 if water else 1.0; nt.links.new(t.outputs[0],mx.inputs[1]); nt.links.new(d.outputs[0],mx.inputs[2]); nt.links.new(mx.outputs[0],o.inputs[0])
    cyl(0.235*s,0.17*s,(x,y,0.088*s),tk,bev=0.035*s,verts=96)
    if water: cyl(0.215*s,0.105*s,(x,y,0.060*s),mat('wat','#4f9fd8',0.08,emit='#5fb0e6',emit_s=0.12),bev=0.02,verts=96)
    cyl(0.030,0.10,(x,y,0.21*s),mat('nk','#eef0f1',0.4),bev=0.005); cyl(0.026,0.022,(x+0.13*s,y-0.07,0.182*s),mat('cap','#2f7fc4',0.4),bev=0.004)
def pole(x,y,h=2.6):
    cyl(0.0155,h,(x,y,h/2+0.16),wh,verts=24); cyl(0.020,0.055,(x,y,0.86),gr,bev=0.004)
def flag(x,y,art,seed,yaw=-4):
    cyl(0.0095,0.70,(x+0.33,y,2.36),wh,axis='x',verts=20)
    o=cloth(0.62,1.62,(x+0.335,y,1.515),mat('nb'+art,'#fff',0.72,img=ART(art),sheen=0.3),0.035,1.0,pin='left',seed=seed,yaw=yaw,nx=80,nz=80); lp=mat('lp','#fbf4e4',0.8)
    for z in (0.80,1.15,1.5,1.85,2.2): cyl(0.0175,0.045,(x,y,z),lp,verts=24)
def fullpole(x,y): cyl(0.0125,2.28,(x,y,1.24),wh,verts=24); cyl(0.0155,1.0,(x,y,0.62),wh,verts=24); cyl(0.019,0.055,(x,y,1.02),gr,bev=0.004)
tank(-1.55,1.55,'#f3f6f8'); fullpole(-1.55,1.55); flag(-1.55,1.55,'nobori',11); tank(-0.55,2.05,'#f3f6f8'); fullpole(-0.55,2.05); flag(-0.55,2.05,'nobori2',5)
# 手前：注水台とポール
tank(0.52,-0.75,'#2f6fb5',False); pole(0.52,-0.75); tank(1.22,-0.10,'#f3f6f8'); pole(1.22,-0.10)
area((-3.2,-3.4,3.8),(0,0.6,0.8),2.6,260,'#fff4e6'); area((3.6,-2.6,2.4),(0,0,0.4),1.8,80,'#e8f1ff')
camera((0.10,-3.05,0.98),(-0.02,0.4,0.92),25); render('e-nobori-pole')
