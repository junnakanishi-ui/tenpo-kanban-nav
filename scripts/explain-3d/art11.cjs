// メニュー看板・消費税と値段の記事用の印刷面。黒板の手書き文字は Yomogi（Google Fonts、OFL）を fonts/Yomogi.ttf に置く
// 料理の写真は、手元のスタンド看板のデザイン（sign-types/stand-sign/design-ochazuke.jpg）の右側（x434〜805・y29〜350）を切り抜き、4倍に広げて tex/ocha.jpg に置く
const base=require('./art.cjs'); const path=require('path'); const A=base.designs
const OCHA='file://'+path.join(__dirname,'tex','ocha.jpg'), FD='file://'+path.join(__dirname,'fonts')
const CH=`<style>@font-face{font-family:Yomo;src:url(${FD}/Yomogi.ttf)}*{white-space:nowrap}</style>`
const RD='#a92c1f',INK='#2a1d14',CR='#fff7e6'
// ---- 良い例：写真1枚・料理名・値段・時間・ひと言
A.mn_good=[1200,1690,CH+`<div style="background:${CR};color:${INK};width:100%;height:100%;display:flex;flex-direction:column;align-items:center">
 <div style="width:100%;height:760px;background:url(${OCHA}) 50% 40%/cover"></div>
 <div style="width:100%;background:${RD};color:#fff;font:900 112px/178px NSJ;text-align:center;letter-spacing:.02em">ランチ 11:00〜14:30</div>
 <div style="font:900 158px/1 NSJ;margin-top:58px">まぐろ茶漬け</div>
 <div style="font:900 296px/1 NSJ;color:${RD};margin-top:26px;letter-spacing:-.02em">980<span style="font-size:138px">円</span><span style="font:700 62px/1 NSJ;color:${INK};letter-spacing:0;margin-left:14px">税込</span></div>
 <div style="margin-top:34px;border-top:5px solid ${INK}33;padding-top:32px;font:900 80px/1 NSJ">おひとり様も、お気軽に</div></div>`]
// ---- 悪い例：ぜんぶ載せる
const L=['まぐろ茶漬け','鯛茶漬け','鮭茶漬け','梅茶漬け','明太子茶漬け','いくら茶漬け','のり茶漬け','わさび茶漬け','うなぎ茶漬け','ぶり茶漬け','親子丼','かつ丼','天丼','海鮮丼','そぼろ丼'],P=[980,1080,880,780,980,1480,680,680,1680,1180,880,980,1080,1380,780]
const L2=['刺身定食','天ぷら定食','焼き魚定食','煮魚定食','から揚げ定食','とんかつ定食','ざるそば','天ざる','きつねうどん','天ぷらうどん','冷奴','だし巻き玉子','枝豆','お新香','みそ汁'],P2=[1380,1280,980,1080,980,1080,780,1280,780,1080,380,580,380,380,180]
const col=(l,p,c)=>`<div style="width:530px">${l.map((n,i)=>`<div style="display:flex;justify-content:space-between;font:700 43px/62px Shippori;color:${['#222','#1c3f8f','#222','#8a1c1c'][(i+c)%4]}"><span>${n}</span><span>${p[i].toLocaleString()}円</span></div>`).join('')}</div>`
A.mn_bad=[1200,1690,CH+`<div style="background:#fdfcf6;color:#222;width:100%;height:100%;padding:44px 46px;font-family:Shippori;text-align:center">
 <div style="font:700 64px/1.2 Shippori;color:#8a1c1c">◆ 当店のお品書き ◆</div><div style="font:700 34px/1.5 Shippori">厳選した素材を使用し、一品一品心を込めて調理しております</div>
 <div style="display:flex;justify-content:space-between;margin-top:18px;border-top:3px double #555;padding-top:14px">${col(L,P,0)}${col(L2,P2,1)}</div>
 <div style="border:3px solid #1c3f8f;margin-top:20px;padding:12px 0;font:700 34px/1.5 Shippori;color:#1c3f8f">ご宴会・法事・接待など各種ご予約承ります（10名様〜30名様）<br>コース料理 3,500円〜　飲み放題 1,500円（90分制）</div>
 <div style="font:700 33px/1.5 Shippori;margin-top:14px">営業時間　昼 11:00〜14:30（L.O.14:00）　夜 17:00〜22:00（L.O.21:30）<br>定休日　毎週水曜日・第3火曜日（祝日の場合は営業、翌日休み）<br><span style="color:#8a1c1c">仕入れの状況により、ご用意できない場合がございます</span><br>表示価格は税込です。写真撮影はスタッフまでお声がけください</div>
 <div style="font:700 36px/1.5 Shippori;margin-top:8px;color:#1f6b38">お子様連れのお客様大歓迎　駐車場3台　全席禁煙　各種カード可</div></div>`]
