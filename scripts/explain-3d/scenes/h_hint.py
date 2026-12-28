# 見積もりシミュレーターの説明用の画像。usage: h_hint.py <none|hole|round|wrap|size|arm|adview> [draft]
import sys,os; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
from anat import *
k=sys.argv[1]; dr=len(sys.argv)>2; reset()
Q=lambda w,h,s,e: quality(w//2 if dr else w,h//2 if dr else h,16 if dr else s,exposure=e)
if k in ('none','hole','round','wrap'):
    Q(900,900,64,0.12); world('#ffffff',0.6)
    wallpanel(mat('w','#dcd3c4',0.9,noise=(10,0.03,0.25,0.004)),9,6)
    alu=mat('alu','#cfd3d8',0.3,1.0); core=mat('core','#1d1f22',0.6); face=mat('face','#1f4a3d',0.36); line=mat('ln','#f6efdc',0.4)
    W,H=1.6,1.1; r=0.15 if k=='round' else 0.0; cx,cz=-W/2,-H/2; T=[('back',0.008,alu),('core',0.040,core),('front',0.008,alu),('film',0.003,face)]
    y=-0.02; parts=[]
    for n,t,m in T:
        o=rbox(W,H,t,r,(cx,y,cz),m) if r else box((W,t,H),(cx,y-t/2,cz),m,0.0012)
        parts.append(o); y-=t
    if k=='wrap': parts.append(box((W+0.006,0.062,H+0.006),(cx,-0.051,cz),face,0.004))
    f=y-0.0012 if k!='wrap' else -0.0835
    # ふちの飾り線（どこが面でどこがふちか、わかりやすくする）
    g=0.17; th=0.012
    if k!='round':
        for s,l in (((W-g,0.002,th),(cx-g/2,f,-g)),((th,0.002,H-g),(-g,f,cz-g/2))): box(s,l,line,0)
    else:
        box((W-g-0.10,0.002,th),(cx-g/2-0.05,f,-g),line,0); box((th,0.002,H-g-0.10),(-g,f,cz-g/2-0.05),line,0)
        import bmesh
        pts=[(-g-0.10+0.10*math.sin(a),-g-0.10+0.10*math.cos(a)) for a in [i*math.pi/2/16 for i in range(17)]]
        for (x0,z0),(x1,z1) in zip(pts,pts[1:]): rope((x0,f,z0),(x1,f,z1),th/2,line)
    if k=='hole':
        for hx in (-0.085,-0.62):
            c=cyl(0.030,0.3,(hx,-0.05,-0.085),None,'y')
            for o in parts: cut(o,c)
        st=mat('st','#d9dce0',0.25,1.0); w=cyl(0.056,0.008,(-0.62,y-0.004,-0.085),st,'y',0.002); hd=sphere(0.044,(-0.62,y-0.008,-0.085),st); hd.scale=(1,0.5,1)
    sun((52,0,-38),3.2,2.0,'#fff0da'); area((1.6,-1.6,1.0),(0,0,-0.2),1.2,20,'#eaf2ff')
    camera((0.62,-1.55,0.50),(-0.225,-0.02,-0.215),54)
elif k in ('flat','float'):
    Q(1080,810,72,0.10); world('#ffffff',0.6)
    wallpanel(mat('w','#d8d1c5',0.9,noise=(10,0.03,0.25,0.004)),9,6)
    st=mat('st','#c4c8cd',0.28,1.0,aniso=0.6); sd=mat('sd','#9ea3aa',0.32,1.0); pin=mat('pin','#aeb3b9',0.25,1.0)
    gap=0.13 if k=='float' else 0.0; D=0.06
    b=fit_text('SIGN','Josefin-700.ttf',2.0,D,(0,-gap,0),st,side=sd); center(b,0,0)
    if gap:
        P=inside_pts(b,0.05,-gap-D,0.028); lo,hi=bbox(b); used=[]
        for q in sorted(P,key=lambda v:(-abs(v[1] if len(v)==2 else v[2]),v[0])):
            x,z=(q[0],q[1] if len(q)==2 else q[2])
            if all((x-a)**2+(z-c)**2>0.30**2 for a,c in used): used.append((x,z)); cyl(0.017,gap,(x,-gap/2,z),pin,'y')
    sun((54,0,-36),3.6,1.2,'#fff0da'); area((2.6,-2.8,1.6),(0,0,0),1.8,52,'#eaf2ff'); area((-2.6,-2.2,0.4),(0,0,0),1.4,22)
    camera((1.70,-2.95,0.46),(0.03,-0.06,-0.03),50)
elif k=='size':
    Q(1280,800,72,0.10); world('#ffffff',0.6)
    wallpanel(mat('w','#e7ddcb',0.9,noise=(10,0.03,0.25,0.004)),12,7)
    W,H=2.1,1.4; b=box((W,0.03,H),(0,-0.035,-0.12),mat('pe','#f4f4f2',0.5),0.002); facemat(b,0,mat('prn','#fff',0.42,img=ART('plate')))
    org=mat('org','#ef8a00',0.5); nv=mat('nv','#0f2742',0.5); y=-0.03; e=0.17
    def arrow(p,q):
        rope(p,q,0.013,org); d=(Vector(q)-Vector(p)).normalized()
        for a,s in ((Vector(p),-1),(Vector(q),1)):
            bpy.ops.mesh.primitive_cone_add(vertices=32,radius1=0.045,depth=0.11,location=a-d*s*0.045); o=bpy.context.object; o.rotation_euler=(d*s).to_track_quat('Z','Y').to_euler(); setmat(o,org)
    zt=-0.12+H/2+e; xl=-W/2-e
    arrow((-W/2,y,zt),(W/2,y,zt)); arrow((xl,y,-0.12-H/2),(xl,y,-0.12+H/2))
    for x in (-W/2,W/2): box((0.012,0.012,0.17),(x,y,zt),org,0)
    for z in (-0.12-H/2,-0.12+H/2): box((0.17,0.012,0.012),(xl,y,z),org,0)
    t=fit_text('横幅 W','NotoSansJP-900.ttf',0.62,0.012,(0,-0.01,zt+0.11),nv); center(t,0,None)
    t=fit_text('高さ H','NotoSansJP-900.ttf',0.58,0.012,(xl-0.42,-0.01,-0.2),nv); center(t,xl-0.44,-0.12)
    sun((50,0,-30),3.0,2.0,'#fff0da'); area((2.8,-2.8,1.6),(0,0,0),2.0,46,'#eaf2ff')
    camera((-0.20,-5.6,0.10),(-0.33,0,0.04),45)
else:
    Q(1200,800,72,0.55); world('#4a628e',0.8)
    wallpanel(mat('w','#8d8579',0.9,noise=(8,0.03,0.3,0.004)),12,7)
    W,H=2.3,0.8; b=box((W,0.03,H),(0,-0.035,-0.16),mat('pe','#1f4238',0.5),0.002); facemat(b,0,mat('prn','#fff',0.5,img=ART('fascia')))
    blk=mat('blk','#2c2e32',0.42,0.35); sil=mat('sil','#c9ccd1',0.35,0.9); em=mat('em','#fff2d8',0.5,emit='#ffe2b4',emit_s=26)
    zt=-0.16+H/2
    if k=='arm':
        for x in (-0.62,0.62):
            box((0.10,0.02,0.10),(x,-0.01,zt+0.16),blk,0.006); rope((x,-0.02,zt+0.16),(x,-0.52,zt+0.30),0.013,blk); rope((x,-0.52,zt+0.30),(x,-0.56,zt+0.24),0.013,blk)
            box((0.26,0.12,0.055),(x,-0.57,zt+0.21),blk,0.014,rot=(-32,0,0)); box((0.22,0.09,0.006),(x,-0.553,zt+0.180),em,rot=(-32,0,0)); spot((x,-0.54,zt+0.16),(x,-0.03,-0.20),46,126,0.95,'#ffdca6',0.06)
    else:
        L=W*0.92
        for x in (-L*0.36,L*0.36): box((0.035,0.20,0.022),(x,-0.10,zt+0.075),sil,0.003); box((0.07,0.02,0.09),(x,-0.01,zt+0.075),sil,0.003)
        box((L,0.055,0.040),(0,-0.215,zt+0.075),sil,0.008); box((L*0.97,0.030,0.006),(0,-0.208,zt+0.053),em,rot=(-22,0,0))
        a=area((0,-0.20,zt+0.045),(0,-0.03,-0.24),L*0.95,24,'#ffe4b8',size_y=0.03)
    area((-3,-4,1),(0,0,0),2.5,34,'#b4c8f0'); area((2.6,-2.6,2.4),(0,-0.4,0.2),1.4,16,'#cfdcff')
    camera((1.75,-2.95,0.22),(0.10,-0.12,-0.02),40)
render('h-'+k+('-d' if dr else ''))
