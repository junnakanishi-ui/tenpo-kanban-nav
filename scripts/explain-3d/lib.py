import bpy, math, os, sys, time
from mathutils import Vector, Matrix
R=os.path.dirname(os.path.abspath(__file__))
F=lambda n: os.path.join(R,"fonts",n)
FONTS={}
def srgb(h):
    h=h.lstrip('#'); h=''.join(x*2 for x in h) if len(h)==3 else h; c=[int(h[i:i+2],16)/255 for i in (0,2,4)]
    return tuple(((x/12.92) if x<=0.04045 else ((x+0.055)/1.055)**2.4) for x in c)+(1.0,)
def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.context.scene.unit_settings.system='METRIC'
def setup(w=1600,h=1000,samples=96,exposure=0.0,look='AgX - Medium High Contrast',view='AgX',threads=0,bounces=6):
    s=bpy.context.scene
    s.render.engine='CYCLES'; c=s.cycles
    c.device='CPU'; c.samples=samples; c.use_adaptive_sampling=True; c.adaptive_threshold=0.03
    c.use_denoising=True; c.denoiser='OPENIMAGEDENOISE'; c.denoising_input_passes='RGB_ALBEDO_NORMAL'
    c.max_bounces=bounces; c.diffuse_bounces=3; c.glossy_bounces=4; c.transmission_bounces=6; c.transparent_max_bounces=12
    c.caustics_reflective=False; c.caustics_refractive=False; c.sample_clamp_indirect=6
    s.render.resolution_x=w; s.render.resolution_y=h; s.render.resolution_percentage=100
    s.view_settings.view_transform=view
    try: s.view_settings.look=look
    except Exception as e: print('look',e)
    s.view_settings.exposure=exposure
    if threads: s.render.threads_mode='FIXED'; s.render.threads=threads
    s.render.use_persistent_data=False
def world(color='#ffffff',strength=1.0,hdr=None,rot=0,cam_color=None):
    w=bpy.data.worlds.new('w'); bpy.context.scene.world=w; w.use_nodes=True
    nt=w.node_tree; nt.nodes.clear()
    out=nt.nodes.new('ShaderNodeOutputWorld'); bg=nt.nodes.new('ShaderNodeBackground')
    bg.inputs[1].default_value=strength
    if hdr:
        tc=nt.nodes.new('ShaderNodeTexCoord'); mp=nt.nodes.new('ShaderNodeMapping'); env=nt.nodes.new('ShaderNodeTexEnvironment')
        env.image=bpy.data.images.load(os.path.join(R,'hdri',hdr)); mp.inputs['Rotation'].default_value=(0,0,math.radians(rot))
        nt.links.new(tc.outputs['Generated'],mp.inputs[0]); nt.links.new(mp.outputs[0],env.inputs[0]); nt.links.new(env.outputs[0],bg.inputs[0])
    else: bg.inputs[0].default_value=srgb(color)
    if cam_color:
        bg2=nt.nodes.new('ShaderNodeBackground'); bg2.inputs[0].default_value=srgb(cam_color); bg2.inputs[1].default_value=1
        lp=nt.nodes.new('ShaderNodeLightPath'); mx=nt.nodes.new('ShaderNodeMixShader')
        nt.links.new(lp.outputs['Is Camera Ray'],mx.inputs[0]); nt.links.new(bg.outputs[0],mx.inputs[1]); nt.links.new(bg2.outputs[0],mx.inputs[2]); nt.links.new(mx.outputs[0],out.inputs[0])
    else: nt.links.new(bg.outputs[0],out.inputs[0])
