import sys,os; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
from anat import *
reset(); quality(1440,1080,72,exposure=0.32); world('#ffffff',0.50)
back=backdrop('#e4ded2',floor_z=-1.6,back_y=3.4,w=20)
# 壁（断面が見えるように右側で切る）：外壁＋コンクリート
sk=mat('sk','#ece4d6',0.9,noise=(12,0.03,0.3,0.004)); cc=mat('cc','#a9a59e',0.95,noise=(18,0.16,0.5,0.004))
X1=0.30; box((2.6,0.05,3.0),(X1-1.3,0.025,0),sk); box((2.6,0.40,3.0),(X1-1.3,0.25,0),cc)
blk=mat('blk','#2a2c30',0.4,0.4); st=mat('st','#d3d6da',0.22,1.0)
s=0.95; d=0.17; x=0.12; y=-0.42-s/2; m=mat('f','#fff',0.35,img=ART('projecting_lit'),emit='#fff',emit_s=0.18,emit_img=True)
box((d,s,s),(x,y,0),blk,0.012)
for sx,rz in ((-1,-90),(1,90)): quad(s-0.06,s-0.06,(x+sx*(d/2+0.0015),y,0),m,rot=(0,0,rz))
for z in (0.30,-0.30):
    box((0.05,0.40,0.05),(x,-0.215,z),blk,0.004); box((0.05,0.05,0.05),(x,-0.41,z),blk,0.004)
box((0.17,0.022,0.92),(x,-0.011,0),blk,0.004)
# アンカーボルト（壁の切り口に見せる）
for z in (0.38,0.16,-0.16,-0.38):
    cyl(0.017,0.32,(X1+0.004,0.14,z),st,axis='y',verts=24); cyl(0.034,0.016,(X1-0.04,-0.028,z),st,axis='y',verts=6); cyl(0.024,0.09,(X1+0.004,0.255,z),st,axis='y',verts=24,r2=0.018)
rig(1.0); camera((3.10,-2.55,0.62),(0.10,-0.42,-0.02),46); render('a-projecting')
