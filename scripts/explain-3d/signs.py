from shop import *
ART=lambda n: os.path.join(R,'art',n+'.png')
YF=-0.03   # fascia front surface y
FC=3.115   # fascia centre z
CX=-0.55   # sign centre x
def rope(p0,p1,r=0.004,m=None):
    a,b=Vector(p0),Vector(p1); d=b-a; o=cyl(r,d.length,(a+b)/2,m,verts=10); o.rotation_euler=d.to_track_quat('Z','Y').to_euler(); return o
def spots(xs,blk,z=3.70,power=26,night=True,col='#ffe0ae',tgt=FC-0.05):
    """外照式：アームスポット"""
    em=mat('spem','#fff2d8',0.5,emit='#ffe2b4',emit_s=30 if night else 0.0)
    for x in xs:
        rope((x,-0.02,z),(x,-0.46,z+0.10),0.011,blk); box((0.16,0.09,0.055),(x,-0.50,z+0.085),blk,0.012,rot=(-28,0,0)); b=box((0.13,0.07,0.004),(x,-0.487,z+0.058),em,rot=(-28,0,0))
        if night: spot((x,-0.48,z+0.045),(x,YF,tgt),power,118,0.9,col,0.05)
def letters(s,fnt,width,depth,cx,cz,face,side,y=YF,bev=0.0,spacing=1.06):
    o=fit_text(s,fnt,width,depth,(cx,y,0),face,side=side,bev=bev,spacing=spacing); lo,hi=bbox(o); o.location.z+=cz-(lo.z+hi.z)/2; o.location.x+=cx-(lo.x+hi.x)/2; return o
def standoff(x,z,y,gap,m,r=0.013):
    cyl(r,gap,(x,y-gap/2,z),m,axis='y',bev=0.001); cyl(r*1.05,0.012,(x,y-gap-0.012-0.006,z),m,axis='y',bev=0.002)