_M={}
def mat(name,color='#cccccc',rough=0.5,metal=0.0,emit=None,emit_s=0,trans=0,ior=1.45,coat=0,coat_rough=0.1,alpha=1,spec=0.5,img=None,aniso=0,bump=None,noise=None,emit_img=False,sheen=0,sss=0):
    m=bpy.data.materials.new(name); m.use_nodes=True
    nt=m.node_tree; b=nt.nodes.get('Principled BSDF')
    if b is None:
        nt.nodes.clear(); b=nt.nodes.new('ShaderNodeBsdfPrincipled'); o=nt.nodes.new('ShaderNodeOutputMaterial'); nt.links.new(b.outputs[0],o.inputs[0])
    I=b.inputs
    I['Base Color'].default_value=srgb(color); I['Roughness'].default_value=rough; I['Metallic'].default_value=metal
    I['IOR'].default_value=ior; I['Alpha'].default_value=alpha
    I['Transmission Weight'].default_value=trans; I['Coat Weight'].default_value=coat; I['Coat Roughness'].default_value=coat_rough
    I['Specular IOR Level'].default_value=spec
    if sheen: I['Sheen Weight'].default_value=sheen
    if sss: I['Subsurface Weight'].default_value=sss; I['Subsurface Radius'].default_value=(0.01,0.01,0.01)
    if aniso: I['Anisotropic'].default_value=aniso
    if emit: I['Emission Color'].default_value=srgb(emit); I['Emission Strength'].default_value=emit_s
    if img:
        t=nt.nodes.new('ShaderNodeTexImage'); t.image=bpy.data.images.load(img,check_existing=True); t.interpolation='Cubic'
        uv=nt.nodes.new('ShaderNodeTexCoord'); nt.links.new(uv.outputs['UV'],t.inputs[0])
        nt.links.new(t.outputs[0],I['Base Color'])
        if emit_img: nt.links.new(t.outputs[0],I['Emission Color']); I['Emission Strength'].default_value=emit_s
        m['img']=1
    if noise:  # (scale, strength_color, bump_strength, detail)
        sc,cs,bs=noise[:3]
        tc=nt.nodes.new('ShaderNodeTexCoord'); n=nt.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=sc; n.inputs['Detail'].default_value=8
        nt.links.new(tc.outputs['Object'],n.inputs['Vector'])
        if cs:
            mx=nt.nodes.new('ShaderNodeMix'); mx.data_type='RGBA'; c=srgb(color); 
            mx.inputs[6].default_value=tuple(max(0,x*(1-cs)) for x in c[:3])+(1,); mx.inputs[7].default_value=tuple(min(1,x*(1+cs)) for x in c[:3])+(1,)
            nt.links.new(n.outputs[0],mx.inputs[0]); nt.links.new(mx.outputs[2],I['Base Color'])
        if bs:
            bp=nt.nodes.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=bs; bp.inputs['Distance'].default_value=noise[3] if len(noise)>3 else 0.002
            nt.links.new(n.outputs[0],bp.inputs['Height']); nt.links.new(bp.outputs[0],I['Normal'])
    return m
def link(o): bpy.context.scene.collection.objects.link(o); return o
def setmat(o,m):
    o.data.materials.clear()
    for x in (m if isinstance(m,(list,tuple)) else [m]): o.data.materials.append(x)
    return o
def bevel(o,w,seg=3,angle=40):
    md=o.modifiers.new('b','BEVEL'); md.width=w; md.segments=seg; md.limit_method='ANGLE'; md.angle_limit=math.radians(angle)
    try: md.harden_normals=False
    except: pass
    return o
def smooth(o,angle=35):
    for p in o.data.polygons: p.use_smooth=True
    try:
        bpy.context.view_layer.objects.active=o; o.select_set(True); bpy.ops.object.shade_auto_smooth(angle=math.radians(angle)); o.select_set(False)
    except Exception as e: pass
    return o
def box(size,loc=(0,0,0),m=None,bev=0,rot=(0,0,0),name='box',seg=2):
    """size (x,y,z), loc = center. UV: front face(-y) maps 0..1"""
    x,y,z=[v/2 for v in size]
    v=[(-x,-y,-z),(x,-y,-z),(x,y,-z),(-x,y,-z),(-x,-y,z),(x,-y,z),(x,y,z),(-x,y,z)]
    f=[(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7),(4,5,6,7),(3,2,1,0)]
    me=bpy.data.meshes.new(name); me.from_pydata(v,[],f); uv=me.uv_layers.new(name='UVMap')
    for p in me.polygons:
        for i,li in enumerate(p.loop_indices): uv.data[li].uv=[(0,0),(1,0),(1,1),(0,1)][i]
    me.update(); o=link(bpy.data.objects.new(name,me)); o.location=loc; o.rotation_euler=[math.radians(a) for a in rot]
    if m: setmat(o,m)
    if bev: bevel(o,bev,seg)
    return o
def facemat(o,idx,m):
    """assign material m to polygon idx (0 front,1 right,2 back,3 left,4 top,5 bottom)"""
    o.data.materials.append(m); k=len(o.data.materials)-1
    for i in (idx if isinstance(idx,(list,tuple)) else [idx]): o.data.polygons[i].material_index=k
    return o
def cyl(r,h,loc=(0,0,0),m=None,axis='z',bev=0,verts=64,name='cyl',r2=None):
    import bmesh
    bm=bmesh.new(); bmesh.ops.create_cone(bm,cap_ends=True,segments=verts,radius1=r,radius2=(r if r2 is None else r2),depth=h)
    me=bpy.data.meshes.new(name); bm.to_mesh(me); bm.free(); o=link(bpy.data.objects.new(name,me)); o.location=loc
    if axis=='y': o.rotation_euler=(math.radians(90),0,0)
    if axis=='x': o.rotation_euler=(0,math.radians(90),0)
    if m: setmat(o,m)
    if bev: bevel(o,bev,3)
    smooth(o); return o
