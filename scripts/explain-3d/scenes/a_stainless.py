import sys,os; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
from anat import *
reset(); quality(1440,1080,80,exposure=0.4); world(hdr='venice_sunset_1k.hdr',strength=0.50,rot=120)
wallpanel(mat('w','#5b5148',0.85,noise=(7,0.10,0.35,0.006)),16,10)
fn='Josefin-700.ttf'; S=1.42; gap=0.15; T=0.022; hl=mat('hl','#f1f2f4',0.24,1.0,aniso=0.65); ed=mat('ed','#ffffff',0.10,1.0); mir=mat('mir','#f7f8f9',0.03,1.0); pin=mat('pin','#d6dade',0.2,1.0)
b=text('B',fn,S,T,(0,-gap,0),hl,side=ed,bev=0.002); center(b,-0.52,0); a=text('A',fn,S,T,(0,-gap,0),mir,side=ed,bev=0.002); center(a,0.50,0)
def bolts(o,sel):
    P=inside_pts(o,0.05,-gap,0.045)
    for tx,tz in sel:
        x,z=min(P,key=lambda p:(p[0]-tx)**2+(p[1]-tz)**2); cyl(0.013,gap,(x,-gap/2,z),pin,axis='y'); cyl(0.030,0.045,(x,-gap+0.0225,z),pin,axis='y',bev=0.003); cyl(0.030,0.02,(x,-0.01,z),pin,axis='y',bev=0.003)
bolts(b,((-0.78,0.40),(-0.78,-0.40),(-0.28,-0.26),(-0.32,0.24))); bolts(a,((0.10,-0.42),(0.90,-0.42),(0.50,0.36)))
area((-2.6,-2.6,2.6),(0,0,0),1.6,190,'#fff2df'); area((2.6,-2.8,0.6),(0,0,0),0.7,60,'#eef4ff',size_y=2.4); area((0,-4,3.4),(0,0,0),3,90)
camera((2.05,-2.45,0.85),(-0.01,-0.08,-0.02),50); render('a-stainless')
