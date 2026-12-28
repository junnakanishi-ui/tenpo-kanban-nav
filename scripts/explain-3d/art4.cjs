// 業種別ののぼり・縦の幕・駐車場看板などの印刷面
const base=require('./art.cjs'); const A=base.designs; const {G,C,Y,R,INK}=base.h
const N=(o)=>[1200,3600,(()=>{const {bg,fg,band,bandfg,top='',bottom='',main,font='900 1px Maru',topSize=150,size,ls='.0em',bottomH=230,topH=430,stripe}=o
 const fam=font.split(' ').slice(2).join(' '),wt=font.split(' ')[0]; const area=3600-topH-bottomH-180; const n=[...main].length; const s=size||Math.min(860,Math.floor(area/n*0.985))
 return `<div style="background:${bg};color:${fg};width:100%;height:100%;position:relative;display:flex;flex-direction:column;align-items:center">
 <div style="height:${topH}px;width:100%;background:${band};color:${bandfg};display:flex;align-items:center;justify-content:center;text-align:center;font:900 ${topSize}px/1.25 Maru;letter-spacing:.04em">${top}</div>
 <div style="flex:1;display:flex;align-items:center;justify-content:center"><div style="writing-mode:vertical-rl;text-orientation:upright;font:${wt} ${s}px/1 ${fam};letter-spacing:${ls};white-space:nowrap">${main}</div></div>
 <div style="height:${bottomH}px;width:100%;background:${band};color:${bandfg};display:flex;align-items:center;justify-content:center;font:900 ${o.bottomSize||130}px/1 Maru;letter-spacing:.06em">${bottom}</div>
 ${stripe?`<div style="position:absolute;inset:${topH+46}px 46px ${bottomH+46}px;border:10px solid ${stripe};border-radius:40px"></div>`:''}</div>`})()]
