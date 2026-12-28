# 店の駐車場をななめ上から：どこに、どの看板を付けるか   n_park.py [d]
import sys,os; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
from shop import *
ART=lambda n: os.path.join(R,'art',n+'.png'); dr=len(sys.argv)>1
reset(); setup(*((800,600,20) if dr else (1600,1200,56)),exposure=0.92,look='AgX - Punchy')
world(hdr='pedestrian_overpass_1k.hdr',strength=0.95,rot=200,cam_color='#bfe0fb'); sun((50,0,-32),3.4,1.2,'#fff0d8')
wl=mat('wl','#f6f6f2',0.7); st=mat('st','#c9ccd0',0.32,0.95); blk=mat('bk','#2a2d31',0.4,0.3); cc=mat('cc','#bcb8b0',0.9,noise=(30,0.06,0.3)); al=mat('al','#dfe2e5',0.35,0.9)
# 地面：車道・歩道・駐車場
box((70,16,0.1),(0,-15.1,-0.17),mat('road','#505256',0.95,noise=(60,0.15,0.4,0.003))); box((70,2.0,0.14),(0,-6.0,-0.07),tiles('pave','#c9c2b7','#b8b1a6','#9b948b',w=0.3,h=0.3,offset=0.0,msize=0.008))
box((70,0.18,0.18),(0,-7.06,-0.08),mat('cb','#cfcbc2',0.9,noise=(20,0.05,0.2)),0.02)
box((30,16,0.12),(3,2.99,-0.06),mat('as','#6d6f74',0.95,noise=(50,0.16,0.5,0.004)))
B0,BW,NB=-2.2,2.45,3
for i in range(NB+1): box((0.12,4.8,0.008),(B0+i*BW,5.0,0.004),wl)
box((NB*BW+0.12,0.12,0.008),(B0+NB*BW/2,7.4,0.004),wl)
for i in range(NB):
    for s in (-0.60,0.60): box((0.62,0.13,0.11),(B0+(i+.5)*BW+s,6.75,0.055),cc,0.02)
# 店（左）：正面は道路向き。右の角が x=-3.6
E=-3.6; wall=mat('wall','#efe9dd',0.92,noise=(14,0.04,0.3,0.004)); box((9,9.4,4.0),(E-4.5,4.5,2.0),wall); gr=mat('gr','#1f4238',0.5)
box((9.3,9.7,0.16),(E-4.5,4.5,4.05),blk,0.01); y0=-0.2
box((8.9,0.08,0.95),(E-4.5,y0-0.04,3.32),gr,0.004); quad(4.25,0.88,(E-2.3,y0-0.085,3.32),mat('fs','#fff',0.45,img=ART('pk_shop')))
gl=mat('gl','#56707c',0.06,0.4)
frame(E-3.55,E-2.05,0.02,2.55,y0-0.02,0.07,0.1,blk,mull=[E-2.8]); box((1.4,0.03,2.4),(E-2.8,y0+0.01,1.28),gl)
frame(E-7.2,E-4.1,0.5,2.55,y0-0.02,0.07,0.1,blk,mull=[E-5.65]); box((3.0,0.03,1.95),(E-5.65,y0+0.01,1.52),gl)
quad(1.62,0.6075,(E-1.02,y0-0.03,1.98),mat('ar','#fff',0.42,img=ART('pk_arrow'))); box((1.62,0.02,0.6075),(E-1.02,y0-0.018,1.98),al,0.002)
for y in (3.4,6.4): box((0.06,1.6,1.1),(E+0.01,y,2.1),blk); box((0.05,1.46,0.96),(E+0.03,y,2.1),gl)
# 奥のフェンスと、隣の建物
fm=mat('fence','#e9ebea',0.42,0.35); FX0,FX1=E+0.05,7.2
for i in range(int((FX1-FX0)/0.12)+1): cyl(0.006,1.35,(FX0+i*0.12,8.62,0.76),fm,verts=6)
for j in range(4): cyl(0.008,FX1-FX0,((FX0+FX1)/2,8.62,0.14+j*0.43),fm,axis='x',verts=6)
for i in range(6): cyl(0.03,1.5,(FX0+0.05+i*(FX1-FX0-0.1)/5,8.66,0.75),fm,verts=16)
box((8.4,6,7.0),(0.6,14.2,3.5),mat('nb1','#e0d5c4',0.9)); box((8,6,5.6),(9.4,14.6,2.8),mat('nb2','#c3c7c2',0.9)); box((6,6,8.2),(-7.4,15.4,4.1),mat('nb3','#cfcac1',0.9))
for x in (-2.2,-0.3,1.6,3.5):
    for z in (2.9,5.2): box((1.1,0.06,1.2),(x,11.18,z),mat('nw%d%d'%(int(x*10+40),int(z)),'#8fa3ac',0.1,0.3))
