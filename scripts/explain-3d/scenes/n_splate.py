# 樹脂製のスタンドプレート（置くだけの案内板）
import sys,os; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
from shop import *
ART=lambda n: os.path.join(R,'art',n+'.png'); dr=len(sys.argv)>1
reset(); setup(*((720,540,20) if dr else (1440,1080,56)),exposure=0.85,look='AgX - Punchy'); build('day')
def plate(x,y,art,col,yaw):
    g=bpy.data.objects.new('g',None); link(g); m=mat('pl'+art,col,0.35); f=mat('pf'+art,'#fff',0.4,img=ART(art)); w,h=0.40,0.98; L=[]
    p=bpy.data.objects.new('p',None); link(p); p.parent=g; p.location=(0,0.02,0.13); p.rotation_euler=(math.radians(-7),0,0)
    a=rbox(w,h,0.045,0.05,(0,0,h/2),m,bev=0.008); b=rbox(w-0.045,h-0.045,0.002,0.035,(0,-0.0455,h/2),f); 
    hd=box((0.13,0.05,0.035),(0,-0.022,h-0.055),mat('hd','#3a3d42',0.5),0.012)
    for o in (a,b): o.parent=p
    bpy.data.objects.remove(hd)
    c=box((0.46,0.36,0.13),(0,0,0.065),m,0.035,seg=4); d=box((0.30,0.12,0.05),(0,0,0.145),m,0.02,seg=3)
    for o in (c,d): o.parent=g
    g.location=(x,y,0.0); g.rotation_euler=(0,0,math.radians(yaw))
plate(0.55,-1.45,'sp_open','#1f7a52',-8); plate(1.42,-1.10,'sp_park','#f4f5f6',-12)
camera((-0.35,-4.95,1.12),(0.86,0,0.84),43,dof=(0.95,-1.25,0.7),fstop=0.9); render('n-splate'+('-d' if dr else ''))
