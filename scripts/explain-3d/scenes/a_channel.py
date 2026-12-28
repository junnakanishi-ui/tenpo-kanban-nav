import sys,os; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
from anat import *
reset(); quality(1440,1080,80,exposure=0.6); world('#aebbd6',0.14)
wallpanel(mat('w','#54483f',0.9,noise=(8,0.10,0.4,0.006)),20,12)
fn='Josefin-700.ttf'; S=1.42; met=mat('met','#d3d6da',0.26,1.0); bk=mat('bk','#eceef0',0.5); D=0.20
glow=mat('glow','#fff7e6',0.4,emit='#fff0cf',emit_s=2.2)
def place(o,x): lo,hi=bbox(o); return x-(lo.x+hi.x)/2,-(lo.z+hi.z)/2
# 右のA：点灯した完成形
f=text('A',fn,S,0.016,(0,-D+0.004,0),glow); dx,dz=place(f,0.80); f.location.x+=dx; f.location.z+=dz; shell('A',fn,S,D,(dx,0,dz),met,0.010)
# 左のB：分解（背板＋LED／側面の枠／乳白アクリルの面）
bp=text('B',fn,S,0.014,(0,0,0),bk); dx,dz=place(bp,-0.30); bp.location.x+=dx; bp.location.z+=dz; bpy.context.view_layer.update()
mod=mat('mod','#ffffff',0.4); em=mat('em','#fff',0.4,emit='#ffe9b8',emit_s=60)
for x,z in inside_pts(bp,0.098,0,0.036):
    box((0.070,0.018,0.034),(x,-0.023,z),mod,0.003)
    for q in (-0.018,0.018): box((0.015,0.004,0.015),(x+q,-0.034,z),em)
shell('B',fn,S,D,(dx,-0.42,dz),met,0.010)
milky=mat('milk','#fffdf6',0.35,emit='#fff1d6',emit_s=0.42); f2=text('B',fn,S,0.020,(0,-1.02,0),milky); f2.location.x+=dx; f2.location.z+=dz
area((-3,-3.2,2.6),(0,0,0),1.8,95,'#dfe8ff'); area((3.0,-2.6,1.6),(0,-0.3,0),1.4,75,'#fff1de'); area((-0.4,-0.9,2.2),(-0.3,-0.4,0),0.9,26,'#ffffff')
camera((2.45,-3.35,0.95),(0.03,-0.40,-0.03),47); render('a-channel')
