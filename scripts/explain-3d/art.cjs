// 看板の印刷デザイン（テクスチャ）をHTMLから作る
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const FD=path.join(__dirname,'fonts');
const ff=[['NSJ','NotoSansJP-700.ttf',700],['NSJ','NotoSansJP-900.ttf',900],['NSJ','NotoSansJP-500.ttf',500],['Serif','NotoSerifJP-600.ttf',600],['Serif','NotoSerifJP-900.ttf',900],['Shippori','ShipporiMincho-Bold.ttf',700],['Shippori','ShipporiMincho-ExtraBold.ttf',800],['Maru','ZenMaruGothic-Bold.ttf',700],['Maru','ZenMaruGothic-Black.ttf',900],['Yuji','YujiSyuku-Regular.ttf',400],['YujiB','YujiBoku-Regular.ttf',400],['Josefin','Josefin-400.ttf',400],['Josefin','Josefin-600.ttf',600],['Josefin','Josefin-700.ttf',700],['Playfair','Playfair-700.ttf',700],['Pop','Poppins-Bold.ttf',700],['Pop','Poppins-SemiBold.ttf',600],['Dela','DelaGothicOne-Regular.ttf',400],['Marc','Marcellus-Regular.ttf',400],['Zen','ZenKakuGothicNew-Bold.ttf',700],['Zen','ZenKakuGothicNew-Black.ttf',900],['Corm','Cormorant-600.ttf',600]]
 .map(([n,f,w])=>`@font-face{font-family:${n};src:url(file://${FD}/${f});font-weight:${w}}`).join('');
const wheat=(c,s=100,st='')=>`<svg width="${s}" height="${s*1.5}" viewBox="0 0 100 150" style="${st}"><g fill="${c}"><path d="M48 60h4v88h-4z"/><path d="M50 2c9 9 9 22 0 31c-9-9-9-22 0-31z"/>${[30,52,74].map(y=>`<path d="M53 ${y+22}c1-13 10-22 24-23c0 14-10 23-24 23z"/><path d="M47 ${y+22}c-1-13-10-22-24-23c0 14 10 23 24 23z"/>`).join('')}</g></svg>`;
const cup=(c,s=100,st='')=>`<svg width="${s}" height="${s}" viewBox="0 0 100 100" style="${st}"><g fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 42h48v20a20 20 0 0 1-20 20h-8a20 20 0 0 1-20-20z"/><path d="M68 47h6a10 10 0 0 1 0 20h-6"/><path d="M34 30c-5-6 5-9 0-16M50 30c-5-6 5-9 0-16"/><path d="M14 92h60"/></g></svg>`;
const G='#1f4238',C='#f7f0e2',Y='#e3a93c',R='#c2412d',INK='#23211d';
const A=module.exports.designs={
 'plate':[1800,1200,`<div style="background:${G};color:${C};width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;position:relative">
   <div style="position:absolute;inset:52px;border:5px solid ${C};opacity:.55"></div>
   ${wheat(Y,150,'margin-bottom:26px')}
   <div style="font:700 300px/1 Playfair;letter-spacing:.02em">Bakery</div>
   <div style="font:700 92px/1 Shippori;letter-spacing:.28em;margin-top:56px;padding-left:.28em">焼きたてパンの店</div>
   <div style="font:600 58px/1 Josefin;letter-spacing:.2em;margin-top:62px;color:${Y}">OPEN 7:00 — 18:00</div></div>`],
 'fascia':[3600,600,`<div style="background:${G};color:${C};width:100%;height:100%;display:flex;align-items:center;justify-content:center;gap:90px">
   ${wheat(Y,190)}<div style="font:700 330px/1 Playfair;letter-spacing:.02em;margin-top:-40px">Bakery</div>
   <div style="border-left:6px solid ${C}88;padding-left:90px"><div style="font:700 130px/1 Shippori;letter-spacing:.16em">焼きたてパンの店</div><div style="font:600 82px/1 Josefin;letter-spacing:.2em;margin-top:60px;color:${Y}">OPEN 7:00 — 18:00</div></div></div>`],
};
async function run(names){
  const b=await chromium.launch();const pg=await b.newPage();
  for(const n of names){const [w,h,html,opt]=A[n];await pg.setViewportSize({width:w,height:h});
    const f=path.join(__dirname,'art',n+'.html');fs.writeFileSync(f,`<!doctype html><meta charset=utf8><style>${ff}*{box-sizing:border-box;margin:0}html,body{width:${w}px;height:${h}px;overflow:hidden;background:transparent}</style>${html}`);
    await pg.goto('file://'+f);await pg.evaluate(()=>document.fonts.ready);await pg.waitForTimeout(150);
    await pg.screenshot({path:path.join(__dirname,'art',n+'.png'),omitBackground:true});console.log('art',n)}
  await b.close();
}
module.exports.run=run;module.exports.h={wheat,cup,G,C,Y,R,INK};
if(require.main===module){try{require('./art2.cjs')(A,module.exports.h)}catch(e){if(e.code!=='MODULE_NOT_FOUND')throw e}
 const a=process.argv.slice(2);run(a.length?a:Object.keys(A)).catch(e=>{console.error(e);process.exit(1)})}
