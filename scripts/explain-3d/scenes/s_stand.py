# usage: s_stand.py <key> [d]  — スタンド看板を店先に置いた場面
import sys,os; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
from shop import *
ART=lambda n: os.path.join(R,'art',n+'.png'); key=sys.argv[1]; dr=len(sys.argv)>2
# 型, 面の幅, 面の高さ, 枠の色, 場面
SET={
 'musashi':('led',0.60,1.19,'#1d1e20','izakaya'),'chacha':('led',0.45,1.26,'#b9bcc0','izakaya'),'ochazuke':('led',0.60,1.19,'#1d1e20','izakaya'),
 'rindo':('led',0.50,1.15,'#c3c6ca','office'),'esthe':('led',0.56,1.16,'#a9adb2','office'),'shinkyu':('led',0.60,1.19,'#a9adb2','office'),'shinkyu2':('led',0.60,1.19,'#a9adb2','office'),
 'koritori':('a',0.60,1.19,'#f1f2f3','office'),'housenavi':('t',0.60,1.20,'#c3c6ca','office'),'sanno':('a',0.60,1.20,'#1d1e20','office'),
 'bar1':('led',0.50,1.20,'#1d1e20','izakaya'),'weight':('a',0.594,0.836,'#1d1e20','shop2'),
 'sizes':('a',0.594,0.841,'#1d1e20','office'),'sides':('a',0.594,0.836,'#1d1e20','shop2'),'swap':('a',0.594,0.836,'#1d1e20','shop2'),
 'sumai':('a',0.60,1.19,'#f1f2f3','house'),'nail':('a',0.60,0.895,'#f1f2f3','office'),'happyhour':('a',0.60,0.834,'#1d1e20','bar'),
}
typ,w,h,col,bg=SET[key]; EX=key in('sizes','sides','swap','weight'); bg='shop' if bg=='shop2' else bg; night=bg in('izakaya','bar')
reset(); W,H,S=(720,540,20) if dr else (1240,930,52)
setup(W,H,S,exposure=1.05 if night else 0.92,look='AgX - Punchy')
fr=mat('fr',col,0.32,0.85 if col not in('#f1f2f3','#1d1e20') else 0.1); dark=mat('dk','#1a1b1d',0.6); cas=mat('cas','#2a2b2e',0.5); hub=mat('hub','#b9bcc0',0.3,0.9)
IMG=ART(dict(sizes='sz_a1',sides='sb_menu',swap='sw_winter',weight='sb_menu').get(key) or 'st_'+key+('' if night else '_d')); face=mat('face','#fff',0.5,img=IMG,spec=0.25) if typ!='led' else mat('face','#fff',0.4,img=IMG,emit='#ffffff',emit_s=1.75 if night else 0.30,emit_img=True,spec=0.3)
def casters(g,bw,bd,z=0.0):
    for sx in(-1,1):
        for sy in(-1,1):
            o=[cyl(0.030,0.022,(sx*(bw/2-0.035),sy*(bd/2-0.03),z+0.030),cas,axis='x',verts=24),cyl(0.012,0.026,(sx*(bw/2-0.035),sy*(bd/2-0.03),z+0.030),hub,axis='x',verts=16),box((0.034,0.034,0.03),(sx*(bw/2-0.035),sy*(bd/2-0.03),z+0.066),hub,0.004)]
            for q in o: q.parent=g
