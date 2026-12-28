import sys,os; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
from anat import *
reset(); studio(floor=0,back=3.4,exp=0.16,bg='#b4c4c6'); pole=mat('pole','#f3f3f1',0.3); 
x=-0.30; cyl(0.0125,2.28,(x,0,1.24),pole,verts=24); cyl(0.0095,0.70,(x+0.33,0,2.36),pole,axis='x',verts=20); sphere(0.018,(x,0,2.385),pole,20); cyl(0.019,0.055,(x,0,1.02),mat('jt','#c7cacd',0.4),bev=0.004); cyl(0.0155,1.0,(x,0,0.62),pole,verts=24)
cloth(0.62,1.62,(x+0.335,0,1.515),mat('nb','#fff',0.72,img=ART('nobori'),sheen=0.3),0.035,1.0,pin='left',seed=11,yaw=-4,nx=80,nz=80)
lp=mat('lp','#fbf4e4',0.8)
for z in (0.80,1.15,1.5,1.85,2.2): cyl(0.0175,0.045,(x,0,z),lp,verts=24); box((0.03,0.004,0.045),(x+0.022,0,z),lp)
for xx in (x+0.16,x+0.48): cyl(0.0145,0.045,(xx,0,2.36),lp,axis='x',verts=24); box((0.045,0.004,0.03),(xx,0,2.34),lp)
# 注水台（半透明＋中の水）
tk=bpy.data.materials.new('tk'); tk.use_nodes=True; nt=tk.node_tree; nt.nodes.clear(); o=nt.nodes.new('ShaderNodeOutputMaterial'); mx=nt.nodes.new('ShaderNodeMixShader'); t=nt.nodes.new('ShaderNodeBsdfTransparent'); d=nt.nodes.new('ShaderNodeBsdfPrincipled'); d.inputs['Base Color'].default_value=srgb('#f3f6f8'); d.inputs['Roughness'].default_value=0.2; mx.inputs[0].default_value=0.42; nt.links.new(t.outputs[0],mx.inputs[1]); nt.links.new(d.outputs[0],mx.inputs[2]); nt.links.new(mx.outputs[0],o.inputs[0])
cyl(0.235,0.17,(x,0,0.088),tk,bev=0.035,verts=96); cyl(0.215,0.105,(x,0,0.060),mat('wat','#4f9fd8',0.08,emit='#5fb0e6',emit_s=0.12),bev=0.02,verts=96); cyl(0.030,0.10,(x,0,0.21),mat('nk','#eef0f1',0.4),bev=0.005); cyl(0.026,0.022,(x+0.13,-0.07,0.182),mat('cap','#2f7fc4',0.4),bev=0.004)
area((-3.2,-3.4,3.4),(0,0.2,0.9),2.4,150,'#fff4e6'); area((3.6,-2.6,2.4),(0,0,0.9),1.8,80,'#e8f1ff'); camera((1.40,-4.70,1.42),(0.03,0,1.17),48); render('a-nobori')
