# usage: to_webp.py [draft]  — out/*.png を public/images/explain に webp で書き出す
import sys,os
from PIL import Image
OUT='/home/user/tenpo-kanban-nav/public/images/explain'
M={'none':'none','set':'set','plate':'plate-sign','acrylic':'acrylic-sign','karup':'karup-letter','stainless':'stainless-letter','channel':'channel-letter','led':'led-sign','projecting':'projecting-sign','banner':'storefront-banner','window':'window-sign','stand':'stand-sign','nobori':'original-nobori','pylon':'freestanding-sign'}
os.makedirs(OUT+'/dress',exist_ok=True); os.makedirs(OUT+'/anatomy',exist_ok=True)
n=0;miss=[]
for k,s in M.items():
    for t in ('day','night'):
        cands=[f'out/dress-{k}-{t}.png',f'out/dress-{k}-{t}-d.png']
        f=next((c for c in cands if os.path.exists(c)),None)
        if not f: miss.append(f'{k}-{t}'); continue
        im=Image.open(f).convert('RGB'); im.save(f'{OUT}/dress/{s}-{t}.webp',quality=84,method=6); n+=1
    if k in('none','set'): continue
    f=f'out/a-{k}.png'
    if os.path.exists(f): Image.open(f).convert('RGB').save(f'{OUT}/anatomy/{s}.webp',quality=86,method=6); n+=1
    else: miss.append('a-'+k)
os.makedirs(OUT+'/ec',exist_ok=True)
for k in ('alumiboard','cuttingsheet','magnet','nobori-pole','wallsign','lighting'):
    f=f'out/e-{k}.png'
    if os.path.exists(f): Image.open(f).convert('RGB').save(f'{OUT}/ec/{k}.webp',quality=84,method=6); n+=1
    else: miss.append('e-'+k)
os.makedirs(OUT+'/font',exist_ok=True)
for k in ('gothic','maru','mincho','fude','sans','serif'):
    f=next((c for c in (f'out/f-{k}.png',f'out/f-{k}-d.png') if os.path.exists(c)),None)
    if f: Image.open(f).convert('RGB').save(f'{OUT}/font/{k}.webp',quality=84,method=6); n+=1
    else: miss.append('f-'+k)
os.makedirs(OUT+'/hint',exist_ok=True)
for k in ('none','hole','round','wrap','size','arm','adview','flat','float'):
    f=next((c for c in (f'out/h-{k}.png',f'out/h-{k}-d.png') if os.path.exists(c)),None)
    if f: Image.open(f).convert('RGB').save(f'{OUT}/hint/{k}.webp',quality=84,method=6); n+=1
    else: miss.append('h-'+k)
import numpy as np
def grade(im,g=1.2,sat=1.1,con=0.10):
    # 全体を明るくし、白飛びは抑え、色をほんの少し鮮やかにする
    x=np.asarray(im.convert('RGB')).astype(np.float32)/255*g; k=0.82
    x=np.where(x>k,k+(1-k)*(1-np.exp(-(x-k)/(1-k))),x); s=x*x*(3-2*x); x=x*(1-con)+s*con
    l=(x*[0.299,0.587,0.114]).sum(2,keepdims=True); x=l+(x-l)*sat
    return Image.fromarray((x.clip(0,1)*255+0.5).astype(np.uint8))
os.makedirs(OUT+'/scene',exist_ok=True)
SC={'lunch':'nobori-lunch','ramen':'nobori-ramen','juku':'nobori-juku','school':'nobori-school','house':'nobori-house','seitai':'nobori-seitai','ready':'nobori-ready','event':'nobori-event','large':'nobori-large','both':'nobori-both','mini':'nobori-mini','pole':'pole-parking','splate':'stand-plate','tate':'banner-tate','yard':'yard-factory','fence':'parking-fence','park':'parking-map'}
for k,nm in SC.items():
    f=next((c for c in (f'out/n-{k}.png',f'out/n-{k}-d.png') if os.path.exists(c)),None)
    if f:
        im=Image.open(f)
        if k=='park': u=im.height/1200; im=im.crop((0,round(170*u),im.width,round(1070*u)))   # 空と歩道の余白を詰めて16:9に
        grade(im).save(f'{OUT}/scene/{nm}.jpg',quality=88,optimize=True,progressive=True); n+=1
    if not os.path.exists(f'out/n-{k}.png'): miss.append('n-'+k)
for k,nm in {'open':'open-day','inuki-old':'inuki-old','inuki-swap':'inuki-swap','inuki-fit':'inuki-fit'}.items():   # 着せ替えと並べて見せるので、明るさは変えない
    f=next((c for c in (f'out/n-{k}.png',f'out/n-{k}-d.png') if os.path.exists(c)),None)
    if f: Image.open(f).convert('RGB').save(f'{OUT}/scene/{nm}.jpg',quality=88,optimize=True,progressive=True); n+=1
    if not os.path.exists(f'out/n-{k}.png'): miss.append('n-'+k)
# 木の看板・吊り下げ看板（明るさはそれぞれ合わせる）
for f0,nm,g in (('w-soba','wood-soba',1.22),('w-three','wood-letters',1.26),('w-real','wood-real',1.22),('w-print','wood-print',1.22),('w-new','wood-new',1.26),('w-old','wood-old',1.26),('h2-cafe','hang-cafe',1.26),('h2-places','hang-places',1.18),('h2-inside','hang-inside',1.22),('h2-height','hang-height',1.18),('h2-round','hang-round',1.18),('h2-one','hang-one',1.28),('h2-two','hang-two',1.28)):
    f=next((c for c in (f'out/{f0}.png',f'out/{f0}-d.png') if os.path.exists(c)),None)
    if f: grade(Image.open(f),g).save(f'{OUT}/scene/{nm}.jpg',quality=88,optimize=True,progressive=True); n+=1
    if not os.path.exists(f'out/{f0}.png'): miss.append(f0)
ST='/home/user/tenpo-kanban-nav/public/images/sign-types'
for k in ('musashi','ochazuke','koritori','housenavi','nail','happyhour','chacha','sanno','rindo','esthe','sumai','sizes','sides','swap','bar1','weight'):
    f=next((c for c in (f'out/s-{k}.png',f'out/s-{k}-d.png') if os.path.exists(c)),None); nt=k in('bar1','musashi','ochazuke','chacha','happyhour')
    if f: grade(Image.open(f),1.16 if not nt else 1.28,1.12,0.10).save(f'{ST}/stand-sign/scene-{k}.jpg',quality=88,optimize=True,progressive=True); n+=1
    if not os.path.exists(f'out/s-{k}.png'): miss.append('s-'+k)
f=next((c for c in ('out/s-shinkyu2.png','out/s-shinkyu2-d.png') if os.path.exists(c)),None)
if f: grade(Image.open(f),1.16,1.12,0.10).save(f'{ST}/stand-sign/scene-seikotsu.jpg',quality=88,optimize=True,progressive=True); n+=1
if not os.path.exists('out/s-shinkyu2.png'): miss.append('s-shinkyu2')
f=next(c for c in ('out/s-clinic.png','out/s-clinic-d.png') if os.path.exists(c)); grade(Image.open(f),1.18,1.08,0.10).save(f'{ST}/stainless-letter/scene-clinic.jpg',quality=88,optimize=True,progressive=True); n+=1
if not os.path.exists('out/s-clinic.png'): miss.append('s-clinic')
Image.open('out/e-magnet.png').convert('RGB').save(f'{OUT}/scene/magnet-car.jpg',quality=88,optimize=True,progressive=True)
print('wrote',n,'missing',miss)
