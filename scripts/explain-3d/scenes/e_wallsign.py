import sys,os; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
from anat import *
reset(); quality(1440,900,64,exposure=0.22); world('#ffffff',0.55)
wall=mat('wall','#e9e2d6',0.85,noise=(9,0.03,0.25,0.004)); box((8,0.1,5),(0,0.05,0),wall)
P=['wp_open','wp_wc','wp_push','wp_ready','wp_parking','wp_staff']; w,h=0.40,0.24
for i,n in enumerate(P):
    x=(i%3-1)*(w+0.075); z=(0.5-(i//3))*(h+0.075); o=rbox(w,h,0.010,0.012,(x,-0.004,z),mat('p'+n,'#fff',0.22,img=ART(n),coat=0.5),0.0015,side=mat('ed','#d8d5cd',0.4))
area((-1.8,-1.5,1.9),(0,0,0),0.5,46,'#fff0da'); area((2.4,-2.6,0.8),(0,0,0),1.6,26,'#e8f1ff')
camera((0.50,-2.02,0.14),(0.035,0,0.0),50); render('e-wallsign')
