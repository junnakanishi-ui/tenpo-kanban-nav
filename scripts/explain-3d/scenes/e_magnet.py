import sys,os; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
from anat import *
reset(); quality(1440,900,64,exposure=0.05); world(hdr=[f for f in os.listdir(os.path.join(R,'hdri')) if f.endswith(('.hdr','.exr'))][0],strength=0.9,rot=120)
paint=mat('paint','#eef0f1',0.18,coat=1.0,coat_rough=0.03); dark=mat('dk','#0f1113',0.5); gl=mat('gl','#12181c',0.04,spec=0.8,coat=1); rub=mat('rub','#1a1b1d',0.75); chrome=mat('ch','#c9cdd1',0.18,1.0); road=mat('rd','#7d7c79',0.9,noise=(60,0.12,0.3))
box((40,40,0.02),(0,0,-0.01),road)
# 車体（横から見たバン）
body=rbox(4.6,1.32,1.6,0.16,(0.35,1.6,1.02),paint,0.03); 
upper=rbox(4.2,0.95,1.45,0.22,(0.45,1.55,1.93),paint,0.05)
box((4.42,0.03,0.05),(0.35,-0.008,0.66),mat('mold','#2a2c2f',0.5),0.01)
# 窓とドアの線
rbox(1.12,0.60,0.02,0.09,(-0.62,0.101,1.98),gl); rbox(1.18,0.66,0.012,0.11,(-0.62,0.103,1.98),dark)
rbox(1.75,0.60,0.02,0.09,(1.05,0.101,1.98),gl); rbox(1.81,0.66,0.012,0.11,(1.05,0.103,1.98),dark)
for x in (-1.30,0.08,2.02): box((0.010,0.012,1.72),(x,-0.001,1.24),dark)
box((1.38,0.012,0.010),(-0.61,-0.001,0.40),dark); 
rbox(0.24,0.055,0.045,0.026,(-0.14,-0.002,1.52),paint,0.012); rbox(0.20,0.03,0.006,0.014,(-0.14,0.0005,1.515),dark)
rbox(0.24,0.055,0.045,0.026,(0.34,-0.002,1.52),paint,0.012)
for x in (-1.75,2.35):
    cyl(0.40,0.02,(x,-0.002,0.36),dark,axis='y'); cyl(0.335,0.24,(x,0.09,0.335),rub,axis='y',bev=0.03); cyl(0.21,0.02,(x,-0.035,0.335),chrome,axis='y',bev=0.004)
# マグネットシート（右上の角だけ少しめくれている）
def magnet(w,h,cx,cz):
    nx,nz=60,36; v=[];f=[];uv=[]
    for j in range(nz+1):
        for i in range(nx+1):
            u,t=i/nx,j/nz; d=max(0,(u*w+(t*h))-(w+h-0.26)); y=-0.006-1.9*d*d; v.append((cx+(u-.5)*w-0.55*d*d,y,cz+(t-.5)*h-0.55*d*d)); uv.append((u,t))
    for j in range(nz):
        for i in range(nx): a=j*(nx+1)+i; f.append((a,a+1,a+nx+2,a+nx+1))
    me=bpy.data.meshes.new('mg'); me.from_pydata(v,[],f); l=me.uv_layers.new(name='UVMap')
    for p in me.polygons:
        p.use_smooth=True
        for li in p.loop_indices: l.data[li].uv=uv[me.loops[li].vertex_index]
    o=link(bpy.data.objects.new('mg',me)); o.data.materials.append(mat('mgf','#fff',0.42,img=ART('magnet'))); o.data.materials.append(mat('mgb','#3a332d',0.8))
    sd=o.modifiers.new('s','SOLIDIFY'); sd.thickness=0.004; sd.offset=1; sd.material_offset=1; return o
magnet(1.16,0.638,-0.62,1.08)
sun((52,8,28),2.6,2.0); area((-2.5,-4,3.2),(-0.4,0,1.1),2.5,90)
camera((-1.55,-3.05,1.52),(-0.38,0,1.17),40); render('e-magnet')
