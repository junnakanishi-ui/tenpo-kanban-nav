# 縦型の店頭幕（窓と入口のあいだの壁に、ひもで張る）
import sys,os; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
import shop; _p=shop.plant; shop.plant=lambda loc,**k: None if abs(loc[0]-0.8)<0.01 else _p(loc,**k)
from signs import *
dr=len(sys.argv)>1; reset(); setup(*((720,540,20) if dr else (1440,1080,56)),exposure=0.85,look='AgX - Punchy'); build('day')
w,h=0.71,1.674; x,z=0.80,1.36; o=cloth(w,h,(x,-0.05,z),mat('tt','#fff',0.75,img=ART('tate'),sheen=0.2),0.010,1.3,pin='all',seed=9,nx=60,nz=90)
rp=mat('rope','#efe9dc',0.9); ring=mat('ring','#d8b46a',0.25,1.0); hk=mat('hk','#c9ccd0',0.3,1.0)
for sx in (-1,1):
    for t in (0.0,0.34,0.66,1.0):
        zz=z-h/2+0.035+t*(h-0.07); xx=x+sx*(w/2-0.035); cyl(0.015,0.006,(xx,-0.066,zz),ring,axis='y',verts=24); rope((xx,-0.062,zz),(xx+sx*0.075,-0.02,zz+(0.03 if t>0.5 else -0.03)),0.0045,rp); cyl(0.008,0.03,(xx+sx*0.078,-0.012,zz+(0.032 if t>0.5 else -0.032)),hk,axis='y',verts=16)
camera((-1.35,-5.6,1.45),(0.62,0,1.52),40); render('n-tate'+('-d' if dr else ''))
