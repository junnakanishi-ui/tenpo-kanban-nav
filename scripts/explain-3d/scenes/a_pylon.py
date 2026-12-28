import sys,os; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
from anat import *
reset(); quality(1440,1080,72,exposure=0.3); world('#ffffff',0.55); backdrop('#dfe6ea',floor_z=-1.35,back_y=4.2,w=26)
soil=mat('soil','#5f4a37',0.98,noise=(9,0.30,0.8,0.012)); asp=mat('asp','#6d6e70',0.95,noise=(60,0.14,0.5,0.004)); grv=mat('grv','#a59a8a',0.95,noise=(38,0.35,0.9,0.01)); con=mat('con','#cbc8c1',0.92,noise=(22,0.07,0.35,0.004)); st=mat('st','#8d9298',0.35,0.9); blt=mat('blt','#d7dadd',0.22,1.0)
# 地面の断面（手前を切って基礎を見せる）
W=2.7; box((W,1.5,0.055),(0,0.75-0.02,-0.0275),asp); box((W,1.5,0.10),(0,0.75,-0.105),grv); box((W,1.5,1.05),(0,0.75,-0.68),soil)
F=0.98; box((F,0.34,0.72),(0,-0.02,-0.42),con,0.006); box((F+0.12,0.36,0.09),(0,-0.02,-0.825),grv,0.004)
# 柱・板・ボルト
box((0.13,0.13,0.62),(0,-0.02,0.30),st,0.006); box((0.40,0.30,0.028),(0,-0.02,0.014),st,0.003)
for sx in (-1,1):
    for yy in (-0.12,0.08): cyl(0.016,0.50,(sx*0.155,yy-0.02,-0.20),blt,verts=20); cyl(0.030,0.024,(sx*0.155,yy-0.02,0.040),blt,verts=6)
for sx in (-1,1): cyl(0.016,0.50,(sx*0.155,-0.200,-0.22),blt,verts=20); cyl(0.030,0.02,(sx*0.155,-0.200,-0.46),blt,verts=20)
# 表示面
w,h,d=0.80,1.55,0.17; z0=0.52; al=mat('al','#cfd2d6',0.3,1.0); box((w,d,h),(0,-0.02,z0+h/2),al,0.008)
import PIL.Image as I
im=I.open(ART('pylon')); im.crop((0,0,1200,2325)).save(os.path.join(R,'art','pylon_s.png'))
quad(w-0.05,h-0.05,(0,-0.02-d/2-0.002,z0+h/2),mat('pf','#fff',0.38,img=ART('pylon_s'),emit='#fff',emit_s=0.15,emit_img=True))
rig(1.2); camera((1.95,-5.6,1.45),(0.0,0.0,0.41),46); render('a-pylon')
