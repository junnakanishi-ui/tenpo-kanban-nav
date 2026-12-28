from lib import *
import random
def nodes(m): return m.node_tree
def _bsdf(m): return [n for n in m.node_tree.nodes if n.type=='BSDF_PRINCIPLED'][0]
def wood(name,c1='#8a5a34',c2='#5c3820',scale=1.0,axis='x',rough=0.55,bump=0.25,planks=None):
    m=mat(name,c1,rough); nt=m.node_tree; b=_bsdf(m)
    tc=nt.nodes.new('ShaderNodeTexCoord'); mp=nt.nodes.new('ShaderNodeMapping'); n=nt.nodes.new('ShaderNodeTexNoise')
    s={'x':(1.2,16,16),'y':(16,1.2,16),'z':(16,16,1.2)}[axis]; mp.inputs['Scale'].default_value=[v*scale for v in s]
    n.inputs['Scale'].default_value=2.2; n.inputs['Detail'].default_value=9; n.inputs['Roughness'].default_value=0.62; n.inputs['Distortion'].default_value=0.7
    cr=nt.nodes.new('ShaderNodeValToRGB'); cr.color_ramp.elements[0].position=0.32; cr.color_ramp.elements[1].position=0.68
    cr.color_ramp.elements[0].color=srgb(c2); cr.color_ramp.elements[1].color=srgb(c1)
    nt.links.new(tc.outputs['Object'],mp.inputs[0]); nt.links.new(mp.outputs[0],n.inputs[0]); nt.links.new(n.outputs[0],cr.inputs[0]); nt.links.new(cr.outputs[0],b.inputs['Base Color'])
    bp=nt.nodes.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=bump; bp.inputs['Distance'].default_value=0.002; nt.links.new(n.outputs[0],bp.inputs['Height']); nt.links.new(bp.outputs[0],b.inputs['Normal'])
    return m
def tiles(name,c1,c2,mortar,scale=(3.3,3.3,3.3),w=0.5,h=0.25,rough=0.75,offset=0.5,msize=0.012,rot=(0,0,0),bump=0.5):
    m=mat(name,c1,rough); nt=m.node_tree; b=_bsdf(m)
    tc=nt.nodes.new('ShaderNodeTexCoord'); mp=nt.nodes.new('ShaderNodeMapping'); br=nt.nodes.new('ShaderNodeTexBrick')
    mp.inputs['Rotation'].default_value=[math.radians(a) for a in rot]
    br.inputs['Color1'].default_value=srgb(c1); br.inputs['Color2'].default_value=srgb(c2); br.inputs['Mortar'].default_value=srgb(mortar)
    br.inputs['Scale'].default_value=1; br.inputs['Mortar Size'].default_value=msize; br.inputs['Brick Width'].default_value=w; br.inputs['Row Height'].default_value=h; br.offset=offset
    nt.links.new(tc.outputs['Object'],mp.inputs[0]); nt.links.new(mp.outputs[0],br.inputs[0])
    n=nt.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=9; n.inputs['Detail'].default_value=8; nt.links.new(tc.outputs['Object'],n.inputs[0])
    mx=nt.nodes.new('ShaderNodeMix'); mx.data_type='RGBA'; mx.blend_type='MULTIPLY'; mx.inputs[0].default_value=0.35
    cr=nt.nodes.new('ShaderNodeValToRGB'); cr.color_ramp.elements[0].position=0.3; cr.color_ramp.elements[1].position=0.75; nt.links.new(n.outputs[0],cr.inputs[0])
    nt.links.new(br.outputs[0],mx.inputs[6]); nt.links.new(cr.outputs[0],mx.inputs[7]); nt.links.new(mx.outputs[2],b.inputs['Base Color'])
    bp=nt.nodes.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=bump; bp.inputs['Distance'].default_value=0.004; bp.invert=True; nt.links.new(br.outputs[1],bp.inputs['Height']); nt.links.new(bp.outputs[0],b.inputs['Normal'])
    return m
