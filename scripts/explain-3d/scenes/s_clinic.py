# クリニックの入口に付けたステンレスの立体文字
import sys,os; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
from shop import *; import signs
dr=len(sys.argv)>1; reset(); W,H,S=(720,540,24) if dr else (1240,930,72)
setup(W,H,S,exposure=1.02,look='AgX - Punchy'); world(hdr='venice_sunset_1k.hdr',strength=0.62,rot=150,cam_color='#cfe3f2'); sun((48,0,-52),2.6,2.2,'#fff1de')
stone=None and tiles('stone','#d8d2c7','#c9c2b6','#a8a196',w=0.62,h=0.31,offset=0.5,msize=0.004,rot=(90,0,0),rough=0.8,bump=0.25)
box((8,0.3,4.4),(-1.2,0.17,2.2),mat('wl','#f1eee7',0.9,noise=(14,0.03,0.3,0.003))); wp=[wood('wp%d'%i,c,d,0.9,'x',0.5,0.35) for i,(c,d) in enumerate((('#7b5337','#54361f'),('#85603f','#5d4128'),('#704a30','#4c301c')))]; [box((3.5,0.03,0.171),(-0.62,0.005,0.09+i*0.176),wp[(i*2)%3],0.004) for i in range(18)];  pave=tiles('pave','#c6c0b6','#b6b0a5','#9b958b',w=0.4,h=0.4,offset=0.0,msize=0.005); box((14,8,0.1),(0,-3.6,-0.05),pave)
blk=mat('blk','#2a2d31',0.4,0.3); ws=wood('soffit','#a87b4e','#7c5733',0.9,'x')
box((9,1.5,0.10),(0.2,-0.55,3.22),ws,0.004); box((9,0.03,0.20),(0.2,-1.31,3.22),blk)         # 軒
for x in(-1.9,-0.7,0.5): cyl(0.05,0.012,(x,-0.55,3.168),mat('dl%d'%int(x*10+30),'#fff',0.5,emit='#ffe6c0',emit_s=16),verts=24); spot((x,-0.62,3.15),(x,-0.02,1.9),80,80,0.9,'#ffe2b8',0.04)
# 右側：ガラスの入口
x0,x1=1.45,3.75; box((x1-x0,0.34,2.7),((x0+x1)/2,0.16,1.32),mat('in','#f3e2c4',0.9,emit='#ffdcae',emit_s=0.55)); frame(x0,x1,0.02,2.62,-0.05,0.055,0.10,blk,mull=[(x0+x1)/2]); quad(x1-x0,2.6,((x0+x1)/2,-0.045,1.32),thinglass('g','#e6f0ee',0.9))
cyl(0.013,0.6,((x0+x1)/2-0.10,-0.12,1.1),mat('hdl','#c8cbcf',0.25,1.0)); cyl(0.013,0.6,((x0+x1)/2+0.10,-0.12,1.1),mat('hdl2','#c8cbcf',0.25,1.0))
quad(0.52,0.14,((x0+x1)/2+0.58,-0.052,1.46),mat('ds','#ffffff',0.7))
hl=mat('hl','#f4f5f7',0.30,1.0,aniso=0.4); ed=mat('ed','#f6f7f8',0.12,1.0); pin=mat('pin','#cfd3d8',0.25,1.0); gap=0.045; cx=-0.66
signs.letters('あおばクリニック','ZenKakuGothicNew-Bold.ttf',2.72,0.030,cx,1.98,hl,ed,y=-gap,bev=0.0016,spacing=1.10)
signs.letters('AOBA CLINIC','Josefin-600.ttf',1.42,0.014,cx,1.665,hl,ed,y=-0.022,bev=0.0008,spacing=1.30)
gm=mat('leaf','#3fb08f',0.35)      # 緑の印
box((0.34,0.028,0.115),(cx,-gap-0.014,2.42),gm,0.004); [box((0.115,0.028,0.1125),(cx,-gap-0.014,2.42+q*0.11375),gm,0.004) for q in(-1,1)]
# 診療科目の小さな板
quad(0.62,0.40,(cx,-0.016,1.16),mat('pl','#fbfbf8',0.4)); box((0.62,0.012,0.40),(cx,-0.008,1.16),ed,0.001)
for i,(t,sz) in enumerate((('内科・小児科',0.42),('診療 9:00-12:00 / 16:00-19:00',0.50))): signs.letters(t,'NotoSansJP-700.ttf',sz,0.001,cx,1.235-i*0.135,mat('tx%d'%i,'#21493f',0.6),mat('tz%d'%i,'#21493f',0.6),y=-0.0175)
plant((-2.55,-0.42,0),h=1.35,r=0.36,n=900,seed=3,color='#6f8560',c2='#97a883',pot='#4a4d50',pot_r=0.19,pot_h=0.36); plant((1.16,-0.36,0),h=0.75,r=0.24,n=520,seed=8,color='#5a7747',c2='#87a266',pot='#e4ddd0',pot_r=0.15,pot_h=0.3)
area((-2.6,-4.2,2.4),(cx,0,1.9),2.4,60,'#ffffff'); camera((-2.05,-4.75,1.42),(-0.02,0,1.72),40,dof=(cx,-0.05,1.98),fstop=2.2); render('s-clinic'+('-d' if dr else ''))
