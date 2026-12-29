// 料金計算（そのほか8種類）を実際に操作し、金額とフォームへの引き継ぎを確かめる
// 使い方: node scripts/test-estimates.cjs http://localhost:3200
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const base=process.argv[2];
const run=async(p,w,steps,expect)=>{const pg=await b.newPage({viewport:{width:w,height:900}});const errs=[];pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>m.type()==='error'&&!/404|favicon/.test(m.text())&&errs.push(m.text().slice(0,160)));
await pg.goto(base+'/sign-types/'+p,{waitUntil:'networkidle'});const S=pg.locator('#estimate');await S.scrollIntoViewIfNeeded();await pg.waitForTimeout(3000);
for(const s of steps){if(s[0]==='+'){for(let i=0;i<+s.slice(1);i++)await S.getByRole('button',{name:/増やす/}).click()}else await S.locator('label',{hasText:s}).first().click()}
await pg.waitForTimeout(200);const R=pg.locator('#sim-result');const t=await R.innerText();const prices=[...new Set([...t.matchAll(/¥[\d,]+(?=\s*〜?\s*税込|〜\s*税込)/g)].map(m=>m[0]))];
const a=R.locator('a[href^="/contact"]');const href=decodeURIComponent((await a.getAttribute('href')).replace(/\+/g,' '));const ok=JSON.stringify(prices)===JSON.stringify(expect);
await a.click();await pg.waitForURL('**/contact?**');await pg.waitForLoadState('networkidle');const f=(await pg.locator('main').innerText()).replace(/\s+/g,' ');const i=f.indexOf('選んだ内容も');
console.log((ok?'OK ':'NG ')+p,w,prices.join(' / '),ok?'':'期待 '+expect.join(' / '),'errs',errs.length,errs[0]||'','\n    ',href.slice(9,240),'\n    フォーム:',f.slice(i,i+230));await pg.close()};
await Promise.all([
run('channel-letter',390,['高さ30cm','壁がふんわり','+6'],['¥408,100','¥474,100']),
run('led-sign',1290,['横に突き出す丸型','デザインもお願いする','ロゴ・イラスト'],['¥73,150','¥106,150']),
run('projecting-sign',390,['光らない','四角・45','取り付けまで'],['¥32,230','¥65,230']),
run('storefront-banner',1290,['横長','360×120cm','風を通す','棒を通す','+1'],['¥68,640','¥101,640']),
]);await Promise.all([
run('window-sign',390,['写真・フルカラー','+2','デザインもお願いする'],['¥38,200','¥71,200']),
run('stand-sign',1290,['夜に光る','大型・両面','デザインもお願いする','写真・メニュー'],['¥93,200']),
run('original-nobori',390,['20枚','大きいのぼり','厚い生地'],['¥58,080']),
run('freestanding-sign',1290,['2本足','中から光らせる'],['¥247,500','¥357,500']),
]);await b.close()})()
