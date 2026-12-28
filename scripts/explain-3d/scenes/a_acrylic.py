import sys,os; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
from anat import *
reset(); quality(1440,1080,64,exposure=0.32); world('#ffffff',0.55)
wallpanel(mat('w','#efe7da',0.9,noise=(10,0.03,0.25,0.004)),6,4)
W,H=1.2,0.8; gap=0.075; T=0.022
quad(W,H,(0,-gap-T,0),thinglass('g','#eef8f3',1.3,clear=True)); ed=mat('e','#cfeee2',0.18,trans=0.3,emit='#d9fff0',emit_s=0.30)
for sx in (-1,1): box((0.003,T,H),(sx*W/2,-gap-T/2,0),ed)
for sz in (-1,1): box((W,T,0.003),(0,-gap-T/2,sz*H/2),ed)
quad(W,H,(0,-gap+0.001,0),alphamat('p',ART('acrylic_plate'),0.45))
ch=mat('ch','#e9ebee',0.16,1.0)
for sx in (-1,1):
    for sz in (-1,1):
        x,z=sx*(W/2-0.075),sz*(H/2-0.075); cyl(0.026,gap,(x,-gap/2,z),ch,axis='y',bev=0.002); cyl(0.030,0.026,(x,-gap-T-0.013,z),ch,axis='y',bev=0.005)
sun((58,0,-46),3.4,2.0,'#fff0da'); area((2.8,-2.4,1.2),(0,0,0),1.6,40,'#eaf2ff')
camera((1.42,-1.62,-0.30),(0.10,-0.04,-0.02),42,dof=(0.45,-0.09,-0.1),fstop=11); render('a-acrylic')