// ---- 店の前の5か所
A.mn_case=[1240,1754,CH+`<div style="background:${CR};color:${INK};width:100%;height:100%;display:flex;flex-direction:column;align-items:center"><div style="width:100%;height:520px;background:url(${OCHA}) 50% 45%/cover"></div><div style="font:900 128px/1 NSJ;margin:62px 0 26px;letter-spacing:.12em">お品書き</div><div style="width:1040px">${[['まぐろ茶漬け','980円'],['鯛茶漬け','1,080円'],['鮭茶漬け','880円'],['梅茶漬け','780円'],['だし巻き玉子','580円'],['お茶漬け膳','1,480円']].map(([a,b])=>`<div style="display:flex;justify-content:space-between;font:900 88px/1 NSJ;padding:32px 0;border-bottom:4px solid ${INK}22"><span>${a}</span><span style="color:${RD}">${b}</span></div>`).join('')}</div></div>`]
A.mn_black=[1100,1500,CH+`<div style="background:#26302b;color:#f7f3e6;width:100%;height:100%;display:flex;flex-direction:column;align-items:center;font-family:Yomo"><div style="font:400 132px/1 Yomo;margin-top:120px;color:#ffe08a">本日のおすすめ</div><div style="width:860px;border-top:9px solid #f7f3e6aa;border-radius:9px;margin:54px 0 0"></div><div style="font:400 196px/1.1 Yomo;margin-top:90px">ぶり茶漬け</div><div style="font:400 270px/1 Yomo;margin-top:48px;color:#ffe08a">1,180<span style="font-size:150px">円</span></div><div style="font:400 92px/1.55 Yomo;margin-top:120px;text-align:center">10食だけ<br>なくなったら、おわり</div></div>`]
A.mn_win=[2400,860,CH+`<div style="width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fffdf6"><div style="font:900 330px/1 NSJ">ランチ 780<span style="font-size:210px">円〜</span></div><div style="font:900 170px/1 NSJ;margin-top:74px;letter-spacing:.06em">11:00〜14:30</div></div>`]
A.mn_name=[3000,640,CH+`<div style="background:#22304a;color:#fbf4e2;width:100%;height:100%;display:flex;align-items:center;justify-content:center;gap:120px"><div style="font:400 380px/1 YujiB;letter-spacing:.06em">ひより</div><div style="border-left:7px solid #fbf4e288;padding-left:110px"><div style="font:700 176px/1 Shippori;letter-spacing:.14em">お茶漬けの店</div><div style="font:700 92px/1 Shippori;letter-spacing:.12em;margin-top:56px;color:#f0c46a">ランチ 11:00〜14:30</div></div></div>`]
// ---- 値段の板（店内と持ち帰り）
const it=[['から揚げ',1000,0],['さば塩焼き',900,0],['カレー',800,0],['緑茶',200,0],['缶ビール',500,1]], yen=n=>Math.round(n).toLocaleString()
const RY=i=>470+i*258
const cell=(x,y,t,c,s=98)=>`<div style="position:absolute;left:${x-230}px;top:${y}px;width:460px;height:200px;display:flex;align-items:center;justify-content:center;font:900 ${s}px/1 NSJ;color:${c}">${t}<span style="font-size:${Math.round(s*.62)}px;margin:${Math.round(s*.26)}px 0 0 6px">円</span></div>`
const tax=(r)=>[1500,1800,CH+`<div style="background:${CR};color:${INK};width:100%;height:100%;position:relative"><div style="background:#1f4238;color:#fff7e6;height:290px;display:flex;align-items:center;justify-content:space-between;padding:0 90px"><span style="font:900 168px/1 NSJ;letter-spacing:.08em">お品書き</span><span style="font:900 78px/1 NSJ;background:#f0c46a;color:#1f2a24;padding:26px 40px;border-radius:20px">税込</span></div>
 <div style="position:absolute;top:338px;left:600px;width:460px;text-align:center;font:900 74px/1 NSJ">店内</div><div style="position:absolute;top:338px;left:1034px;width:460px;text-align:center;font:900 72px/1 NSJ;color:${RD}">お持ち帰り</div>
 ${it.map(([n,b,al],i)=>`<div style="position:absolute;left:80px;right:80px;top:${RY(i)-32}px;border-top:5px solid ${INK}2e"></div><div style="position:absolute;left:90px;top:${RY(i)}px;height:200px;display:flex;align-items:center;font:900 98px/1 NSJ">${n}</div>${cell(830,RY(i),yen(b*1.1),INK)}${cell(1264,RY(i),yen(b*(al?1.1:1+r)),RD)}`).join('')}</div>`]
A.tx_old=tax(0.08); A.tx_new=tax(0.01)
it.slice(0,4).forEach(([n,b],i)=>{A['tx_s'+(i+1)]=[840,400,CH+`<div style="background:#ffe06a;color:${RD};width:100%;height:100%;display:flex;align-items:center;justify-content:center;font:900 224px/1 NSJ">${yen(b*1.01)}<span style="font-size:138px;margin:58px 0 0 12px">円</span></div>`]})
const a=process.argv.slice(2);base.run(a.length?a:['mn_good','mn_bad','mn_case','mn_black','mn_win','mn_name','tx_old','tx_new','tx_s1','tx_s2','tx_s3','tx_s4']).catch(e=>{console.error(e);process.exit(1)})