const M='900 1px Maru',S='900 1px NSJ',B='400 1px Yuji',D='400 1px Dela'
A.nb_lunch1=N({bg:'#cf2f22',fg:'#fff8ea',band:'#f6c343',bandfg:'#a5231a',top:'11:30〜14:00',topSize:165,main:'ランチ営業中',font:M,bottom:'お気軽にどうぞ'})
A.nb_lunch3=N({bg:'#cf2f22',fg:'#fff8ea',band:'#f6c343',bandfg:'#a5231a',top:'11:00〜14:30',topSize:165,main:'ランチ営業中',font:M,bottom:'お気軽にどうぞ'})
A.nb_lunch2=N({bg:'#f6c343',fg:'#a5231a',band:'#cf2f22',bandfg:'#fff8ea',top:'毎日かわる',topSize:180,main:'日替わり定食',font:M,bottom:'ごはん大盛り無料',bottomSize:112})
A.nb_ramen1=N({bg:'#1b1a1c',fg:'#fff8ea',band:'#c32a1e',bandfg:'#fff8ea',top:'自家製麺',topSize:220,main:'らーめん',font:B,bottom:'一杯入魂',bottomSize:150})
A.nb_ramen2=N({bg:'#c32a1e',fg:'#fff8ea',band:'#1b1a1c',bandfg:'#f6c343',top:'手づくり',topSize:230,main:'餃子',font:B,size:980,bottom:'お持ち帰りOK',bottomSize:125})
A.nb_ramen3=N({bg:'#f2b52b',fg:'#1b1a1c',band:'#1b1a1c',bandfg:'#f2b52b',top:'翌2時まで',topSize:200,main:'深夜まで営業',font:D,bottom:'毎日やってます',bottomSize:120})
A.nb_juku1=N({bg:'#1d5fae',fg:'#ffffff',band:'#ffd23e',bandfg:'#174b8a',top:'小・中・高',topSize:210,main:'生徒募集中',font:S,bottom:'個別指導',bottomSize:160})
A.nb_juku2=N({bg:'#ffffff',fg:'#1d5fae',band:'#1d5fae',bandfg:'#ffffff',top:'春の',topSize:260,main:'無料体験',font:S,bottom:'受付中',bottomSize:170,stripe:'#ffd23e'})
A.nb_school1=N({bg:'#f7efe1',fg:'#a2483f',band:'#e7a59a',bandfg:'#ffffff',top:'ピアノ・リトミック',topSize:122,main:'生徒募集中',font:M,bottom:'3歳から',bottomSize:160})
A.nb_school2=N({bg:'#e27f72',fg:'#fffaf2',band:'#f7efe1',bandfg:'#a2483f',top:'30分',topSize:260,main:'無料体験',font:M,bottom:'レッスン受付中',bottomSize:130})
A.nb_house1=N({bg:'#1f7a52',fg:'#ffffff',band:'#ffffff',bandfg:'#1f7a52',top:'10:00〜17:00',topSize:160,main:'現地見学会',font:S,bottom:'予約なしOK',bottomSize:140})
A.nb_house2=N({bg:'#f08a24',fg:'#ffffff',band:'#ffffff',bandfg:'#c9660c',top:'新築',topSize:270,main:'分譲中',font:S,bottom:'全5区画',bottomSize:160})
A.nb_seitai1=N({bg:'#12817d',fg:'#ffffff',band:'#dff3ef',bandfg:'#0c5f5c',top:'整体・もみほぐし',topSize:128,main:'肩こり腰痛',font:M,bottom:'ご相談ください',bottomSize:128})
A.nb_seitai2=N({bg:'#ffffff',fg:'#12817d',band:'#12817d',bandfg:'#ffffff',top:'夜20時まで',topSize:180,main:'当日予約',font:M,bottom:'OKです',bottomSize:170,stripe:'#9fd8d0'})
A.nb_eigyo=N({bg:'#d3261c',fg:'#ffffff',band:'#d3261c',bandfg:'#d3261c',main:'営業中',font:S,topH:150,bottomH:120})
A.nb_take=N({bg:'#ffffff',fg:'#d3261c',band:'#d3261c',bandfg:'#ffffff',top:'お持ち帰り',topSize:180,main:'テイクアウト',font:S,bottom:'できます',bottomSize:170})
A.nb_open=N({bg:'#1b5fb4',fg:'#ffffff',band:'#ffd23e',bandfg:'#174b8a',top:'OPEN',topSize:300,main:'新規開店',font:S,bottom:'',bottomH:120})
A.nb_ichi1=N({bg:'#e2662c',fg:'#fffaf0',band:'#fffaf0',bandfg:'#c24d17',top:'毎月第1日曜',topSize:150,main:'朝市マルシェ',font:M,bottom:'会場はこちら',bottomSize:135})
A.nb_ichi2=N({bg:'#2f8f86',fg:'#fffaf0',band:'#fffaf0',bandfg:'#1f6e67',top:'毎月第1日曜',topSize:150,main:'朝市マルシェ',font:M,bottom:'会場はこちら',bottomSize:135})
A.nb_osusume=N({bg:'#fff8ea',fg:'#b3372a',band:'#b3372a',bandfg:'#fff8ea',top:'店長の',topSize:240,main:'おすすめ',font:M,bottom:'',bottomH:120})
A.nb_new=N({bg:'#f1b64a',fg:'#7c2616',band:'#7c2616',bandfg:'#fff8ea',top:'NEW',topSize:300,main:'新商品',font:M,bottom:'',bottomH:120})
// 縦の店頭幕（パン屋）
A.tate=[1400,3300,`<div style="background:${R};color:#fff8ea;width:100%;height:100%;display:flex;flex-direction:column;align-items:center;position:relative"><div style="width:100%;height:120px;background:#f1b64a"></div>
 <div style="font:900 170px/1 Maru;margin-top:150px;letter-spacing:.1em">毎朝7時から</div><div style="writing-mode:vertical-rl;font:900 400px/1 Maru;margin-top:110px;white-space:nowrap">焼きたてパン</div>
 <div style="position:absolute;bottom:0;left:0;right:0;height:120px;background:#f1b64a"></div></div>`]
