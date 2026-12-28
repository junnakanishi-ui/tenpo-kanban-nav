from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
import os
jobs=[("NotoSansJP-VF.ttf","NotoSansJP",[500,700,900]),("NotoSerifJP-VF.ttf","NotoSerifJP",[600,900]),("PlayfairDisplay-VF.ttf","Playfair",[700]),("JosefinSans-VF.ttf","Josefin",[400,600,700]),("CormorantGaramond-VF.ttf","Cormorant",[600])]
for src,name,ws in jobs:
    for w in ws:
        f=TTFont("fonts/"+src); g=instancer.instantiateVariableFont(f,{"wght":w}); g.save(f"fonts/{name}-{w}.ttf"); print(name,w)
