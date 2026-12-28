import sys,os; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
from anat import *
reset(); studio(floor=-0.52,back=3.6,exp=0.35,env=0.55,bg='#c9d6dc')
W,H=1.3,0.95; T=0.03
def pane(y,th,g,e):
    quad(W,H,(0,y,0),g)
    for sx in (-1,1): box((0.004,th,H),(sx*W/2,y+th/2,0),e)
    for sz in (-1,1): box((W,th,0.004),(0,y+th/2,sz*H/2),e)
ge=mat('ge','#a8d8c4',0.15,emit='#bfe9d8',emit_s=0.35); pane(0.52,T,thinglass('g','#e3f4ec',1.1,clear=True),ge)
# 切り抜いたシート（文字だけが残る）
vin=alphamat('v',ART('acrylic_plate'),0.5); quad(W*0.92,W*0.92*1200/1800,(0,0.0,0),vin)
# 位置決め用の透明フィルム（端をめくる）
import bmesh
def film(y,curl):
    nx,nz=80,40; v=[];f=[]
    for j in range(nz+1):
        for i in range(nx+1):
            u=i/nx;t=j/nz; x=(u-.5)*W; z=(t-.5)*H; q=max(0,(u+t)-1.42)/0.58; v.append((x-curl*0.35*q*q,y-curl*q*q*1.0,z-curl*0.35*q*q))
    for j in range(nz):
        for i in range(nx): a=j*(nx+1)+i; f.append((a,a+1,a+nx+2,a+nx+1))
    me=bpy.data.meshes.new('film'); me.from_pydata(v,[],f); 
    for p in me.polygons: p.use_smooth=True
    return link(bpy.data.objects.new('film',me))
fm=bpy.data.materials.new('film'); fm.use_nodes=True; nt=fm.node_tree; nt.nodes.clear(); o=nt.nodes.new('ShaderNodeOutputMaterial'); mx=nt.nodes.new('ShaderNodeMixShader'); t=nt.nodes.new('ShaderNodeBsdfTransparent'); d=nt.nodes.new('ShaderNodeBsdfPrincipled'); d.inputs['Base Color'].default_value=srgb('#fbf6e6'); d.inputs['Roughness'].default_value=0.25; mx.inputs[0].default_value=0.13; nt.links.new(t.outputs[0],mx.inputs[1]); nt.links.new(d.outputs[0],mx.inputs[2]); nt.links.new(mx.outputs[0],o.inputs[0])
setmat(film(-0.50,0.34),fm)
rig(0.9); camera((2.35,-2.60,0.92),(0.02,0.02,-0.03),56); render('a-window')
