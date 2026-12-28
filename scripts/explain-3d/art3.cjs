// 通販商品の写真（サインシティへの案内）に使う印刷面
const base=require('./art.cjs'); const {G,C,Y,R,INK,wheat}=base.h; const A=base.designs
const toilet=(c)=>`<svg width="520" height="440" viewBox="0 0 260 220"><g fill="${c}"><circle cx="70" cy="28" r="20"/><path d="M46 56h48a12 12 0 0 1 12 12v62h-14v-52h-4v132h-16v-76h-4v76H52V78h-4v52H34V68a12 12 0 0 1 12-12z"/><circle cx="190" cy="28" r="20"/><path d="M176 56h28a10 10 0 0 1 9 7l20 66-13 4-17-52h-2l24 70h-21v59h-13v-59h-3v59h-13v-59h-21l24-70h-2l-17 52-13-4 20-66a10 10 0 0 1 10-7z"/></g></svg>`
const P=(bg,fg,inner)=>`<div style="background:${bg};color:${fg};width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center">${inner}</div>`
A.wp_open=[1500,900,P(G,C,`<div style="font:700 400px/1 Josefin;letter-spacing:.06em;padding-top:40px">OPEN</div><div style="font:700 90px/1 Shippori;letter-spacing:.3em;margin-top:20px;padding-left:.3em">営業中</div>`)]
A.wp_wc=[1500,900,P('#fbfaf6',INK,`${toilet(INK)}<div style="font:900 130px/1 NSJ;letter-spacing:.2em;margin-top:34px;padding-left:.2em">トイレ</div>`)]
A.wp_push=[1500,900,P('#22262b','#fff',`<div style="font:900 330px/1 NSJ">押す</div><div style="font:700 130px/1 Pop;letter-spacing:.12em;margin-top:50px;color:${Y}">PUSH</div>`)]
A.wp_parking=[1500,900,P('#2563a8','#fff',`<div style="display:flex;align-items:center;gap:80px"><div style="font:700 560px/1 Pop">P</div><div style="font:900 170px/1.35 NSJ">お客様<br>専用</div></div>`)]
A.wp_staff=[1500,900,P('#fbfaf6','#b3261e',`<div style="font:900 200px/1.3 NSJ;text-align:center">関係者以外<br>立入禁止</div>`)]
A.wp_ready=[1500,900,P(R,'#fff8ea',`<div style="font:900 340px/1 Maru">準備中</div><div style="font:600 100px/1 Josefin;letter-spacing:.2em;margin-top:60px">CLOSED</div>`)]
A.magnet=[2000,1100,`<div style="background:${G};color:${C};width:100%;height:100%;display:flex;align-items:center;justify-content:center;gap:90px">${wheat(Y,230)}<div><div style="font:700 330px/1 Josefin;letter-spacing:.05em;padding-top:30px">BAKERY</div><div style="font:900 130px/1 Maru;letter-spacing:.1em;margin-top:40px">パンの配達中</div></div></div>`]
base.run(['wp_open','wp_wc','wp_push','wp_parking','wp_staff','wp_ready','magnet']).catch(e=>{console.error(e);process.exit(1)})
