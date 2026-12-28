# usage: n_nobori.py <key> [draft]  — 業種別ののぼり（背景はぼかした街並み）
import sys,os; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
from shop import *
ART=lambda n: os.path.join(R,'art',n+'.png')
key=sys.argv[1]; dr=len(sys.argv)>2
SET={ # 旗3枚, 背景, 背景の色
 'lunch':(('nb_lunch1','nb_lunch2','nb_lunch1'),'shop'),
 'ramen':(('nb_ramen1','nb_ramen2','nb_ramen3'),'shop'),
 'juku':(('nb_juku1','nb_juku2','nb_juku1'),'office'),
 'school':(('nb_school1','nb_school2','nb_school1'),'house'),
 'house':(('nb_house1','nb_house2','nb_house1'),'house'),
 'seitai':(('nb_seitai1','nb_seitai2','nb_seitai1'),'office'),
 'ready':(('nb_eigyo','nb_take','nb_open'),'office'),
 'event':(('nb_ichi1','nb_ichi2','nb_ichi1','nb_ichi2','nb_ichi1'),'park'),
 'large':(('nb_ichi1','nb_ichi2'),'park'),
 'both':(('nb_lunch1','nb_lunch1'),'office'),
}
arts,bg=SET[key]
reset(); W,H,S=(720,540,20) if dr else (1440,1080,56)
setup(W,H,S,exposure=0.92,look='AgX - Punchy')
wh=mat('pole','#f4f4f2',0.3); tankm=mat('tank','#eceef0',0.4); lp=mat('lp','#fbf6ea',0.8); capm=mat('cap','#2f7fc4',0.4)
def nobori(x,y,art,seed,yaw=0,s=1.0,mirror=False,w=0.60,h=1.80):
    """s=1 が規格サイズ（60×180cm）。原点はポールの足元"""
    grp=bpy.data.objects.new('g',None); link(grp); zc=(2.46-0.03-h/2) if s==1 else (2.46-0.03-h/2)
    obs=[cyl(0.0125,2.40,(0,0,1.28),wh,verts=20),cyl(0.0095,0.68,(0.32,0,2.46),wh,axis='x',verts=16),sphere(0.017,(0,0,2.485),wh,16),
         cyl(0.225,0.16,(0,0,0.085),tankm,bev=0.035,verts=72),cyl(0.030,0.10,(0,0,0.20),tankm,bev=0.004),cyl(0.026,0.022,(0.12,-0.07,0.172),capm,bev=0.004)]
    m=mat('nb%s%d'%(art,seed),'#fff',0.72,img=ART(art),sheen=0.25); b=[n for n in m.node_tree.nodes if n.type=='BSDF_PRINCIPLED'][0]
    b.inputs['Transmission Weight'].default_value=0.0; b.inputs['Subsurface Weight'].default_value=0.0
    c=cloth(w,h,(0.025+w/2,0,zc),m,0.040,1.05,pin='left',seed=seed,yaw=0,nx=70,nz=70); obs.append(c)
    if mirror:   # 片面印刷を裏から見たところ：左右が逆・少し薄い
        for l in c.data.uv_layers[0].data: l.uv.x=1-l.uv.x
        mx=m.node_tree.nodes.new('ShaderNodeMix'); mx.data_type='RGBA'; mx.inputs[0].default_value=0.26; mx.inputs[7].default_value=srgb('#f6e3df')
        t=[n for n in m.node_tree.nodes if n.type=='TEX_IMAGE'][0]; m.node_tree.links.new(t.outputs[0],mx.inputs[6]); m.node_tree.links.new(mx.outputs[2],b.inputs['Base Color'])
    for z in (zc-h/2+0.06,zc-h/4,zc,zc+h/4,zc+h/2-0.07): obs.append(cyl(0.0165,0.042,(0,0,z),lp,verts=16))
    for xx in (0.14,0.48): obs.append(cyl(0.0135,0.04,(xx,0,2.46),lp,axis='x',verts=16))
    for o in obs: o.parent=grp
    grp.location=(x,y,0); grp.rotation_euler=(0,0,math.radians(yaw)); grp.scale=(s,s,s); return grp
# ---- 光
world(hdr='pedestrian_overpass_1k.hdr',strength=0.95,rot=200,cam_color='#c4e0f6'); sun((50,0,-30),3.3,1.6,'#fff0d8')
pave=tiles('pave','#bdb6ab','#aaa398','#908a80',w=0.3,h=0.3,offset=0.0,msize=0.006)
def bldg(x,y,w,d,h,col,win='#5d7486',rows=3,cols=4,wh_=(0.95,1.15)):
    box((w,d,h),(x,y+d/2,h/2),mat('bl%d'%int(abs(x*7+y*13)),col,0.9)); gm=mat('gw%d'%int(abs(x*7+y*13)),win,0.12,0.2)
    for r in range(rows):
        for c in range(cols): box((wh_[0],0.05,wh_[1]),(x-w/2+(c+0.5)*w/cols,y-0.01,1.6+r*2.9),gm)
