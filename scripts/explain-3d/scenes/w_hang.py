# 吊り下げ看板。 w_hang.py cafe|places|inside|height|round|one|two [d]
import sys,os; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
import woodkit; from woodkit import *; from shop import _bsdf
k=sys.argv[1]; dr=len(sys.argv)>2; reset()
Q=lambda w,h,s,e,look='AgX - Punchy': setup(*((w//2,h//2,20) if dr else (w,h,s)),exposure=e,look=look)
def iron(): return mat('iron','#1f2022',0.55,0.55,noise=(60,0.10,0.25,0.001))
def bracket(x,z,L,m,scroll=True,yw=0.0):
    """壁から手前（-y）へ出る鉄の腕。先端に玉、下に飾りの渦"""
    box((0.045,0.012,0.34),(x,yw-0.006,z-0.09),m,0.004)
    for zz in (z+0.045,z-0.225): cyl(0.009,0.010,(x,yw-0.016,zz),m,axis='y',verts=20,bev=0.002)
    rope((x,yw-0.01,z),(x,yw-L,z),0.0095,m,24); sphere(0.018,(x,yw-L-0.010,z),m,24)
    if scroll:
        r=0.082; c=(x,yw-0.150,z-0.125)
        P=[(x,yw-0.012,z-0.225),(x,yw-0.035,z-0.225),(x,yw-0.10,z-0.215),(x,yw-0.20,z-0.17),(x,yw-0.30,z-0.055),(x,yw-0.345,z-0.012)]; tube(P,0.0065,m)
        tube(spiral((x,yw-0.105,z-0.085),0.062,0.012,-60,1.5),0.0055,m)
def signboard(w,h,d,draw,m,edge=0.03,yaw=0):
    pass
def two_sided(x,yc,zc,w,h,d,rw,parts,rot=(0,0,0)):
    """x方向が厚み。左右（±x）に面がある両面の板。partsは面に付ける物を作る関数(side)->[objs]（正面=-y向きの座標で作る）"""
    b=rbox(w,h,d,0.05,(0,d/2,0),rw,bev=0.004); g=grp([b]+parts(-d/2),(x,yc,zc),(rot[0],rot[1],-90+rot[2])); return g
def coffee_face(W,m,y):
    """カップの絵とCOFFEEの立体文字（正面向き。中心原点）"""
    o=[]; t=textc('COFFEE','Josefin-700.ttf',W*0.76,0.010,0,-0.105,y,m,spacing=1.16); o.append(t)
    s=W/0.62; cz=0.058
    o.append(tube([(-0.075*s,y-0.004,cz+0.045*s),(-0.075*s,y-0.004,cz-0.01*s),(-0.060*s,y-0.004,cz-0.045*s),(-0.02*s,y-0.004,cz-0.052*s),(0.02*s,y-0.004,cz-0.052*s),(0.055*s,y-0.004,cz-0.045*s),(0.07*s,y-0.004,cz-0.01*s),(0.07*s,y-0.004,cz+0.045*s)],0.0062,m))
    o.append(tube([(-0.075*s,y-0.004,cz+0.045*s),(0.07*s,y-0.004,cz+0.045*s)],0.0062,m)); 
    o.append(tube([(0.068*s,y-0.004,cz+0.03*s),(0.108*s,y-0.004,cz+0.036*s),(0.112*s,y-0.004,cz-0.018*s),(0.062*s,y-0.004,cz-0.022*s)],0.0056,m))
    o.append(tube([(-0.105*s,y-0.004,cz-0.074*s),(0.105*s,y-0.004,cz-0.074*s)],0.0060,m))
    for dx in (-0.028,0.018): o.append(tube([(dx*s,y-0.004,cz+0.064*s),((dx-0.014)*s,y-0.004,cz+0.082*s),((dx+0.014)*s,y-0.004,cz+0.102*s),(dx*s,y-0.004,cz+0.122*s)],0.0048,m))
    return o
if k in ('cafe','one','two'):
    Q(1600,1200,64,0.62) if k=='cafe' else Q(1200,900,72,0.62)
    world(hdr='pedestrian_overpass_1k.hdr',strength=0.85,rot=200); sun((52,0,-46),3.4,1.0,'#fff0d8')
    brick=tiles('brick','#efe9dd','#e6dfd1','#d2cabb',w=0.21,h=0.07,offset=0.5,msize=0.0045,rot=(90,0,0),bump=0.55); ir=iron(); ivory=mat('iv','#fffaf0',0.45)
    T=0.24
    if k=='cafe':
        # 白いれんがの壁と、右奥の窓
        box((3.4,T,6),(-1.45,T/2,1.0+1.0),brick); box((3.0,T,1.0),(1.75,T/2,-0.5+0.86),brick); box((3.0,T,2.0),(1.75,T/2,4.05),brick); box((6,T,6),(6.25,T/2,2.0),brick); box((0.1,3.0,3.4),(3.6,1.7,1.6),mat('inn2','#e2caa2',0.9))
        blk=mat('blk','#23272a',0.42,0.3); frame(0.25,3.2,0.86,3.05,0.08,0.06,0.09,blk,mull=[1.72]); quad(2.95,2.19,(1.72,0.10,1.95),thinglass('gl','#f2f8f5',0.9))
        inn=mat('inn','#e9d3ae',0.9); box((6,0.1,4),(1.5,3.2,1.6),inn); box((6,3.0,0.1),(1.5,1.7,3.3),inn); box((6,3.0,0.1),(1.5,1.7,0.0),wood('fl','#8a6239','#63431f',0.8,'x'))
        sh=wood('sh','#a8743f','#7b5128',0.8,'x'); rnd=random.Random(3)
        for zz in (1.35,1.85,2.35):
            box((3.4,0.3,0.035),(1.9,3.0,zz),sh); x=0.35
            while x<3.5:
                c=rnd.choice(['#b9502f','#e6ddcb','#4a6b57','#d9a441','#7d8f9c','#3b3a3c']); h=rnd.uniform(0.09,0.22); cyl(rnd.uniform(0.035,0.06),h,(x,2.95,zz+0.018+h/2),mat('jar%d%d'%(int(x*100),int(zz*100)),c,0.35),verts=24,bev=0.004); x+=rnd.uniform(0.12,0.24)
        for zz in (1.55,2.02,2.49):   # 右の壁の棚
            box((0.26,2.3,0.035),(3.42,1.65,zz),wood('shy','#a8743f','#7b5128',0.8,'y'),0.003); y=0.62
            while y<2.7:
                c=rnd.choice(['#b9502f','#e6ddcb','#4a6b57','#d9a441','#7d8f9c','#3b3a3c','#f2ede2']); h=rnd.uniform(0.10,0.24); cyl(rnd.uniform(0.04,0.065),h,(3.40,y,zz+0.018+h/2),mat('js%d%d'%(int(y*100),int(zz*100)),c,0.3,coat=0.3),verts=24,bev=0.004); y+=rnd.uniform(0.14,0.25)
        em=mat('bulb','#ffe2b0',0.5,emit='#ffcf8a',emit_s=26); shd=mat('shd','#20332d',0.4,0.2)
        for px in (0.75,1.55,2.35): cyl(0.004,0.9,(px,1.5,2.95),blk,verts=8); cyl(0.17,0.15,(px,1.5,2.46),shd,r2=0.04); sphere(0.05,(px,1.5,2.40),em,20)
        area((1.6,1.8,3.2),(1.6,1.8,0),3.0,120,'#ffd9a3',size_y=2.0)
        plant((1.25,-0.30,0.62),h=0.9,r=0.34,n=620,seed=5,color='#5f7f4c',c2='#90ab74',leaf=0.045)
        X,Z,L=-0.28,2.86,0.80; bracket(X,Z,L,ir); W,H,D=0.60,0.44,0.034; yc=-0.45; zc=Z-0.115-H/2
        rf=bpy.data.objects.new('r',None); link(rf); rf.location=(0.0,0,0.05); rw=realwood('b','#9c6a40','#80522f','#5a3720',center=(0.05,0.02),tilt=0.05,freq=64,warp=0.05,rough=0.5,bump=0.3,coat=0.12)
        two_sided(X,yc,zc,W,H,D,rw,lambda f: coffee_face(W,ivory,f))
        for dy in (-0.21,0.21):
            y=yc+dy; torus(0.016,0.0035,(X,y,Z-0.006),ir,rot=(90,0,0)); chain((X,y,Z-0.022),(X,y,zc+H/2+0.012),ir,0.034,0.0032); torus(0.012,0.0032,(X,y,zc+H/2+0.004),ir,rot=(90,0,0))
        camera((-2.05,-2.02,1.86),(0.02,-0.30,2.40),43,dof=(X,yc,zc),fstop=1.6)
    else:
        box((16,T,6),(4,T/2,1.0),brick); X,Z,L=0.0,0.42,0.72; bracket(X,Z,L,ir,scroll=False); W,H,D=0.56,0.42,0.030; yc=-0.40; zc=Z-0.13-H/2
        rf=bpy.data.objects.new('r',None); link(rf); rf.location=(0.0,0,0.05); rw=realwood('b','#9c6a40','#80522f','#5a3720',center=(0.06,0.02),tilt=0.05,freq=64,warp=0.05,rough=0.5,bump=0.3,coat=0.12)
        if k=='one':
            two_sided(X,yc,zc-0.02,W,H,D,rw,lambda f: coffee_face(W,ivory,f),rot=(0,6,-50))
            torus(0.016,0.0035,(X,yc,Z-0.006),ir,rot=(90,0,0)); chain((X,yc,Z-0.022),(X,yc,zc+H/2-0.004),ir,0.034,0.0032); torus(0.012,0.0032,(X,yc,zc+H/2-0.012),ir,rot=(90,0,40))
        else:
            two_sided(X,yc,zc,W,H,D,rw,lambda f: coffee_face(W,ivory,f))
            for dy in (-0.20,0.20):
                y=yc+dy; torus(0.016,0.0035,(X,y,Z-0.006),ir,rot=(90,0,0)); chain((X,y,Z-0.022),(X,y,zc+H/2+0.012),ir,0.034,0.0032); torus(0.012,0.0032,(X,y,zc+H/2+0.004),ir,rot=(90,0,0))
        camera((-1.95,-1.42,0.16),(0.02,-0.30,0.085),50)
elif False: pass
if k=='places':   # 店先で、吊り下げ看板が付く4か所
    Q(1600,900,64,0.86); build('day'); ir=iron(); wire=mat('wire','#3a3d42',0.35,0.9)
    # 1 壁から出した鉄の腕
    X,Z=0.66,2.98; bracket(X,Z,0.82,ir,yw=-0.03); W=H=0.56; yc=-0.50; zc=Z-0.10-H/2
    b=cyl(W/2,0.035,(0,0,0),mat('dk','#1f4238',0.45),axis='y',bev=0.004); f=mat('df','#fff',0.42,img=ART('hg_bk')); o=[b]
    for y,rz in ((-0.0185,0),(0.0185,180)): o.append(quad(W-0.01,H-0.01,(0,y,0),alphamat('hb%d'%rz,ART('hg_bk'),0.42),rot=(0,0,rz)))
    grp(o,(X,yc,zc),(0,0,-90))
    for dy in (-0.17,0.17): chain((X,yc+dy,Z-0.012),(X,yc+dy,zc+math.sqrt((W/2)**2-dy**2)+0.006),ir,0.034,0.0032)
    # 2 ひさしの下
    x0,x1=1.14,2.72; cn=mat('cn','#2a2d31',0.45,0.4); box((x1-x0,0.92,0.09),((x0+x1)/2,-0.47,2.62),cn,0.006); 
    for x in (x0+0.05,x1-0.05): rope((x,-0.80,2.66),(x,-0.01,3.05),0.008,cn)
    w,h=0.78,0.27; cz=2.62-0.045-0.075-h/2; y=-0.80; box((w,0.02,h),((x0+x1)/2,y,cz),mat('op','#1f4238',0.45),0.003); quad(w-0.004,h-0.004,((x0+x1)/2,y-0.0112,cz),mat('opf','#fff',0.42,img=ART('hg_open2')))
    for sx in (-1,1): rope(((x0+x1)/2+sx*0.30,y,2.58),((x0+x1)/2+sx*0.30,y,cz+h/2),0.003,wire)
    # 3 窓の内側（光る丸型）
    rx,ry,rz_,R0=-0.33,0.36,1.82,0.30; box((0.012,0.012,0.012),(rx,ry,2.7),wire); cyl(0.008,2.78-rz_-R0,(rx,ry,(2.78+rz_+R0)/2),wire,verts=16); cyl(R0+0.012,0.09,(rx,ry,rz_),mat('rm','#26282b',0.4,0.5),axis='y',bev=0.006); m=alphamat('rf',ART('hg_bk2'),0.4,1.15); quad(2*R0,2*R0,(rx,ry-0.0465,rz_),m)
    # 4 ドアの札
    dx=1.825; w,h=0.44,0.26; z=1.52; box((w,0.012,h),(dx,0.035,z),mat('tg','#2a2320',0.6),0.006); quad(w-0.01,h-0.01,(dx,0.0285,z),mat('tgf','#fff',0.5,img=ART('hg_tag')))
    for sx in (-1,1): rope((dx+sx*0.15,0.034,z+h/2-0.01),(dx,0.034,z+h/2+0.14),0.0026,wire)
    camera((-2.25,-5.20,1.58),(0.70,0,1.88),41.5)
if k in ('inside','height'):
    Q(1600,1000,64,0.72) if k=='inside' else Q(1600,1000,64,1.15)
    world('#fff3df',0.35); ceil=mat('ceil','#f1eadd',0.92); wl=mat('wl','#e9dfcc',0.92,noise=(10,0.04,0.35,0.004)); fl=wood('fl','#a97c50','#80593a',0.7,'x',0.45,0.15); blk=mat('blk','#23272a',0.42,0.3); wire=mat('wire','#2b2d30',0.35,0.9)
    def hsign(x,y,zb,w,h,art,H):
        box((w,0.03,h),(x,y,zb+h/2),blk,0.004); quad(w-0.004,h-0.004,(x,y-0.0162,zb+h/2),mat('f'+art,'#fff',0.45,img=ART(art)))
        for sx in (-1,1): rope((x+sx*(w/2-0.10),y,zb+h),(x+sx*(w/2-0.10),y,H),0.004,wire); cyl(0.024,0.014,(x+sx*(w/2-0.10),y,H-0.007),wire,verts=24)
    if k=='inside':
        H=3.0; box((12,9,0.1),(0,-1.5,-0.05),fl); box((12,9,0.1),(0,-1.5,H+0.05),ceil); box((12,0.1,H),(0,2.05,H/2),wl); box((0.1,9,H),(-3.4,-1.5,H/2),wl); box((0.1,9,H),(4.6,-1.5,H/2),wl)
        for i in range(9): box((0.09,9,0.05),(-3.2+i*0.95,-1.5,H-0.025),wood('rb%d'%i,'#a8784c','#7c5433',0.8,'y',0.5,0.2),0.004)
        tl=tiles('tl','#dfe6df','#cfd9d0','#f2efe6',w=0.16,h=0.08,offset=0.5,msize=0.005,rot=(90,0,0),rough=0.25); box((5.0,0.02,1.35),(-0.6,1.99,1.55),tl)
        cw=wood('cw','#b98552','#8d6238',0.9,'z',0.5,0.25); ct=wood('ct','#d3a673','#a97b4b',0.8,'x',0.35,0.12); box((4.2,0.62,1.0),(-0.7,0.35,0.5),cw,0.004)
        for i in range(29): box((0.012,0.012,0.92),(-2.75+i*0.147,0.036,0.5),mat('gv','#6b4527',0.8))
        box((4.35,0.76,0.05),(-0.7,0.33,1.03),ct,0.008)
        # 棚と器
        sh=wood('sh','#a8743f','#7b5128',0.8,'x'); rnd=random.Random(8); cols=['#f2ede2','#e6ddcb','#4a6b57','#c9783c','#7d8f9c','#f2ede2','#3b3a3c']
        for zz in (1.30,1.64):
            box((3.0,0.28,0.035),(-1.0,1.84,zz),sh,0.003); x=-2.4
            while x<0.4:
                c=rnd.choice(cols); t=rnd.random()
                if t<0.6: cyl(0.045,0.085,(x,1.80,zz+0.06),mat('cp%d%d'%(int(x*100),int(zz*100)),c,0.25,coat=0.4),verts=28,bev=0.005,r2=0.052)
                else: cyl(0.05,0.20,(x,1.80,zz+0.118),mat('cp%d%d'%(int(x*100),int(zz*100)),c,0.3),verts=28,bev=0.006)
                x+=rnd.uniform(0.13,0.2)
        # メニュー板
        box((1.36,0.03,0.80),(-0.95,1.965,2.27),mat('mb','#7b5128',0.6),0.004); quad(1.30,0.75,(-0.95,1.945,2.27),mat('mbf','#fff',0.8,img=ART('hg_menu')))
        # コーヒーの機械・レジ・ケーキのケース
        sil=mat('sil','#c9cdd1',0.22,1.0); box((0.62,0.42,0.36),(-2.05,0.40,1.26),sil,0.03); box((0.58,0.02,0.09),(-2.05,0.18,1.36),blk,0.004); 
        for dx in (-0.14,0.14): cyl(0.022,0.05,(-2.05+dx,0.17,1.27),blk); cyl(0.030,0.05,(-2.05+dx,0.15,1.085),mat('c%d'%int(dx*100+50),'#f6f2e8',0.3),r2=0.037)
        box((0.30,0.22,0.03),(0.62,0.28,1.075),blk,0.006); box((0.30,0.02,0.22),(0.62,0.36,1.20),blk,0.006,rot=(-18,0,0))
        gc=thinglass('gc','#f4faf7',0.7); 
        for (sx,sy,sz,lx,ly,lz) in ((1.0,0.006,0.34,-0.72,0.06,1.23),(0.006,0.44,0.34,-1.22,0.28,1.23),(0.006,0.44,0.34,-0.22,0.28,1.23)): box((sx,sy,sz),(lx,ly,lz),gc)
        box((1.0,0.46,0.012),(-0.72,0.28,1.405),gc); box((1.02,0.46,0.02),(-0.72,0.28,1.065),mat('gb','#f0ebe0',0.5),0.004)
        for i,c in enumerate(('#f3e2b4','#7a4a2a','#e9b7a4','#f6efdf','#d58b3d')): cyl(0.062,0.075,(-1.10+i*0.19,0.24,1.115),mat('ck%d'%i,c,0.6),verts=32,bev=0.012)
        em=mat('bulb','#ffe2b0',0.5,emit='#ffd49a',emit_s=22); shd=mat('shd','#20332d',0.4,0.2)
        for px in (-2.3,-0.0): cyl(0.004,0.75,(px,0.22,2.62),blk,verts=8); cyl(0.15,0.14,(px,0.22,2.20),shd,r2=0.035); sphere(0.045,(px,0.22,2.15),em,20); point((px,0.22,2.06),14,'#ffd9a3',0.06)
        # 右奥：お手洗いへの通路
        dk=mat('dk','#d9cdb6',0.92); box((1.1,0.04,2.25),(3.0,1.985,1.125),wood('dr','#8d633d','#684526',0.9,'z',0.5,0.2),0.004); cyl(0.013,0.16,(2.60,1.94,1.05),mat('br','#c9a35a',0.25,1.0)); 
        plant((3.85,1.35,0.0),h=1.25,r=0.36,n=700,seed=9,color='#567a3f',c2='#86a860',leaf=0.055,pot='#d8cfc0',pot_r=0.19,pot_h=0.36)
        hsign(-0.72,-0.10,2.40,1.50,0.45,'hg_order',H); hsign(2.42,0.60,2.36,1.15,0.46,'hg_wc',H)
        area((-0.6,-1.2,2.9),(-0.6,-0.9,0),3.4,70,'#ffe9cc',size_y=2.4); area((2.6,0.2,2.9),(2.6,0.4,0),1.4,22,'#ffe9cc'); area((-1.0,-5.2,2.0),(0.2,0,1.7),3.0,110,'#fff4e2')
        camera((-1.15,-4.55,1.52),(0.62,0,1.72),36)
    else:
        H=3.0; box((14,6,0.1),(0,-1.0,-0.05),mat('fl2','#cfc3ae',0.55,noise=(30,0.04,0.05))); box((14,6,0.1),(0,-1.0,H+0.05),ceil); box((14,0.1,H),(0,0.55,H/2),mat('w2','#efe8da',0.92,noise=(10,0.03,0.3,0.004))); box((14,0.02,0.09),(0,0.49,0.045),mat('hb','#8d6a49',0.6))
        dr_=wood('dr','#a87a4c','#7b5531',0.9,'z',0.5,0.2); box((0.92,0.04,2.05),(2.05,0.49,1.025),dr_,0.004); drf=wood('drf','#6b4a30','#473020',1.0,'z'); box((0.06,0.07,2.12),(1.56,0.47,1.06),drf,0.003); box((0.06,0.07,2.12),(2.54,0.47,1.06),drf,0.003); box((0.92,0.066,0.06),(2.05,0.47,2.09),drf); cyl(0.013,0.16,(1.72,0.45,1.02),mat('br','#c9a35a',0.25,1.0))
        zb=2.2; hsign(0.0,-0.15,zb,1.30,0.52,'hg_wc',H)
        quad(0.70,1.70,(0.12,-0.12,0.85),alphamat('ps',ART('hg_person'),0.8))
        org=mat('org','#ef8a00',0.5); nv=mat('nv','#0f2742',0.5); xa=-0.86; y=-0.15
        rope((xa,y,0.07),(xa,y,zb-0.07),0.013,org)
        for z,a in ((0.07,180),(zb-0.07,0)):
            bpy.ops.mesh.primitive_cone_add(vertices=32,radius1=0.045,depth=0.13,location=(xa,y,z)); o=bpy.context.object; o.rotation_euler=(math.radians(a),0,0); setmat(o,org)
        for i in range(8): box((0.05,0.006,0.008),(xa+0.075+i*0.085-0.03,y,zb),org)
        textc('2.2m以上','NotoSansJP-900.ttf',0.86,0.012,xa-0.60,1.18,y,nv)
        textc('身長170cm','NotoSansJP-900.ttf',0.62,0.012,0.92,0.92,y,nv)
        area((0,-2.2,2.95),(0,-0.6,0),4.5,95,'#fff3e0',size_y=1.6); area((-1.5,-4.8,1.8),(0,0,1.3),3.0,80,'#ffffff')
        camera((-0.30,-5.6,1.45),(0.06,0,1.46),37)
if k=='round':   # 室内で光る丸型（天井からパイプで下げる）
    Q(1600,1200,72,0.72); world('#5a5148',0.55)
    H=3.0; wl=mat('wl','#6f6455',0.92,noise=(10,0.06,0.45,0.004)); blk=mat('blk','#1f2123',0.42,0.35); box((12,0.1,H+0.4),(0,2.6,H/2),wl); box((12,9,0.1),(0,-1.5,-0.05),wood('fl','#7d5635','#563820',0.7,'x',0.45,0.15)); box((12,9,0.1),(0,-1.5,H+0.05),mat('ceil','#8a7864',0.9))
    for i in range(11): box((0.09,9,0.06),(-4.2+i*0.84,-1.5,H-0.03),wood('rb%d'%i,'#8a6039','#5d3e24',0.8,'y',0.5,0.2),0.004)
    sh=wood('sh','#a8743f','#7b5128',0.8,'x'); rnd=random.Random(12)
    for zz in (1.18,1.66,2.14):
        box((5.6,0.30,0.04),(0.3,2.38,zz),sh,0.003); box((5.5,0.02,0.01),(0.3,2.25,zz-0.025),mat('le','#ffe2b0',0.5,emit='#ffcf8a',emit_s=9)); x=-2.4
        while x<3.0:
            c=rnd.choice(['#b9502f','#e6ddcb','#4a6b57','#d9a441','#7d8f9c','#3b3a3c','#f2ede2']); h=rnd.uniform(0.10,0.27); cyl(rnd.uniform(0.04,0.07),h,(x,2.34,zz+0.02+h/2),mat('jr%d%d'%(int(x*100+500),int(zz*100)),c,0.3,coat=0.3),verts=24,bev=0.004); x+=rnd.uniform(0.15,0.27)
        area((0.3,2.18,zz-0.03),(0.3,2.5,zz-0.45),5.0,9,'#ffd39a',size_y=0.05)
    R0=0.30; yaw=-24; z=2.02; X=0.0; Y=-0.2
    m=alphamat('rf',ART('hg_round'),0.35,2.1); ob=[cyl(R0+0.014,0.095,(0,0,0),blk,axis='y',bev=0.006),quad(2*R0,2*R0,(0,-0.0485,0),m),quad(2*R0,2*R0,(0,0.0485,0),m,rot=(0,0,180))]
    for sx in (-1,1): ob.append(cyl(0.0085,H-z-R0+0.03,(sx*0.10,0,(H-z+R0-0.03)/2),mat('pp%d'%sx,'#d5d8dc',0.25,0.95),verts=20))
    ob.append(box((0.32,0.09,0.03),(0,0,H-z-0.015),mat('pb','#d5d8dc',0.3,0.9),0.004)); grp(ob,(X,Y,z),(0,0,yaw))
    # 奥の照明とカウンター
    em=mat('bulb','#ffe2b0',0.5,emit='#ffcf8a',emit_s=26); shd=mat('shd','#20332d',0.4,0.2)
    for px in (1.15,2.05): cyl(0.004,0.9,(px,1.1,2.60),blk,verts=8); cyl(0.17,0.15,(px,1.1,2.10),shd,r2=0.04); sphere(0.05,(px,1.1,2.04),em,20); point((px,1.1,1.95),16,'#ffd19a',0.06)
    box((6,0.6,1.02),(0.8,1.2,0.51),wood('ct','#a87a4c','#7b5531',0.8,'z')); box((6.1,0.72,0.05),(0.8,1.18,1.05),wood('ct2','#c4935f','#94683d',0.8,'x',0.35,0.12),0.006)
    area((0.2,-0.7,1.2),(0.1,0.0,3.0),1.6,30,'#ffe3bd'); area((0,-0.9,2.0),(0,-3,1.4),0.7,10,'#fff0d2'); area((-3,-3.4,2.6),(0.4,1.0,1.4),2.0,34,'#ffe6c8')
    camera((-0.80,-2.55,1.50),(0.16,0.2,2.17),41,dof=(X,Y,z),fstop=1.4)
render('h2-'+k+('-d' if dr else ''))
