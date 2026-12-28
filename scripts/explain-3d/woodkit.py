# 木の看板・吊り下げ看板に使う部品（木目、一枚板、彫り文字、鎖、鉄の腕、のれん、格子戸）
from shop import *
from shop import _bsdf
import random
ART=lambda n: os.path.join(R,'art',n+'.png')
def rope(p0,p1,r=0.004,m=None,verts=10):
    a,b=Vector(p0),Vector(p1); d=b-a; o=cyl(r,d.length,(a+b)/2,m,verts=verts); o.rotation_euler=d.to_track_quat('Z','Y').to_euler(); return o
def realwood(name,light='#cfa06a',mid='#b98450',dark='#8a5a30',center=(0.06,0.0),tilt=0.05,freq=70,warp=0.05,rough=0.62,bump=0.35,fiber=0.22,broad=0.18,ref=None,axis='x',coat=0,bdist=0.0016,knots=0):
    """年輪を立体で計算する木目。板の表にも木口にも、つながった模様が出る。axis=木の伸びる向き（object座標）"""
    m=mat(name,light,rough,coat=coat,coat_rough=0.15); nt=m.node_tree; b=_bsdf(m); N=nt.nodes.new; L=nt.links.new
    tc=N('ShaderNodeTexCoord'); 
    if ref: tc.object=ref
    src=tc.outputs['Object']; mp0=N('ShaderNodeMapping'); L(src,mp0.inputs[0]); mp0.inputs['Rotation'].default_value={'x':(0,0,0),'z':(0,math.radians(90),0),'y':(0,0,math.radians(90))}[axis]; P=mp0.outputs[0]
    ws=N('ShaderNodeMapping'); ws.inputs['Scale'].default_value=(0.55,2.2,2.2); L(P,ws.inputs[0]); wn=N('ShaderNodeTexNoise'); wn.inputs['Scale'].default_value=1.6; wn.inputs['Detail'].default_value=2.5; L(ws.outputs[0],wn.inputs[0])
    vs=N('ShaderNodeVectorMath'); vs.operation='SUBTRACT'; vs.inputs[1].default_value=(.5,.5,.5); L(wn.outputs['Color'],vs.inputs[0]); vm=N('ShaderNodeVectorMath'); vm.operation='SCALE'; vm.inputs['Scale'].default_value=warp*2; L(vs.outputs[0],vm.inputs[0])
    va=N('ShaderNodeVectorMath'); va.operation='ADD'; L(P,va.inputs[0]); L(vm.outputs[0],va.inputs[1]); sp=N('ShaderNodeSeparateXYZ'); L(va.outputs[0],sp.inputs[0])
    def M(op,a,b_=None):
        n=N('ShaderNodeMath'); n.operation=op
        for i,v in enumerate((a,b_)):
            if v is None: continue
            if isinstance(v,(int,float)): n.inputs[i].default_value=v
            else: L(v,n.inputs[i])
        return n.outputs[0]
    yy=M('ADD',M('SUBTRACT',sp.outputs[1],center[0]),M('MULTIPLY',sp.outputs[0],tilt)); zz=M('SUBTRACT',sp.outputs[2],center[1])
    r=M('SQRT',M('ADD',M('MULTIPLY',yy,yy),M('MULTIPLY',zz,zz)))
    ph=M('FRACT',M('MULTIPLY',r,freq)); ring=M('FLOOR',M('MULTIPLY',r,freq))
    wh=N('ShaderNodeTexWhiteNoise'); wh.noise_dimensions='1D'; L(ring,wh.inputs['W'])
    cr=N('ShaderNodeValToRGB'); e=cr.color_ramp.elements; e[0].position=0.0; e[0].color=srgb(light); e[1].position=1.0; e[1].color=srgb(light)
    for p,c in ((0.45,light),(0.74,mid),(0.93,dark)):
        x=cr.color_ramp.elements.new(p); x.color=srgb(c)
    L(ph,cr.inputs[0])
    # 年輪ごとの濃さのちがい
    mx=N('ShaderNodeMix'); mx.data_type='RGBA'; mx.inputs[7].default_value=srgb(light); L(cr.outputs[0],mx.inputs[6]); L(M('MULTIPLY',wh.outputs[0],0.55),mx.inputs[0])
    # 繊維の細かい筋
    fm=N('ShaderNodeMapping'); fm.inputs['Scale'].default_value=(5,170,170); L(P,fm.inputs[0]); fn=N('ShaderNodeTexNoise'); fn.inputs['Scale'].default_value=1.0; fn.inputs['Detail'].default_value=4; fn.inputs['Roughness'].default_value=0.6; L(fm.outputs[0],fn.inputs[0])
    bm=N('ShaderNodeMapping'); bm.inputs['Scale'].default_value=(1.3,7,7); L(P,bm.inputs[0]); bn=N('ShaderNodeTexNoise'); bn.inputs['Scale'].default_value=1.0; bn.inputs['Detail'].default_value=3; L(bm.outputs[0],bn.inputs[0])
    k=M('ADD',M('ADD',1.0-fiber/2-broad/2+0.02,M('MULTIPLY',fn.outputs[0],fiber)),M('MULTIPLY',bn.outputs[0],broad))
    hs=N('ShaderNodeHueSaturation'); L(mx.outputs[2],hs.inputs['Color']); L(k,hs.inputs['Value']); L(hs.outputs[0],b.inputs['Base Color'])
    if bump:
        h=M('ADD',M('MULTIPLY',ph,0.6),M('MULTIPLY',fn.outputs[0],0.9)); bp=N('ShaderNodeBump'); bp.inputs['Strength'].default_value=bump; bp.inputs['Distance'].default_value=bdist; L(h,bp.inputs['Height']); L(bp.outputs[0],b.inputs['Normal'])
    m['wood_out']=hs.name; return m