def stand(x,y,yaw,w=w,h=h,face=face):
    g=bpy.data.objects.new('g',None); link(g); L=[]
    if typ=='a':      # 開いて置くA型
        f=0.032; leg=0.20; tilt=11.5; T=(h+2*f)+leg
        for side in(1,-1):
            p=bpy.data.objects.new('p',None); link(p); p.parent=g; p.location=(0,0,T*math.cos(math.radians(tilt))+0.005); p.rotation_euler=(math.radians(-tilt*side),0,0)
            zc=-(f+h/2)
            obs=[quad(w,h,(0,-0.0085*side,zc),face,rot=(0,0,0 if side==1 else 180)),box((w,0.010,h),(0,0,zc),dark if col=='#1d1e20' else mat('bk','#e6e7e8',0.6)),
                 box((f,0.026,T),(-(w/2+f/2),0,-T/2),fr,0.004),box((f,0.026,T),((w/2+f/2),0,-T/2),fr,0.004),
                 box((w+2*f,0.026,f),(0,0,-f/2),fr,0.004),box((w+2*f,0.026,f),(0,0,-(f+h+f/2)),fr,0.004),box((w,0.018,0.022),(0,0,-T+0.075),fr,0.003)]
            for sx in(-1,1): obs.append(cyl(0.014,0.012,(sx*(w/2+f/2),0,-T+0.004),dark,verts=16))
            for o in obs: o.parent=p
        for sx in(-1,1):  # 開き止め
            L.append(box((0.010,0.62*T*math.sin(math.radians(tilt))*2,0.020),(sx*(w/2+0.036),0,T*0.38),hub if col!='#1d1e20' else fr,0.002))
        if key=='koritori':
            wt=mat('wt','#3b3f45',0.55); L+=[box((0.46,0.20,0.10),(0,0,0.055),wt,0.04,seg=4),cyl(0.028,0.03,(0.15,0,0.115),dark,verts=20)]
    elif typ=='led':  # 中が光る箱型
        f=0.030; D=0.135; z0=0.20
        L+=[box((w+2*f,D,h+2*f),(0,0,z0+h/2+f),fr,0.010)]
        for s in(1,-1): L.append(quad(w,h,(0,-(D/2+0.0015)*s,z0+h/2+f),face,rot=(0,0,0 if s==1 else 180)))
        for sx in(-1,1): L.append(box((0.040,0.05,z0-0.09),(sx*(w/2-0.05),0,0.10+(z0-0.09)/2),fr,0.004))
        bw,bd=w+0.16,0.50; L+=[rbox(bw,bd,0.028,0.03,(0,0,0),fr,bev=0.004)]; b=L[-1]; b.rotation_euler=(math.radians(90),0,0); b.location=(0,0,0.095)
        casters(g,bw,bd)
    else:             # 1枚の板を支柱で立てるT型
        f=0.030; z0=0.19; L+=[box((w,0.010,h),(0,0,z0+f+h/2),dark)]
        for s in(1,-1): L.append(quad(w,h,(0,-0.0085*s,z0+f+h/2),face,rot=(0,0,0 if s==1 else 180)))
        for sx in(-1,1): L+=[box((f,0.030,h+2*f+z0-0.09),(sx*(w/2+f/2),0,0.09+(h+2*f+z0-0.09)/2),fr,0.005),box((0.036,0.50,0.030),(sx*(w/2+f/2),0,0.083),fr,0.005)]
        L+=[box((w,0.030,f),(0,0,z0+f/2),fr,0.004),box((w,0.030,f),(0,0,z0+f+h+f/2),fr,0.004),box((w,0.30,0.012),(0,0,0.10),fr,0.003)]; casters(g,w+0.09,0.52)
    for o in L: o.parent=g
    g.location=(x,y,0); g.rotation_euler=(0,0,math.radians(yaw)); return g