def thinglass(name,tint='#f4fbf8',refl=1.0,rough=0.0,frost=0,clear=False):
    m=bpy.data.materials.new(name); m.use_nodes=True; nt=m.node_tree; nt.nodes.clear()
    o=nt.nodes.new('ShaderNodeOutputMaterial'); t=nt.nodes.new('ShaderNodeBsdfTransparent'); g=nt.nodes.new('ShaderNodeBsdfGlossy'); fr=nt.nodes.new('ShaderNodeFresnel'); mx=nt.nodes.new('ShaderNodeMixShader'); mul=nt.nodes.new('ShaderNodeMath')
    t.inputs[0].default_value=srgb(tint); g.inputs['Roughness'].default_value=rough; fr.inputs[0].default_value=1.45; mul.operation='MULTIPLY'; mul.inputs[1].default_value=refl
    nt.links.new(fr.outputs[0],mul.inputs[0]); fac=mul.outputs[0]
    if clear:  # 裏からの光を通す（全反射で影が真っ黒になるのを防ぐ）
        lp=nt.nodes.new('ShaderNodeLightPath'); ge=nt.nodes.new('ShaderNodeNewGeometry'); a=nt.nodes.new('ShaderNodeMath'); a.operation='MAXIMUM'; b=nt.nodes.new('ShaderNodeMath'); b.operation='SUBTRACT'; b.inputs[0].default_value=1; c=nt.nodes.new('ShaderNodeMath'); c.operation='MULTIPLY'
        nt.links.new(lp.outputs['Is Shadow Ray'],a.inputs[0]); nt.links.new(ge.outputs['Backfacing'],a.inputs[1]); nt.links.new(a.outputs[0],b.inputs[1]); nt.links.new(mul.outputs[0],c.inputs[0]); nt.links.new(b.outputs[0],c.inputs[1]); fac=c.outputs[0]
    nt.links.new(fac,mx.inputs[0]); nt.links.new(t.outputs[0],mx.inputs[1]); nt.links.new(g.outputs[0],mx.inputs[2]); nt.links.new(mx.outputs[0],o.inputs[0]); return m
def alphamat(name,img,rough=0.4,emit_s=0):
    m=mat(name,'#ffffff',rough,img=img,emit='#ffffff' if emit_s else None,emit_s=emit_s,emit_img=bool(emit_s)); nt=m.node_tree; b=_bsdf(m)
    t=[n for n in nt.nodes if n.type=='TEX_IMAGE'][0]; t.extension='CLIP'; nt.links.new(t.outputs['Alpha'],b.inputs['Alpha']); return m
def quad(w,h,loc,m,rot=(0,0,0),name='quad'):
    v=[(-w/2,0,-h/2),(w/2,0,-h/2),(w/2,0,h/2),(-w/2,0,h/2)]; me=bpy.data.meshes.new(name); me.from_pydata(v,[],[(0,1,2,3)]); uv=me.uv_layers.new(name='UVMap')
    for i,c in enumerate([(0,0),(1,0),(1,1),(0,1)]): uv.data[i].uv=c
    o=link(bpy.data.objects.new(name,me)); o.location=loc; o.rotation_euler=[math.radians(a) for a in rot]; setmat(o,m); return o
def cloth(w,h,loc,m,amp=0.02,waves=3,nx=60,nz=30,seed=0,pin='top',yaw=0,twist=0):
    """wavy cloth in XZ plane"""
    rnd=random.Random(seed); ph=[rnd.uniform(0,6.28) for _ in range(6)]
    v=[];f=[];uvs=[]
    for j in range(nz+1):
        for i in range(nx+1):
            u=i/nx; t=j/nz; k={'top':(1-t)*0.9+0.1,'left':u,'all':1,'corners':math.sin(math.pi*u)*0.6+0.4}[pin]
            y=amp*k*(math.sin(u*waves*6.283+ph[0]+t*1.3)+0.45*math.sin(u*waves*2.3*6.283+ph[1]-t*2.1)+0.35*math.sin(t*5+ph[2]+u*3))
            v.append(((u-.5)*w,y+twist*(u)*(1-t),(t-.5)*h)); uvs.append((u,t))
    for j in range(nz):
        for i in range(nx): a=j*(nx+1)+i; f.append((a,a+1,a+nx+2,a+nx+1))
    me=bpy.data.meshes.new('cloth'); me.from_pydata(v,[],f); uv=me.uv_layers.new(name='UVMap')
    for p in me.polygons:
        p.use_smooth=True
        for li in p.loop_indices: uv.data[li].uv=uvs[me.loops[li].vertex_index]
    o=link(bpy.data.objects.new('cloth',me)); o.location=loc; o.rotation_euler=(0,0,math.radians(yaw)); setmat(o,m); return o