def paint_over(m,color,amount):
    """木目の上に、色を薄くかぶせる（日焼け・塗装の色あせなど）"""
    nt=m.node_tree; b=_bsdf(m); hs=nt.nodes[m['wood_out']]; mx=nt.nodes.new('ShaderNodeMix'); mx.data_type='RGBA'; mx.inputs[0].default_value=amount; mx.inputs[7].default_value=srgb(color); nt.links.new(hs.outputs[0],mx.inputs[6]); nt.links.new(mx.outputs[2],b.inputs['Base Color']); return mx
def slab(w,h,d,seed=1,wav=0.05,loc=(0,0,0),m=None,bev=0.006,n=90,ends=0.006):
    """耳付きの一枚板。loc=裏面の中心。上下の縁が波打つ"""
    rnd=random.Random(seed); P=[(rnd.uniform(0.6,1.4)*f,rnd.uniform(0,6.28),a) for f,a in ((1.1,1.0),(2.3,0.55),(4.7,0.28),(9.1,0.12))]; Q=[(rnd.uniform(0.6,1.4)*f,rnd.uniform(0,6.28),a) for f,a in ((1.0,1.0),(2.6,0.5),(5.1,0.26),(8.3,0.12))]
    f=lambda S,t: sum(a*math.sin(k*t*3.1+p) for k,p,a in S)/1.9
    top=[(-w/2+w*i/n,h/2+wav*h*f(P,2*i/n)) for i in range(n+1)]; bot=[(-w/2+w*i/n,-h/2+wav*h*f(Q,2*i/n)) for i in range(n+1)]
    pts=bot+top[::-1]; k=len(pts); chamf=0.35*d
    v=[(x,-d,z) for x,z in pts]+[(x*1.002,-d*0.45,z*(1.0+0.035)) for x,z in pts]+[(x,0,z*1.01) for x,z in pts]
    fc=[tuple(range(k)),tuple(reversed(range(2*k,3*k)))]
    for i in range(k):
        j=(i+1)%k; fc+=[(j,i,i+k,j+k),(j+k,i+k,i+2*k,j+2*k)]
    me=bpy.data.meshes.new('slab'); me.from_pydata(v,[],fc); me.update(); o=link(bpy.data.objects.new('slab',me)); o.location=loc
    import bmesh
    bm=bmesh.new(); bm.from_mesh(me); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bm.to_mesh(me); bm.free()
    if m: setmat(o,m)
    if bev: bevel(o,bev,3,38)
    return o
def carve(o,cutters,depth_mat):
    """文字の形に彫る。彫った中の色は depth_mat"""
    o.data.materials.append(depth_mat)
    for c in cutters:
        setmat(c,depth_mat); md=o.modifiers.new('carve','BOOLEAN'); md.object=c; md.operation='DIFFERENCE'; md.solver='EXACT'
        try: md.material_mode='TRANSFER'
        except Exception as e: print('mm',e)
        try: md.use_self=True
        except Exception: pass
        c.hide_render=True; c.hide_viewport=True
    return o
def textc(s,fnt,width,depth,cx,cz,yback,m,side=None,spacing=1.0,bev=0,height=None,fat=0):
    """文字を中心(cx,cz)に、裏面 y=yback で置く。widthの代わりにheightでもよい"""
    if height:
        o=text(s,fnt,1.0,depth,(0,0,0),m,spacing=spacing); d=dims(o); bpy.data.objects.remove(o); size=height/d.y; o=text(s,fnt,size,depth,(cx,yback,0),m,side=side,bev=bev,spacing=spacing,offset=fat*size)
    else:
        o=text(s,fnt,1.0,depth,(0,0,0),m,spacing=spacing); d=dims(o).x; bpy.data.objects.remove(o); size=width/d; o=text(s,fnt,size,depth,(cx,yback,0),m,side=side,bev=bev,spacing=spacing,offset=fat*size)
    lo,hi=bbox(o); o.location.x+=cx-(lo.x+hi.x)/2; o.location.z+=cz-(lo.z+hi.z)/2; return o
