# 木の看板。 w_wood.py soba|three|real|print|new|old [d]
import sys,os; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
from woodkit import *; from shop import _bsdf
k=sys.argv[1]; dr=len(sys.argv)>2; reset()
Q=lambda w,h,s,e,look='AgX - Punchy': setup(*((w//2,h//2,20) if dr else (w,h,s)),exposure=e,look=look)
if k=='soba':
    Q(1600,1200,64,0.95)
    world(hdr='pedestrian_overpass_1k.hdr',strength=0.85,rot=200,cam_color='#c9e0f3'); sun((60,0,-40),2.6,2.0,'#ffe9c8')
    plas=mat('plas','#e8dfcd',0.93,noise=(9,0.05,0.4,0.004)); beam=wood('beam','#4b3425','#2f1f15',1.0,'x',0.6,0.35); post=wood('post','#4b3425','#2f1f15',1.0,'z',0.6,0.35)
    char=wood('char','#2f2a27','#1b1715',1.4,'z',0.75,0.7); blk=mat('blk','#1d1e20',0.5,0.4); lat=wood('lat','#6b4a30','#473020',1.0,'z',0.55,0.25)
    box((9,0.2,3.3),(0,0.16,1.65),plas)
    # 柱と梁
    for x in (-2.72,-0.36,1.98): box((0.13,0.15,3.02),(x,0.0,1.51),post,0.006)
    box((5.4,0.16,0.15),(-0.6,-0.005,2.135),beam,0.006); box((6.4,0.17,0.17),(-0.3,-0.005,2.985),beam,0.006)
    # 焼杉の腰壁
    for i in range(15):
        x=-2.60+0.075+i*0.149; box((0.143,0.03,0.90),(x,0.035,0.47),char,0.004)
    box((2.3,0.10,0.05),(-1.54,0.02,0.945),beam,0.004)
    for i in range(16): box((0.143,0.03,2.05),(2.13+i*0.149,0.035,1.03),char,0.004)
    # 窓と戸（格子の向こうに、やわらかい明かり）
    glow=mat('glow','#ffe9c4',0.9,emit='#ffca82',emit_s=1.15); 
    quad(2.2,1.10,(-1.54,0.055,1.52),glow); quad(2.26,2.06,(0.81,0.055,1.03),glow)
    lattice(-2.64,-1.55,0.98,2.05,0.02,lat); lattice(-1.55,-0.44,0.98,2.05,-0.005,lat)
    lattice(-0.29,0.83,0.02,2.05,0.02,lat,rails=(0.62,)); lattice(0.79,1.91,0.02,2.05,-0.012,lat,rails=(0.62,))
    box((2.3,0.16,0.04),(0.81,-0.01,0.02),beam,0.003)
    # ひさし
    tile=mat('tile','#4a4f55',0.55,0.1,noise=(20,0.08,0.2)); ev=[]
    ev.append(box((6.5,0.86,0.035),(0,0,0),wood('evb','#6b4a30','#473020',1.0,'x',0.6,0.3)))
    for i in range(27): ev.append(cyl(0.05,0.90,(-3.2+i*0.246,0,0.045),tile,axis='y',verts=20)); 
    ev.append(box((6.5,0.88,0.03),(0,0,0.032),tile,0.004)); ev.append(box((6.6,0.04,0.10),(0,-0.45,0.02),tile,0.012))
    for i in range(17): ev.append(box((0.045,0.80,0.055),(-3.05+i*0.38,0.02,-0.045),lat,0.003))
    grp(ev,(-0.2,-0.36,3.20),(17,0,0))
    box((9,0.3,2.4),(0,0.2,4.6),plas)
    # 看板：耳付きの一枚板
    rw=realwood('ita','#dcb27c','#c08a55','#8f6036',center=(0.075,0.03),tilt=0.035,freq=62,warp=0.055,rough=0.5,bump=0.35,coat=0.12)
    S=slab(2.16,0.56,0.06,seed=6,wav=0.05,loc=(0.81,-0.085,2.565),m=rw)
    ink=mat('ink','#17130f',0.45); 
    a=textc('木むら','YujiBoku-Regular.ttf',1.16,0.03,1.18,2.565,-0.085-0.06+0.014,ink,fat=0.014); b=textc('そば処','YujiBoku-Regular.ttf',0.56,0.03,0.17,2.55,-0.085-0.06+0.014,ink,fat=0.012)
    carve(S,[a,b],ink)
    for x in (0.0,1.62): box((0.05,0.05,0.30),(x,-0.055,2.36),blk,0.004); box((0.05,0.115,0.014),(x,-0.09,2.315),blk,0.002); rope((x,-0.02,2.86),(x,-0.115,2.79),0.006,blk)
    # のれん
    noren(-0.02,1.64,2.035,0.68,-0.13,[None,'nr_ki','nr_mu','nr_ra',None] if False else ['nr_ki','nr_mu','nr_ra'],lat,color='#23345c',seed=4)
    for x in (-0.12,1.74): box((0.03,0.13,0.03),(x,-0.08,2.045),blk,0.002)
    # 地面・踏み石・植木
    pave=tiles('pave','#a9a49b','#979188','#7f7a71',w=0.45,h=0.30,offset=0.5,msize=0.007); box((20,6,0.14),(0,-2.9,-0.07),pave)
    box((1.9,0.50,0.10),(0.81,-0.36,0.03),mat('st','#8d8a86',0.85,noise=(12,0.10,0.5,0.004)),0.02)
    gr=mat('gr','#6f6b64',0.95,noise=(55,0.35,1.0,0.012)); box((2.3,0.28,0.05),(-1.54,-0.17,0.01),gr)
    plant((-2.36,-0.30,0.0),h=1.25,r=0.32,n=620,seed=31,color='#567a3f',c2='#86a860',leaf=0.05,pot='#3d4144',pot_r=0.18,pot_h=0.36)
    plant((2.74,-0.34,0.0),h=0.95,r=0.30,n=560,seed=12,color='#4f7440',c2='#7fa35c',leaf=0.045,pot='#7a6a58',pot_r=0.17,pot_h=0.34)
    # 縁台
    bn=wood('bn','#a87a4c','#7b5531',1.0,'x',0.6,0.3)
    for i in range(3): box((1.15,0.115,0.032),(-1.36,-0.66+i*0.125,0.41),bn,0.004)
    for x in (-1.82,-0.90): box((0.05,0.34,0.38),(x,-0.535,0.20),bn,0.004)
    # 行灯
    fw=wood('fw','#3a2a20','#221812',1.0,'z',0.55,0.2); an=mat('an','#fff',0.8,img=ART('an_soba'),emit='#fff',emit_s=0.55,emit_img=True)
    A=[box((0.32,0.32,0.05),(0,0,0.10),fw,0.004),box((0.32,0.32,0.03),(0,0,0.83),fw,0.004)]
    for sx in (-1,1):
        for sy in (-1,1): A.append(box((0.03,0.03,0.86),(sx*0.145,sy*0.145,0.43),fw,0.003))
    for r_,p in ((0,(0,-0.142,0.47)),(-90,(-0.142,0,0.47)),(90,(0.142,0,0.47))): A.append(quad(0.27,0.68,p,an,rot=(0,0,r_)))
    grp(A,(2.02,-0.62,0.0),(0,0,-14))
    # 隣の建物
    box((3,5,7),(-4.95,2.55,3.5),mat('nb','#a59e93',0.9)); box((3,5,7),(6.1,2.6,3.5),mat('nb2','#8d8a88',0.9))
    area((-2.6,-3.6,2.4),(0.8,0,2.4),1.8,70,'#fff1dc'); area((0.81,-0.5,1.9),(0.81,-1.2,0),1.4,8,'#ffd9a0',size_y=0.3)
    camera((-1.42,-4.55,1.46),(0.70,0,1.83),42)
elif k=='three':   # 文字の入れ方：彫る／塗る・印刷する／立体文字を付ける
    Q(1500,1200,64,0.55)
    world('#f3efe8',0.55); wall=mat('wl','#ddd3c2',0.93,noise=(8,0.05,0.45,0.005)); box((8,0.1,6),(0,0.05,0),wall)
    ivory=mat('iv','#fffaf0',0.5); F='ShipporiMincho-ExtraBold.ttf'; T='こもれび珈琲'; W,H,D=1.62,0.40,0.036; pin=mat('pin','#2a2c2f',0.35,0.8)
    for i,z in enumerate((0.50,0.0,-0.50)):
        rf=bpy.data.objects.new('r',None); link(rf); rf.location=(0.35*i,0,z)
        rw=realwood('b%d'%i,'#9a6a42','#7d5232','#583621',center=(0.05+0.02*i,0.05-0.05*i),tilt=0.04-0.02*i,freq=58,warp=0.05,rough=0.55,bump=0.3,coat=0.08,ref=rf)
        b=box((W,D,H),(0,-0.012-D/2,z),rw,0.004); f=-0.012-D
        if i==0: carve(b,[textc(T,F,1.22,0.03,0,z,f+0.017,ivory,spacing=1.06,fat=0.004)],ivory)
        if i==1: textc(T,F,1.22,0.0008,0,z,f+0.0002,ivory,spacing=1.06,fat=0.004)
        if i==2: textc(T,F,1.22,0.024,0,z,f,ivory,side=mat('ivs','#efe7d6',0.6),spacing=1.06,fat=0.004)
    sun((66,0,-64),4.6,0.6,'#ffeccd'); area((2.2,-2.4,0.4),(0,0,0),1.6,12,'#e8f0ff')
    camera((-1.75,-4.10,0.62),(-0.02,0,-0.012),75)
elif k in ('real','print'):   # 角を近くで：本物の木／木目を印刷したアルミ複合板
    Q(1200,900,72,0.40)
    world('#f3efe8',0.6); wall=mat('wl','#d9d4ca',0.93,noise=(16,0.04,0.35,0.003)); box((4,0.1,3),(0,0.05,0),wall)
    ivory=mat('iv','#fffaf0',0.5); W,H=0.90,0.60; cx,cz=-W/2,H/2; F='ShipporiMincho-ExtraBold.ttf'; rf=bpy.data.objects.new('r',None); link(rf); rf.location=(-0.2,0,0.20)
    kw=dict(center=(0.035,0.03),tilt=0.05,freq=105,warp=0.035,ref=rf)
    if k=='real':
        D=0.036; g=0.006; rw=realwood('b','#c4915b','#a8743f','#7a4d2a',rough=0.62,bump=0.45,bdist=0.0012,**kw); b=box((W,D,H),(cx,-g-D/2,cz),rw,0.0035); f=-g-D
        carve(b,[textc('琲',F,None,0.03,-0.205,0.225,f+0.011,ivory,height=0.27,fat=0.006),textc('珈',F,None,0.03,-0.52,0.225,f+0.011,ivory,height=0.27,fat=0.006)],ivory)
    else:
        g=0.006; y=-g; alu=mat('alu','#d9dcdf',0.28,1.0); core=mat('core','#17181a',0.6); rw=realwood('b','#c4915b','#a8743f','#7a4d2a',rough=0.34,bump=0,coat=0.35,**kw)
        for t,m in ((0.0004,alu),(0.0022,core),(0.0004,alu),(0.0003,rw)): b=box((W,t,H),(cx,y-t/2,cz),m); y-=t
        for a,b_ in (('琲',-0.205),('珈',-0.52)): textc(a,F,None,0.0002,b_,0.225,y,ivory,height=0.27,fat=0.006)
    sun((52,0,34),3.0,1.2,'#ffeccd'); area((1.2,-1.0,0.9),(0,0,0.2),0.8,7,'#ffffff'); area((-1.4,-1.6,0.6),(-0.2,0,0.2),1.0,8,'#e8f0ff')
    camera((0.50,-0.60,0.33),(-0.125,-0.01,0.185),47)
elif k in ('new','old'):   # 同じ看板の、新しいときと、手入れをしないまま3年たったとき
    Q(1200,900,72,0.50); old=k=='old'
    world(hdr='pedestrian_overpass_1k.hdr',strength=0.8,rot=200); wall=mat('wl','#e2d9c9',0.93,noise=(8,0.06,0.45,0.005)); box((8,0.1,6),(0,0.05,0),wall)
    W,H,D=1.42,0.46,0.040; F='ShipporiMincho-ExtraBold.ttf'; rf=bpy.data.objects.new('r',None); link(rf); rf.location=(0.1,0,0); f=-0.03-D; pin=mat('pin','#2a2c2f' if not old else '#5b3a26',0.4 if not old else 0.9,0.8 if not old else 0.2)
    kw=dict(center=(0.05,0.03),tilt=0.035,freq=60,warp=0.055,ref=rf)
    if old: rw=realwood('b','#a59c90','#857b6f','#574e45',rough=0.92,bump=0.9,fiber=0.42,broad=0.42,bdist=0.003,**kw)
    else: rw=realwood('b','#b67d4a','#96612f','#6c4221',rough=0.42,bump=0.28,coat=0.22,**kw)
    b=box((W,D,H),(0,-0.03-D/2,0),rw,0.005)
    if old:
        iv=mat('iv','#c9c1b2',0.9); nt=iv.node_tree; bs=_bsdf(iv); n=nt.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=22; n.inputs['Detail'].default_value=9; n.inputs['Roughness'].default_value=0.7; tc=nt.nodes.new('ShaderNodeTexCoord'); mp=nt.nodes.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value=(0.5,1.6,1.6); nt.links.new(tc.outputs['Object'],mp.inputs[0]); nt.links.new(mp.outputs[0],n.inputs[0])
        cr=nt.nodes.new('ShaderNodeValToRGB'); cr.color_ramp.elements[0].position=0.43; cr.color_ramp.elements[1].position=0.53; nt.links.new(n.outputs[0],cr.inputs[0]); nt.links.new(cr.outputs[0],bs.inputs['Alpha'])
    else: iv=mat('iv','#fffaf0',0.5)
    textc('こもれび珈琲',F,1.10,0.0012,0,0.03,f+0.0002,iv,spacing=1.06,fat=0.004); textc('自家焙煎',F,0.36,0.0012,0,-0.155,f+0.0002,iv,spacing=1.2,fat=0.004)
    for sx in (-1,1):
        for sz in (-1,1): cyl(0.009,0.006,(sx*(W/2-0.05),f-0.003,sz*(H/2-0.05)),pin,axis='y',bev=0.0015,verts=24)
    if old:
        blk=mat('ck','#1f1a16',0.95); rnd=random.Random(5)
        for sx,z,l in ((-1,0.135,0.36),(-1,-0.07,0.52),(1,0.075,0.42),(1,-0.165,0.27),(-1,0.02,0.20)):   # 端からの割れ
            P=[(sx*(W/2+0.002)-sx*l*t,f+0.0012,z+0.010*math.sin(5*t+z*40)+rnd.uniform(-0.003,0.003)) for t in [i/9 for i in range(10)]]
            for i,(p,q) in enumerate(zip(P,P[1:])): rope(p,q,0.0036*(1-i/9.5),blk,verts=8)
        st=mat('stn','#6b5542',0.95); nt=st.node_tree; bs=_bsdf(st)   # 釘から垂れたさび・壁の汚れ
        tc=nt.nodes.new('ShaderNodeTexCoord'); sp=nt.nodes.new('ShaderNodeSeparateXYZ'); nt.links.new(tc.outputs['UV'],sp.inputs[0]); u=nt.nodes.new('ShaderNodeMath'); u.operation='PINGPONG'; u.inputs[1].default_value=0.5; nt.links.new(sp.outputs[0],u.inputs[0]); a=nt.nodes.new('ShaderNodeMath'); a.operation='MULTIPLY'; nt.links.new(u.outputs[0],a.inputs[0]); nt.links.new(sp.outputs[1],a.inputs[1]); c=nt.nodes.new('ShaderNodeMath'); c.operation='MULTIPLY'; c.inputs[1].default_value=0.85; nt.links.new(a.outputs[0],c.inputs[0]); nt.links.new(c.outputs[0],bs.inputs['Alpha'])
        for x,w,l in ((-W/2+0.05,0.05,0.34),(W/2-0.05,0.055,0.42),(-0.22,0.10,0.30),(0.30,0.14,0.36),(0.52,0.05,0.22),(-0.48,0.06,0.26)): quad(w,l,(x,-0.0015,-H/2-l/2+0.004),st)
        for sx in (-1,1):
            for sz in (-1,1): quad(0.026,0.12,(sx*(W/2-0.05),f-0.0008,sz*(H/2-0.05)-0.062),st)
    sun((50,0,-34),3.0,1.2,'#ffeccd'); area((1.6,-2.0,0.6),(0,0,0),1.4,12,'#e8f0ff')
    camera((-0.72,-2.05,0.20),(-0.01,0,-0.045),50)
render('w-'+k+('-d' if dr else ''))
