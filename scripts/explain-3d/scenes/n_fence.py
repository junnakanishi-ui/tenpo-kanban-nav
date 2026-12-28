# 駐車場のフェンスに付ける、よく使う6枚   n_fence.py [d]
import sys,os; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
from shop import *
ART=lambda n: os.path.join(R,'art',n+'.png'); dr=len(sys.argv)>1
reset(); setup(*((800,600,20) if dr else (1600,1200,56)),exposure=0.95,look='AgX - Punchy')
world(hdr='pedestrian_overpass_1k.hdr',strength=0.95,rot=200,cam_color='#c4e0f6'); sun((48,0,-28),3.2,1.4,'#fff0d8')
box((40,30,0.12),(0,10,-0.06),mat('as','#6a6c70',0.95,noise=(70,0.18,0.5,0.004))); wl=mat('wl','#f3f3ef',0.7)
for x in (-6.2,-3.7,-1.2,1.3,3.8,6.3): box((0.10,4.8,0.006),(x,4.4,0.003),wl)
box((40,0.22,0.22),(0,0.05,0.08),mat('cb','#c7c3ba',0.9,noise=(20,0.05,0.2)),0.02); box((40,3,0.10),(0,-1.55,0.0),mat('pv','#b7b0a6',0.95,noise=(14,0.08,0.4,0.004)))
box((30,0.3,5.4),(0,10.4,2.7),mat('w','#ece6da',0.9)); blk=mat('bk','#2a2d31',0.4,0.3)
for x in (-7.2,-3.4,0.6,4.6): frame(x-1.2,x+1.2,0.4,2.9,10.2,0.07,0.08,blk); box((2.3,0.03,2.4),(x,10.23,1.65),mat('g%d'%int(x*10+90),'#6d8794',0.06,0.35))
box((30,0.12,0.6),(0,10.15,3.6),mat('ac','#1f4238',0.5))
for i in range(12): plant((-6.6+i*1.2,8.6+0.1*(i%2),-0.02),h=0.5,r=0.45,n=260,seed=140+i,trunk=False,color='#5a7f45',c2='#83a765',pot='#6b533c',pot_r=0.05,pot_h=0.05,leaf=0.08)
# フェンス
fm=mat('fence','#e9ebea',0.42,0.35); T=1.86
for i in range(-60,61): cyl(0.0024,T-0.12,(i*0.05,0.03,0.16+(T-0.12)/2),fm,verts=8)
for j in range(13): cyl(0.0026,6.0,(0,0.034,0.18+j*(T-0.16)/12),fm,axis='x',verts=8)
for x in (-2.0,0,2.0): cyl(0.024,T+0.1,(x,0.075,(T+0.1)/2+0.05),fm,verts=24); cyl(0.027,0.02,(x,0.075,T+0.16),fm,verts=24,bev=0.004)
al=mat('al','#dfe2e5',0.35,0.9); sc=mat('sc','#c9cdd1',0.25,1.0)
P=[['pk_tsuki','pk_keiyaku','pk_okyaku'],['pk_mudan','pk_maemuki','pk_camera']]
for r,row in enumerate(P):
    for c,n in enumerate(row):
        x=(c-1)*0.69; z=1.41-r*0.535; box((0.60,0.004,0.45),(x,0.012,z),al,0.001); quad(0.60,0.45,(x,0.0092,z),mat('f'+n,'#fff',0.42,img=ART(n)))
        for sx in (-0.275,0.275):
            for sz in (-0.20,0.20): cyl(0.0062,0.004,(x+sx,0.0078,z+sz),sc,axis='y',verts=20)
camera((0.34,-2.72,1.22),(0.0,0,1.14),41,dof=(0,0,1.1),fstop=1.6); render('n-fence'+('-d' if dr else ''))
