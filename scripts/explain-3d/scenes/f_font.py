# 書体の見本：同じ壁に、書体のちがう立体文字を付けた写真。usage: f_font.py <名前> [draft]
import sys,os; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
from anat import *
from shop import wood
J={ # 名前: (言葉, フォント, 幅, 文字の色, 壁, 太らせる量)
 'gothic':('整骨院','NotoSansJP-900.ttf',2.15,'#17386b',('#ece7dc','plaster'),0),
 'maru':('パンの店','ZenMaruGothic-Black.ttf',2.2,'#7a4320',('#efe3cc','plaster'),0),
 'mincho':('和菓子','ShipporiMincho-ExtraBold.ttf',2.25,'#1d1a18',('','wood'),0),
 'fude':('焼肉','YujiSyuku-Regular.ttf',1.9,'#b3161c',('#e9e2d4','plaster'),0.014),
 'sans':('HAIR','Josefin-700.ttf',2.2,'#20242a',('#d9d6d0','plaster'),0),
 'serif':('Hotel','Playfair-700.ttf',2.1,'#b98a3e',('#2f3a3a','plaster'),0),
}
k=sys.argv[1]; dr=len(sys.argv)>2; s,fn,wd,col,(wc,wt),off=J[k]
reset(); quality(480 if dr else 1080,320 if dr else 720,20 if dr else 56,exposure=0.12); world('#ffffff',0.55)
wall=wood('w','#a9794c','#7d5230',0.9,'x',0.6,0.25,planks=0.22) if wt=='wood' else mat('w',wc,0.9,noise=(9,0.03,0.25,0.004))
wallpanel(wall,9,6)
face=mat('face',col,0.35,metal=0.85 if k=='serif' else 0); side=mat('side','#f6f3ec' if k!='serif' else '#8c6a30',0.6,metal=0 if k!='serif' else 0.8)
D=0.10
b=fit_text(s,fn,wd,D,(0,0,0),side,offset=off); b.location.y=0; center(b,0,0)
f=fit_text(s,fn,wd,0.008,(0,-D,0),face,offset=off); center(f,0,0); f.location.y=-D
sun((52,0,-34),3.4,1.6,'#fff0da'); area((2.6,-2.6,1.4),(0,0,0),1.6,40,'#eaf2ff')
camera((0.62,-3.6,0.12),(0.0,0,-0.02),50); render('f-'+k+('-d' if dr else ''))
