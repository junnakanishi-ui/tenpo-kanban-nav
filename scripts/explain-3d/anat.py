from signs import *
BG='#ebe5da'
def studio(w=1440,h=1080,s=64,floor=0,back=2.6,bg=BG,exp=0.18,env=0.62):
    quality(w,h,s,exposure=exp); world('#ffffff',env); return backdrop(bg,floor_z=floor,back_y=back,w=44)
def rig(k=1.0,warm=True):
    area((-3.2,-3.4,3.4),(0,0.2,0.4),2.4,190*k,'#fff4e6' if warm else '#fff'); area((3.6,-1.8,2.2),(0,0.3,0.4),1.8,75*k,'#e8f1ff'); area((0.4,2.0,3.2),(0,0.2,0.4),1.6,60*k)
def wallpanel(m,w=3.6,h=2.6,y=0,z=0,t=0.12): return box((w,t,h),(0,y+t/2,z),m,0)
def lettermesh(ch,fnt,h,depth,loc,m,**k):
    o=text(ch,fnt,1.0,depth,(0,0,0),m,**k); d=dims(o); bpy.data.objects.remove(o); return text(ch,fnt,h/d.z if d.z>d.y else h/d.y,depth,loc,m,**k)
def center(o,x=None,z=None):
    lo,hi=bbox(o)
    if x is not None: o.location.x+=x-(lo.x+hi.x)/2
    if z is not None: o.location.z+=z-(lo.z+hi.z)/2
    bpy.context.view_layer.update(); return o
def shell(ch,fnt,size,depth,loc,m,thick=0.006,res=12):
    """hollow letter side wall (channel letter return)"""
    cu=bpy.data.curves.new('sh','FONT'); cu.body=ch; cu.font=font(fnt); cu.size=size; cu.extrude=depth/2; cu.fill_mode='NONE'; cu.resolution_u=res; cu.align_x='CENTER'
    o=link(bpy.data.objects.new('sh',cu)); o.rotation_euler=(math.radians(90),0,0); o.location=(loc[0],loc[1]-depth/2,loc[2]); bpy.context.view_layer.update()
    dg=bpy.context.evaluated_depsgraph_get(); me=bpy.data.meshes.new_from_object(o.evaluated_get(dg)); o2=link(bpy.data.objects.new('shell',me)); o2.matrix_world=o.matrix_world.copy(); bpy.data.objects.remove(o)
    sd=o2.modifiers.new('s','SOLIDIFY'); sd.thickness=thick; sd.offset=0; setmat(o2,m); smooth(o2,30); return o2
def inside_pts(o,step,y,margin=0.0):
    """grid points inside a (front-facing) letter mesh"""
    from mathutils.bvhtree import BVHTree
    bpy.context.view_layer.update(); me=o.data; mw=o.matrix_world
    bvh=BVHTree.FromPolygons([mw@v.co for v in me.vertices],[p.vertices[:] for p in me.polygons]); lo,hi=bbox(o); P=[]
    z=lo.z+step/2
    while z<hi.z:
        x=lo.x+step/2
        while x<hi.x:
            ok=all(bvh.ray_cast(Vector((x+dx,y-2,z+dz)),Vector((0,1,0)))[0] is not None for dx,dz in ((0,0),(margin,0),(-margin,0),(0,margin),(0,-margin)))
            if ok: P.append((x,z))
            x+=step
        z+=step
    return P