def sphere(r,loc,m=None,seg=48):
    import bmesh
    bm=bmesh.new(); bmesh.ops.create_uvsphere(bm,u_segments=seg,v_segments=seg//2,radius=r); me=bpy.data.meshes.new('s'); bm.to_mesh(me); bm.free()
    o=link(bpy.data.objects.new('s',me)); o.location=loc
    if m: setmat(o,m)
    smooth(o); return o
def font(n):
    if n not in FONTS: FONTS[n]=bpy.data.fonts.load(F(n))
    return FONTS[n]
def text(s,fnt,size,depth=0.02,loc=(0,0,0),m=None,align='CENTER',valign='BOTTOM_BASELINE',bev=0,rot=(90,0,0),spacing=1.0,offset=0,name='txt',mesh=True,res=8,side=None):
    """vertical text in XZ plane facing -Y. loc.y = BACK plane of the letters (closest to wall); letters extend to -y by depth"""
    cu=bpy.data.curves.new(name,'FONT'); cu.body=s; cu.font=font(fnt); cu.size=size; cu.align_x=align; cu.align_y=valign
    cu.extrude=depth/2; cu.bevel_depth=bev; cu.bevel_resolution=2; cu.space_character=spacing; cu.offset=offset; cu.resolution_u=res
    o=link(bpy.data.objects.new(name,cu)); o.rotation_euler=[math.radians(a) for a in rot]; o.location=(loc[0],loc[1]-depth/2-0,loc[2])
    if mesh:
        bpy.context.view_layer.update(); dg=bpy.context.evaluated_depsgraph_get(); me=bpy.data.meshes.new_from_object(o.evaluated_get(dg)); o2=link(bpy.data.objects.new(name,me)); o2.matrix_world=o.matrix_world.copy(); bpy.data.objects.remove(o); o=o2
        if side is not None:
            o.data.materials.clear(); o.data.materials.append(m); o.data.materials.append(side)
            for p in o.data.polygons: p.material_index=0 if p.normal.z>0.9 else 1
        elif m: setmat(o,m)
    elif m: o.data.materials.append(m)
    return o
def dims(o):
    bpy.context.view_layer.update(); return o.dimensions.copy()
def bbox(o):
    bpy.context.view_layer.update(); P=[o.matrix_world@Vector(c) for c in o.bound_box]
    return Vector((min(p.x for p in P),min(p.y for p in P),min(p.z for p in P))),Vector((max(p.x for p in P),max(p.y for p in P),max(p.z for p in P)))
def fit_text(s,fnt,width,depth,loc,m,**k):
    o=text(s,fnt,1.0,depth,(0,0,0),m,**k); d=dims(o).x; bpy.data.objects.remove(o)
    return text(s,fnt,width/d,depth,loc,m,**k)
def rbox(w,h,d,r,loc=(0,0,0),m=None,bev=0,name='rbox',side=None,seg=12):
    """rounded-rect plate facing -Y; loc = center of BACK plane; UV front 0..1"""
    pts=[]
    for cx,cz,a0 in ((w/2-r,h/2-r,0),(-w/2+r,h/2-r,90),(-w/2+r,-h/2+r,180),(w/2-r,-h/2+r,270)):
        for i in range(seg+1):
            a=math.radians(a0+90*i/seg); pts.append((cx+r*math.cos(a),cz+r*math.sin(a)))
    n=len(pts); v=[(x,-d,z) for x,z in pts]+[(x,0,z) for x,z in pts]
    f=[tuple(reversed(range(n))),tuple(range(n,2*n))]+[(i,(i+1)%n,(i+1)%n+n,i+n) for i in range(n)]
    me=bpy.data.meshes.new(name); me.from_pydata(v,[],f); uv=me.uv_layers.new(name='UVMap')
    for p in me.polygons:
        for li in p.loop_indices:
            c=me.vertices[me.loops[li].vertex_index].co; uv.data[li].uv=(c.x/w+0.5,c.z/h+0.5)
    me.update(); me.validate(); o=link(bpy.data.objects.new(name,me)); o.location=loc
    import bmesh
    bm=bmesh.new(); bm.from_mesh(me); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bm.to_mesh(me); bm.free()
    if m: setmat(o,m)
    if side is not None:
        o.data.materials.append(side)
        for p in o.data.polygons: p.material_index=0 if p.normal.y<-0.9 else 1
    if bev: bevel(o,bev,3,30)
    return o
def cut(o,cutter,op='DIFFERENCE',hide=True,solver='EXACT'):
    md=o.modifiers.new('cut','BOOLEAN'); md.object=cutter; md.operation=op; md.solver=solver
    if hide: cutter.hide_render=True; cutter.hide_viewport=True
    return o
def camera(loc,target,lens=50,dof=None,fstop=8,shift=(0,0),ortho=None):
    c=bpy.data.cameras.new('c'); o=link(bpy.data.objects.new('c',c)); o.location=loc
    d=Vector(target)-Vector(loc); o.rotation_euler=d.to_track_quat('-Z','Y').to_euler(); c.lens=lens; c.sensor_width=36
    c.shift_x,c.shift_y=shift; c.clip_start=0.001; c.clip_end=500
    if ortho: c.type='ORTHO'; c.ortho_scale=ortho
    if dof is not None: c.dof.use_dof=True; c.dof.focus_distance=(Vector(dof)-Vector(loc)).length if not isinstance(dof,(int,float)) else dof; c.dof.aperture_fstop=fstop
    bpy.context.scene.camera=o; return o
def area(loc,target,size,power,color='#ffffff',size_y=None,vis_cam=False,spread=None):
    l=bpy.data.lights.new('a','AREA'); l.energy=power; l.color=srgb(color)[:3]; l.size=size
    if size_y: l.shape='RECTANGLE'; l.size_y=size_y
    if spread: l.spread=math.radians(spread)
    o=link(bpy.data.objects.new('a',l)); o.location=loc; d=Vector(target)-Vector(loc); o.rotation_euler=d.to_track_quat('-Z','Y').to_euler(); o.visible_camera=vis_cam
    return o
def sun(rot,strength,angle=1.0,color='#fff4e0'):
    l=bpy.data.lights.new('s','SUN'); l.energy=strength; l.angle=math.radians(angle); l.color=srgb(color)[:3]
    o=link(bpy.data.objects.new('s',l)); o.rotation_euler=[math.radians(a) for a in rot]; return o
def spot(loc,target,power,angle=60,blend=0.5,color='#ffd9a0',r=0.03):
    l=bpy.data.lights.new('sp','SPOT'); l.energy=power; l.spot_size=math.radians(angle); l.spot_blend=blend; l.color=srgb(color)[:3]; l.shadow_soft_size=r
    o=link(bpy.data.objects.new('sp',l)); o.location=loc; d=Vector(target)-Vector(loc); o.rotation_euler=d.to_track_quat('-Z','Y').to_euler(); return o
def point(loc,power,color='#ffd9a0',r=0.05):
    l=bpy.data.lights.new('pt','POINT'); l.energy=power; l.color=srgb(color)[:3]; l.shadow_soft_size=r
    o=link(bpy.data.objects.new('pt',l)); o.location=loc; return o
def backdrop(color='#efe9df',floor_z=0,back_y=1.2,w=8,rough=0.7,r=0.5):
    """studio sweep"""
    pts=[(-4,floor_z)]; n=16
    for i in range(n+1):
        a=math.radians(-90+90*i/n); pts.append((back_y-r+r*math.cos(a),floor_z+r+r*math.sin(a)))
    pts.append((back_y,floor_z+5)); v=[];f=[]
    for y,z in pts: v+=[(-w/2,y,z),(w/2,y,z)]
    for i in range(len(pts)-1): f.append((2*i,2*i+1,2*i+3,2*i+2))
    me=bpy.data.meshes.new('bd'); me.from_pydata(v,[],f); o=link(bpy.data.objects.new('bd',me)); setmat(o,mat('bd',color,rough,spec=0.2)); 
    for p in me.polygons: p.use_smooth=True
    return o
def render(name,q=90):
    s=bpy.context.scene; p=os.path.join(R,'out',name+'.png'); s.render.filepath=p; s.render.image_settings.file_format='PNG'
    part=os.environ.get('PART')   # 一部だけ描き直して元の絵に貼る。左上からの割合で PART="x0,y0,x1,y1"
    if part:
        from PIL import Image
        x0,y0,x1,y1=[float(v) for v in part.split(',')]; r=s.render; r.use_border=True; r.use_crop_to_border=False; r.border_min_x=x0; r.border_max_x=x1; r.border_min_y=1-y1; r.border_max_y=1-y0
        q=p.replace('.png','-part.png'); r.filepath=q; bpy.ops.render.render(write_still=True); a=Image.open(p).convert('RGB'); b=Image.open(q).convert('RGB'); w,h=a.size
        bx=(int(x0*w)+2,int(y0*h)+2,int(x1*w)-2,int(y1*h)-2); a.paste(b.crop(bx),bx[:2]); a.save(p); os.remove(q); print(f'RENDERED {name} part',flush=True); return p
    t=time.time(); bpy.ops.render.render(write_still=True); print(f'RENDERED {name} {time.time()-t:.1f}s',flush=True); return p
DRAFT=os.environ.get('DRAFT')
def quality(w,h,samples,**k):
    if DRAFT: setup(w//2,h//2,max(16,samples//4),**k)
    else: setup(w,h,samples,**k)