// 駐車場の小型ポール看板
A.pole_p=[1200,2200,`<div style="background:#fff;color:#1c3f77;width:100%;height:100%;display:flex;flex-direction:column;align-items:center;font-family:NSJ"><div style="background:#2563a8;color:#fff;width:100%;height:1010px;display:flex;align-items:center;justify-content:center;font:700 960px/1 Pop">P</div>
 <div style="font:900 218px/1.28 NSJ;text-align:center;margin-top:110px">お客様<br>専用駐車場</div><div style="margin-top:80px;font:900 104px/1.35 NSJ;color:#fff;background:#d3261c;padding:34px 0;width:1000px;text-align:center;border-radius:26px">無断駐車は<br>ご遠慮ください</div></div>`]
A.pole_in=[1200,2200,`<div style="background:${G};color:${C};width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center"><div style="font:900 260px/1.25 NSJ;text-align:center">駐車場<br>入口</div><svg width="760" height="620" viewBox="0 0 76 62" style="margin-top:120px"><path d="M4 31L34 4v16h38v22H34v16z" fill="${Y}"/></svg><div style="font:900 170px/1 NSJ;margin-top:120px">10台あり</div></div>`]
// 樹脂のスタンドプレート
A.sp_open=[1200,2700,`<div style="background:#1f7a52;color:#fff;width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center"><div style="font:700 270px/1 Pop;letter-spacing:.04em">OPEN</div><div style="writing-mode:vertical-rl;font:900 480px/1 NSJ;margin-top:120px">営業中</div></div>`]
A.sp_park=[1200,2700,`<div style="background:#fff;color:#1c3f77;width:100%;height:100%;display:flex;flex-direction:column;align-items:center"><div style="background:#2563a8;color:#fff;width:100%;height:1050px;display:flex;align-items:center;justify-content:center;font:700 900px/1 Pop">P</div><div style="font:900 250px/1.3 NSJ;text-align:center;margin-top:190px">お客様<br>専用</div><div style="font:900 130px/1.4 NSJ;text-align:center;margin-top:120px;color:#d3261c">ご来店の方は<br>こちらへ</div></div>`]
A.yard=[3400,1700,`<div style="background:#fff;color:#1d4f8c;width:100%;height:100%;display:flex;flex-direction:column"><div style="flex:1;display:flex;align-items:center;justify-content:center;gap:110px"><svg width="420" height="420" viewBox="0 0 100 100"><path d="M50 4L92 28v44L50 96 8 72V28z" fill="#1d4f8c"/><path d="M30 66V40l14 10V40l14 10V34h12v32z" fill="#fff"/></svg><div><div style="font:700 150px/1 NSJ;letter-spacing:.1em">株式会社</div><div style="font:900 380px/1 NSJ;letter-spacing:.04em;margin-top:44px;white-space:nowrap">みなと製作所</div></div></div><div style="height:560px;background:#1d4f8c;color:#fff;display:flex;align-items:center;justify-content:center;gap:120px;font:900 270px/1 NSJ">搬入口はこちら<svg width="460" height="300" viewBox="0 0 92 60"><path d="M88 30L54 2v17H4v22h50v17z" fill="#ffd23e"/></svg></div></div>`]
A.price=[1500,900,`<div style="background:#fffaf0;color:#4a2c1a;width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;border:26px solid #c9a35a"><div style="font:900 250px/1 Maru">塩パン</div><div style="font:900 300px/1 Maru;margin-top:70px;color:#b3372a">160円</div></div>`]
const a=process.argv.slice(2);base.run(a.length?a:['nb_lunch1','nb_lunch2','nb_lunch3','nb_ramen1','nb_ramen2','nb_ramen3','nb_juku1','nb_juku2','nb_school1','nb_school2','nb_house1','nb_house2','nb_seitai1','nb_seitai2','nb_eigyo','nb_take','nb_open','nb_ichi1','nb_ichi2','nb_osusume','nb_new','tate','pole_p','pole_in','sp_open','sp_park']).catch(e=>{console.error(e);process.exit(1)})
