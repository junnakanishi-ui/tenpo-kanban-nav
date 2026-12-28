# 看板の写真の「面」だけを作り替える（不動産・学習塾）
import numpy as np,os
from PIL import Image,ImageFilter,ImageDraw
HERE=os.path.dirname(os.path.abspath(__file__)); P=os.path.join(HERE,'..','..','public','images','sign-types','')+''; A=os.path.join(HERE,'art','')
def coeffs(dst,src):  # dst(出力の4点)→src(元絵の4点)
    A=[];B=[]
    for (x,y),(u,v) in zip(dst,src): A+=[[x,y,1,0,0,0,-u*x,-u*y],[0,0,0,x,y,1,-v*x,-v*y]]; B+=[u,v]
    return np.linalg.solve(np.array(A,float),np.array(B,float))
def warp(layer,quad,size,ss=3):
    w,h=layer.size; q=[(x*ss,y*ss) for x,y in quad]; c=coeffs(q,[(0,0),(w,0),(w,h),(0,h)])
    return layer.transform((size[0]*ss,size[1]*ss),Image.PERSPECTIVE,c,Image.BICUBIC).resize(size,Image.LANCZOS)
def face(src,art,quad,crop,scale,out,screws=(),light=None):
    im=Image.open(P+src).convert('RGB'); x0,y0,x1,y1=crop
    b=im.crop(crop).resize((round((x1-x0)*scale),round((y1-y0)*scale)),Image.LANCZOS); W,H=b.size
    # 拡大でぼやけた輪郭をほんの少し立てる
    b=b.filter(ImageFilter.UnsharpMask(radius=2.2*scale/2.4,percent=70,threshold=2))
    q=[((x-x0)*scale,(y-y0)*scale) for x,y in quad]
    a=Image.open(A+art).convert('RGB'); rgb=warp(a,q,(W,H)); m=warp(Image.new('L',a.size,255),q,(W,H))
    base=np.asarray(b,float)/255; k=np.asarray(m,float)[...,None]/255; ar=np.asarray(rgb,float)/255
    # もとの面の明るさのむら（文字を除いて大きくぼかしたもの）を取り出して掛ける
    g=Image.fromarray((base.max(2)*255).astype('uint8')); s=max(3,int(9*scale)//2*2+1)
    lum=g.filter(ImageFilter.MaxFilter(min(s,31))).filter(ImageFilter.MaxFilter(min(s,31))).filter(ImageFilter.GaussianBlur(7*scale)); L=np.asarray(lum,float)[...,None]/255
    inside=k[...,0]>0.98; ref=np.percentile(L[...,0][inside],60); sh=(L/ref).clip(0.8,1.12)*0.945
    if light is not None:  # 上からのライトの色
        cx,cy,r,c=light; yy,xx=np.mgrid[0:H,0:W]; d=np.exp(-(((xx-(cx-x0)*scale)/(r*scale))**2+((yy-(cy-y0)*scale)/(r*0.62*scale))**2)); sh=sh*(1+d[...,None]*(np.array(c)-1))
    o=base*(1-k)+(ar*sh).clip(0,1)*k; res=Image.fromarray((o*255+.5).clip(0,255).astype('uint8'))
    for (sx,sy,sr) in screws:  # 四隅のねじ
        X,Y,R=(sx-x0)*scale,(sy-y0)*scale,sr*scale; S=Image.new('RGBA',(W*2,H*2),(0,0,0,0)); d=ImageDraw.Draw(S)
        d.ellipse([(X-R*1.25)*2,(Y-R*1.05)*2,(X+R*1.35)*2,(Y+R*1.6)*2],fill=(40,45,60,70)); d.ellipse([(X-R)*2,(Y-R)*2,(X+R)*2,(Y+R)*2],fill=(128,128,132,255)); d.ellipse([(X-R*.72)*2,(Y-R*.8)*2,(X+R*.5)*2,(Y+R*.4)*2],fill=(205,205,208,255))
        S=S.resize((W,H),Image.LANCZOS).filter(ImageFilter.GaussianBlur(0.5)); res.paste(S,(0,0),S)
    res.save(out,quality=88,optimize=True,progressive=True); print(out.split('/')[-1],res.size); return res
o=lambda X,Y:(400+X/3,Y/3); qp=[o(178,236),o(626,163),o(629,697),o(178,740)]
face('projecting-sign.jpg','pj_estate.png',qp,(405,0,1000,446),2.42,P+'projecting-sign/scene-fudosan.jpg')
face('projecting-sign.jpg','pj_juku.png',qp,(405,0,1000,446),2.42,P+'projecting-sign/scene-juku.jpg')
o2=lambda X,Y:(150+X/2,84+Y/2); ql=[o2(86,82),o2(621,201),o2(620,585),o2(91,628)]
face('plate-sign.jpg','pl_juku.png',ql,(8,30,516,411),2.835,P+'plate-sign/scene-juku.jpg',screws=[(*o2(113,115),4.4),(*o2(609,219),2.9),(*o2(115,600),4.4),(*o2(609,567),2.9)],light=(355,112,75,(1.0,0.93,0.72)))
