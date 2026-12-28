# 居抜きの電飾看板： old=前の店の面が残ったまま / fit=新しい面をはめているところ（近景） / swap=面を外して箱とLEDだけ、新しい面を立てかけたところ   n_inuki.py old|swap|fit [d]
import sys,os; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
import signs; from signs import *
k=sys.argv[1]; dr=len(sys.argv)>2; reset(); setup(*((800,600,20) if dr else (1600,1200,56)),exposure=0.42,look='AgX - Medium High Contrast')
ctx=build('day',stock=False); w,h,d=4.3,0.83,0.15
if k=='old':
    alu=mat('aluo','#a9a79f',0.55,0.75,noise=(18,0.12,0.2)); box((w,d,h),(CX,YF-d/2,FC),alu,0.006)
    quad(w-0.05,h-0.05,(CX,YF-d-0.002,FC),mat('of','#fff',0.6,img=ART('oldbox')))
else:
    alu=mat('alus','#c8cbcf',0.3,1.0); wh=mat('inw','#f4f4f1',0.7); led=mat('led','#fffdf2',0.4,emit='#fff6de',emit_s=5.5); lb=mat('ledb','#e9ebee',0.5); wr=mat('wr','#c9382c',0.5); wr2=mat('wr2','#26282c',0.5)
    box((w-0.04,0.012,h-0.04),(CX,YF-0.012,FC),wh)
    for sz in (-1,1): box((w,d,0.028),(CX,YF-d/2,FC+sz*(h/2-0.014)),alu,0.003)
    for sx in (-1,1): box((0.028,d,h),(CX+sx*(w/2-0.014),YF-d/2,FC),alu,0.003)
    for x in (-w/6,w/6): box((0.022,0.03,h-0.05),(CX+x,YF-0.035,FC),alu,0.002)
    nx=22
    for r in range(4):
        z=FC-0.27+r*0.18
        for i in range(nx):
            x=CX-w/2+0.14+i*(w-0.28)/(nx-1); box((0.075,0.012,0.030),(x,YF-0.025,z),lb,0.003,seg=1)
            for t in (-0.02,0.02): cyl(0.0095,0.004,(x+t,YF-0.033,z),led,axis='y',verts=16)
        rope((CX-w/2+0.14,YF-0.024,z+0.008),(CX+w/2-0.14,YF-0.024,z+0.008),0.0026,wr); rope((CX-w/2+0.14,YF-0.024,z-0.008),(CX+w/2-0.14,YF-0.024,z-0.008),0.0026,wr2)
    box((0.30,0.05,0.10),(CX+w/2-0.32,YF-0.04,FC-0.335),mat('ps','#d8dbde',0.4,0.7),0.004)
    if k=='fit':   # 新しい面を、横からはめているところ（近くから）
        pw,ph=w-0.05,h-0.05; x=CX+1.72; box((pw,0.006,ph),(x,YF-d-0.001,FC),mat('ped','#eceae2',0.4)); quad(pw,ph,(x,YF-d-0.0045,FC),mat('nf','#fff',0.35,img=ART('lightbox')))
        area((CX-2.0,-3.2,3.6),(CX-0.8,0,FC),1.6,42); camera((-3.42,-2.62,2.72),(-1.52,0,3.10),39); render('n-inuki-fit'+('-d' if dr else '')); sys.exit(0)
    # 新しい面：店の前に立てかけてある
    g=bpy.data.objects.new('g',None); link(g); pw,ph=w-0.05,h-0.05
    for o in (box((pw,0.006,ph),(0,0,ph/2),mat('ped','#eceae2',0.4)),quad(pw,ph,(0,-0.0042,ph/2),mat('nf','#fff',0.35,img=ART('lightbox')))): o.parent=g
    for o in list(bpy.data.objects):   # 左の植木は、立てかけた面と重なるので外す
        if o.type=='MESH' and len(o.data.vertices):
            bb=[o.matrix_world@Vector(c) for c in o.bound_box] if o.location.length==0 else [o.location]
            cx=sum(v.x for v in bb)/len(bb); cy=sum(v.y for v in bb)/len(bb); cz=sum(v.z for v in bb)/len(bb)
            if abs(cx+3.38)<0.12 and abs(cy+0.28)<0.12 and cz<0.8: o.hide_render=True
    g.location=(-1.30,-0.34,0.012); g.rotation_euler=(math.radians(-15),0,0)
    # 脚立
    lg=bpy.data.objects.new('l',None); link(lg); al=mat('lad','#d5d8dc',0.3,0.95); H=2.05; tilt=13
    for s in (1,-1):
        pv=bpy.data.objects.new('p',None); link(pv); pv.parent=lg; pv.location=(0,0,H); pv.rotation_euler=(math.radians(tilt*s),0,0)
        for sx in (-1,1): 
            o=box((0.055,0.03,H/math.cos(math.radians(tilt))),(sx*0.24,0,-H/2/math.cos(math.radians(tilt))),al,0.004,rot=(0,-sx*2.2,0)); o.parent=pv
        for i in range(6): o=box((0.44+i*0.026,0.055,0.03),(0,0,-0.28-i*0.33),al,0.004); o.parent=pv
    o=box((0.50,0.20,0.035),(0,0,H),mat('cap','#e0672a',0.5),0.008); o.parent=lg
    lg.location=(1.62,-0.95,0.0); lg.rotation_euler=(0,0,math.radians(24))
cam(); render(f'n-inuki-{k}'+('-d' if dr else ''))
