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
# メニュー看板・値段の書きかえ
def clean_wall(im):
    from PIL import ImageDraw,ImageFilter
    im=im.convert('RGB'); W=im.width; k=W/1200; box=tuple(round(v*k) for v in (680,0,830,132)); dx=round(165*k)
    dst=np.asarray(im.crop(box)).astype(float); src=np.asarray(im.crop((box[0]-dx,box[1],box[2]-dx,box[3]))).astype(float)
    edge=round(8*k); d=np.concatenate([dst[-edge:].reshape(-1,3),dst[:,-edge:].reshape(-1,3)]).mean(0)-np.concatenate([src[-edge:].reshape(-1,3),src[:,-edge:].reshape(-1,3)]).mean(0)
    h,w=dst.shape[:2]; m=Image.new('L',(w,h),0); ImageDraw.Draw(m).rectangle((round(14*k),-round(30*k),w-round(14*k),h-round(14*k)),fill=255); m=np.asarray(m.filter(ImageFilter.GaussianBlur(5*k))).astype(float)[...,None]/255
    # 上の端はぼかさず、端まで消す
    m[:round(20*k)]=m[round(20*k):round(20*k)+1]
    im.paste(Image.fromarray(np.clip(dst*(1-m)+(src+d)*m,0,255).round().astype('uint8')),box[:2]); return im
for f0,nm in (('m-mstand','menustand'),('m-pframe','posterframe')):
    f=next((c for c in (f'out/{f0}.png',f'out/{f0}-d.png') if os.path.exists(c)),None)
    if f: grade(Image.open(f),1.2).save(f'{OUT}/ec/{nm}.webp',quality=84,method=6); n+=1
    if not os.path.exists(f'out/{f0}.png'): miss.append(f0)
for f0,nm,g in (('m-shop','menu-shop',1.22),('m-bad','menu-bad',1.24),('m-good','menu-good',1.24),('m-places','menu-places',1.20),('m-now','price-now',1.24),('m-board','price-april',1.24),('m-patch','price-patch',1.26),('m-parts','menu-parts',1.24)):
    f=next((c for c in (f'out/{f0}.png',f'out/{f0}-d.png') if os.path.exists(c)),None)
    if f:
        im=Image.open(f)
        # 値段の板の2枚は、壁に落ちた照明の丸い影（上のほう）だけを、となりの壁で消す
        if nm in ('price-now','price-april'): im=clean_wall(im)
        grade(im,g).save(f'{OUT}/scene/{nm}.jpg',quality=88,optimize=True,progressive=True); n+=1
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