# ---- 背景
if bg in('izakaya','bar'):
    import shop; vr=random.Random(11)
    bt=[mat('bt%d'%i,c,0.18) for i,c in enumerate(('#2f4a35','#5a3a22','#3d5a6b','#7a2a20'))]; lb=mat('lb','#f6f0e2',0.8); bw_=[mat('bw%d'%i,c,0.3) for i,c in enumerate(('#b3372a','#f2ece0','#2b3b55'))]
    def vessel(x,y,z,l,r,m,rot=0):
        b=z-r-0.012
        if z>1.05: hh=vr.uniform(0.19,0.23); k=vr.choice(bt); cyl(0.036,hh,(x,y,b+hh/2),k,bev=0.008,verts=32); cyl(0.013,0.075,(x,y,b+hh+0.032),k,verts=20); cyl(0.0365,0.075,(x,y,b+hh*0.42),lb,verts=32)
        else: cyl(0.034,0.048,(x,y,b+0.024),vr.choice(bw_),r2=0.072,bev=0.003,verts=40)
    shop.loaf=vessel; build('night')
    # 入口のちょうちんと、通りの明かり
    if bg=='izakaya':
        for i,(cx,cc) in enumerate(((2.55,'#c5382b'),(-3.35,'#c5382b'))):
            lm=mat('ch%d'%i,cc,0.7,emit='#ff5a35',emit_s=2.6); o=sphere(0.17,(cx,-0.30,1.92),lm,40); o.scale=(1,1,1.32)
            for z in(-0.225,0.225): cyl(0.075,0.035,(cx,-0.30,1.92+z),dark,verts=32)
            point((cx,-0.42,1.9),7,'#ff9a70',0.15)
