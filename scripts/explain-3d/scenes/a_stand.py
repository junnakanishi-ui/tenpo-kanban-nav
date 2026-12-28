import sys,os; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
from anat import *
reset(); studio(floor=0,back=3.0,exp=0.32); alu=mat('alu','#d9dcdf',0.28,1.0); blk=mat('blk','#2b2d31',0.45); wh=mat('wh','#f6f5f1',0.6)
W,H=0.62,0.88; tilt=14; top=1.16; post=mat('post','#fff',0.5,img=ART('poster'))
def leg(side,explode=False):
    piv=link(bpy.data.objects.new('p',None)); piv.location=(0,0,top); piv.rotation_euler=(math.radians(-tilt if side==1 else tilt),0,0); L=[]
    def P(o): o.parent=piv; L.append(o)
    ln=top/math.cos(math.radians(tilt))-0.01; t=0.036
    for sx in (-1,1): P(box((t,0.022,ln),(sx*(W/2+t/2),0,-ln/2),alu,0.003))
    P(box((W+2*t,0.022,t),(0,0,-t/2-0.01),alu,0.003)); P(box((W+2*t,0.022,t),(0,0,-H-t-0.02),alu,0.003)); P(box((W,0.008,H),(0,0.004*side,-t-H/2-0.01),blk))
    if side==1:
        yp=-0.22 if explode else -0.006; b=box((W-0.01,0.004,H-0.01),(0,yp,-t-H/2-0.01),wh); facemat(b,0,post); P(b)
        yc=-0.44 if explode else -0.012; P(quad(W,H,(0,yc,-t-H/2-0.01),thinglass('cv','#f6fbfa',1.4,clear=True)))
        e=mat('e','#d5efe6',0.2,emit='#dff7ee',emit_s=0.3)
        for sx in (-1,1): P(box((0.004,0.008,H),(sx*W/2,yc,-t-H/2-0.01),e))
        for sz in (0,1): P(box((W,0.008,0.004),(0,yc,-t-0.01-sz*H),e))
    else:
        b=box((W-0.01,0.004,H-0.01),(0,0.008,-t-H/2-0.01),wh); facemat(b,2,post); P(b)
leg(1,True); leg(-1)
wt=mat('wt','#f1f2f3',0.5); box((W+0.02,0.26,0.10),(0,0.0,0.07),wt,0.02); cyl(0.022,0.02,(0.22,-0.02,0.128),mat('cap','#3b7fc4',0.4),bev=0.003)
rig(1.0); camera((1.80,-2.55,1.42),(0.02,-0.16,0.59),50); render('a-stand')
