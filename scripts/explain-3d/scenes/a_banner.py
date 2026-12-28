import sys,os; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
from anat import *
reset(); quality(1440,1080,72,exposure=0.28); world('#ffffff',0.50)
wallpanel(mat('w','#e6dece',0.9,noise=(9,0.04,0.3,0.004)),8,5)
W,H=3.4,0.72; X0=0.62-W/2   # 右上の角に寄る
m=mat('bn','#fff',0.62,img=ART('banner'),noise=None); back=mat('bk','#f1efe9',0.8)
o=cloth(W,H,(X0,-0.10,0),m,0.016,2.2,pin='all',seed=5,nx=120,nz=50)
hem=mat('hem','#e4a93c',0.6); ring=mat('ring','#d9bf7c',0.22,1.0); rp=mat('rp','#f4efe3',0.9,noise=(220,0.2,0.9,0.002)); st=mat('st','#c9ccd0',0.25,1.0)
def torus(r,t,loc,mm):
    bpy.ops.mesh.primitive_torus_add(major_radius=r,minor_radius=t,major_segments=48,minor_segments=16,location=loc,rotation=(math.radians(90),0,0)); q=bpy.context.object; setmat(q,mm); smooth(q); return q
dark=mat('dk','#2b2622',0.9)
for x,z in ((0.62-0.055,H/2-0.050),(0.62-0.055,-H/2+0.050),(0.62-0.60,H/2-0.050),(0.62-0.60,-H/2+0.050),(0.62-1.15,H/2-0.05),(0.62-1.15,-H/2+0.05)):
    torus(0.026,0.0085,(x,-0.128,z),ring); cyl(0.022,0.004,(x,-0.124,z),dark,axis='y'); up=1 if z>0 else -1
    # 壁側の金具＋ロープ
    hx,hz=x+0.05,z+up*0.21; cyl(0.030,0.012,(hx,-0.006,hz),st,axis='y',bev=0.002); torus(0.022,0.006,(hx,-0.045,hz),st); cyl(0.006,0.03,(hx,-0.018,hz),st,axis='y')
    rope((x-0.006,-0.135,z),(hx-0.008,-0.05,hz-up*0.02),0.0085,rp); rope((x+0.006,-0.118,z),(hx+0.010,-0.045,hz-up*0.015),0.0085,rp); torus(0.0185,0.0085,(x,-0.13,z+up*0.012),rp)
sun((54,0,-40),3.2,2.0,'#fff0da'); area((2.6,-2.2,1.0),(0,0,0),1.4,34,'#eaf2ff')
camera((1.12,-1.42,0.40),(0.12,-0.06,0.02),40); render('a-banner')