elif bg=='shop': build('day')
else:
    world(hdr='pedestrian_overpass_1k.hdr',strength=0.95,rot=200,cam_color='#c4e0f6'); sun((50,0,-30),3.3,1.6,'#fff0d8')
    pave=tiles('pave','#bdb6ab','#aaa398','#908a80',w=0.3,h=0.3,offset=0.0,msize=0.006)
    if bg=='office':
        ac={'esthe':'#8b9a86','rindo':'#6a4a34','shinkyu':'#2c8a55','shinkyu2':'#2c8a55','koritori':'#c9432f','housenavi':'#2f7fb0','sanno':'#23408e','nail':'#b5697b','sizes':'#8a6a48'}[key]
        box((30,12,0.14),(0,2.0,-0.07),pave); wl=mat('w','#ece8e0',0.9,noise=(14,0.04,0.3,0.003)); [box((x1-x0,0.3,z1-z0),((x0+x1)/2,2.15,(z0+z1)/2),wl) for x0,x1,z0,z1 in((-7,-3.33,0,2.55),(-0.77,0.67,0,2.55),(3.23,7,0,2.55),(-7,7,2.55,4.6),(-3.33,-0.77,0,0.45))]; blk=mat('bk2','#2a2d31',0.4,0.3); box((14,0.10,0.56),(0,1.97,3.05),mat('acc',ac,0.5))
        ww=[wood('ww%d'%i,c,d,0.9,'x',0.6,0.3) for i,(c,d) in enumerate((('#a87b4e','#7c5733'),('#b4875a','#85603b'),('#9c7045','#734f2d')))]
        for i in range(17): box((1.30,0.03,0.150),(-0.10,1.985,0.08+i*0.155),ww[(i*2)%3],0.004)
        warm=mat('in','#f1dcb8',0.9,emit='#ffd9a0',emit_s=0.55)
        for x,d in((-2.05,0),(1.95,1)):
            x0,x1=x-1.28,x+1.28; frame(x0,x1,0.06 if d else 0.45,2.55,1.98,0.06,0.09,blk,mull=[x] if d else [])
            box((3.6,0.02,2.8),(x,3.55,1.35),warm); box((3.6,1.5,0.02),(x,2.95,0.03),mat('flr%d'%d,'#8a6a48',0.6)); box((3.6,1.5,0.02),(x,2.95,2.62),warm); quad(2.5,2.4,(x,2.03,1.29),thinglass('gls%d'%d,'#e6f0ee',0.72)); box((2.48,0.010,0.46),(x,2.012,0.98),mat('fs%d'%d,'#f2f7f6',0.6)); box((2.48,0.012,0.035),(x,2.008,0.70),mat('ln%d'%d,ac,0.5))
            sf=mat('sf%d'%d,ac,0.8); box((1.15,0.5,0.42),(x-0.45,3.0,0.26),sf,0.06,seg=3); box((1.15,0.14,0.48),(x-0.45,3.24,0.60),sf,0.05,seg=3); box((0.7,0.03,0.5),(x-0.45,3.52,1.62),mat('pic%d'%d,'#fdfaf2',0.7)); box((0.5,0.02,0.3),(x-0.45,3.50,1.62),mat('pi2%d'%d,ac,0.7)); plant((x+0.75,2.75,0.03),h=1.1,r=0.26,n=420,seed=31+d,color='#5a7747',c2='#87a266',pot='#e9e4da',pot_r=0.13,pot_h=0.26)
            for k in range(3): cyl(0.05,0.03,(x-0.8+k*0.8,2.7,2.59),mat('dl%d%d'%(d,k),'#fff',0.5,emit='#ffe2b4',emit_s=9),verts=20)
            area((x,2.9,2.56),(x,2.9,0),2.2,60,'#ffe0b0',size_y=0.9)
        plant((-0.55,1.55,0),h=1.25,r=0.34,n=800,seed=3,color='#6f8560',c2='#97a883',pot='#4a4d50',pot_r=0.19,pot_h=0.38); plant((3.25,1.55,0),h=0.9,r=0.32,n=600,seed=5,color='#5a7747',c2='#87a266',pot='#c9b79c',pot_r=0.18,pot_h=0.32)
    else:   # 住宅展示場
        box((40,3.4,0.14),(0,-0.3,-0.07),pave); box((40,30,0.12),(0,16.4,-0.075),mat('gr','#7fa35a',0.95,noise=(40,0.3,0.6,0.02)))
        wa=mat('hw','#f4f1ea',0.9); wb=wood('hb','#8a5a36','#6b4327',1.0,'x'); rf=mat('rf','#3c4148',0.6); gl=mat('hg','#6f8ba0',0.08,0.3); hf=mat('hf','#2b2e33',0.4)
        def house(x,y,s=1.0,flip=1):
            box((6.4*s,5*s,5.2*s),(x,y+2.5*s,2.6*s),wa); box((2.6*s,5.05*s,5.2*s),(x-1.9*s*flip,y+2.45*s,2.6*s),wb)
            me=bpy.data.meshes.new('gb'); me.from_pydata([(x+a*s,b,c*s) for b in(y,y+5*s) for a,c in((-3.2,5.19),(3.2,5.19),(0,6.33))],[],[(0,1,2),(3,5,4),(0,2,5,3),(1,4,5,2),(0,3,4,1)]); setmat(link(bpy.data.objects.new('gb',me)),wa)
            for sg in(-1,1): box((3.9*s,6.0*s,0.16*s),(x+sg*1.75*s,y+2.5*s,5.75*s),rf,rot=(0,sg*20,0))
            for(wx,wz,ww,wh2)in((1.5,1.35,2.2,1.9),(1.5,4.0,1.6,1.1),(-1.9,4.0,1.3,1.1)): box((ww*s,0.06,wh2*s),(x+wx*s*flip,y-0.03,wz*s),hf); box(((ww-0.12)*s,0.04,(wh2-0.12)*s),(x+wx*s*flip,y-0.06,wz*s),gl)
            box((1.0*s,0.08,2.1*s),(x-1.9*s*flip,y-0.05,1.05*s),mat('dr','#4d3423',0.5))
        house(-4.2,11.5); house(4.6,13.0,1.05,-1)
        for i,(x,y) in enumerate(((0.3,8.6),(-7.6,8.4),(1.6,9.6),(8.4,8.0))): plant((x,y,-0.1),h=1.7,r=0.62,n=1300,seed=20+i,color='#5f8a45',c2='#86ab62',pot='#7a6a55',pot_r=0.12,pot_h=0.15,leaf=0.07)