for x in (6.6,8.8,11.0): box((1.3,0.06,1.3),(x,11.58,3.4),mat('nv%d'%int(x*10),'#8fa3ac',0.1,0.3))
for i in range(NB): n='pk_n%d'%(i+1); x=B0+(i+.5)*BW; box((0.70,0.02,0.70),(x,8.585,1.02),al,0.002); quad(0.69,0.69,(x,8.573,1.02),mat('f'+n,'#fff',0.42,img=ART(n)))
box((1.60,0.02,1.20),(6.25,8.585,0.98),al,0.002); quad(1.58,1.185,(6.25,8.573,0.98),mat('fmud','#fff',0.42,img=ART('pk_mudan')))
# 植え込み（右）
box((1.5,11.0,0.20),(6.35,2.1,0.04),mat('cbp','#cfcbc2',0.9),0.02); box((1.3,10.8,0.16),(6.35,2.1,0.09),mat('soil','#6b533c',0.95,noise=(25,0.25,0.8,0.02)))
for i in range(14): plant((6.15+0.36*(i%2),-2.7+i*0.72,0.10),h=0.42,r=0.40,n=420,seed=180+i,trunk=False,color='#5a7f45',c2='#83a765',pot='#6b533c',pot_r=0.05,pot_h=0.05,leaf=0.07)
for i,x in enumerate((E-3.9,E-7.5)): plant((x,-0.72,0),h=0.6,r=0.32,n=380,seed=230+i,trunk=False,color='#587345',c2='#7f9a62',pot='#c9b79c',pot_r=0.19,pot_h=0.36)
def grp(L,x,y,z,yaw):
    g=bpy.data.objects.new('g',None); link(g)
    for o in L: o.parent=g
    g.location=(x,y,z); g.rotation_euler=(0,0,math.radians(yaw))
# 入口の自立看板（道路ぎわ・右）
w,h,d=1.30,2.4375,0.14; zc=0.80+h/2
grp([box((w,d,h),(0,0,zc),mat('ef','#d3d5d8',0.3,0.9),0.008),quad(w-0.04,h-0.04,(0,-d/2-0.002,zc),mat('ent','#fff',0.4,img=ART('pk_ent2')))]+[cyl(0.05,0.85,(s*0.40,0,0.42),st,verts=32) for s in (-1,1)]+[box((1.5,0.6,0.12),(0,0,0.03),cc,0.02)],4.30,-4.2,0,-8)
# お客様専用のポール看板（店の横）
w,h=0.80,1.4667; zt=2.55
grp([box((w,0.006,h),(0,-0.04,zt-h/2),al),quad(w,h,(0,-0.0445,zt-h/2),mat('pp','#fff',0.4,img=ART('pole_p'))),cyl(0.034,zt+0.03,(0,0,(zt+0.03)/2),st,verts=32),cyl(0.036,0.02,(0,0,zt+0.035),mat('cp','#7c8085',0.5)),box((0.5,0.5,0.1),(0,0,0.05),cc,0.02)],-2.75,1.75,0,8)
def poly(pts,y0,y1,m,bev=0):   # 横から見た形(x,z)を幅方向に押し出す
    n=len(pts); v=[(x,y0,z) for x,z in pts]+[(x,y1,z) for x,z in pts]; f=[tuple(range(n)),tuple(reversed(range(n,2*n)))]+[(i,i+n,(i+1)%n+n,(i+1)%n) for i in range(n)]
    me=bpy.data.meshes.new('poly'); me.from_pydata(v,[],f); me.validate(); import bmesh
    bm=bmesh.new(); bm.from_mesh(me); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bm.to_mesh(me); bm.free(); o=link(bpy.data.objects.new('poly',me)); setmat(o,m)
    if bev: bevel(o,bev,4,20)
    return o
def car(x,y,yaw,col,k):   # 軽ワゴン。前が+Y向き
    pt=mat('cp'+k,col,0.22,0.1,coat=1.0,coat_rough=0.05); g=mat('cg'+k,'#141a1e',0.05,spec=0.8,coat=1); dk=mat('cd'+k,'#17181a',0.7); hb=mat('ch'+k,'#c3c7cb',0.3,0.9)
    B=[(-1.62,0.24),(-1.70,0.42),(-1.67,0.84),(-1.10,1.00),(-0.66,1.62),(-0.46,1.73),(1.38,1.75),(1.60,1.63),(1.69,0.98),(1.69,0.38),(1.62,0.24)]; L=[poly(B,-0.735,0.735,pt,0.075)]
    for s in (-1,1):
        yy=s*0.738
        for q in ([(-0.96,1.02),(-0.56,1.55),(-0.02,1.58),(-0.02,1.02)],[(0.05,1.02),(0.05,1.58),(0.78,1.59),(0.78,1.02)],[(0.85,1.02),(0.85,1.59),(1.38,1.57),(1.50,1.02)]): L.append(poly(q,yy-0.004*s,yy+0.004*s,g))
        for wx in (-1.08,1.10): L+=[cyl(0.34,0.012,(wx,yy,0.32),dk,axis='y',verts=40),cyl(0.285,0.18,(wx,s*0.665,0.285),dk,axis='y',bev=0.02),cyl(0.18,0.012,(wx,s*0.758,0.285),hb,axis='y',verts=32)]
        L+=[box((0.03,0.13,0.50),(1.688,s*0.60,1.02),mat('tl'+k,'#b5231b',0.25,coat=1),0.01),box((0.05,0.30,0.13),(-1.675,s*0.52,0.72),mat('hl'+k,'#f3f6f8',0.1,coat=1),0.02),box((0.10,0.14,0.10),(-0.90,s*0.80,1.05),pt,0.02)]
    L+=[box((0.02,1.14,0.50),(1.672,0,1.30),g,0.01,rot=(0,-8,0)),box((0.02,0.34,0.17),(1.70,0,0.74),mat('np'+k,'#f4d23a',0.5)),box((0.03,1.30,0.10),(1.70,0,0.38),dk,0.01)]
    grp(L,x,y,0,yaw)
car(B0+1.5*BW,5.05,-90,'#f2f3f3','a')
camera((-0.30,-14.9,5.1),(-0.42,0.4,1.02),33); render('n-park'+('-d' if dr else ''))
