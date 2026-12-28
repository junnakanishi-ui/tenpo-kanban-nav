import sys,os; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
from anat import *
reset(); quality(1440,1080,64,exposure=0.15); world('#ffffff',0.55)
wallpanel(mat('w','#d9cbb4',0.9,noise=(10,0.03,0.25,0.004)),14,9)
foam=mat('foam','#fdfcf8',0.92,noise=(150,0.05,1.0,0.004)); face=mat('face','#1f4238',0.38); fn='Josefin-700.ttf'; S=1.42; D=0.19
# 左のB：分解（面のシート → 本体）
b=text('B',fn,S,D,(0,-0.05,0),foam); center(b,-0.50,0); f=text('B',fn,S,0.012,(0,-0.62,0),face); center(f,-0.50,0)
# 右のA：完成形
a=text('A',fn,S,D,(0,0,0),foam); center(a,0.52,0); f=text('A',fn,S,0.012,(0,-D,0),face); center(f,0.52,0)
sun((50,0,-36),3.3,2.0,'#fff0da'); area((2.8,-2.4,1.2),(0,0,0),1.6,46,'#eaf2ff')
camera((1.95,-2.75,0.72),(-0.02,-0.22,-0.04),47); render('a-karup')
