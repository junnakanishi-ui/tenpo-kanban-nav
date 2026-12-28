# スタンド看板の面のデザイン（public/images/sign-types/stand-sign/design-*.jpg の右半分）を切り出して、3Dの面に貼る絵にする
# usage: python art_stand.py
import os
import numpy as np
from PIL import Image,ImageEnhance,ImageFilter
HERE=os.path.dirname(os.path.abspath(__file__)); B=os.path.join(HERE,'..','..','public','images','sign-types','stand-sign','')
Q={'chacha':(480,26,746,772),'esthe':(439,36,788,759),'happyhour':(410,115,816,679),'housenavi':(433,27,807,773),'koritori':(432,25,810,774),'musashi':(432,27,810,775),'nail':(386,97,804,720),'ochazuke':(432,27,808,773),'rindo':(472,60,762,728),'sanno':(435,28,808,773),'shinkyu':(431,25,809,775),'sumai':(432,25,810,774)}
for k,b in Q.items():
    im=Image.open(B+f'design-{k}.jpg').convert('RGB').crop((b[0]+3,b[1]+3,b[2]-3,b[3]-3)); im=im.resize((im.width*3,im.height*3),Image.LANCZOS).filter(ImageFilter.UnsharpMask(3,90,2)); im.save(os.path.join(HERE,'art',f'st_{k}.png'))
    a=np.asarray(ImageEnhance.Color(im).enhance(1.28),float)/255; Image.fromarray(((a**1.18)*0.96*255).clip(0,255).astype('uint8')).save(os.path.join(HERE,'art',f'st_{k}_d.png'))   # 昼の場面用（少し濃く）
# art9.cjs で作った鍼灸院の面も、昼の場面用に少し濃くする
p=os.path.join(HERE,'art','st_shinkyu2.png')
if os.path.exists(p):
    a=np.asarray(Image.open(p).convert('RGB'),float)/255; Image.fromarray(((a**1.12)*0.965*255).clip(0,255).astype('uint8')).save(os.path.join(HERE,'art','st_shinkyu2_d.png'))
