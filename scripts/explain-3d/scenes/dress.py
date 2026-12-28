# usage: dress.py <sign> <day|night> [w h samples]
import sys,os; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
from signs import *
sign,t=sys.argv[1],sys.argv[2]; W,H,S=[int(v) for v in (sys.argv[3:6] or (1600,1200,56))]
reset(); setup(W,H,S,exposure=0.42 if t=='day' else 0.55,look='AgX - Medium High Contrast')
ctx=build(t); add(sign,ctx); cam(); render(f'dress-{sign}-{t}'+('' if W>=1400 else '-d'))