if bg=='shop':
    # 食堂・ラーメン店なので、棚のパンを酒瓶と器に差し替える
    import shop; vr=random.Random(11)
    bt=[mat('bt%d'%i,c,0.18) for i,c in enumerate(('#2f4a35','#5a3a22','#3d5a6b','#7a2a20'))]; bw=[mat('bw%d'%i,c,0.3) for i,c in enumerate(('#b3372a','#f2ece0','#2b3b55'))]; lb=mat('lb','#f6f0e2',0.8)
    def vessel(x,y,z,l,r,m,rot=0):
        b=z-r-0.012
        if z>1.05 and vr.random()<0.62:
            h=vr.uniform(0.19,0.23); k=vr.choice(bt); cyl(0.036,h,(x,y,b+h/2),k,bev=0.008,verts=32); cyl(0.013,0.075,(x,y,b+h+0.032),k,verts=20); cyl(0.0365,0.075,(x,y,b+h*0.42),lb,verts=32)
        else:
            k=vr.choice(bw)
            for i in range(vr.randint(2,4) if z>1.05 else 1): cyl(0.034,0.048,(x,y,b+0.024+i*0.024),k,r2=0.072,bev=0.003,verts=40)
    shop.loaf=vessel; build_loc=build('day')
elif bg=='office':   # 白い壁・大きな窓・緑の庇のある店舗
    box((30,12,0.14),(0,2.0,-0.07),pave); wall=mat('w','#ece8e0',0.9,noise=(14,0.04,0.3,0.003)); box((14,0.3,4.6),(0,4.15,2.3),wall); blk=mat('bk','#2a2d31',0.4,0.3)
    acc=mat('acc','#2f6f8f' if key in('juku','ready','both') else '#2f8f86',0.5); box((14,0.10,0.62),(0,3.97,3.15),acc)
    for x in (-4.4,-1.6,1.9,4.7):
        frame(x-1.15,x+1.15,0.35,2.55,3.98,0.06,0.08,blk); box((2.2,0.02,2.1),(x,4.02,1.45),mat('gl%d'%int(x*3+30),'#6d8794',0.06,0.35)); box((2.2,0.02,0.75),(x,4.00,0.80),mat('fr%d'%int(x*3+30),'#e9f0f0',0.7)); [box((0.5,0.02,0.7),(x-0.75+k*0.75,4.0,1.75),mat('po%d%d'%(int(x*3+30),k),('#f0b44c','#e8e2d4','#5fa8a0')[k],0.7)) for k in range(3)]
    plant((-3.0,3.45,0),h=1.2,r=0.36,n=600,seed=3,color='#6f8560',c2='#97a883',pot='#4a4d50',pot_r=0.19,pot_h=0.36); plant((3.3,3.45,0),h=1.0,r=0.34,n=600,seed=5,color='#5a7747',c2='#87a266',pot='#c9b79c',pot_r=0.18,pot_h=0.34)
elif bg=='house':    # 新しい住宅と庭
    box((40,3.4,0.14),(0,-0.3,-0.07),pave); box((40,30,0.12),(0,16.4,-0.075),mat('gr','#7fa35a',0.95,noise=(40,0.3,0.6,0.02)))
    wa=mat('hw','#f4f1ea',0.9); wb=wood('hb','#8a5a36','#6b4327',1.0,'x'); rf=mat('rf','#3c4148',0.6); gl=mat('hg','#6f8ba0',0.08,0.3); fr=mat('hf','#2b2e33',0.4)
    def house(x,y,s=1.0,flip=1):
        box((6.4*s,5*s,5.2*s),(x,y+2.5*s,2.6*s),wa); box((2.6*s,5.05*s,5.2*s),(x-1.9*s*flip,y+2.45*s,2.6*s),wb)
        me=bpy.data.meshes.new('gb'); me.from_pydata([(x+a*s,b,c*s) for b in (y,y+5*s) for a,c in ((-3.2,5.19),(3.2,5.19),(0,6.33))],[],[(0,1,2),(3,5,4),(0,2,5,3),(1,4,5,2),(0,3,4,1)]); setmat(link(bpy.data.objects.new('gb',me)),wa)
        for sg in (-1,1): box((3.9*s,6.0*s,0.16*s),(x+sg*1.75*s,y+2.5*s,5.75*s),rf,rot=(0,sg*20,0))
        for (wx,wz,ww,wh2) in ((1.5,1.35,2.2,1.9),(1.5,4.0,1.6,1.1),(-1.9,4.0,1.3,1.1)): box((ww*s,0.06,wh2*s),(x+wx*s*flip,y-0.03,wz*s),fr); box(((ww-0.12)*s,0.04,(wh2-0.12)*s),(x+wx*s*flip,y-0.06,wz*s),gl)
        box((1.0*s,0.08,2.1*s),(x-1.9*s*flip,y-0.05,1.05*s),mat('dr','#4d3423',0.5))
    house(-2.6,6.5); house(5.2,8.5,1.05,-1); house(-11.0,10,1.0,-1)
    for i,(x,y) in enumerate(((1.3,4.6),(-6.6,5.6),(2.2,5.4),(9.0,6.0))): plant((x,y,-0.1),h=1.7,r=0.62,n=1300,seed=20+i,color='#5f8a45',c2='#86ab62',pot='#7a6a55',pot_r=0.12,pot_h=0.15,leaf=0.07)