def plant(loc,h=1.0,r=0.35,n=420,color='#5e7a4a',c2='#8ba06f',pot='#d8cfc0',pot_r=0.17,pot_h=0.34,seed=1,leaf=0.05,trunk=True,pot_shape='round'):
    rnd=random.Random(seed); x,y,z=loc
    pm=mat('pot'+str(seed),pot,0.8,noise=(20,0.08,0.1))
    if pot_shape=='box': box((pot_r*2.2,pot_r*2.2,pot_h),(x,y,z+pot_h/2),pm,0.01)
    else: cyl(pot_r*0.78,pot_h,(x,y,z+pot_h/2),pm,r2=pot_r,bev=0.008)
    cyl(pot_r*0.88,0.02,(x,y,z+pot_h-0.012),mat('soil'+str(seed),'#3a2c20',0.95))
    tm=mat('trunk'+str(seed),'#6d5a45',0.9)
    if trunk:
        cyl(0.014,h*0.6,(x,y,z+pot_h+h*0.3),tm,verts=12)
    lm=[mat(f'leaf{seed}{i}',c,0.55,sss=0.0) for i,c in enumerate((color,c2,color))]
    v=[];f=[];mi=[]
    cz=z+pot_h+(h*0.68 if trunk else h*0.42)
    for i in range(n):
        th=rnd.uniform(0,6.283); ph=math.acos(rnd.uniform(-1,1)); rr=r*(rnd.random()**0.45)
        c=Vector((x+rr*math.sin(ph)*math.cos(th),y+rr*math.sin(ph)*math.sin(th),cz+rr*math.cos(ph)*(1.15 if trunk else 0.95)))
        d=Vector((rnd.gauss(0,1),rnd.gauss(0,1),rnd.gauss(0.3,0.7))).normalized(); s=d.cross(Vector((rnd.random(),rnd.random(),rnd.random()))).normalized()
        L=leaf*rnd.uniform(0.7,1.3); k=len(v); v+= [c-d*L, c+s*L*0.32, c+d*L, c-s*L*0.32]; f.append((k,k+1,k+2,k+3)); mi.append(rnd.randrange(3))
    me=bpy.data.meshes.new('leaves'); me.from_pydata(v,[],f); o=link(bpy.data.objects.new('leaves',me))
    for q in lm: me.materials.append(q)
    for p,i in zip(me.polygons,mi): p.material_index=i
    return o
def frame(x0,x1,z0,z1,y,t,d,m,mull=[],trans=[]):
    """window frame of bars thickness t, depth d"""
    box((x1-x0,d,t),((x0+x1)/2,y,z0+t/2),m,0.003); box((x1-x0,d,t),((x0+x1)/2,y,z1-t/2),m,0.003)
    box((t,d,z1-z0),(x0+t/2,y,(z0+z1)/2),m,0.003); box((t,d,z1-z0),(x1-t/2,y,(z0+z1)/2),m,0.003)
    for x in mull: box((t*0.8,d,z1-z0),(x,y,(z0+z1)/2),m,0.003)
    for z in trans: box((x1-x0,d,t*0.8),((x0+x1)/2,y,z),m,0.003)
def loaf(x,y,z,l,r,m,rot=0):
    o=sphere(1,(x,y,z),m,24); o.scale=(l,r,r*0.75); o.rotation_euler=(0,0,math.radians(rot)); return o
