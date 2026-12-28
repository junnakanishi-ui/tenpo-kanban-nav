# メニュー看板・値段の書きかえの場面。 m_menu.py shop|bad|good|places|board|patch [d]
import sys,os; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
import shop; from shop import *
k=sys.argv[1]; dr=len(sys.argv)>2; reset()
ART=lambda n: os.path.join(R,'art',n+'.png')
Q=lambda w,h,s,e: setup(*((w//2,h//2,20) if dr else (w,h,s)),exposure=e,look='AgX - Punchy')
def art(n,rough=0.5,spec=0.25): return mat('a_'+n,'#fff',rough,img=ART(n),spec=spec)
def grp(obs,loc,rot=(0,0,0)):
    g=bpy.data.objects.new('g',None); link(g)
    for o in obs: o.parent=g
    g.location=loc; g.rotation_euler=[math.radians(a) for a in rot]; return g
def kill(x0,x1,y0,y1,z0,z1):
    """build() が置いた植木などを、範囲を決めて取り除く"""
    bpy.context.view_layer.update()
    for o in list(bpy.data.objects):
        if o.type!='MESH': continue
        c=[o.matrix_world@Vector(v) for v in o.bound_box]; m=sum(c,Vector())/8
        if x0<m.x<x1 and y0<m.y<y1 and z0<m.z<z1: bpy.data.objects.remove(o)
# 棚のパンを、酒瓶と器に
vr=random.Random(11)
def eatery():
    bt=[mat('bt%d'%i,c,0.18) for i,c in enumerate(('#2f4a35','#5a3a22','#3d5a6b','#7a2a20'))]; bw=[mat('bw%d'%i,c,0.3) for i,c in enumerate(('#b3372a','#f2ece0','#2b3b55'))]; lb=mat('lb','#f6f0e2',0.8)
    def vessel(x,y,z,l,r,m,rot=0):
        b=z-r-0.012
        if z>1.05: hh=vr.uniform(0.19,0.23); q=vr.choice(bt); cyl(0.036,hh,(x,y,b+hh/2),q,bev=0.008,verts=32); cyl(0.013,0.075,(x,y,b+hh+0.032),q,verts=20); cyl(0.0365,0.075,(x,y,b+hh*0.42),lb,verts=32)
        else: cyl(0.034,0.048,(x,y,b+0.024),vr.choice(bw),r2=0.072,bev=0.003,verts=40)
    shop.loaf=vessel
def stand(x,y,yaw,face,w=0.594,h=0.836,tilt=11.5):
    """開いて置くA型（黒い枠・A1）"""
    fr=mat('fr','#1d1e20',0.32,0.1); dark=mat('dk','#1a1b1d',0.6); g=bpy.data.objects.new('g',None); link(g); f=0.032; T=(h+2*f)+0.20
    for side in(1,-1):
        p=bpy.data.objects.new('p',None); link(p); p.parent=g; p.location=(0,0,T*math.cos(math.radians(tilt))+0.005); p.rotation_euler=(math.radians(-tilt*side),0,0); zc=-(f+h/2)
        obs=[quad(w,h,(0,-0.0085*side,zc),face,rot=(0,0,0 if side==1 else 180)),box((w,0.010,h),(0,0,zc),dark),box((f,0.026,T),(-(w/2+f/2),0,-T/2),fr,0.004),box((f,0.026,T),((w/2+f/2),0,-T/2),fr,0.004),
             box((w+2*f,0.026,f),(0,0,-f/2),fr,0.004),box((w+2*f,0.026,f),(0,0,-(f+h+f/2)),fr,0.004),box((w,0.018,0.022),(0,0,-T+0.075),fr,0.003)]
        for sx in(-1,1): obs.append(cyl(0.014,0.012,(sx*(w/2+f/2),0,-T+0.004),dark,verts=16))
        for o in obs: o.parent=p
    for sx in(-1,1): o=box((0.010,0.62*T*math.sin(math.radians(tilt))*2,0.020),(sx*(w/2+0.036),0,T*0.38),fr,0.002); o.parent=g
    g.location=(x,y,0); g.rotation_euler=(0,0,math.radians(yaw)); return g
def name_plate():
    w=4.55; h=w*640/3000*0.88; box((w,0.03,h),(-0.40,-0.055,3.11),mat('np','#22304a',0.5),0.004); quad(w-0.01,h-0.01,(-0.40,-0.0712,3.11),art('mn_name',0.42))
def wall_board(n,w,h,x,z,col='#c9ccd0',y=-0.012,t=0.022,edge=0.026,metal=0.85):
    """枠つきの額・板を壁に"""
    fr=mat('wf_'+n,col,0.32,metal); box((w,0.014,h),(x,y,z),mat('wb_'+n,'#e8e6e0',0.6)); quad(w,h,(x,y-0.0085,z),art(n,0.42))
    for s in(-1,1): box((edge,t,h+2*edge),(x+s*(w/2+edge/2),y-0.004,z),fr,0.004); box((w,t,edge),(x,y-0.004,z+s*(h/2+edge/2)),fr,0.004)
if k in('shop','bad','good','parts'):
    eatery(); Q(1600,1000,60,0.90) if k=='shop' else Q(1600,1200,60,0.92) if k=='parts' else Q(1200,1200,56,0.92); build('day'); name_plate()
    F=art('mn_bad' if k=='bad' else 'mn_good')
    if k=='shop':
        stand(-0.40,-1.62,-14,F); camera((-1.05,-4.85,1.16),(0.30,-0.4,0.83),36.5,dof=(-0.40,-1.75,0.6),fstop=2.0)
    elif k=='parts':   # 面に番号を置いて説明する図。面を大きく、右に少し余白
        stand(0.02,-1.62,-9,F); camera((-0.10,-3.62,0.78),(0.11,-1.45,0.595),55,dof=(0.02,-1.76,0.6),fstop=2.8)
    else:
        stand(0.06,-1.62,-13,F); camera((-0.34,-3.42,0.86),(0.06,-1.45,0.560),50,dof=(0.05,-1.72,0.6),fstop=2.0)
elif k=='places':
    eatery(); Q(1600,1000,64,0.88); build('day'); name_plate(); kill(0.45,1.2,-0.8,-0.05,0,2.0); kill(2.3,2.95,-0.8,-0.05,0,1.3); kill(-3.75,-3.0,-0.8,-0.05,0,1.3)
    # 1 のぼり 2 窓の文字 3 スタンド看板 4 壁の額 5 黒板
    wh=mat('pole','#f4f4f2',0.3); tk=mat('tank','#eceef0',0.4); o=[cyl(0.0125,2.40,(0,0,1.28),wh,verts=20),cyl(0.0095,0.68,(0.32,0,2.46),wh,axis='x',verts=16),cyl(0.225,0.16,(0,0,0.085),tk,bev=0.035,verts=72),cyl(0.030,0.10,(0,0,0.20),tk,bev=0.004)]
    o.append(cloth(0.60,1.80,(0.325,0,1.53),mat('nb','#fff',0.72,img=ART('nb_lunch3'),sheen=0.25),0.040,1.05,pin='left',seed=4,nx=70,nz=70)); grp(o,(-3.42,-0.80,0),(0,0,8))
    m=alphamat('win',ART('mn_win'),0.45,0.42); quad(1.62,1.62*860/2400,(-1.80,0.045,1.62),m)
    stand(-0.62,-1.02,-9,art('mn_good'))
    wall_board('mn_case',0.594,0.840,0.80,1.50)
    wd=wood('bf','#9a6638','#6a4122',1.0,'z'); W,H=0.50,0.68; X,Z=2.63,1.44; box((W,0.014,H),(X,-0.02,Z),mat('bb','#26302b',0.8)); quad(W,H,(X,-0.0275,Z),art('mn_black',0.75,0.15))
    for s in(-1,1): box((0.03,0.026,H+0.06),(X+s*(W/2+0.015),-0.022,Z),wd,0.004); box((W,0.026,0.03),(X,-0.022,Z+s*(H/2+0.015)),wd,0.004)
    camera((-1.45,-7.75,1.52),(-0.47,0,1.60),37)
elif k=='mstand':   # 入口に立てるメニュースタンド（通販の案内用）
    eatery(); Q(1440,900,64,0.92); build('day'); name_plate()
    bk=mat('ms','#1f2022',0.35,0.2); al=mat('msa','#c9ccd0',0.28,0.9); X,Y=0.10,-1.35
    obs=[box((0.44,0.36,0.022),(0,0,0.011),bk,0.006),cyl(0.019,0.94,(0,0.02,0.49),al,verts=40),cyl(0.034,0.03,(0,0.02,0.035),al,bev=0.004,verts=40)]
    w,h=0.297,0.420; p=bpy.data.objects.new('p',None); link(p); p.location=(0,0.02,1.02); p.rotation_euler=(math.radians(-48),0,0)
    hd=[box((w+0.05,0.020,h+0.05),(0,0.006,0),bk,0.008),quad(w,h,(0,-0.0050,0),art('mn_case',0.30,0.45)),box((w+0.05,0.030,0.016),(0,-0.012,-(h/2+0.014)),al,0.003)]
    for o in hd: o.parent=p
    grp(obs+[p],(X,Y,0),(0,0,-14)); camera((-0.70,-3.75,1.42),(0.22,-1.0,0.70),47,dof=(0.1,-1.38,1.0),fstop=2.2)
elif k=='pframe':   # ポスターを差し替える額（上と右の枠を開いたところ）
    eatery(); Q(1440,900,64,0.92); build('day'); name_plate(); kill(0.45,1.2,-0.8,-0.05,0,2.0)
    w,h,X,Z=0.594,0.840,0.80,1.46; e=0.030; fr=mat('pf','#c9ccd0',0.28,0.9); bk=mat('pfb','#e9e7e1',0.6)
    box((w+2*e,0.012,h+2*e),(X,-0.006,Z),bk,0.003)
    # 紙は右上の角が少し浮いている
    n=40; v=[];f=[];U=[]; m=art('mn_case',0.42,0.35)
    for j in range(n+1):
        for i in range(n+1):
            u,q=i/n,j/n; d=max(0,(u-0.62)+(q-0.72)); lift=0.34*d*d*2.2
            v.append((X-w/2+u*w-0.10*d*d,-0.0145-lift,Z-h/2+q*h-0.05*d*d)); U.append((u,q))
    for j in range(n):
        for i in range(n): a=j*(n+1)+i; f.append((a,a+1,a+n+2,a+n+1))
    me=bpy.data.meshes.new('pp'); me.from_pydata(v,[],f); uv=me.uv_layers.new(name='UVMap')
    for p in me.polygons:
        p.use_smooth=True
        for li in p.loop_indices: uv.data[li].uv=U[me.loops[li].vertex_index]
    setmat(link(bpy.data.objects.new('pp',me)),m)
    box((e,0.020,h+2*e),(X-w/2-e/2,-0.016,Z),fr,0.005); box((w,0.020,e),(X,-0.016,Z-h/2-e/2),fr,0.005)   # 閉じた枠
    box((0.020,e*1.15,h),(X+w/2+e-0.006,-0.012-e*0.6,Z),fr,0.005,rot=(0,0,-14)); box((w,e*1.15,0.020),(X,-0.012-e*0.6,Z+h/2+e-0.006),fr,0.005,rot=(14,0,0))   # 開いた枠
    camera((0.22,-1.72,1.56),(0.84,0,1.50),40,dof=(0.8,-0.03,1.5),fstop=3.2)
else:   # 値段の板。board=全体、patch=新しい値段を上から貼っているところ
    S=0.80; W,H=1.0*S,1.2*S; X,Z=0.80,1.46; px=lambda u,v:(X+(u/1500-0.5)*W,Z+(0.5-v/1800)*H)   # 印刷面の画素→壁の位置
    eatery(); Q(1200,1200,60,0.90) if k in('board','now') else Q(1600,1000,72,0.90); build('day'); kill(0.45,1.2,-0.8,-0.05,0,2.0)
    n='tx_new' if k=='board' else 'tx_old'; wall_board(n,W,H,X,Z,'#8a5a34',metal=0.0,edge=0.030,t=0.030)
    if k in('board','now'): camera((0.30,-2.12,1.50),(0.83,0,1.470),50,dof=(0.8,-0.02,1.46),fstop=2.8)
    else:
        yb=-0.012-0.0085; SW,SH=0.224,0.224*400/840; wb=mat('stb','#f3efe4',0.7)
        def sticker(i,curl=0):
            cx,cz=px(1264,470+i*258+100); m=art('tx_s%d'%(i+1),0.38,0.4); y0=yb-0.0012
            if not curl:
                box((SW,0.0008,SH),(cx,y0+0.0004,cz),wb); quad(SW,SH,(cx,y0-0.0002,cz),m); return
            nx=120; u0=0.27; r=0.050; v=[];f=[];uvs=[]
            for i_ in range(nx+1):
                u=i_/nx; s=u*SW; a0=u0*SW
                if s<=a0: x_,y_=s,0
                else: a=(s-a0)/r; x_,y_=a0+r*math.sin(a),-r*(1-math.cos(a))
                for q in(0,1): v.append((cx-SW/2+x_,y0+y_,cz-SH/2+q*SH)); uvs.append((u,q))
            for i_ in range(nx): f.append((2*i_,2*i_+2,2*i_+3,2*i_+1))
            for back in(0,1):
                me=bpy.data.meshes.new('st'); vv=[(a,b+(0.0007 if back else 0),c) for a,b,c in v]; me.from_pydata(vv,[],f); uv=me.uv_layers.new(name='UVMap')
                for p in me.polygons:
                    p.use_smooth=True
                    for li in p.loop_indices: uv.data[li].uv=uvs[me.loops[li].vertex_index]
                setmat(link(bpy.data.objects.new('st',me)),wb if back else m)
        sticker(0); sticker(1); sticker(2,1)
        cx,cz=px(1010,470+258*1.55+100); camera((0.40,-1.46,1.44),(cx-0.045,0,cz+0.012),50,dof=(cx+0.05,-0.03,cz),fstop=3.2)
render('m-'+k+('-d' if dr else ''))