def add(sign,ctx):
    if sign=='set':
        for k in ('channel','projecting','window','stand'): add(k,ctx)
        return
    n=ctx['night']; blk=ctx['blk']; chrome=mat('chrome','#dfe2e6',0.18,1.0); alu=mat('alusign','#c8cbcf',0.3,1.0)
    if sign=='none': return
    if sign=='plate':
        w,h=4.3,0.81; b=box((w,0.006,h),(CX,YF-0.006,FC),mat('pe','#cfd2d6',0.35,0.9)); facemat(b,0,mat('pf','#fff',0.42,img=ART('fascia')))
        for x in (-w/2+0.05,-w/4,0,w/4,w/2-0.05):
            for z in (-h/2+0.04,h/2-0.04): cyl(0.009,0.006,(CX+x,YF-0.012,FC+z),chrome,axis='y',bev=0.001,verts=24)
        if n: spots((CX-1.5,CX-0.5,CX+0.5,CX+1.5),blk)
    if sign=='acrylic':
        w,h=3.3,0.80; gap=0.035; gl=thinglass('acr','#eef8f3',1.6,clear=True); 
        b=quad(w,h,(CX,YF-gap-0.010,FC),gl); ed=mat('acre','#e4fff4',0.25,trans=0.0,emit='#dffcf0',emit_s=0.25 if not n else 0.5)
        for sx in (-1,1): box((0.004,0.010,h),(CX+sx*w/2,YF-gap-0.005,FC),ed)
        for sz in (-1,1): box((w,0.010,0.004),(CX,YF-gap-0.005,FC+sz*h/2),ed)
        hw=h*2700/640; quad(hw,h,(CX,YF-gap-0.0108,FC),alphamat('acrp',ART('acrylic'),0.35))
        for sx in (-1,1):
            for sz in (-1,1): standoff(CX+sx*(w/2-0.06),FC+sz*(h/2-0.06),YF,gap,chrome,0.016)
        if n: spots((CX-0.95,CX+0.95),blk,power=30)
    if sign=='karup':
        face=mat('kf','#fbf8f0',0.45); side=mat('ks','#ece6d8',0.75)
        letters('BAKERY','Josefin-700.ttf',2.75,0.055,CX-0.45,FC+0.0,face,side); letters('焼きたてパンの店','ShipporiMincho-Bold.ttf',1.42,0.035,CX+1.86,FC-0.02,face,side,spacing=1.12)
        if n: spots((CX-1.0,CX+0.1,CX+1.5),blk)
    if sign=='stainless':
        hl=mat('hl','#f1f2f4',0.24,1.0,aniso=0.5); sd=mat('hls','#ffffff',0.12,1.0); (area((CX-2.5,-5.5,4.6),(CX,0,FC),3.2,190 if not n else 0,'#ffffff',size_y=1.0) if not n else None); gap=0.026 if not n else 0.036
        letters('BAKERY','Josefin-700.ttf',2.75,0.006,CX-0.45,FC,hl,sd,y=YF-gap,bev=0.0008); letters('焼きたてパンの店','ShipporiMincho-Bold.ttf',1.42,0.005,CX+1.86,FC-0.02,hl,sd,y=YF-gap,spacing=1.12)
        if n:   # 背面発光
            em=mat('halo','#ffe7c2',0.5,emit='#ffdcA8',emit_s=26); letters('BAKERY','Josefin-700.ttf',2.73,0.004,CX-0.45,FC,em,em,y=YF-gap+0.012); letters('焼きたてパンの店','ShipporiMincho-Bold.ttf',1.41,0.003,CX+1.86,FC-0.02,em,em,y=YF-gap*0.5+0.008,spacing=1.12)
    if sign=='channel':
        fc=mat('cf','#fffdf4',0.35,emit='#fff1d2',emit_s=3.6 if n else 0.35); sd=mat('cs','#3a3d42',0.3,0.8)
        letters('BAKERY','Josefin-700.ttf',2.75,0.08,CX-0.45,FC,sd,sd); letters('BAKERY','Josefin-700.ttf',2.745,0.008,CX-0.45,FC,fc,fc,y=YF-0.0795)
        f2=mat('cf2','#fffdf4',0.35,emit='#ffe9bf',emit_s=2.6 if n else 0.3); letters('焼きたてパンの店','NotoSansJP-900.ttf',1.42,0.045,CX+1.86,FC-0.01,sd,sd,spacing=1.08); letters('焼きたてパンの店','NotoSansJP-900.ttf',1.418,0.006,CX+1.86,FC-0.01,f2,f2,y=YF-0.0445,spacing=1.08)
        if n: area((CX,YF-0.5,FC),(CX,YF,FC-0.02),2.6,14,'#ffe6bb',size_y=0.4)
    if sign=='led':
        w,h,d=4.3,0.83,0.15; box((w,d,h),(CX,YF-d/2,FC),alu,0.006); fm=mat('lf','#fff',0.35,img=ART('lightbox'),emit='#ffffff',emit_s=0.95 if n else 0.22,emit_img=True)
        quad(w-0.05,h-0.05,(CX,YF-d-0.002,FC),fm)
        if n: area((CX,YF-d-0.12,FC),(CX,YF-d-2,FC-0.9),4.0,46,'#fff3dc',size_y=0.55)
    if sign=='projecting':
        s=0.96;d=0.15; x=2.36; zc=2.80; y=-0.26-s/2; m=mat('pjf','#fff',0.35,img=ART('projecting_lit'),emit='#fff' if n else None,emit_s=1.1 if n else 0,emit_img=n)
        b=box((d,s,s),(x,y,zc),blk,0.012)
        for sx,rz in ((-1,-90),(1,90)): quad(s-0.05,s-0.05,(x+sx*(d/2+0.0015),y,zc),m,rot=(0,0,rz))
        for zz in (zc+0.3,zc-0.3): box((0.04,0.30,0.04),(x,-0.14,zz),blk,0.004)
        box((0.12,0.016,0.84),(x,-0.038,zc),blk,0.004)
        if n: area((x-0.3,y,zc),(x-3,y,zc-1),0.8,12,'#fff1d6'); area((x,y,zc-0.52),(x,y,0),0.5,8,'#fff1d6')
    if sign=='banner':
        w,h=4.0,0.86; m=mat('bn','#fff',0.8,img=ART('banner'),sheen=0.2); o=cloth(w,h,(CX,YF-0.05,FC-0.02),m,0.012,2.4,pin='all',seed=5)
        rp=mat('rope','#efe9dc',0.9); ring=mat('ring','#d8b46a',0.25,1.0)
        for i in range(9):
            x=CX-w/2+0.04+i*(w-0.08)/8
            for z,dz in ((FC-0.02+h/2-0.035,0.10),(FC-0.02-h/2+0.035,-0.08)):
                cyl(0.014,0.006,(x,YF-0.068,z),ring,axis='y',verts=24); 
                rope((x,YF-0.066,z),(x+(0.03 if i%2 else -0.03),YF-0.03,z+dz),0.0045,rp)
        if n: spots((CX-1.2,CX,CX+1.2),blk)
    if sign=='window':
        w,h=W1-W0-0.06,Z1-Z0-0.08; quad(w,h,((W0+W1)/2,0.0665,(Z0+Z1)/2+0.0),alphamat('win',ART('window'),0.5,0.0 if not n else 0.12))
    if sign=='stand':
        w,h=0.60,1.02; x,y=0.02,-1.55; yaw=-14; tilt=11
        grp=bpy.data.objects.new('g',None); link(grp); fr=wood('afr','#a8743f','#7c5129',1.0,'z'); m=mat('abf','#fff',0.55,img=ART('aboard')); back=mat('abk','#23272a',0.6)
        for side in (1,-1):
            piv=bpy.data.objects.new('p',None); link(piv); piv.parent=grp; piv.location=(0,0,1.10); piv.rotation_euler=(math.radians(-tilt if side==1 else tilt),0,0)
            for ob in (box((w-0.07,0.012,h-0.06),(0,-0.0*side,-0.03-h/2),back),quad(w-0.075,h-0.075,(0,-0.0068*side,-0.03-h/2),m,rot=(0,0,0 if side==1 else 180)),box((0.042,0.03,h+0.12),(-w/2+0.02,0,-h/2-0.05),fr,0.004),box((0.042,0.03,h+0.12),(w/2-0.02,0,-h/2-0.05),fr,0.004),box((w,0.03,0.05),(0,0,-0.02),fr,0.004),box((w-0.05,0.028,0.045),(0,0,-h-0.0),fr,0.004)): ob.parent=piv
        grp.location=(x,y,0.02); grp.rotation_euler=(0,0,math.radians(yaw))
        if n: spot((x-0.9,y-1.6,2.9),(x,y,0.6),70,40,0.8,'#ffe3bb',0.2)
    if sign=='nobori':
        pole=mat('pole','#f4f4f2',0.35); tank=mat('tank','#e9eaec',0.55)
        for i,(x,y,a) in enumerate(((-3.55,-1.45,'nobori'),(-2.55,-1.45,'nobori2'),(-1.55,-1.45,'nobori'))):
            if i==1: pass
            cyl(0.011,2.42,(x,y,1.27),pole,verts=20); cyl(0.0085,0.66,(x+0.31,y,2.46),pole,axis='x',verts=16); sphere(0.014,(x,y,2.485),pole,16)
            cyl(0.19,0.13,(x,y,0.075),tank,bev=0.03); cyl(0.022,0.12,(x,y,0.18),tank,bev=0.004)
            cloth(0.60,1.80,(x+0.325,y,1.545),mat('nb%d'%i,'#fff',0.75,img=ART(a),sheen=0.2),0.035,1.0,pin='left',seed=11+i*3,yaw=-6-4*i)
            wm=mat('loop%d'%i,'#fff8ea',0.8)
            for z in (0.72,1.1,1.5,1.9,2.3): cyl(0.0135,0.03,(x,y,z),wm,verts=16)
        if n: area((-2.4,-4.2,3.2),(-2.3,-1.4,1.4),1.6,60,'#ffe6c4')
    if sign=='pylon':
        w,h,d=0.80,2.27,0.16; x,y=-3.72,-1.05; yaw=-8
        grp=bpy.data.objects.new('g',None); link(grp); st=mat('pst','#d3d5d8',0.3,0.9)
        fm=mat('pyf','#fff',0.38,img=ART('pylon'),emit='#fff' if n else None,emit_s=0.9 if n else 0,emit_img=n)
        for ob in (box((w,d,h),(0,0,0.24+h/2),st,0.008),quad(w-0.05,h-0.05,(0,-d/2-0.002,0.24+h/2),fm),box((0.5,0.09,0.30),(0,0,0.13),blk,0.005),box((1.0,0.42,0.07),(0,0,0.02),mat('cc','#bdb9b1',0.9,noise=(25,0.06,0.2)),0.008)): ob.parent=grp
        grp.location=(x,y,0); grp.rotation_euler=(0,0,math.radians(yaw))
        if n: area((x,y-0.3,1.4),(x,y-3,0.8),0.7,16,'#fff1d6',size_y=2.0)
REG={'plate':(0,.1,1,.62),'acrylic':(0,.1,1,.62),'karup':(0,.1,1,.62),'stainless':(0,.1,1,.62),'channel':(0,.1,1,.62),'led':(0,.1,1,.62),'banner':(0,.1,1,.62)}
