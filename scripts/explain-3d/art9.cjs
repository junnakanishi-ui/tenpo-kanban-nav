// 整骨院・鍼灸院のスタンド看板。広告の決まりに触れない言葉（院名・受付時間・予約・駐車場・電話）だけで作る
const base=require('./art.cjs'); const A=base.designs
const DG='#0f6b4f',LG='#e9f5ee',YL='#ffd84a',INK='#17352a'
const days=['月','火','水','木','金','土','日'], rows=[['9:00〜12:00','●●●●●●休'],['15:00〜20:00','●●●●●休休']]
const cell=(t,i)=>`<div style="flex:1;text-align:center;font:900 ${t==='休'?66:60}px/1 NSJ;color:${t==='休'?'#c6402c':DG}">${t}</div>`
A.st_shinkyu2=[1200,2380,`<div style="background:${DG};width:100%;height:100%;display:flex;flex-direction:column;align-items:center;font-family:NSJ">
 <div style="width:100%;padding:92px 0 74px;text-align:center;color:#fff">
  <div style="font:900 104px/1 Maru;letter-spacing:.16em;padding-left:.16em;color:${YL};white-space:nowrap">はり・きゅう</div>
  <div style="font:900 262px/1 Maru;margin-top:58px;white-space:nowrap;letter-spacing:.06em;padding-left:.06em">こはる</div>
  <div style="font:900 176px/1 Maru;margin-top:46px;white-space:nowrap;letter-spacing:.04em;padding-left:.04em">鍼灸整骨院</div></div>
 <div style="background:#fff;width:1064px;border-radius:44px;padding:58px 46px 62px;color:${INK}">
  <div style="font:900 104px/1 Maru;text-align:center;letter-spacing:.14em;padding-left:.14em">受付時間</div>
  <div style="display:flex;align-items:center;margin-top:50px;background:${LG};border-radius:20px;padding:22px 14px 22px 0"><div style="width:392px"></div>${days.map(d=>`<div style="flex:1;text-align:center;font:900 62px/1 NSJ;color:${d==='日'?'#c6402c':INK}">${d}</div>`).join('')}</div>
  ${rows.map(([t,m])=>`<div style="display:flex;align-items:center;padding:44px 14px 0 0"><div style="width:392px;font:900 56px/1 NSJ;letter-spacing:-.02em;padding-left:4px;white-space:nowrap">${t}</div>${[...m].map(cell).join('')}</div>`).join('')}
 </div>
 <div style="background:${YL};color:${INK};width:1064px;border-radius:40px;margin-top:52px;padding:58px 0 62px;text-align:center;white-space:nowrap"><span style="font:900 160px/1 NSJ">夜20時</span><span style="font:900 104px/1 NSJ;margin-left:14px">まで受付</span></div>
 <div style="display:flex;gap:34px;margin-top:50px;width:1064px;align-items:stretch">
  <div style="flex:1;border:10px solid #fff;border-radius:34px;color:#fff;display:flex;align-items:center;justify-content:center;font:900 100px/1 Maru;height:232px;white-space:nowrap">予約優先</div>
  <div style="flex:1;border:10px solid #fff;border-radius:34px;color:#fff;display:flex;align-items:center;justify-content:center;gap:30px;height:232px"><span style="background:#fff;color:${DG};font:900 132px/1 NSJ;padding:14px 30px 20px;border-radius:20px">P</span><span style="font:900 118px/1 Maru;white-space:nowrap">3台</span></div></div>
 <div style="margin-top:auto;background:#fff;color:${DG};width:100%;text-align:center;font:900 142px/1 NSJ;padding:66px 0 74px;letter-spacing:.02em;white-space:nowrap">052-000-0000</div></div>`]
base.run(['st_shinkyu2']).catch(e=>{console.error(e);process.exit(1)})
