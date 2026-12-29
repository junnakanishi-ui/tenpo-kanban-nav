// 料金計算（プレート・アクリル・カルプ・ステンレス）を実際に操作し、金額とフォームへの引き継ぎを確かめる
// 使い方: node scripts/test-simulators.cjs http://localhost:3200   （NG が出たら期待値と実際の金額を見る。料金を変えたら期待値も直す）
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const base=process.argv[2];
const run=async(name,path,w,steps,expect)=>{const pg=await b.newPage({viewport:{width:w,height:900}});const errs=[];pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>m.type()==='error'&&!/404|favicon/.test(m.text())&&errs.push(m.text().slice(0,160)));
await pg.goto(base+path,{waitUntil:'networkidle'});const S=pg.locator('#simulator');await S.scrollIntoViewIfNeeded();await pg.waitForTimeout(2500);for(const s of steps){if(s.fill){await S.locator(s.fill[0]).nth(s.fill[2]||0).fill(s.fill[1])}else if(s.btn){await S.getByRole('button',{name:s.btn}).click()}else await S.locator('label',{hasText:s.label}).first().click()}
await pg.waitForTimeout(150);const R=pg.locator('#sim-result');const prices=(await R.locator('fieldset label').allInnerTexts()).map(t=>t.match(/¥[\d,]+/)?.[0]);const href=await R.locator('a[href^="/contact"]').getAttribute('href').catch(()=>null);
const ok=JSON.stringify(prices)===JSON.stringify(expect);console.log(ok?'OK ':'NG ',name,w,prices.join(' / '),ok?'':'期待 '+expect.join(' / '),'errs',errs.length,errs[0]||'');
if(href){await R.locator('a[href^="/contact"]').click();await pg.waitForURL('**/contact?**');await pg.waitForLoadState('networkidle');const t=await pg.locator('main').innerText();console.log('   ',decodeURIComponent(href).slice(9,190));const m=t.match(/(シミュレー|お見積もりの内容|選んだ内容|料金計算)[\s\S]{0,260}/);console.log('    フォーム側:',(m?m[0]:t.slice(0,200)).replace(/\s+/g,' ').slice(0,260))}
await pg.close()};
await Promise.all([
run('plate','/sign-types/plate-sign',390,[{label:'180×90cm'},{label:'角を丸くする'},{label:'取り付け用の穴'},{label:'アームライト'},{label:'デザインもお願い'},{label:'取り付けまで頼む'}],['¥40,840','¥73,840']),
run('plate-custom','/sign-types/plate-sign',1290,[{fill:['input[inputmode=decimal]','２４０',0]},{fill:['input[inputmode=decimal]','120',1]},{btn:'枚数を増やす'}],['¥55,880','¥121,880']),
run('plate-adview','/sign-types/plate-sign',390,[{fill:['input[inputmode=decimal]','８９．５',0]},{fill:['input[inputmode=decimal]','60',1]},{label:'アドビュー'}],['¥54,230','¥87,230']),
run('acrylic','/sign-types/acrylic-sign',390,[{label:'黒アクリル'},{label:'40×40cm'},{label:'厚み5mm'},{label:'面取り'},{label:'壁から浮かせて'}],['¥13,970','¥46,970']),
run('karup','/sign-types/karup-letter',1290,[{label:'黒カルプ'},{label:'高さ30cm'},{label:'30mm'},{label:'横まで塗る'},{btn:'文字の数を増やす'}],['¥82,940','¥115,940']),
run('stainless','/sign-types/stainless-letter',390,[{label:'鏡面'},{label:'高さ20cm'},{label:'浮かせて付ける'}],['¥45,100','¥78,100']),
run('stainless-tape','/sign-types/stainless-letter',1290,[{label:'高さ30cm'},{label:'両面テープで貼る'}],['¥29,700','¥62,700']),
]);await b.close()})()
