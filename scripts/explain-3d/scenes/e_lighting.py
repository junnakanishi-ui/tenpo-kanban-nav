import sys,os; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
from anat import *
from shop import wood
reset(); quality(1440,900,80,exposure=0.45); world('#4a628e',0.75)
box((9,0.12,4),(0,0.06,0),wood('wd','#6e4a2e','#4a2f1c',1.0,rough=0.6))
box((3.3,0.03,0.62),(0,-0.015,-0.12),mat('fr','#17312a',0.5),0.004); facemat(box((3.26,0.004,0.58),(0,-0.033,-0.12),mat('b','#1f4238',0.5)),0,mat('fa','#fff',0.5,img=ART('fascia')))
blk=mat('blk','#3a3c40',0.42,0.35); em=mat('em','#fff2d8',0.5,emit='#ffe2b4',emit_s=26)
for x in (-1.12,0,1.12):
    box((0.10,0.02,0.10),(x,-0.01,0.42),blk,0.006); rope((x,-0.02,0.42),(x,-0.48,0.55),0.012,blk); rope((x,-0.48,0.55),(x,-0.52,0.50),0.012,blk)
    box((0.20,0.10,0.05),(x,-0.53,0.475),blk,0.014,rot=(-30,0,0)); box((0.165,0.075,0.006),(x,-0.515,0.448),em,rot=(-30,0,0)); spot((x,-0.50,0.43),(x,-0.03,-0.14),17,112,0.9,'#ffdca6',0.05)
area((-3,-4,1),(0,0,0),2.5,30,'#b4c8f0'); area((2.6,-2.2,2.4),(0,-0.4,0.4),1.4,16,'#cfdcff')
camera((1.55,-3.25,-0.34),(0.0,-0.10,0.10),36); render('e-lighting')