W0,W1=-3.05,0.25   # window x
D0,D1=1.35,2.3     # door x
Z0,Z1=0.62,2.42    # window z
FASCIA=3.11        # fascia center z
def build(time='day',fascia=True,interior=True,stock=True):
    night=time!='day'
    # ---- light
    if night:
        world(hdr='moonless_golf_1k.hdr',strength=0.0,rot=0); 
        w=bpy.context.scene.world; w.node_tree.nodes.clear()
        nt=w.node_tree; o=nt.nodes.new('ShaderNodeOutputWorld'); bg=nt.nodes.new('ShaderNodeBackground'); gr=nt.nodes.new('ShaderNodeTexGradient'); 
        bg.inputs[0].default_value=srgb('#4a6190'); bg.inputs[1].default_value=0.30; nt.links.new(bg.outputs[0],o.inputs[0])
    else:
        world(hdr='pedestrian_overpass_1k.hdr',strength=0.95,rot=200,cam_color='#bfe0fb')
        sun((50,0,-34),4.6,1.0,'#fff0d6')
    # ---- materials
    wall=mat('wall','#e9e1d2',0.92,noise=(14,0.045,0.35,0.004))
    side=mat('sidew','#b9b4ab',0.9,noise=(6,0.06,0.2,0.004)); side2=mat('sidew2','#8f8a85',0.9,noise=(6,0.06,0.2,0.004))
    blk=mat('blk','#24262a',0.42,0.3); wd=wood('door','#9a6638','#6a4122',1.0,'z'); wdx=wood('sill','#9a6638','#6a4122',1.0,'x')
    pave=tiles('pave','#b7b0a6','#a49d93','#8b857c',w=0.3,h=0.3,offset=0.0,msize=0.006)
    base=tiles('base','#6b625b','#5d554f','#4a443f',w=0.24,h=0.08,offset=0.5,msize=0.006,rot=(90,0,0))
    road=mat('road','#4b4c4f',0.95,noise=(60,0.15,0.4,0.003)); curb=mat('curb','#c2beb6',0.9,noise=(20,0.05,0.2))
    inner=mat('inner','#efe2cb',0.9); floor=wood('floor','#a5794e','#7d5635',0.8,'x')
    glass=thinglass('glass','#f2f8f5',0.95 if not night else 0.55)
    # ---- shell
    y0=0.0; T=0.22; H=3.98; X0,X1=-3.75,2.95
    def wallpiece(x0,x1,z0,z1): box((x1-x0,T,z1-z0),((x0+x1)/2,y0+T/2,(z0+z1)/2),wall)
    wallpiece(X0,W0,0,H); wallpiece(W1,D0,0,H); wallpiece(D1,X1,0,H); wallpiece(W0,W1,0,Z0); wallpiece(W0,W1,Z1,H); wallpiece(D0,D1,2.42,H)
    box((W1-W0+0.0,0.05,Z0-0.02),((W0+W1)/2,y0-0.02,(Z0-0.02)/2),base)     # brick plinth under window
    box((W1-W0+0.1,0.14,0.045),((W0+W1)/2,y0-0.04,Z0),wdx,0.006)
    # roof edge / cornice
    box((X1-X0+0.06,0.32,0.09),((X0+X1)/2,y0+0.08,H+0.03),blk,0.01)
    if fascia:  # walnut cladding band = sign area
        rnd=random.Random(2)
        for i in range(6):
            wm=wood('clad%d'%i,rnd.choice(['#7a5233','#83593a','#714b2f']),rnd.choice(['#54351f','#5c3b24','#4d311d']),0.9,'x',0.6,0.35)
            b=box((X1-X0-0.02,0.03,0.152),((X0+X1)/2,y0-0.015,2.64+0.076+i*0.157),wm,0.003); b.location.x+=0; b.data.transform(Matrix.Translation((0,0,0)))
        box((X1-X0,0.05,0.03),((X0+X1)/2,y0-0.02,2.62),blk); box((X1-X0,0.05,0.03),((X0+X1)/2,y0-0.02,3.597),blk)
    # neighbours
    box((3.2,6,7.5),(X0-1.62,y0+3.12,3.75),side); box((4.2,6,8.5),(X1+2.12,y0+3.06,4.25),side2)
    box((1.5,0.06,2.2),(X1+1.9,y0+0.05,1.1),mat('nd','#565b60',0.35,0.4),0.01)
    # ground
    box((30,4.4,0.14),(0,y0-1.0,-0.07),pave); box((30,0.16,0.16),(0,y0-3.28,-0.09),curb,0.02); box((30,9,0.1),(0,y0-7.86,-0.2),road)
    # window
    frame(W0,W1,Z0+0.02,Z1,y0+0.06,0.05,0.07,blk,mull=[W0+2.24]); quad(W1-W0,Z1-Z0,((W0+W1)/2,y0+0.07,(Z0+Z1)/2),glass)
    # door
    frame(D0,D1,0.0,2.42,y0+0.06,0.05,0.09,blk)
    dx=(D0+D1)/2; dw=D1-D0-0.1
    for (cx,cz,sx,sz) in ((dx-dw/2+0.06,1.2,0.12,2.32),(dx+dw/2-0.06,1.2,0.12,2.32),(dx,2.29,dw,0.14),(dx,0.24,dw,0.42),(dx,1.02,dw,0.09)): box((sx,0.045,sz),(cx,y0+0.07,cz),wd,0.004)
    quad(dw-0.2,1.9,(dx,y0+0.075,1.32),glass); cyl(0.012,0.42,(D0+0.17,y0-0.01,1.12),mat('brass','#c9a35a',0.25,1.0),bev=0.003)
    for zz in (0.95,1.29): cyl(0.008,0.06,(D0+0.17,y0+0.02,zz),mat('brass2','#c9a35a',0.25,1.0),axis='y')
    # interior
    if interior:
        box((6.6,0.1,3.0),(-0.4,y0+3.4,1.4),inner); box((0.1,3.1,3.0),(X0+0.1,y0+1.82,1.4),inner); box((0.1,3.1,3.0),(X1-0.1,y0+1.82,1.4),inner)
        box((6.6,3.2,0.1),(-0.4,y0+1.86,2.86),inner); box((6.6,3.2,0.08),(-0.4,y0+1.86,-0.02),floor)
        sh=wood('shelf','#b98552','#8f6237',0.8,'x'); br=[mat('b1','#b8732f',0.75,noise=(30,0.25,0.3,0.004)),mat('b2','#d29a52',0.75,noise=(30,0.2,0.3,0.004)),mat('b3','#8f5422',0.7,noise=(30,0.25,0.3,0.004))]
        rnd=random.Random(4)
        for zz in (1.05,1.5,1.95):   # back shelves
            box((3.3,0.34,0.035),(-1.35,y0+3.15,zz),sh)
            x=-2.9
            while stock and x<0.15: loaf(x,y0+3.1,zz+0.075,rnd.uniform(0.09,0.15),rnd.uniform(0.06,0.085),rnd.choice(br),rnd.uniform(-25,25)); x+=rnd.uniform(0.2,0.3)
        # display table by the window
        box((3.0,0.62,0.04),(-1.4,y0+0.62,0.86),sh,0.004); box((2.9,0.5,0.8),(-1.4,y0+0.65,0.42),mat('ctr','#54402e',0.7))
        x=-2.75; tr=mat('tray','#d9c7a5',0.8); bk=mat('bask','#a97b45',0.85,noise=(60,0.2,0.6,0.004))
        while stock and x<0.0:
            box((0.36,0.42,0.05),(x,y0+0.6,0.905),bk,0.012)
            for a in range(3):
                for b_ in range(2): loaf(x-0.1+a*0.1,y0+0.5+b_*0.19,0.965,0.075 if a%2 else 0.062,0.05,br[(a+int(x*3))%3],rnd.uniform(-40,40))
            x+=0.47
        # counter near door
        box((1.1,0.6,1.0),(1.9,y0+2.6,0.5),sh,0.01); 
        # pendants
        sh2=mat('shade','#20332d',0.4,0.2); em=mat('bulb','#ffe2b0',0.5,emit='#ffcf8a',emit_s=22 if not night else 30)
        for px in (-2.35,-1.35,-0.35,1.8):
            cyl(0.004,0.75,(px,y0+0.75 if px<1 else y0+1.9,2.42),blk,verts=8); cyl(0.15,0.13,(px,y0+0.75 if px<1 else y0+1.9,2.02),sh2,r2=0.035); sphere(0.045,(px,y0+0.75 if px<1 else y0+1.9,1.97),em,20)
        area((-1.3,y0+1.9,2.78),(-1.3,y0+1.9,0),3.2,95 if not night else 78,'#ffd9a3',size_y=2.2); area((1.8,y0+1.8,2.78),(1.8,y0+1.8,0),1.0,26 if not night else 22,'#ffd9a3')
    # greenery
    plant((0.8,y0-0.30,0),h=1.15,r=0.30,n=700,seed=3,color='#6f8560',c2='#97a883',leaf=0.042,pot='#4a4d50',pot_r=0.17,pot_h=0.36)
    plant((2.62,y0-0.28,0),h=0.55,r=0.22,n=420,seed=5,trunk=False,color='#5a7747',c2='#87a266',pot='#c9b79c',pot_r=0.15,pot_h=0.28)
    plant((-3.38,y0-0.28,0),h=0.62,r=0.24,n=460,seed=8,trunk=False,color='#587345',c2='#7f9a62',pot='#c9b79c',pot_r=0.16,pot_h=0.3)
    if night:   # soft street ambience + small entrance lamp
        area((-1,y0-7,5.5),(0,y0,1.8),6,95,'#b9cdf5'); 
        lamp=mat('lamp','#ffe6bd',0.5,emit='#ffd9a0',emit_s=14); sphere(0.055,(0.98,y0-0.09,2.3),lamp,24); box((0.03,0.09,0.03),(0.98,y0-0.045,2.37),blk); point((0.98,y0-0.16,2.3),9,'#ffcf90',0.05)
    else:
        blk2=mat('lampd','#efe6d6',0.5); sphere(0.055,(0.98,y0-0.09,2.3),blk2,24); box((0.03,0.09,0.03),(0.98,y0-0.045,2.37),blk)
    return dict(night=night,blk=blk,wall=wall,wd=wd,glass=glass)
def cam():
    return camera((-3.05,-8.6,1.62),(-0.50,0,1.80),36.5)
