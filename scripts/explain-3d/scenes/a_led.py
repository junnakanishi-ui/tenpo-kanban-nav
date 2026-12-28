import sys,os; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
from anat import *
reset(); studio(floor=-0.46,back=3.2,exp=0.34,env=0.42,bg='#e6e0d6')
W,H,D=1.7,0.62,0.17; alu=mat('alu','#cfd2d6',0.3,1.0); wh=mat('wh','#f7f7f5',0.6)
# 背板＋LED
box((W,0.014,H),(0,0.80,0),alu,0.002); box((W-0.06,0.004,H-0.06),(0,0.791,0),wh)
em=mat('em','#fff',0.4,emit='#fff3d6',emit_s=30); pc=mat('pc','#fbfbfa',0.5)
for z in (-0.18,0,0.18):
    box((W-0.2,0.018,0.034),(0,0.780,z),pc,0.002)
    for i in range(15): box((0.022,0.004,0.016),(-W/2+0.17+i*(W-0.34)/14,0.769,z),em)
# 枠（4辺）
t=0.03
for sz in (-1,1): box((W,D,t),(0,0.20,sz*(H/2-t/2)),alu,0.002)
for sx in (-1,1): box((t,D,H-2*t),(sx*(W/2-t/2),0.20,0),alu,0.002)
# 面板
f=mat('f','#fff',0.3,img=ART('lightbox'),emit='#fff',emit_s=0.42,emit_img=True); b=box((W-0.02,0.012,H-0.02),(0,-0.42,0),wh,0.001); facemat(b,0,f)
rig(0.62); area((0,0.45,0.05),(0,-0.2,0),1.4,7,'#fff2d8',size_y=0.45)
camera((3.25,-2.35,1.05),(0.04,0.17,-0.04),58); render('a-led')