elif bg=='park':
    box((60,60,0.12),(0,20,-0.06),mat('gr','#86aa5d',0.95,noise=(40,0.3,0.6,0.02))); 
    for i in range(9): 
        x=-14+i*3.6; plant((x,15+(i%3)*2,-0.1),h=5.0,r=2.1,n=2600,seed=40+i,color='#5b8743',c2='#7fa659',pot='#6b5a45',pot_r=0.2,pot_h=0.3,leaf=0.2)
    for i,(x,c) in enumerate(((-6.0,'#e9e4d6'),(-2.4,'#d9694a'),(1.4,'#efe9dc'),(5.0,'#3f8f88'),(8.6,'#e9c05a'))):   # 出店のテント
        tm=mat('tn%d'%i,c,0.7); box((2.7,2.4,0.07),(x,10.2,2.35),tm); me=bpy.data.meshes.new('t'); me.from_pydata([(-1.35,-1.2,0),(1.35,-1.2,0),(1.35,1.2,0),(-1.35,1.2,0),(0,0,0.95)],[],[(0,1,4),(1,2,4),(2,3,4),(3,0,4)]); o=link(bpy.data.objects.new('t',me)); o.location=(x,10.2,2.35); setmat(o,tm)
        for sx in (-1.3,1.3): cyl(0.03,2.35,(x+sx,9.05,1.17),wh,verts=10)
        box((2.3,0.6,0.85),(x,9.5,0.42),mat('tb%d'%i,'#c79a63',0.8)); box((2.6,0.05,1.5),(x,11.3,1.2),mat('ts%d'%i,'#f3efe6',0.8))
# ---- のぼりの配置とカメラ
def P(L,cam,tgt,lens,foc,fs): 
    for a in L: nobori(*a[:4],**a[4])
    camera(cam,tgt,lens,dof=foc,fstop=fs)
if key in('lunch','ramen'):
    P([(-2.85,-2.05,arts[0],11,dict(yaw=6)),(-1.72,-1.72,arts[1],5,dict(yaw=4)),(-0.62,-1.42,arts[2],17,dict(yaw=2))],(-0.70,-6.55,1.46),(-1.36,-1.6,1.33),41,(-1.6,-1.7,1.4),0.7)
elif key=='event':
    P([(-2.6+i*1.18,-0.9+i*1.05,a,7+i*5,dict(yaw=8)) for i,a in enumerate(arts)],(-1.9,-5.0,1.42),(-0.55,0.6,1.40),36,(-1.4,0.0,1.4),1.0)
elif key=='large':
    P([(-1.55,-0.35,arts[0],11,dict(yaw=4,s=1.55)),(0.55,-0.75,arts[1],5,dict(yaw=2))],(0.05,-6.3,1.60),(-0.05,-0.5,1.86),36,(-0.3,-0.5,1.6),1.0)
elif key=='both':
    P([(-1.28,-0.3,arts[0],11,dict(yaw=4,mirror=True)),(0.42,-0.3,arts[1],5,dict(yaw=2))],(0.05,-4.95,1.46),(0.05,-0.3,1.27),42,(0,-0.3,1.4),1.0)
else:
    P([(-1.62,-0.55,arts[0],11,dict(yaw=6)),(-0.48,-0.15,arts[1],5,dict(yaw=4)),(0.66,0.25,arts[2],17,dict(yaw=2))],(0.75,-5.0,1.44),(-0.04,0,1.35),41,(-0.3,-0.2,1.4),0.55)
render(f'n-{key}'+('-d' if dr else ''))
