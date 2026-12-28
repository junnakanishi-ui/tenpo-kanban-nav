import sys,os; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
from anat import *
reset(); studio(floor=-0.44,back=2.8,exp=0.38)
alu=mat('alu','#d5d8dc',0.26,1.0); core=mat('core','#26282c',0.55); prnb=mat('prnb','#f4f4f2',0.5); prn=mat('prn','#fff',0.42,img=ART('plate'))
W,H=1.2,0.8; g=0.20; y=0
for n,t in (('prn',0.006),('alu',0.012),('core',0.055),('alu',0.012)):
    b=box((W,t,H),(0,y+t/2,0),{'prn':prnb,'alu':alu,'core':core}[n],0.0015)
    if n=='prn': facemat(b,0,prn)
    y+=t+g
rig(0.85); area((2.2,0.3,1.6),(0,0.35,0),0.9,26)
camera((2.62,-2.12,1.02),(0.03,0.35,-0.03),64); render('a-plate')