# ---- 配置とカメラ
top=(h+0.3) if typ=='a' else h+0.27; X,Y=(0.10,-1.55) if bg in('izakaya','bar','shop') else (0.10,-1.0)
yaw={'a':-20,'led':-22,'t':-20}[typ]
FM=lambda n: mat('fm'+n,'#fff',0.5,img=ART(n),spec=0.25)
if key=='sizes':
    stand(-0.98,-0.85,-14,0.42,0.594,FM('sz_a2')); stand(-0.05,-0.95,-14); stand(1.06,-1.0,-14,0.728,1.03,FM('sz_b1'))
    camera((0.02,-5.0,1.02),(0.06,-0.9,0.62),44,dof=(0.05,-1.1,0.6),fstop=2.0); render('s-sizes'+('-d' if dr else '')); sys.exit()
if key=='sides':
    stand(-0.62,-1.45,-24); stand(0.72,-1.35,-6,face=FM('sb_staff'))
    camera((-0.25,-4.75,1.06),(0.10,-1.2,0.60),44,dof=(0.05,-1.6,0.6),fstop=1.4); render('s-sides'+('-d' if dr else '')); sys.exit()
if key=='weight':
    stand(0.10,-1.5,-56); wt=mat('wt','#2d6fae',0.38,sss=0.05); g=bpy.data.objects.new('gw',None); link(g)
    o=[box((0.50,0.30,0.115),(0,0,0.135),wt,0.045,seg=5),box((0.30,0.12,0.03),(0,0,0.20),wt,0.014,seg=3),cyl(0.034,0.036,(0.17,-0.06,0.205),mat('cap','#f2f3f4',0.4),bev=0.004,verts=36)]+[box((0.012,0.305,0.118),(sx*0.13,0,0.135),mat('rb%d'%int(sx),'#245d95',0.4),0.004) for sx in(-1,1)]
    for q in o: q.parent=g
    g.location=(0.10,-1.5,0); g.rotation_euler=(0,0,math.radians(-56))
    camera((-0.35,-3.30,0.78),(0.12,-1.45,0.33),42,dof=(0.10,-1.6,0.2),fstop=2.4); render('s-weight'+('-d' if dr else '')); sys.exit()
if key=='swap':
    stand(0.62,-1.45,-18); p=quad(0.594,0.836,(0.62,-0.62,0.418),FM('sw_summer')); al=box((0.594,0.004,0.836),(0,0.003,0),mat('alp','#d5d8dc',0.35,0.8)); al.parent=p
    al.matrix_parent_inverse=Matrix.Identity(4); al.rotation_euler=(0,0,0)
    piv=bpy.data.objects.new('pv',None); link(piv); piv.location=(-0.52,-0.42,0.0); piv.rotation_euler=(math.radians(-15),0,math.radians(-3)); p.location=(0,0,0.422); p.parent=piv
    camera((-0.30,-4.35,1.06),(0.10,-1.0,0.56),46,dof=(0.35,-1.35,0.6),fstop=2.2); render('s-swap'+('-d' if dr else '')); sys.exit()
stand(X,Y,yaw)
if night:
    if typ=='a': spot((X-1.1,Y-1.9,2.9),(X,Y,0.7),165,44,0.8,'#ffe3bb',0.2)
    else: area((X-0.35,Y-0.30,0.9),(X-1.0,Y-2.4,0.0),0.6,5,'#fff1dc')
    area((X-2.6,Y-2.6,2.6),(X,Y,0.8),1.6,40,'#ffe0b8')
d=top*2.12+0.62; cz=1.02
camera((X-0.62,Y-d,cz),(X+(0.05 if key in('musashi','rindo','sanno','koritori','happyhour') else -0.05),Y,top*0.50),50,dof=(X,Y-0.1,top*0.5),fstop=1.1); render(f's-{key}'+('-d' if dr else ''))