def torus(R0,r,loc,m,rot=(0,0,0),scale=(1,1,1)):
    bpy.ops.mesh.primitive_torus_add(major_radius=R0,minor_radius=r,major_segments=28,minor_segments=10,location=loc); o=bpy.context.object; o.rotation_euler=[math.radians(a) for a in rot]; o.scale=scale; setmat(o,m)
    for p in o.data.polygons: p.use_smooth=True
    return o
def chain(p0,p1,m,link_l=0.030,r=0.0028):
    a,b=Vector(p0),Vector(p1); d=b-a; n=max(2,round(d.length/(link_l*0.74))); q=d.to_track_quat('X','Z'); obs=[]
    for i in range(n):
        c=a+d*((i+.5)/n); o=torus(link_l*0.36,r,c,m); o.scale=(1.42,0.95,1); 
        from mathutils import Quaternion
        o.rotation_mode='QUATERNION'; o.rotation_quaternion=q@Quaternion((1,0,0),math.radians(90 if i%2 else 0)+math.radians(12)); obs.append(o)
    return obs
def tube(pts,r,m,res=12,cyclic=False,flat=None):
    """なめらかな曲線の棒（鉄の飾りなど）。pts=[(x,y,z),...]"""
    cu=bpy.data.curves.new('tb','CURVE'); cu.dimensions='3D'; cu.bevel_depth=r; cu.bevel_resolution=6; cu.resolution_u=res; cu.use_fill_caps=True
    s=cu.splines.new('NURBS'); s.points.add(len(pts)-1); s.order_u=4; s.use_endpoint_u=True; s.use_cyclic_u=cyclic
    for p,q in zip(s.points,pts): p.co=(*q,1)
    o=link(bpy.data.objects.new('tb',cu)); cu.materials.append(m); return o
def spiral(c,r0,r1,a0,turns,plane='yz',n=36):
    P=[]
    for i in range(n+1):
        t=i/n; a=math.radians(a0)+turns*2*math.pi*t; r=r0+(r1-r0)*t; u,v=r*math.cos(a),r*math.sin(a)
        P.append((c[0],c[1]+u,c[2]+v) if plane=='yz' else (c[0]+u,c[1],c[2]+v))
    return P
def noren(x0,x1,ztop,h,y,arts,m_pole,color='#23345c',gap=0.012,seed=3,over=0.12):
    """のれん。artsは1枚ずつの絵（Noneは無地）"""
    n=len(arts); w=(x1-x0)/n; cyl(0.013,x1-x0+over*2,((x0+x1)/2,y,ztop+0.012),m_pole,axis='x',verts=24)
    for i,a in enumerate(arts):
        mm=mat(f'nr{i}{seed}',color,0.9,img=ART(a) if a else None,sheen=0.25,noise=None)
        cloth(w-gap,h,(x0+w*(i+.5),y-0.012,ztop-h/2),mm,0.014,0.75,pin='top',seed=seed+i*5,nx=30,nz=40)
        for j in range(4): cyl(0.0165,0.028,(x0+w*i+w*(j+.5)/4,y-0.001,ztop+0.010),mm,axis='x',verts=20)
def lattice(x0,x1,z0,z1,y,m,pitch=0.055,t=0.022,d=0.03,fr=0.055,rails=()):
    """縦格子の戸・窓"""
    box((x1-x0-2*fr+0.004,d*0.96,fr),((x0+x1)/2,y,z0+fr/2),m,0); box((x1-x0-2*fr+0.004,d*0.96,fr),((x0+x1)/2,y,z1-fr/2),m,0)
    box((fr,d,z1-z0),(x0+fr/2,y,(z0+z1)/2),m,0.002); box((fr,d,z1-z0),(x1-fr/2,y,(z0+z1)/2),m,0.002)
    n=round((x1-x0-2*fr)/pitch)
    for i in range(1,n): box((t,d*0.8,z1-z0-2*fr),(x0+fr+(x1-x0-2*fr)*i/n,y,(z0+z1)/2),m,0.0015)
    for z in rails: box((x1-x0-2*fr,d*0.7,fr*0.6),((x0+x1)/2,y+0.006,z),m,0.0015)
def grp(obs,loc=(0,0,0),rot=(0,0,0)):
    g=bpy.data.objects.new('g',None); link(g)
    for o in obs: o.parent=g
    g.location=loc; g.rotation_euler=[math.radians(a) for a in rot]; return g
